import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const read = (p: string) => readFileSync(fileURLToPath(new URL(p, import.meta.url)), "utf8");

describe("@limia/fonts", () => {
  it("cabe no orçamento de 120 KB na primeira visita", () => {
    const { firstVisitBytes } = JSON.parse(read("../dist/budget.json"));
    expect(firstVisitBytes).toBeLessThanOrEqual(120 * 1024);
  });

  it("declara as três famílias e os fallbacks com os nomes usados nos tokens", () => {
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
