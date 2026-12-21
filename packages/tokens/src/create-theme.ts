// createTheme: from a few seeds to a complete light and dark theme, with
// contrast checked. Runs at build time (static CSS) and in the browser
// (the Playground theme builder). No dependencies.

import { contrast, luminance, oklchToHex, parseColor } from "./color.ts";
import {
  buildRamp, FEEDBACK_RAMPS, LIMIA_RAMPS, NEUTRALS, rampFromSeed, STEPS,
  type Ramp, type RampSpec, type Step,
} from "./ramps.ts";
import {
  CONTRAST_PAIRS, LOCKED_ROLES, ROLE_NAMES, ROLES,
  type ContrastPair, type RampKey, type Role,
} from "./roles.ts";
import {
  CONTROL_SIZE, ELEVATION, fontStack, LIMIA_FONTS, MIN_TARGET_REM, RADIUS,
  type DensityPreset, type FontFamilies, type RadiusPreset,
} from "./scales.ts";

export type Mode = "light" | "dark";
export const MODES: readonly Mode[] = ["light", "dark"];

export interface ThemeSeeds {
  /** Theme name: becomes [data-theme="name"] and [data-theme="name-dark"]. */
  name: string;
  /** Main color (HEX or oklch()) or a full ramp. */
  brand: string | RampSpec;
  /** Color of the expressive moment. Derived from brand when omitted. */
  accent?: string | RampSpec;
  neutral?: keyof typeof NEUTRALS | RampSpec;
  radius?: RadiusPreset;
  density?: DensityPreset;
  fonts?: Partial<FontFamilies>;
  /** Level 2: override roles ("action.primary.bg": "#123456" or "accent.500"). */
  overrides?: Partial<Record<Mode, Partial<Record<Role, string>>>>;
  /** Ramp names in the primitive variables (LIMIA uses casca, lime, lioz). */
  rampNames?: Partial<Record<"brand" | "accent" | "neutral", string>>;
  /** Extra ramps, as primitives only, with no semantic role. */
  extraRamps?: Record<string, RampSpec>;
}

export interface CreateThemeOptions {
  /** Fail instead of adjusting colors that don't pass contrast. */
  strict?: boolean;
}

export interface ResolvedColor {
  hex: string;
  /** Opacity from 0 to 1 (1 = opaque). */
  alpha: number;
  /** Source primitive ("casca-800"), or null when the color was adjusted or is a literal. */
  primitive: string | null;
}

export interface Adjustment {
  mode: Mode;
  role: Role;
  from: string;
  to: string;
  reason: string;
}

export interface PairResult extends ContrastPair {
  mode: Mode;
  fgHex: string;
  bgHex: string;
  ratio: number;
  pass: boolean;
}

export interface Theme {
  name: string;
  /** Primitive ramps by variable name (casca, lime, ... or brand, accent, ...). */
  ramps: Record<string, Ramp>;
  colors: Record<Mode, Record<Role, ResolvedColor>>;
  radius: Record<"sm" | "md" | "lg" | "xl", string>;
  controlSize: Record<"sm" | "md" | "lg", string>;
  fonts: FontFamilies;
  /** Colors changed to pass contrast. Empty when the seeds already pass. */
  adjustments: Adjustment[];
  report: PairResult[];
  /** CSS selector for each mode. */
  selectors: Record<Mode, string>;
  /** The theme's CSS, inside @layer limia.theme. */
  toCSS(): string;
}

export class ThemeContrastError extends Error {
  readonly failures: PairResult[];
  constructor(name: string, failures: PairResult[]) {
    const lines = failures.map(
      (f) => `  ${f.mode}: ${f.label} (${f.fg} on ${f.bg}) = ${f.ratio.toFixed(2)}:1, minimum ${f.min}:1`,
    );
    super(`Theme "${name}" fails contrast:\n${lines.join("\n")}`);
    this.name = "ThemeContrastError";
    this.failures = failures;
  }
}

const NAME_RE = /^[a-z][a-z0-9-]*$/;
const REF_RE = /^(brand|accent|neutral|success|warning|danger|info)\.(\d+)$/;

function toSpec(value: string | RampSpec, reference: RampSpec): RampSpec {
  return typeof value === "string" ? rampFromSeed(value, reference) : value;
}

/** Moves a color's lightness away from `against` until it reaches `min`. */
function push(hex: string, against: string, min: number): string | null {
  const start = parseColor(hex);
  const lighter = luminance(hex) >= luminance(against);
  for (let l = start.l; l >= 0 && l <= 1; l += lighter ? 0.005 : -0.005) {
    const next = oklchToHex({ ...start, l }).hex;
    if (contrast(next, against) >= min) return next;
  }
  return null;
}

