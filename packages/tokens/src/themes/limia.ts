import { createTheme } from "../create-theme.ts";
import { LIMIA_RAMPS } from "../ramps.ts";

/**
 * O tema padrão. Definido com a mesma função que qualquer tema personalizado,
 * em modo estrito: se uma mudança quebrar o contraste, o build falha em vez de ajustar.
 */
export const limiaTheme = createTheme(
  {
    name: "limia",
    brand: LIMIA_RAMPS.casca,
    accent: LIMIA_RAMPS.lime,
    neutral: LIMIA_RAMPS.lioz,
    radius: "default",
    density: "default",
    rampNames: { brand: "casca", accent: "lime", neutral: "lioz" },
    extraRamps: { atlantico: LIMIA_RAMPS.atlantico },
  },
  { strict: true },
);
