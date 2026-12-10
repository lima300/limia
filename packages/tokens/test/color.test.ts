import { describe, expect, it } from "vitest";
import { contrast, hexToOklch, oklchToHex, parseColor } from "../src/index.ts";

describe("cor", () => {
  it("calcula o contraste WCAG nos extremos", () => {
    expect(contrast("#FFFFFF", "#000000")).toBeCloseTo(21, 5);
    expect(contrast("#777777", "#777777")).toBe(1);
  });

  it("converte HEX → OKLCH → HEX sem perda", () => {
    for (const hex of ["#1C3A29", "#BDE33A", "#FCFAF6", "#2A5FAB", "#C51E21"]) {
      expect(oklchToHex(hexToOklch(hex)).hex).toBe(hex);
    }
  });

  it("aceita oklch() com L em porcentagem ou de 0 a 1", () => {
    expect(parseColor("oklch(86% 0.19 122)")).toEqual({ l: 0.86, c: 0.19, h: 122 });
    expect(parseColor("oklch(0.86 0.19 122)")).toEqual({ l: 0.86, c: 0.19, h: 122 });
  });

  it("reduz o croma de cores fora do sRGB em vez de distorcer o matiz", () => {
    const { hex, c } = oklchToHex({ l: 0.86, c: 0.4, h: 122 });
    expect(c).toBeLessThan(0.4);
    expect(hex).toMatch(/^#[0-9A-F]{6}$/);
  });

  it("recusa cores inválidas com uma mensagem útil", () => {
    expect(() => parseColor("verde")).toThrow(/Cor inválida/);
  });
});
