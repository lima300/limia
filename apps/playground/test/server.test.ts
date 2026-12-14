import type Anthropic from "@anthropic-ai/sdk";
import { describe, expect, it } from "vitest";
import { Budget, costOf, MemoryCounter } from "../api/_lib/budget.ts";
import type { GenerateEvent } from "../api/_lib/events.ts";
import { generate } from "../api/_lib/generate.ts";
import { handleGenerate } from "../api/_lib/handler.ts";

const good = {
  title: "Welcome",
  nodes: [
    { id: "root", parent: null, slot: null, component: "Stack", text: null, props: [] },
    { id: "title", parent: "root", slot: null, component: "Heading", text: "Welcome", props: [{ name: "level", value: "1" }] },
  ],
};
const broken = {
  title: "Welcome",
  nodes: [{ id: "root", parent: null, slot: null, component: "Stack", text: null, props: [{ name: "color", value: "red" }] }],
};

function answer(body: unknown, stop: string = "end_turn") {
  return {
    model: "claude-opus-5-5",
    stop_reason: stop,
    usage: { input_tokens: 10_000, output_tokens: 2_000 },
    content: [
      { type: "thinking", thinking: "", signature: "sig" },
      { type: "text", text: JSON.stringify(body) },
    ],
  };
}

/** A stand-in for the SDK client that returns the given answers in order and records each request. */
function fakeClient(answers: ReturnType<typeof answer>[]) {
  const requests: { messages: unknown[] }[] = [];
  const client = {
    beta: {
      messages: {
        stream(params: { messages: unknown[] }) {
          requests.push({ messages: structuredClone(params.messages) });
          const next = answers.shift();
          if (!next) throw new Error("no more answers");
          const listeners: ((event: unknown) => void)[] = [];
          return {
            on(_name: string, listener: (event: unknown) => void) {
              listeners.push(listener);
            },
            async finalMessage() {
              for (const l of listeners) l({ type: "content_block_start", content_block: { type: "text" } });
              return next;
            },
          };
        },
      },
    },
  } as unknown as Anthropic;
  return { client, requests };
}

function budget(dailyUsd = 5) {
  return new Budget(new MemoryCounter(), { dailyUsd, perVisitor: 2 });
}

async function run(answers: ReturnType<typeof answer>[], b = budget()) {
  const { client, requests } = fakeClient(answers);
  const events: GenerateEvent[] = [];
  await generate({ prompt: "A welcome screen" }, { client, budget: b }, (e) => events.push(e));
  return { events, requests };
}

describe("generate", () => {
  it("returns a valid screen and announces milestones", async () => {
    const { events } = await run([answer(good)]);
    expect(events.map((e) => (e.type === "status" ? e.stage : e.type))).toEqual(["planning", "writing", "checking", "result"]);
  });

  it("sends the errors back and returns the fixed screen", async () => {
    const { events, requests } = await run([answer(broken), answer(good)]);
    expect(events.find((e) => e.type === "status" && e.stage === "fixing")).toMatchObject({ message: expect.stringContaining("prop or a value that does not exist") });
    expect(events.at(-1)).toMatchObject({ type: "result", attempts: 2 });
    const second = requests[1]?.messages as { role: string; content: unknown }[];
    expect(second.map((m) => m.role)).toEqual(["user", "assistant", "user"]);
    // The thinking block goes back unchanged.
    expect(second[1]?.content).toEqual(answer(broken).content);
    expect(second[2]?.content).toContain('has no prop "color"');
  });

  it("gives up after three tries with the remaining errors", async () => {
    const { events } = await run([answer(broken), answer(broken), answer(broken)]);
    expect(events.at(-1)).toMatchObject({ type: "invalid", attempts: 3, errors: [{ rule: "unknown-prop" }] });
  });

  it("handles a refusal and an answer cut short", async () => {
    expect((await run([answer(good, "refusal")])).events.at(-1)).toMatchObject({ type: "error", code: "refusal" });
    expect((await run([answer(good, "max_tokens")])).events.at(-1)).toMatchObject({ type: "error", code: "too-long" });
  });

  it("stops when the daily budget is spent", async () => {
    const { events, requests } = await run([answer(good)], budget(0.1));
    expect(events).toEqual([{ type: "error", code: "budget", message: expect.any(String) }]);
    expect(requests).toEqual([]);
  });
});

describe("budget", () => {
  it("reserves the most a call can cost, then keeps only the real cost", async () => {
    const b = budget(1);
    expect(await b.reserve(0.6)).toBe(true);
    expect(await b.reserve(0.6)).toBe(false);
    await b.settle(0.6, 0.1);
    expect(await b.reserve(0.6)).toBe(true);
  });

  it("limits generations per visitor per day", async () => {
    const b = budget();
    expect(await b.admitVisitor("1.2.3.4")).toBe(true);
    expect(await b.admitVisitor("1.2.3.4")).toBe(true);
    expect(await b.admitVisitor("1.2.3.4")).toBe(false);
    expect(await b.admitVisitor("5.6.7.8")).toBe(true);
  });

  it("prices tokens by model", () => {
    expect(costOf("claude-opus-5-5", { input_tokens: 1_000_000, output_tokens: 100_000 })).toBeCloseTo(6);
    expect(costOf("unknown", { input_tokens: 1_000_000, output_tokens: 0 })).toBeCloseTo(5);
  });
});

describe("handleGenerate", () => {
  const post = (body: unknown, headers: Record<string, string> = {}) =>
    new Request("https://playground.test/api/generate", { method: "POST", headers: { "Content-Type": "application/json", ...headers }, body: JSON.stringify(body) });

  it("rejects bad requests", async () => {
    expect((await handleGenerate(new Request("https://playground.test/api/generate"), {})).status).toBe(405);
    expect((await handleGenerate(post({ prompt: " " }), {})).status).toBe(400);
    expect((await handleGenerate(post({ prompt: "x".repeat(2001) }), {})).status).toBe(400);
    expect((await handleGenerate(post({ prompt: "Hi", base: { nodes: 1 } }), {})).status).toBe(400);
    expect((await handleGenerate(post({ prompt: "Hi" }, { Origin: "https://elsewhere.test" }), {})).status).toBe(403);
  });

  it("refuses to run without a key, or in production without the shared counter", async () => {
    expect((await handleGenerate(post({ prompt: "Hi" }), {})).status).toBe(503);
    expect((await handleGenerate(post({ prompt: "Hi" }), { ANTHROPIC_API_KEY: "k", VERCEL_ENV: "production" })).status).toBe(503);
  });
});
