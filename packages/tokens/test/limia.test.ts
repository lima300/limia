import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { colorValue, INVERSE_SURFACE, limiaTheme, MODES, ROLE_NAMES, roleVar } from "../src/index.ts";

const read = (p: string) => readFileSync(fileURLToPath(new URL(p, import.meta.url)), "utf8");

describe("LIMIA theme", () => {
  it("produces exactly the 88 primitive colors from Phase 1", () => {
    const phase1: Record<string, string> = JSON.parse(read("./fixtures/phase1-palette.json"));
    const current: Record<string, string> = {};
    for (const [ramp, steps] of Object.entries(limiaTheme.ramps)) {
      for (const [step, sw] of Object.entries(steps)) current[`${ramp}-${step}`] = sw.hex;
    }
    const { white: _white, ...expected } = phase1;
    expect(current).toEqual(expected);
  });

  it("passes every contrast pair with no adjustments", () => {
    expect(limiaTheme.adjustments).toEqual([]);
    expect(limiaTheme.report.filter((r) => !r.pass)).toEqual([]);
  });

  // The official CSS comes from Style Dictionary; the theme comes from createTheme.
  // Both must produce the same colors, role by role.
  it("the Style Dictionary CSS matches createTheme", () => {
    const css = read("../dist/css/limia.css");
    const vars = (selector: string) => {
      const start = css.indexOf(selector + " {");
      expect(start, `block ${selector}`).toBeGreaterThan(-1);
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
        const got = resolve(blocks[mode][roleVar(role)] ?? "missing");
        expect(got.toUpperCase(), `${mode} ${role}`).toBe(colorValue(limiaTheme.colors[mode][role]).toUpperCase());
      }
    }

    // Inverse surfaces take the opposite mode, on explicit and automatic pages.
    const inverse = {
      dark: [vars(`[data-theme="light"] ${INVERSE_SURFACE}`)],
      light: [vars(`[data-theme="dark"] ${INVERSE_SURFACE}`), vars(`:root:not([data-theme]) ${INVERSE_SURFACE}`)],
    };
    for (const mode of MODES) {
      for (const block of inverse[mode]) {
        for (const role of ROLE_NAMES) {
          const got = resolve(block[roleVar(role)] ?? "missing");
          expect(got.toUpperCase(), `inverse ${mode} ${role}`).toBe(colorValue(limiaTheme.colors[mode][role]).toUpperCase());
        }
      }
    }
  });

  it("createTheme writes inverse blocks with the opposite mode's colors", () => {
    const css = limiaTheme.toCSS();
    for (const [mode, other] of [["light", "dark"], ["dark", "light"]] as const) {
      const selector = `${limiaTheme.selectors[mode]} ${INVERSE_SURFACE} {`;
      const start = css.indexOf(selector);
      expect(start, selector).toBeGreaterThan(-1);
      const body = css.slice(start, css.indexOf("}", start));
      expect(body).toContain(`color-scheme: ${other};`);
      expect(body).toContain(`${roleVar("bg.page")}: ${colorValue(limiaTheme.colors[other]["bg.page"])};`);
      expect(body).not.toContain("--lm-radius-");
    }
  });

  it("organizes the CSS in layers, with the order declared at the top", () => {
    const css = read("../dist/css/limia.css");
    expect(css).toContain("@layer limia.reset, limia.tokens, limia.components, limia.theme;");
    expect(css).toContain("@media (prefers-color-scheme: dark)");
    expect(css).toContain('[data-density="compact"]');
  });
});
