import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const read = (p: string) => readFileSync(fileURLToPath(new URL(p, import.meta.url)), "utf8");

describe("@limia-ds/fonts", () => {
  it("fits the 120 KB first-visit budget", () => {
    const { firstVisitBytes } = JSON.parse(read("../dist/budget.json"));
    expect(firstVisitBytes).toBeLessThanOrEqual(120 * 1024);
  });

  it("declares the three families and fallbacks with the names used in the tokens", () => {
    const css = read("../dist/fonts.css");
    for (const family of ["Fraunces", "Atkinson Hyperlegible Next", "Atkinson Hyperlegible Mono"]) {
      expect(css).toContain(`font-family: "${family}";`);
      expect(css).toContain(`font-family: "${family} Fallback";`);
    }
    expect(css).toMatch(/size-adjust: \d+\.\d+%;/);
    expect(css).not.toContain("fonts.googleapis.com");
    expect(css.match(/font-display: swap;/g)?.length).toBe(12);
  });
});