export function createTheme(seeds: ThemeSeeds, options: CreateThemeOptions = {}): Theme {
  const { name } = seeds;
  if (!NAME_RE.test(name)) {
    throw new Error(`Invalid theme name: "${name}". Use lowercase letters, numbers and hyphens.`);
  }
  if (name === "light" || name === "dark") {
    throw new Error(`"${name}" is reserved for the LIMIA theme.`);
  }

  // 1. Ramps
  const brandSpec = toSpec(seeds.brand, LIMIA_RAMPS.casca);
  const accentSpec = seeds.accent
    ? toSpec(seeds.accent, LIMIA_RAMPS.lime)
    : typeof seeds.brand === "string" ? rampFromSeed(seeds.brand, LIMIA_RAMPS.lime) : brandSpec;
  const neutral = seeds.neutral ?? "warm";
  const neutralSpec = typeof neutral === "string" ? NEUTRALS[neutral] : neutral;

  const specs: Record<RampKey, RampSpec> = {
    brand: brandSpec, accent: accentSpec, neutral: neutralSpec, ...FEEDBACK_RAMPS,
  };
  const byKey = Object.fromEntries(
    Object.entries(specs).map(([k, s]) => [k, buildRamp(s)]),
  ) as Record<RampKey, Ramp>;

  const rampName = (key: RampKey): string =>
    (key === "brand" || key === "accent" || key === "neutral" ? seeds.rampNames?.[key] : undefined) ?? key;

  const ramps: Record<string, Ramp> = {};
  for (const key of Object.keys(byKey) as RampKey[]) ramps[rampName(key)] = byKey[key];
  for (const [extra, spec] of Object.entries(seeds.extraRamps ?? {})) ramps[extra] = buildRamp(spec);

  // 2. Roles
  const resolve = (ref: string): ResolvedColor => {
    const [base = "", alphaPart] = ref.split("/");
    const alpha = alphaPart === undefined ? 1 : Number(alphaPart);
    if (base === "white") return { hex: "#FFFFFF", alpha, primitive: "white" };
    if (base === "black") return { hex: "#000000", alpha, primitive: "black" };
    const m = REF_RE.exec(base);
    if (m) {
      const key = m[1] as RampKey;
      const step = Number(m[2]) as Step;
      if (!STEPS.includes(step)) throw new Error(`Unknown step: "${ref}".`);
      return { hex: byKey[key][step].hex, alpha, primitive: `${rampName(key)}-${step}` };
    }
    const { hex } = oklchToHex(parseColor(base));
    return { hex, alpha, primitive: null };
  };

  const colors = { light: {}, dark: {} } as Record<Mode, Record<Role, ResolvedColor>>;
  for (const mode of MODES) {
    for (const role of ROLE_NAMES) {
      const override = seeds.overrides?.[mode]?.[role];
      if (override !== undefined && LOCKED_ROLES.includes(role)) {
        throw new Error(`Role "${role}" is locked: status colors don't change with the theme.`);
      }
      colors[mode][role] = resolve(override ?? ROLES[role][mode]);
    }
  }

  // 3. Contrast: check, and outside strict mode, adjust lightness.
  const adjustments: Adjustment[] = [];
  const check = (): PairResult[] =>
    MODES.flatMap((mode) =>
      CONTRAST_PAIRS.map((p) => {
        const fgHex = colors[mode][p.fg].hex;
        const bgHex = colors[mode][p.bg].hex;
        const ratio = contrast(fgHex, bgHex);
        return { ...p, mode, fgHex, bgHex, ratio, pass: ratio >= p.min };
      }),
    );

  if (!options.strict) {
    for (const mode of MODES) {
      for (const p of CONTRAST_PAIRS) {
        const fg = colors[mode][p.fg];
        const bg = colors[mode][p.bg];
        if (contrast(fg.hex, bg.hex) >= p.min) continue;
        // Adjust the foreground; if it is locked or has nowhere to go, adjust the background.
        const tryRole = (role: Role, against: string): boolean => {
          if (LOCKED_ROLES.includes(role)) return false;
          const current = colors[mode][role];
          const next = push(current.hex, against, p.min);
          if (!next) return false;
          adjustments.push({
            mode, role, from: current.hex, to: next,
            reason: `${p.label}: ${contrast(current.hex, against).toFixed(2)}:1 → ${contrast(next, against).toFixed(2)}:1 (minimum ${p.min}:1)`,
          });
          colors[mode][role] = { hex: next, alpha: current.alpha, primitive: null };
          return true;
        };
        if (!tryRole(p.fg, bg.hex)) tryRole(p.bg, fg.hex);
      }
    }
  }

  const report = check();
  const failures = report.filter((r) => !r.pass);
  if (failures.length) throw new ThemeContrastError(name, failures);

  // 4. Scales
  const radius = RADIUS[seeds.radius ?? "default"];
  const controlSize = CONTROL_SIZE[seeds.density ?? "default"];
  for (const [size, value] of Object.entries(controlSize)) {
    if (parseFloat(value) < MIN_TARGET_REM) {
      throw new Error(`Control ${size} is ${value}: the minimum is ${MIN_TARGET_REM}rem (24px).`);
    }
  }
  const fonts: FontFamilies = {
    display: seeds.fonts?.display ? fontStack("display", seeds.fonts.display) : LIMIA_FONTS.display,
    sans: seeds.fonts?.sans ? fontStack("sans", seeds.fonts.sans) : LIMIA_FONTS.sans,
    mono: seeds.fonts?.mono ? fontStack("mono", seeds.fonts.mono) : LIMIA_FONTS.mono,
  };

  const selectors: Record<Mode, string> = {
    light: `[data-theme="${name}"]`,
    dark: `[data-theme="${name}-dark"]`,
  };

  const theme: Theme = {
    name, ramps, colors, radius, controlSize, fonts, adjustments, report, selectors,
    toCSS: () => themeToCSS(theme),
  };
  return theme;
}

