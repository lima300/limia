// Escalas que um tema pode trocar: raios, altura dos controles (densidade),
// famílias tipográficas e elevação.

export type RadiusPreset = "sharp" | "default" | "round";
export type DensityPreset = "compact" | "default" | "comfortable";

export const RADIUS: Record<RadiusPreset, Record<"sm" | "md" | "lg" | "xl", string>> = {
  sharp: { sm: "0.125rem", md: "0.25rem", lg: "0.375rem", xl: "0.5rem" },
  default: { sm: "0.25rem", md: "0.5rem", lg: "0.75rem", xl: "1.25rem" },
  round: { sm: "0.375rem", md: "0.75rem", lg: "1rem", xl: "1.75rem" },
};

/** Altura dos controles por tamanho (sm, md, lg). */
export const CONTROL_SIZE: Record<DensityPreset, Record<"sm" | "md" | "lg", string>> = {
  compact: { sm: "1.75rem", md: "2rem", lg: "2.5rem" },
  default: { sm: "2rem", md: "2.5rem", lg: "3rem" },
  comfortable: { sm: "2.25rem", md: "2.75rem", lg: "3.25rem" },
};

/** Nenhuma densidade deixa um alvo abaixo de 24px (WCAG 2.5.8). Valor em rem, base 16px. */
export const MIN_TARGET_REM = 1.5;

export interface FontFamilies {
  display: string;
  sans: string;
  mono: string;
}

/** Famílias da LIMIA, com os fallbacks de métricas ajustadas gerados pelo pacote de fontes. */
export const LIMIA_FONTS: FontFamilies = {
  display: '"Fraunces", "Fraunces Fallback", "Iowan Old Style", Georgia, serif',
  sans: '"Atkinson Hyperlegible Next", "Atkinson Hyperlegible Next Fallback", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
  mono: '"Atkinson Hyperlegible Mono", "Atkinson Hyperlegible Mono Fallback", ui-monospace, "SF Mono", Menlo, monospace',
};

const GENERIC: Record<keyof FontFamilies, string> = {
  display: "Georgia, serif",
  sans: "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif",
  mono: "ui-monospace, \"SF Mono\", Menlo, monospace",
};

/** "Inter" → "\"Inter\", system-ui, ...". Uma pilha completa (com vírgula) passa sem mudança. */
export function fontStack(kind: keyof FontFamilies, family: string): string {
  if (family.includes(",")) return family;
  return `"${family.replace(/"/g, "")}", ${GENERIC[kind]}`;
}

/**
 * Elevação: sombras no tom da marca no claro e pretas no escuro, com opacidade
 * maior. A cor vem de --lm-color-shadow-color, então cada tema ajusta o tom.
 */
const shadow = (layers: [string, number][]) =>
  layers
    .map(([geom, pct]) => `${geom} color-mix(in srgb, var(--lm-color-shadow-color) ${pct}%, transparent)`)
    .join(", ");

export const ELEVATION = {
  light: {
    "1": shadow([["0 1px 2px", 6], ["0 1px 3px", 8]]),
    "2": shadow([["0 4px 12px", 10], ["0 2px 4px", 6]]),
    "3": shadow([["0 16px 40px", 16], ["0 4px 12px", 8]]),
  },
  dark: {
    "1": shadow([["0 1px 2px", 12], ["0 1px 3px", 16]]),
    "2": shadow([["0 4px 12px", 20], ["0 2px 4px", 12]]),
    "3": shadow([["0 16px 40px", 32], ["0 4px 12px", 16]]),
  },
} as const;
