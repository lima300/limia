import { validate } from "@limia-ds/ai";
import { describe, expect, it } from "vitest";
import { cases } from "../src/cases.ts";
import { screenHtml } from "../src/page.ts";
import { report } from "../src/report.ts";
import type { CaseResult } from "../src/run.ts";
import { missingComponents, tokensOnly } from "../src/score.ts";

describe("the eval set", () => {
  it("has at least 50 prompts with unique ids, and every base screen is valid", () => {
    expect(cases.length).toBeGreaterThanOrEqual(50);
    expect(new Set(cases.map((c) => c.id)).size).toBe(cases.length);
    for (const c of cases.filter((c) => c.base)) expect(validate(c.base).ok, c.id).toBe(true);
  });
});

describe("tokensOnly", () => {
  it("accepts LIMIA classes and token values", () => {
    expect(tokensOnly('<div class="lm-stack-root" style="--_gap:var(--lm-space-4);--_cols:3;--_min:16rem"></div>')).toEqual([]);
    expect(tokensOnly('<svg class="lucide lucide-circle-check"></svg>')).toEqual([]);
  });

  it("flags foreign classes, direct styles and raw values", () => {
    expect(tokensOnly('<div class="hero" style="color:red;--_gap:12px;--_bg:#ff0000"></div><style>p{}</style>')).toEqual([
      'class "hero" is not a LIMIA class',
      'style sets "color" directly',
      'style sets --_gap to "12px", not a token',
      'style sets --_bg to "#ff0000", not a token',
      "a <style> element",
    ]);
  });

  it("passes a real rendered screen", () => {
    const base = cases.find((c) => c.base)?.base;
    const result = validate(base);
    if (!result.ok) throw new Error("invalid base");
    expect(tokensOnly(screenHtml(result.screen, "en-US"))).toEqual([]);
    expect(missingComponents(result.screen, ["Textarea", "Tabs"])).toEqual(["Tabs"]);
  });
});

describe("report", () => {
  const meta = { date: "2026-12-15T00:00:00Z", model: "claude-opus-5-5", effort: "medium", fake: false, cases: 2 };
  const clean = { light: { wcag: [], bestPractice: [] }, dark: { wcag: [], bestPractice: [] } };
  const ok: CaseResult = { id: "a", category: "forms", prompt: "A", outcome: "result", attempts: 1, usd: 0.1, seconds: 10, tokens: [], missing: [], warnings: [], axe: clean };

  it("passes when every threshold is met", () => {
    const { passed, markdown } = report(meta, [ok, { ...ok, id: "b", attempts: 2 }]);
    expect(passed).toBe(true);
    expect(markdown).toContain("| Valid screens (within three tries) | 100% (2/2) | 95% |");
    expect(markdown).toContain("| Valid on the first try | 50% | – |");
  });

  it("fails on an invalid screen or an axe violation, and lists why", () => {
    const violation = { ...clean, dark: { wcag: [{ id: "color-contrast", impact: "serious", targets: ["p"] }], bestPractice: [] } };
    const { passed, failures, markdown } = report(meta, [
      { ...ok, axe: violation },
      { ...ok, id: "b", outcome: "invalid", attempts: 3, errors: [{ severity: "error", rule: "one-h1", message: "Two h1." }] },
    ]);
    expect(passed).toBe(false);
    expect(failures).toEqual(["valid screens 50%, below 95%", "1 axe violations on 1 screens"]);
    expect(markdown).toContain("- **a** (forms): axe color-contrast (serious) on p");
    expect(markdown).toContain("- **b** (forms): rule one-h1: Two h1.");
  });
});
