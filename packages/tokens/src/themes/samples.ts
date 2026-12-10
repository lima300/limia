// Test themes: prove that components don't depend on LIMIA's colors.
// Each one pushes a different axis (cool hue, corners, maximum contrast).

import { createTheme, type ThemeSeeds } from "../create-theme.ts";

export const SAMPLE_SEEDS = {
  /** Cool hue, cool neutrals, round corners. */
  ocean: {
    name: "ocean",
    brand: "#2A5FAB",
    accent: "#F5A91F",
    neutral: "cool",
    radius: "round",
    density: "comfortable",
    fonts: { display: "Playfair Display", sans: "Inter" },
  },
  /** Square corners, compact density, pure neutrals, no accent. */
  graphite: {
    name: "graphite",
    brand: "#3D3D45",
    neutral: "pure",
    radius: "sharp",
    density: "compact",
  },
  /** Maximum contrast: black and yellow, no in-between tones. */
  contrast: {
    name: "contrast",
    brand: "oklch(20% 0 0)",
    accent: "#FFE500",
    neutral: "pure",
    radius: "sharp",
    overrides: {
      light: { "text.secondary": "#1A1A1A", "text.muted": "#2E2E2E", "border.control": "#000000" },
      dark: { "text.secondary": "#F2F2F2", "text.muted": "#DDDDDD", "border.control": "#FFFFFF" },
    },
  },
} satisfies Record<string, ThemeSeeds>;

export const sampleThemes = Object.values(SAMPLE_SEEDS).map((seeds) => createTheme(seeds));
