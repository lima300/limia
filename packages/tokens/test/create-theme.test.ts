import { describe, expect, it } from "vitest";
import {
  CONTROL_SIZE, createTheme, LOCKED_ROLES, MIN_TARGET_REM, ROLE_NAMES, roleVar,
  sampleThemes, ThemeContrastError, limiaTheme,
} from "../src/index.ts";

describe("createTheme", () => {
  it("gera claro e escuro com todos os papéis a partir de uma cor", () => {
    const t = createTheme({ name: "acme", brand: "#2A5FAB" });
    for (const mode of ["light", "dark"] as const) {
      expect(Object.keys(t.colors[mode])).toEqual(ROLE_NAMES);
    }
    expect(t.report.every((r) => r.pass)).toBe(true);
  });

  it("os três temas de teste passam em todos os pares", () => {
    expect(sampleThemes.map((t) => t.name)).toEqual(["oceano", "grafite", "contraste"]);
    for (const t of sampleThemes) expect(t.report.filter((r) => !r.pass), t.name).toEqual([]);
  });

  it("uma semente forte não quebra o contraste: a luminosidade vem da curva do sistema", () => {
    const t = createTheme({ name: "sol", brand: "#FFD400", accent: "#FFD400" });
    expect(t.adjustments).toEqual([]);
    expect(t.report.every((r) => r.pass)).toBe(true);
  });

  it("ajusta uma cor sobrescrita que não passa e informa o que mudou", () => {
    // Botão primário amarelo com texto branco: o branco não clareia mais, então o fundo escurece.
    const t = createTheme({ name: "sol", brand: "#2A5FAB", overrides: { light: { "action.primary.bg": "#FFD400" } } });
    const ajustes = t.adjustments.filter((a) => a.role === "action.primary.bg");
    expect(ajustes[0]?.from).toBe("#FFD400");
    expect(ajustes.map((a) => a.reason).join(" ")).toMatch(/Texto do botão primário: .* \(mínimo 4.5:1\)/);
    expect(t.colors.light["action.primary.bg"].primitive).toBeNull();
    expect(t.report.every((r) => r.pass)).toBe(true);
    expect(t.toCSS()).toContain("Ajustes de contraste");
  });

  it("no modo estrito, falha em vez de ajustar", () => {
    expect(() =>
      createTheme({ name: "sol", brand: "#FFD400", overrides: { light: { "text.secondary": "#BBBBBB" } } }, { strict: true }),
    ).toThrow(ThemeContrastError);
  });

  it("não deixa um tema mudar as cores de status", () => {
    expect(LOCKED_ROLES).toContain("feedback.danger.text");
    expect(() =>
      createTheme({ name: "x", brand: "#2A5FAB", overrides: { light: { "feedback.success.text": "#00FF00" } } }),
    ).toThrow(/travado/);
    for (const t of sampleThemes) {
      for (const role of LOCKED_ROLES) expect(t.colors.light[role].hex, role).toBe(limiaTheme.colors.light[role].hex);
    }
  });

  it("o anel de foco atinge 3:1 em todos os temas", () => {
    for (const t of [limiaTheme, ...sampleThemes]) {
      const ring = t.report.filter((r) => r.fg === "focus.ring");
      expect(ring.length).toBe(4);
      for (const r of ring) expect(r.ratio, `${t.name} ${r.mode}`).toBeGreaterThanOrEqual(3);
    }
  });

  it("nenhuma densidade deixa controles abaixo de 24px", () => {
    for (const sizes of Object.values(CONTROL_SIZE)) {
      for (const v of Object.values(sizes)) expect(parseFloat(v)).toBeGreaterThanOrEqual(MIN_TARGET_REM);
    }
  });

  it("gera CSS com escopo e na camada de temas", () => {
    const css = createTheme({ name: "acme", brand: "#2A5FAB", radius: "round", fonts: { sans: "Inter" } }).toCSS();
    expect(css).toContain("@layer limia.theme {");
    expect(css).toContain('[data-theme="acme"] {');
    expect(css).toContain('[data-theme="acme-dark"] {');
    expect(css).toContain("--lm-radius-md: 0.75rem;");
    expect(css).toContain('--lm-font-family-sans: "Inter", system-ui');
    for (const role of ROLE_NAMES) expect(css).toContain(`${roleVar(role)}:`);
  });

  it("recusa nomes inválidos ou reservados", () => {
    expect(() => createTheme({ name: "Acme Corp", brand: "#000" })).toThrow(/inválido/);
    expect(() => createTheme({ name: "dark", brand: "#2A5FAB" })).toThrow(/reservado/);
  });
});
