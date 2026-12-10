import { describe, expect, it } from "vitest";
import { contrast, hexToOklch, oklchToHex, parseColor } from "../src/index.ts";

describe("color", () => {
  it("computes WCAG contrast at the extremes", () => {
    expect(contrast("#FFFFFF", "#000000")).toBeCloseTo(21, 5);
    expect(contrast("#777777", "#777777")).toBe(1);
  });

  it("round-trips HEX → OKLCH → HEX without loss", () => {
    for (const hex of ["#1C3A29", "#BDE33A", "#FCFAF6", "#2A5FAB", "#C51E21"]) {
      expect(oklchToHex(hexToOklch(hex)).hex).toBe(hex);
    }
  });

  it("accepts oklch() with L as a percentage or from 0 to 1", () => {
    expect(parseColor("oklch(86% 0.19 122)")).toEqual({ l: 0.86, c: 0.19, h: 122 });
    expect(parseColor("oklch(0.86 0.19 122)")).toEqual({ l: 0.86, c: 0.19, h: 122 });
  });

  it("reduces chroma of out-of-gamut colors instead of shifting hue", () => {
    const { hex, c } = oklchToHex({ l: 0.86, c: 0.4, h: 122 });
    expect(c).toBeLessThan(0.4);
    expect(hex).toMatch(/^#[0-9A-F]{6}$/);
  });

  it("rejects invalid colors with a useful message", () => {
    expect(() => parseColor("green")).toThrow(/Invalid color/);
  });
});
