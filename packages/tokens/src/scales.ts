// Scales a theme can change: radii, control height (density),
// font families and elevation.

export type RadiusPreset = "sharp" | "default" | "round";
export type DensityPreset = "compact" | "default" | "comfortable";

export const RADIUS: Record<RadiusPreset, Record<"sm" | "md" | "lg" | "xl", string>> = {
  sharp: { sm: "0.125rem", md: "0.25rem", lg: "0.375rem", xl: "0.5rem" },
  default: { sm: "0.25rem", md: "0.5rem", lg: "0.75rem", xl: "1.25rem" },
  round: { sm: "0.375rem", md: "0.75rem", lg: "1rem", xl: "1.75rem" },
};

/** Control height per size (sm, md, lg). */
export const CONTROL_SIZE: Record<DensityPreset, Record<"sm" | "md" | "lg", string>> = {
  compact: { sm: "1.75rem", md: "2rem", lg: "2.5rem" },
  default: { sm: "2rem", md: "2.5rem", lg: "3rem" },
  comfortable: { sm: "2.25rem", md: "2.75rem", lg: "3.25rem" },
};

/** No density makes a target smaller than 24px (WCAG 2.5.8). In rem, 16px base. */
export const MIN_TARGET_REM = 1.5;

export interface FontFamilies {
  display: string;
  sans: string;
  mono: string;
}

/**
 * LIMIA font families, with the metric-adjusted fallbacks from @limia-ds/fonts:
 * one per platform (Apple and Windows, Linux, Android), in that order.
 */
export const LIMIA_FONTS: FontFamilies = {
  display: '"Fraunces", "Fraunces Fallback", "Fraunces Fallback Times", "Fraunces Fallback Noto", "Iowan Old Style", Georgia, serif',
  sans: '"Atkinson Hyperlegible Next", "Atkinson Hyperlegible Next Fallback", "Atkinson Hyperlegible Next Fallback Roboto", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
  mono: '"Atkinson Hyperlegible Mono", "Atkinson Hyperlegible Mono Fallback", "Atkinson Hyperlegible Mono Fallback Roboto", ui-monospace, "SF Mono", Menlo, monospace',
};

const GENERIC: Record<keyof FontFamilies, string> = {
  display: "Georgia, serif",
  sans: "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif",
  mono: "ui-monospace, \"SF Mono\", Menlo, monospace",
};

/** "Inter" → "\"Inter\", system-ui, ...". A full stack (with commas) is kept as is. */
export function fontStack(kind: keyof FontFamilies, family: string): string {
  if (family.includes(",")) return family;
  return `"${family.replace(/"/g, "")}", ${GENERIC[kind]}`;
}

/**
 * Elevation: brand-tinted shadows in light mode, black with more opacity in
 * dark mode. The color comes from --lm-color-shadow-color, so each theme sets the tint.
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
