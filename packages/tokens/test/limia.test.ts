import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { colorValue, limiaTheme, MODES, ROLE_NAMES, roleVar } from "../src/index.ts";

const read = (p: string) => readFileSync(fileURLToPath(new URL(p, import.meta.url)), "utf8");

describe("tema LIMIA", () => {
  it("gera exatamente as 88 cores primitivas da fase 1", () => {
    const fase1: Record<string, string> = JSON.parse(read("./fixtures/fase1-palette.json"));
    const atual: Record<string, string> = {};
    for (const [ramp, steps] of Object.entries(limiaTheme.ramps)) {
      for (const [step, sw] of Object.entries(steps)) atual[`${ramp}-${step}`] = sw.hex;
    }
    const { white: _white, ...esperado } = fase1;
    expect(atual).toEqual(esperado);
  });

  it("passa em todos os pares de contraste sem nenhum ajuste", () => {
    expect(limiaTheme.adjustments).toEqual([]);
    expect(limiaTheme.report.filter((r) => !r.pass)).toEqual([]);
  });

  // O CSS oficial sai do Style Dictionary; o tema sai de createTheme.
  // Os dois precisam dar as mesmas cores, papel por papel.
  it("o CSS gerado pelo Style Dictionary bate com createTheme", () => {
    const css = read("../dist/css/limia.css");
    const vars = (selector: string) => {
      const start = css.indexOf(selector + " {");
      expect(start, `bloco ${selector}`).toBeGreaterThan(-1);
      const body = css.slice(start, css.indexOf("}", start));
      return Object.fromEntries([...body.matchAll(/(--lm-[\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2]!.trim()]));
    };
    const primitives = vars(":root");
    const resolve = (v: string): string => {
      const m = /^var\((--lm-[\w-]+)\)$/.exec(v);
      return m ? resolve(primitives[m[1]!]!) : v;
    };
    const blocks = { light: vars('[data-theme="light"]'), dark: vars('[data-theme="dark"]') };
    for (const mode of MODES) {
      for (const role of ROLE_NAMES) {
        const got = resolve(blocks[mode][roleVar(role)] ?? "ausente");
        expect(got.toUpperCase(), `${mode} ${role}`).toBe(colorValue(limiaTheme.colors[mode][role]).toUpperCase());
      }
    }
  });

  it("organiza o CSS em camadas, com a ordem declarada no topo", () => {
    const css = read("../dist/css/limia.css");
    expect(css).toContain("@layer limia.reset, limia.tokens, limia.components, limia.theme;");
    expect(css).toContain("@media (prefers-color-scheme: dark)");
    expect(css).toContain('[data-density="compact"]');
  });
});
