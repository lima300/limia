import stylelint from "stylelint";
import { describe, expect, it } from "vitest";
import config from "../index.js";

const lint = async (code) => {
  const { results } = await stylelint.lint({ code, config });
  return results[0].warnings.map((w) => w.rule);
};

describe("limia/use-tokens", () => {
  it("aceita componentes que usam só tokens", async () => {
    expect(await lint(`.button {
      color: var(--lm-color-action-primary-fg);
      background: var(--lm-color-action-primary-bg);
      padding: 0 var(--lm-space-4);
      gap: var(--lm-space-2);
      margin: calc(var(--lm-space-1) * -1);
      border: var(--lm-border-width-1) solid transparent;
      border-radius: var(--lm-radius-md);
      min-height: var(--lm-size-control-md);
      font-family: var(--lm-font-family-sans);
      font-size: var(--lm-typography-label-md-font-size);
      font-weight: var(--lm-typography-label-md-font-weight);
      line-height: 1;
      transition: background-color var(--lm-duration-instant) var(--lm-ease-standard);
      box-shadow: var(--lm-elevation-1);
      z-index: var(--lm-layer-dropdown);
      outline: var(--lm-focus-width) solid var(--lm-color-focus-ring);
      color-scheme: inherit;
    }`)).toEqual([]);
  });

  it.each([
    ["color: #1C3A29", "cor HEX"],
    ["background: rgb(0 0 0 / .5)", "função de cor"],
    ["border-color: white", "cor por nome"],
    ["padding: 16px", "medida solta"],
    ["gap: 0.5rem", "medida solta"],
    ["border-radius: 8px", "medida solta"],
    ["font-size: 14px", "medida solta"],
    ["font-weight: 600", "número solto"],
    ["z-index: 999", "número solto"],
    ["transition: color 200ms ease", "duração solta"],
    ["font-family: Inter, sans-serif", "família solta"],
  ])("recusa %s", async (decl) => {
    expect(await lint(`.x { ${decl}; }`)).toEqual(["limia/use-tokens"]);
  });

  it("deixa definir tokens de componente com valores próprios", async () => {
    expect(await lint(`.x { --lm-button-gap: 6px; }`)).toEqual([]);
  });
});

describe("limia/no-primitive-colors", () => {
  it("recusa cores primitivas e indica o papel semântico", async () => {
    const { results } = await stylelint.lint({ code: `.x { color: var(--lm-color-casca-800); }`, config });
    expect(results[0].warnings[0].text).toMatch(/cor primitiva.*papel semântico/);
  });

  it("aceita papéis semânticos", async () => {
    expect(await lint(`.x { color: var(--lm-color-feedback-danger-text); }`)).toEqual([]);
  });
});

describe("configuração", () => {
  it("recusa !important", async () => {
    expect(await lint(`.x { color: var(--lm-color-text-primary) !important; }`)).toEqual(["declaration-no-important"]);
  });
});
