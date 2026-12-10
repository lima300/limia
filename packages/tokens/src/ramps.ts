// Rampas de cor: 11 degraus em OKLCH, de 50 (mais claro) a 950 (mais escuro).
// As rampas da LIMIA vêm de scripts/palette.mjs (fase 1) e continuam valendo.

import { formatOklch, oklchToHex, parseColor } from "./color.ts";

export const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const;
export type Step = (typeof STEPS)[number];

/** Uma rampa descrita por matiz e pelas curvas de luminosidade e croma. */
export interface RampSpec {
  h: number;
  L: readonly number[];
  C: readonly number[];
}

export interface Swatch {
  hex: string;
  oklch: string;
}

export type Ramp = Record<Step, Swatch>;

export const LIMIA_RAMPS = {
  lime: {
    h: 122,
    L: [0.975, 0.955, 0.925, 0.895, 0.86, 0.78, 0.66, 0.55, 0.44, 0.34, 0.26],
    C: [0.04, 0.07, 0.12, 0.165, 0.19, 0.185, 0.16, 0.13, 0.105, 0.08, 0.06],
  },
  casca: {
    h: 158,
    L: [0.97, 0.93, 0.87, 0.78, 0.67, 0.56, 0.47, 0.39, 0.32, 0.25, 0.19],
    C: [0.012, 0.022, 0.035, 0.05, 0.06, 0.064, 0.06, 0.055, 0.048, 0.04, 0.03],
  },
  lioz: {
    h: 80,
    L: [0.985, 0.965, 0.93, 0.87, 0.78, 0.66, 0.55, 0.45, 0.36, 0.27, 0.2],
    C: [0.005, 0.008, 0.011, 0.012, 0.012, 0.011, 0.01, 0.009, 0.008, 0.007, 0.006],
  },
  atlantico: {
    h: 258,
    L: [0.97, 0.93, 0.87, 0.78, 0.68, 0.58, 0.49, 0.41, 0.34, 0.27, 0.21],
    C: [0.015, 0.03, 0.055, 0.085, 0.11, 0.13, 0.135, 0.12, 0.1, 0.08, 0.06],
  },
  success: {
    h: 165,
    L: [0.97, 0.93, 0.87, 0.79, 0.7, 0.61, 0.52, 0.44, 0.36, 0.29, 0.22],
    C: [0.025, 0.05, 0.085, 0.12, 0.14, 0.135, 0.12, 0.1, 0.085, 0.07, 0.05],
  },
  warning: {
    h: 75,
    L: [0.975, 0.945, 0.9, 0.85, 0.79, 0.7, 0.6, 0.5, 0.41, 0.32, 0.25],
    C: [0.03, 0.06, 0.1, 0.14, 0.16, 0.155, 0.135, 0.115, 0.095, 0.075, 0.055],
  },
  danger: {
    h: 27,
    L: [0.97, 0.935, 0.88, 0.8, 0.7, 0.61, 0.53, 0.45, 0.37, 0.29, 0.22],
    C: [0.02, 0.04, 0.075, 0.12, 0.17, 0.2, 0.2, 0.175, 0.145, 0.11, 0.08],
  },
  info: {
    h: 238,
    L: [0.97, 0.93, 0.87, 0.79, 0.7, 0.61, 0.52, 0.44, 0.36, 0.29, 0.22],
    C: [0.02, 0.04, 0.07, 0.1, 0.12, 0.13, 0.125, 0.11, 0.09, 0.07, 0.05],
  },
} as const satisfies Record<string, RampSpec>;

/** Rampas de status: iguais em todos os temas (a marca nunca comunica status). */
export const FEEDBACK_RAMPS = {
  success: LIMIA_RAMPS.success,
  warning: LIMIA_RAMPS.warning,
  danger: LIMIA_RAMPS.danger,
  info: LIMIA_RAMPS.info,
} as const;

export function buildRamp(spec: RampSpec): Ramp {
  const out = {} as Ramp;
  STEPS.forEach((step, i) => {
    const l = spec.L[i] ?? 0;
    const { hex, c } = oklchToHex({ l, c: spec.C[i] ?? 0, h: spec.h });
    out[step] = { hex, oklch: formatOklch({ l, c, h: spec.h }) };
  });
  return out;
}

/** Formato do croma de uma rampa de referência, normalizado pelo pico. */
const shape = (C: readonly number[]) => {
  const peak = Math.max(...C);
  return C.map((c) => c / peak);
};

/**
 * Gera uma rampa a partir de uma cor-semente.
 * A semente define o matiz e a intensidade (croma); a luminosidade de cada
 * degrau vem da curva da rampa de referência, para que todo tema tenha o mesmo
 * ritmo visual da LIMIA.
 */
export function rampFromSeed(seed: string, reference: RampSpec): RampSpec {
  const { c, h } = parseColor(seed);
  const s = shape(reference.C);
  return { h, L: reference.L, C: s.map((k) => k * c) };
}

/** Neutros: quentes (pedra), frios ou puros (cinza sem matiz). */
export const NEUTRALS = {
  warm: LIMIA_RAMPS.lioz,
  cool: { h: 255, L: LIMIA_RAMPS.lioz.L, C: [0.005, 0.008, 0.011, 0.013, 0.014, 0.014, 0.013, 0.012, 0.011, 0.01, 0.009] },
  pure: { h: 0, L: LIMIA_RAMPS.lioz.L, C: Array(11).fill(0) as number[] },
} as const satisfies Record<string, RampSpec>;
