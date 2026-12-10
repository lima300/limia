// Plugin de stylelint da LIMIA.
//
// limia/use-tokens: em propriedades de cor, espaço, forma, tipografia, sombra,
//   camada e movimento, o valor precisa vir de um token (var(--lm-...)).
//   Cor HEX, rgb(), px, rem, ms e pesos numéricos soltos são recusados.
// limia/no-primitive-colors: componentes não leem cores primitivas
//   (--lm-color-casca-800); leem papéis (--lm-color-action-primary-bg).
//   É isso que permite trocar o tema sem tocar nos componentes.

import stylelint from "stylelint";

const { createPlugin, utils } = stylelint;

const COLOR_PROPS = /^(color|background(-color)?|border(-(top|right|bottom|left|block|inline)(-(start|end))?)?(-color)?|outline(-color)?|fill|stroke|caret-color|accent-color|text-decoration(-color)?|column-rule(-color)?|box-shadow|text-shadow)$/;
const SPACE_PROPS = /^(margin|padding|scroll-margin|scroll-padding)(-(top|right|bottom|left|block|inline)(-(start|end))?)?$|^(gap|row-gap|column-gap|inset(-(block|inline)(-(start|end))?)?)$/;
const SHAPE_PROPS = /^(border(-(top|bottom)-(left|right)|-(start|end)-(start|end))?-radius|border(-(top|right|bottom|left|block|inline))?-width|outline-width|outline-offset)$/;
const TYPE_PROPS = /^(font-size|font-family|font-weight|line-height|letter-spacing|font)$/;
const MOTION_PROPS = /^(transition(-duration|-timing-function|-delay)?|animation(-duration|-timing-function|-delay)?)$/;
const LAYER_PROPS = /^z-index$/;

const NAMED_COLORS = /\b(black|white|red|green|blue|gray|grey|silver|yellow|orange|purple|pink|navy|teal|maroon|olive|lime|aqua|fuchsia|brown|gold)\b/i;

/** Remove var(...) com aninhamento, para olhar só o que sobra fora dos tokens. */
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

/** Devolve o motivo da recusa, ou null se o valor está ok. */
export function rawValueProblem(prop, value) {
  const p = prop.toLowerCase();
  const v = stripVars(value).trim();
  if (/^(inherit|initial|unset|revert|revert-layer)$/i.test(v)) return null;
  const color = COLOR_PROPS.test(p) || p === "border" || p === "outline" || p === "background";
  if (color) {
    if (/#[0-9a-f]{3,8}\b/i.test(v)) return "cor HEX";
    if (/\b(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\(/i.test(v)) return "função de cor";
    if (NAMED_COLORS.test(v) && !/\b(transparent|currentcolor)\b/i.test(v)) return "cor por nome";
  }
  const lengths = color || SPACE_PROPS.test(p) || SHAPE_PROPS.test(p) || TYPE_PROPS.test(p);
  if (lengths && /(^|[\s(,+*/-])\d*\.?\d+(px|rem|em|ch|ex)\b/i.test(v)) return "medida solta";
  if (MOTION_PROPS.test(p) && /(^|[\s(,])\d*\.?\d+m?s\b/i.test(v)) return "duração solta";
  if (MOTION_PROPS.test(p) && /cubic-bezier\(/i.test(v)) return "curva solta";
  if ((p === "font-weight" || p === "line-height" || LAYER_PROPS.test(p)) && /(^|\s)-?\d*\.?\d+(\s|$)/.test(v) && !/^(0|1|-1)$/.test(v)) return "número solto";
  if (p === "font-family" && v.length > 0) return "família solta";
  return null;
}

const useTokensName = "limia/use-tokens";
const useTokensMessages = utils.ruleMessages(useTokensName, {
  rejected: (prop, value, why) => `Use um token em "${prop}: ${value}" (${why}). Ex.: var(--lm-space-4), var(--lm-color-text-primary).`,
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
  rejected: (name) => `"--lm-color-${name}" é uma cor primitiva. Use um papel semântico, como --lm-color-action-primary-bg, para o componente funcionar em qualquer tema.`,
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
