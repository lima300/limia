// Temas de teste: provam que os componentes não dependem das cores da LIMIA.
// Cada um força um eixo diferente (matiz frio, cantos, contraste máximo).

import { createTheme, type ThemeSeeds } from "../create-theme.ts";

export const SAMPLE_SEEDS = {
  /** Matiz frio, neutros frios, cantos arredondados. */
  oceano: {
    name: "oceano",
    brand: "#2A5FAB",
    accent: "#F5A91F",
    neutral: "cool",
    radius: "round",
    density: "comfortable",
    fonts: { display: "Playfair Display", sans: "Inter" },
  },
  /** Cantos retos, densidade compacta, neutros puros, sem accent. */
  grafite: {
    name: "grafite",
    brand: "#3D3D45",
    neutral: "pure",
    radius: "sharp",
    density: "compact",
  },
  /** Contraste máximo: preto e amarelo, sem tons intermediários. */
  contraste: {
    name: "contraste",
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