/** Box surface="inverse" renders this attribute; its scope takes the opposite mode. */
export const INVERSE_SURFACE = '[data-surface="inverse"]';

/** "action.primary.bg-hover" → "--lm-color-action-primary-bg-hover" */
export const roleVar = (role: Role) => `--lm-color-${role.replace(/\./g, "-")}`;

export function colorValue(c: ResolvedColor): string {
  if (c.alpha >= 1) return c.hex;
  const n = c.hex.slice(1);
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16));
  return `rgb(${r} ${g} ${b} / ${c.alpha})`;
}

/** Declarations for one theme mode (no selector), used in the CSS and in the theme builder. */
export function themeDeclarations(theme: Theme, mode: Mode): Record<string, string> {
  const out: Record<string, string> = {};
  for (const role of ROLE_NAMES) out[roleVar(role)] = colorValue(theme.colors[mode][role]);
  for (const [level, value] of Object.entries(ELEVATION[mode])) out[`--lm-elevation-${level}`] = value;
  for (const [k, v] of Object.entries(theme.radius)) out[`--lm-radius-${k}`] = v;
  for (const [k, v] of Object.entries(theme.controlSize)) out[`--lm-size-control-${k}`] = v;
  out["--lm-font-family-display"] = theme.fonts.display;
  out["--lm-font-family-sans"] = theme.fonts.sans;
  out["--lm-font-family-mono"] = theme.fonts.mono;
  return out;
}

function themeToCSS(theme: Theme): string {
  const block = (mode: Mode) => {
    const decl = Object.entries(themeDeclarations(theme, mode))
      .map(([k, v]) => `    ${k}: ${v};`)
      .join("\n");
    return `  ${theme.selectors[mode]} {\n    color-scheme: ${mode};\n${decl}\n  }`;
  };
  // An inverse surface inside the theme takes the other mode's colors.
  const inverse = (mode: Mode) => {
    const other: Mode = mode === "light" ? "dark" : "light";
    const decl = Object.entries(themeDeclarations(theme, other))
      .filter(([k]) => k.startsWith("--lm-color-") || k.startsWith("--lm-elevation-"))
      .map(([k, v]) => `    ${k}: ${v};`)
      .join("\n");
    return `  ${theme.selectors[mode]} ${INVERSE_SURFACE} {\n    color-scheme: ${other};\n${decl}\n  }`;
  };
  const notes = theme.adjustments.length
    ? `\n * Contrast adjustments:\n${theme.adjustments.map((a) => ` *   ${a.mode} ${a.role}: ${a.from} → ${a.to}`).join("\n")}`
    : "";
  return `/* Theme "${theme.name}", generated by createTheme (@limia-ds/tokens).${notes}\n */\n@layer limia.theme {\n${block("light")}\n\n${block("dark")}\n\n${inverse("light")}\n\n${inverse("dark")}\n}\n`;
}

