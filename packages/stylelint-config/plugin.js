// LIMIA stylelint plugin.
//
// limia/use-tokens: for color, space, shape, typography, shadow, layer and
//   motion properties, the value must come from a token (var(--lm-...)).
//   Raw HEX, rgb(), px, rem, ms and numeric weights are rejected.
// limia/no-primitive-colors: components don't read primitive colors
//   (--lm-color-casca-800); they read roles (--lm-color-action-primary-bg).
//   That is what lets themes change without touching components.

import stylelint from "stylelint";

const { createPlugin, utils } = stylelint;

const COLOR_PROPS = /^(color|background(-color)?|border(-(top|right|bottom|left|block|inline)(-(start|end))?)?(-color)?|outline(-color)?|fill|stroke|caret-color|accent-color|text-decoration(-color)?|column-rule(-color)?|box-shadow|text-shadow)$/;
const SPACE_PROPS = /^(margin|padding|scroll-margin|scroll-padding)(-(top|right|bottom|left|block|inline)(-(start|end))?)?$|^(gap|row-gap|column-gap|inset(-(block|inline)(-(start|end))?)?)$/;
const SHAPE_PROPS = /^(border(-(top|bottom)-(left|right)|-(start|end)-(start|end))?-radius|border(-(top|right|bottom|left|block|inline))?-width|outline-width|outline-offset)$/;
const TYPE_PROPS = /^(font-size|font-family|font-weight|line-height|letter-spacing|font)$/;
const MOTION_PROPS = /^(transition(-duration|-timing-function|-delay)?|animation(-duration|-timing-function|-delay)?)$/;
const LAYER_PROPS = /^z-index$/;

const NAMED_COLORS = /\b(black|white|red|green|blue|gray|grey|silver|yellow|orange|purple|pink|navy|teal|maroon|olive|lime|aqua|fuchsia|brown|gold)\b/i;

/** Strips var(...), nested included, to look only at what is left outside tokens. */
function stripVars(value) {
  let out = "";
  let depth = 0;
  for (let i = 0; i < value.length; i++) {
    if (depth === 0 && value.startsWith("var(", i)) { depth = 1; i += 3; continue; }
    if (depth > 0) {
      if (value[i] === "(") depth++;
      else if (value[i] === ")") depth--;
      continue;
    }
    out += value[i];
  }
  return out;
}

/** Returns why the value is rejected, or null if it is fine. */
export function rawValueProblem(prop, value) {
  const p = prop.toLowerCase();
  const v = stripVars(value).trim();
  if (/^(inherit|initial|unset|revert|revert-layer)$/i.test(v)) return null;
  const color = COLOR_PROPS.test(p) || p === "border" || p === "outline" || p === "background";
  if (color) {
    if (/#[0-9a-f]{3,8}\b/i.test(v)) return "raw HEX color";
    if (/\b(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\(/i.test(v)) return "raw color function";
    if (NAMED_COLORS.test(v) && !/\b(transparent|currentcolor)\b/i.test(v)) return "named color";
  }
  const lengths = color || SPACE_PROPS.test(p) || SHAPE_PROPS.test(p) || TYPE_PROPS.test(p);
  if (lengths && /(^|[\s(,+*/-])\d*\.?\d+(px|rem|em|ch|ex)\b/i.test(v)) return "raw length";
  if (MOTION_PROPS.test(p) && /(^|[\s(,])\d*\.?\d+m?s\b/i.test(v)) return "raw duration";
  if (MOTION_PROPS.test(p) && /cubic-bezier\(/i.test(v)) return "raw easing curve";
  if ((p === "font-weight" || p === "line-height" || LAYER_PROPS.test(p)) && /(^|\s)-?\d*\.?\d+(\s|$)/.test(v) && !/^(0|1|-1)$/.test(v)) return "raw number";
  if (p === "font-family" && v.length > 0) return "raw font family";
  return null;
}

const useTokensName = "limia/use-tokens";
const useTokensMessages = utils.ruleMessages(useTokensName, {
  rejected: (prop, value, why) => `Use a token in "${prop}: ${value}" (${why}). E.g. var(--lm-space-4), var(--lm-color-text-primary).`,
});

const useTokens = (enabled, options = {}) => (root, result) => {
  if (!enabled) return;
  const ignore = new Set(options.ignoreProperties ?? []);
  root.walkDecls((decl) => {
    if (decl.prop.startsWith("--") || ignore.has(decl.prop)) return;
    const why = rawValueProblem(decl.prop, decl.value);
    if (why) {
      utils.report({ ruleName: useTokensName, result, node: decl, message: useTokensMessages.rejected(decl.prop, decl.value, why) });
    }
  });
};
useTokens.ruleName = useTokensName;
useTokens.messages = useTokensMessages;

const PRIMITIVE = /var\(\s*--lm-color-([a-z]+-\d{2,3}|white|black)\s*[,)]/;

const noPrimitivesName = "limia/no-primitive-colors";
const noPrimitivesMessages = utils.ruleMessages(noPrimitivesName, {
  rejected: (name) => `"--lm-color-${name}" is a primitive color. Use a semantic role, such as --lm-color-action-primary-bg, so the component works in any theme.`,
});

const noPrimitives = (enabled) => (root, result) => {
  if (!enabled) return;
  root.walkDecls((decl) => {
    const m = PRIMITIVE.exec(decl.value);
    if (m) {
      utils.report({ ruleName: noPrimitivesName, result, node: decl, message: noPrimitivesMessages.rejected(m[1]) });
    }
  });
};
noPrimitives.ruleName = noPrimitivesName;
noPrimitives.messages = noPrimitivesMessages;

export default [createPlugin(useTokensName, useTokens), createPlugin(noPrimitivesName, noPrimitives)];
