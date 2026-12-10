// Papéis semânticos de cor: a receita que liga cada papel a um degrau de rampa,
// nos temas claro e escuro. É a mesma receita para a LIMIA e para qualquer tema
// criado com createTheme; só as rampas mudam.

export type RampKey = "brand" | "accent" | "neutral" | "success" | "warning" | "danger" | "info";

/**
 * Referência a uma cor: "brand.800", "white", "black".
 * Um sufixo "/0.5" aplica transparência ("brand.950/0.5").
 */
export type ColorRef = string;

export interface RoleRecipe {
  light: ColorRef;
  dark: ColorRef;
}

// Nomes iguais aos das variáveis do Figma (com "/" no lugar de ".").
export const ROLES = {
  "bg.page": { light: "neutral.50", dark: "brand.950" },
  "surface.default": { light: "white", dark: "brand.900" },
  "surface.sunken": { light: "neutral.100", dark: "brand.950" },
  "surface.raised": { light: "white", dark: "brand.800" },
  "surface.inverse": { light: "brand.800", dark: "neutral.50" },

  "text.primary": { light: "brand.950", dark: "neutral.50" },
  "text.secondary": { light: "neutral.700", dark: "neutral.300" },
  "text.muted": { light: "neutral.600", dark: "neutral.400" },
  "text.disabled": { light: "neutral.400", dark: "brand.600" },
  "text.inverse": { light: "neutral.50", dark: "brand.950" },
  "text.link": { light: "brand.700", dark: "accent.300" },

  "border.subtle": { light: "neutral.200", dark: "brand.800" },
  "border.control": { light: "neutral.500", dark: "brand.500" },
  "border.control-hover": { light: "neutral.600", dark: "brand.400" },
  "border.strong": { light: "brand.950", dark: "neutral.50" },

  "action.primary.bg": { light: "brand.800", dark: "accent.400" },
  "action.primary.bg-hover": { light: "brand.900", dark: "accent.300" },
  "action.primary.fg": { light: "white", dark: "brand.950" },
  "action.secondary.bg": { light: "white", dark: "brand.900" },
  "action.secondary.bg-hover": { light: "neutral.100", dark: "brand.800" },
  "action.secondary.fg": { light: "brand.950", dark: "neutral.50" },
  "action.ghost.bg-hover": { light: "neutral.100", dark: "brand.800" },
  "action.danger.bg": { light: "danger.600", dark: "danger.600" },
  "action.danger.bg-hover": { light: "danger.700", dark: "danger.700" },
  "action.danger.fg": { light: "white", dark: "white" },
  "action.accent.bg": { light: "accent.400", dark: "accent.400" },
  "action.accent.bg-hover": { light: "accent.300", dark: "accent.300" },
  "action.accent.fg": { light: "brand.950", dark: "brand.950" },
  "action.disabled.bg": { light: "neutral.100", dark: "brand.800" },

  "control.checked": { light: "brand.800", dark: "accent.400" },
  "control.check-fg": { light: "white", dark: "brand.950" },
  "control.track": { light: "neutral.300", dark: "brand.700" },
  "control.thumb": { light: "white", dark: "neutral.50" },

  "focus.ring": { light: "brand.950", dark: "accent.400" },
  "focus.halo": { light: "accent.300", dark: "brand.700" },

  "selection.bg": { light: "accent.200", dark: "accent.400" },
  "selection.fg": { light: "brand.950", dark: "brand.950" },
  "highlight.bg": { light: "accent.200", dark: "accent.400" },
  "highlight.fg": { light: "brand.950", dark: "brand.950" },
  "link.underline": { light: "accent.600", dark: "accent.400" },

  "progress.track": { light: "neutral.200", dark: "brand.800" },
  "progress.fill": { light: "brand.800", dark: "accent.400" },
  "progress.tip": { light: "accent.400", dark: "accent.300" },

  "overlay.scrim": { light: "brand.950/0.5", dark: "black/0.6" },
  "skeleton.bg": { light: "neutral.100", dark: "brand.800" },
  "shadow.color": { light: "brand.950", dark: "black" },

  "feedback.success.text": { light: "success.700", dark: "success.300" },
  "feedback.success.bg": { light: "success.50", dark: "success.950" },
  "feedback.success.border": { light: "success.200", dark: "success.800" },
  "feedback.warning.text": { light: "warning.800", dark: "warning.300" },
  "feedback.warning.bg": { light: "warning.50", dark: "warning.950" },
  "feedback.warning.border": { light: "warning.200", dark: "warning.800" },
  "feedback.danger.text": { light: "danger.700", dark: "danger.300" },
  "feedback.danger.bg": { light: "danger.50", dark: "danger.950" },
  "feedback.danger.border": { light: "danger.200", dark: "danger.800" },
  "feedback.info.text": { light: "info.700", dark: "info.300" },
  "feedback.info.bg": { light: "info.50", dark: "info.950" },
  "feedback.info.border": { light: "info.200", dark: "info.800" },

  "brand.casca": { light: "brand.800", dark: "brand.800" },
  "brand.polpa": { light: "accent.400", dark: "accent.400" },
  "brand.peel": { light: "brand.800", dark: "neutral.50" },
} as const satisfies Record<string, RoleRecipe>;

