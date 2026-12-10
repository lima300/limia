import stylelint from "stylelint";
import { describe, expect, it } from "vitest";
import config from "../index.js";

const lint = async (code) => {
  const { results } = await stylelint.lint({ code, config });
  return results[0].warnings.map((w) => w.rule);
};

describe("limia/use-tokens", () => {
  it("accepts components that use tokens only", async () => {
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
    ["color: #1C3A29", "raw HEX color"],
    ["background: rgb(0 0 0 / .5)", "raw color function"],
    ["border-color: white", "named color"],
    ["padding: 16px", "raw length"],
    ["gap: 0.5rem", "raw length"],
    ["border-radius: 8px", "raw length"],
    ["font-size: 14px", "raw length"],
    ["font-weight: 600", "raw number"],
    ["z-index: 999", "raw number"],
    ["transition: color 200ms ease", "raw duration"],
    ["font-family: Inter, sans-serif", "raw font family"],
  ])("rejects %s", async (decl) => {
    expect(await lint(`.x { ${decl}; }`)).toEqual(["limia/use-tokens"]);
  });

  it("allows component tokens to have their own values", async () => {
    expect(await lint(`.x { --lm-button-gap: 6px; }`)).toEqual([]);
  });
});

describe("limia/no-primitive-colors", () => {
  it("rejects primitive colors and points to a semantic role", async () => {
    const { results } = await stylelint.lint({ code: `.x { color: var(--lm-color-casca-800); }`, config });
    expect(results[0].warnings[0].text).toMatch(/primitive color.*semantic role/);
  });

  it("accepts semantic roles", async () => {
    expect(await lint(`.x { color: var(--lm-color-feedback-danger-text); }`)).toEqual([]);
  });
});

describe("config", () => {
  it("rejects !important", async () => {
    expect(await lint(`.x { color: var(--lm-color-text-primary) !important; }`)).toEqual(["declaration-no-important"]);
  });
});
