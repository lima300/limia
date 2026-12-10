import { describe, expect, it } from "vitest";
import {
  CONTROL_SIZE, createTheme, LOCKED_ROLES, MIN_TARGET_REM, ROLE_NAMES, roleVar,
  sampleThemes, ThemeContrastError, limiaTheme,
} from "../src/index.ts";

describe("createTheme", () => {
  it("builds light and dark with every role from one color", () => {
    const t = createTheme({ name: "acme", brand: "#2A5FAB" });
    for (const mode of ["light", "dark"] as const) {
      expect(Object.keys(t.colors[mode])).toEqual(ROLE_NAMES);
    }
    expect(t.report.every((r) => r.pass)).toBe(true);
  });

  it("the three test themes pass every pair", () => {
    expect(sampleThemes.map((t) => t.name)).toEqual(["ocean", "graphite", "contrast"]);
    for (const t of sampleThemes) expect(t.report.filter((r) => !r.pass), t.name).toEqual([]);
  });

  it("a strong seed doesn't break contrast: lightness comes from the system curve", () => {
    const t = createTheme({ name: "sun", brand: "#FFD400", accent: "#FFD400" });
    expect(t.adjustments).toEqual([]);
    expect(t.report.every((r) => r.pass)).toBe(true);
  });

  it("adjusts an overridden color that fails and reports the change", () => {
    // Yellow primary button with white text: white can't get lighter, so the background darkens.
    const t = createTheme({ name: "sun", brand: "#2A5FAB", overrides: { light: { "action.primary.bg": "#FFD400" } } });
    const changes = t.adjustments.filter((a) => a.role === "action.primary.bg");
    expect(changes[0]?.from).toBe("#FFD400");
    expect(changes.map((a) => a.reason).join(" ")).toMatch(/Primary button text: .* \(minimum 4.5:1\)/);
    expect(t.colors.light["action.primary.bg"].primitive).toBeNull();
    expect(t.report.every((r) => r.pass)).toBe(true);
    expect(t.toCSS()).toContain("Contrast adjustments");
  });

  it("fails instead of adjusting in strict mode", () => {
    expect(() =>
      createTheme({ name: "sun", brand: "#FFD400", overrides: { light: { "text.secondary": "#BBBBBB" } } }, { strict: true }),
    ).toThrow(ThemeContrastError);
  });

  it("doesn't let a theme change status colors", () => {
    expect(LOCKED_ROLES).toContain("feedback.danger.text");
    expect(() =>
      createTheme({ name: "x", brand: "#2A5FAB", overrides: { light: { "feedback.success.text": "#00FF00" } } }),
    ).toThrow(/locked/);
    for (const t of sampleThemes) {
      for (const role of LOCKED_ROLES) expect(t.colors.light[role].hex, role).toBe(limiaTheme.colors.light[role].hex);
    }
  });

  it("the focus ring reaches 3:1 in every theme", () => {
    for (const t of [limiaTheme, ...sampleThemes]) {
      const ring = t.report.filter((r) => r.fg === "focus.ring");
      expect(ring.length).toBe(4);
      for (const r of ring) expect(r.ratio, `${t.name} ${r.mode}`).toBeGreaterThanOrEqual(3);
    }
  });

  it("no density makes controls smaller than 24px", () => {
    for (const sizes of Object.values(CONTROL_SIZE)) {
      for (const v of Object.values(sizes)) expect(parseFloat(v)).toBeGreaterThanOrEqual(MIN_TARGET_REM);
    }
  });

  it("generates scoped CSS in the theme layer", () => {
    const css = createTheme({ name: "acme", brand: "#2A5FAB", radius: "round", fonts: { sans: "Inter" } }).toCSS();
    expect(css).toContain("@layer limia.theme {");
    expect(css).toContain('[data-theme="acme"] {');
    expect(css).toContain('[data-theme="acme-dark"] {');
    expect(css).toContain("--lm-radius-md: 0.75rem;");
    expect(css).toContain('--lm-font-family-sans: "Inter", system-ui');
    for (const role of ROLE_NAMES) expect(css).toContain(`${roleVar(role)}:`);
  });

  it("rejects invalid or reserved names", () => {
    expect(() => createTheme({ name: "Acme Corp", brand: "#000" })).toThrow(/Invalid/);
    expect(() => createTheme({ name: "dark", brand: "#2A5FAB" })).toThrow(/reserved/);
  });
});
