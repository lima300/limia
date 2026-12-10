import { createTheme } from "../create-theme.ts";
import { LIMIA_RAMPS } from "../ramps.ts";

/**
 * The default theme. Built with the same function as any custom theme, in
 * strict mode: if a change breaks contrast, the build fails instead of adjusting.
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