export type Role = keyof typeof ROLES;
export const ROLE_NAMES = Object.keys(ROLES) as Role[];

/** Papéis que nenhum tema pode mudar: status e o anel de foco. */
export const LOCKED_ROLES: readonly Role[] = ROLE_NAMES.filter(
  (r) => r.startsWith("feedback.") || r.startsWith("action.danger."),
);

export type PairKind = "text" | "non-text";

export interface ContrastPair {
  fg: Role;
  bg: Role;
  min: number;
  kind: PairKind;
  /** O que o par representa, para o relatório. */
  label: string;
}

const pair = (fg: Role, bg: Role, kind: PairKind, label: string): ContrastPair => ({
  fg, bg, kind, label, min: kind === "text" ? 4.5 : 3,
});

/**
 * Pares que todo tema precisa passar, nos dois modos (WCAG 1.4.3 e 1.4.11).
 * A ordem importa: quando um par é corrigido, os seguintes já veem a cor nova.
 */
export const CONTRAST_PAIRS: readonly ContrastPair[] = [
  pair("text.primary", "bg.page", "text", "Texto principal sobre a página"),
  pair("text.primary", "surface.default", "text", "Texto principal sobre superfície"),
  pair("text.secondary", "bg.page", "text", "Texto secundário sobre a página"),
  pair("text.secondary", "surface.default", "text", "Texto secundário sobre superfície"),
  pair("text.muted", "bg.page", "text", "Texto discreto sobre a página"),
  pair("text.muted", "surface.default", "text", "Texto discreto sobre superfície"),
  pair("text.link", "surface.default", "text", "Link sobre superfície"),
  pair("text.inverse", "surface.inverse", "text", "Texto sobre superfície invertida"),
  pair("border.control", "surface.default", "non-text", "Borda de campo sobre superfície"),
  pair("action.primary.bg", "bg.page", "non-text", "Botão primário contra a página"),
  pair("action.primary.fg", "action.primary.bg", "text", "Texto do botão primário"),
  pair("action.primary.fg", "action.primary.bg-hover", "text", "Texto do botão primário em hover"),
  pair("action.secondary.fg", "action.secondary.bg", "text", "Texto do botão secundário"),
  pair("action.accent.fg", "action.accent.bg", "text", "Texto sobre destaque"),
  pair("action.danger.fg", "action.danger.bg", "text", "Texto do botão destrutivo"),
  pair("control.checked", "surface.default", "non-text", "Controle marcado sobre superfície"),
  pair("control.check-fg", "control.checked", "non-text", "Marca do checkbox"),
  pair("selection.fg", "selection.bg", "text", "Texto selecionado"),
  pair("highlight.fg", "highlight.bg", "text", "Texto destacado"),
  pair("focus.ring", "surface.default", "non-text", "Anel de foco sobre superfície"),
  pair("focus.ring", "bg.page", "non-text", "Anel de foco sobre a página"),
  pair("feedback.success.text", "feedback.success.bg", "text", "Sucesso: texto sobre fundo"),
  pair("feedback.warning.text", "feedback.warning.bg", "text", "Atenção: texto sobre fundo"),
  pair("feedback.danger.text", "feedback.danger.bg", "text", "Erro: texto sobre fundo"),
  pair("feedback.info.text", "feedback.info.bg", "text", "Informação: texto sobre fundo"),
  pair("feedback.success.text", "surface.default", "text", "Sucesso: texto sobre superfície"),
  pair("feedback.warning.text", "surface.default", "text", "Atenção: texto sobre superfície"),
  pair("feedback.danger.text", "surface.default", "text", "Erro: texto sobre superfície"),
  pair("feedback.info.text", "surface.default", "text", "Informação: texto sobre superfície"),
];
