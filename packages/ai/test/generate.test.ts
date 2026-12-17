import { describe, expect, it } from "vitest";
import { costOf } from "../src/cost.ts";
import { type GenerateStatus, generateScreen } from "../src/generate.ts";
import { type Answer, answer, fakeClient } from "./fake-client.ts";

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

async function run(answers: Answer[], reserve?: (usd: number) => Promise<boolean>) {
  const { client, requests } = fakeClient(answers);
  const statuses: GenerateStatus[] = [];
  const outcome = await generateScreen({ client, prompt: "A welcome screen", onStatus: (s) => statuses.push(s), ...(reserve ? { reserve } : {}) });
  return { outcome, statuses, requests };
}

describe("generateScreen", () => {
  it("returns a valid screen and announces milestones", async () => {
    const { outcome, statuses, requests } = await run([answer(good)]);
    expect(statuses.map((s) => s.stage)).toEqual(["planning", "writing", "checking"]);
    expect(outcome).toMatchObject({ type: "result", attempts: 1, usd: costOf("claude-opus-5-5", { input_tokens: 10_000, output_tokens: 2_000 }) });
    expect(requests[0]?.params).toMatchObject({ model: "claude-opus-5-5", fallbacks: "default", output_config: { effort: "medium" } });
  });

  it("sends the errors back and returns the fixed screen", async () => {
    const { outcome, statuses, requests } = await run([answer(broken), answer(good)]);
    expect(statuses.find((s) => s.stage === "fixing")?.message).toContain("prop or a value that does not exist");
    expect(outcome).toMatchObject({ type: "result", attempts: 2 });
    const second = requests[1]?.messages as { role: string; content: unknown }[];
    expect(second.map((m) => m.role)).toEqual(["user", "assistant", "user"]);
    // The thinking block goes back unchanged.
    expect(second[1]?.content).toEqual(answer(broken).content);
    expect(second[2]?.content).toContain('has no prop "color"');
  });

  it("treats an answer that is not JSON as a format error", async () => {
    const { outcome } = await run([answer("not json"), answer(good)]);
    expect(outcome).toMatchObject({ type: "result", attempts: 2 });
  });

  it("gives up after three tries with the remaining errors", async () => {
    const { outcome } = await run([answer(broken), answer(broken), answer(broken)]);
    expect(outcome).toMatchObject({ type: "invalid", attempts: 3, errors: [{ rule: "unknown-prop" }] });
  });

  it("handles a refusal and an answer cut short", async () => {
    expect((await run([answer(good, "refusal")])).outcome).toMatchObject({ type: "error", code: "refusal" });
    expect((await run([answer(good, "max_tokens")])).outcome).toMatchObject({ type: "error", code: "too-long" });
  });

  it("stops before calling the model when the budget says no", async () => {
    const { outcome, requests } = await run([answer(good)], async () => false);
    expect(outcome).toMatchObject({ type: "error", code: "budget", attempts: 0, usd: 0 });
    expect(requests).toEqual([]);
  });
});

describe("costOf", () => {
  it("prices tokens by model, and unknown models at the highest rate", () => {
    expect(costOf("claude-opus-5-5", { input_tokens: 1_000_000, output_tokens: 100_000 })).toBeCloseTo(6);
    expect(costOf("unknown", { input_tokens: 1_000_000, output_tokens: 0 })).toBeCloseTo(5);
  });
});
