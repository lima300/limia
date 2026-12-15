import { describe, expect, it } from "vitest";
import { Budget, MemoryCounter } from "../api/_lib/budget.ts";
import { handleGenerate } from "../api/_lib/handler.ts";

function budget(dailyUsd = 5) {
  return new Budget(new MemoryCounter(), { dailyUsd, perVisitor: 2 });
}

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
