import {
  createTheme,
  type DensityPreset,
  LIMIA_FONTS,
  NEUTRALS,
  parseColor,
  type RadiusPreset,
  SAMPLE_SEEDS,
  type Theme,
  themeDeclarations,
  type ThemeSeeds,
} from "@limia-ds/tokens";

export type Neutral = keyof typeof NEUTRALS;

/** What the theme builder edits: the createTheme seeds, as form values. */
export interface ThemeDraft {
  name: string;
  brand: string;
  /** Empty: the accent comes from the brand. */
  accent: string;
  neutral: Neutral;
  radius: RadiusPreset;
  density: DensityPreset;
  display: FontChoice;
  sans: FontChoice;
}

/**
 * Only fonts the preview can show: LIMIA's own, which the playground loads,
 * and the system's. A font the page does not load would fall back silently.
 */
export const FONTS = {
  fraunces: { label: "Fraunces (LIMIA)", stack: LIMIA_FONTS.display },
  atkinson: { label: "Atkinson Hyperlegible Next (LIMIA)", stack: LIMIA_FONTS.sans },
  serif: { label: "System serif", stack: '"Iowan Old Style", Georgia, serif' },
  sans: { label: "System sans", stack: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif' },
} as const;

export type FontChoice = keyof typeof FONTS;

export const NAME_RE = /^[a-z][a-z0-9-]*$/;

export const DEFAULT_DRAFT: ThemeDraft = {
  name: "my-theme",
  brand: SAMPLE_SEEDS.ocean.brand,
  accent: SAMPLE_SEEDS.ocean.accent,
  neutral: "cool",
  radius: "round",
  density: "default",
  display: "fraunces",
  sans: "atkinson",
};

/** The sample themes from @limia-ds/tokens, as starting points. */
export const STARTERS: Record<string, ThemeDraft> = {
  ocean: { ...DEFAULT_DRAFT, brand: SAMPLE_SEEDS.ocean.brand, accent: SAMPLE_SEEDS.ocean.accent, neutral: "cool", radius: "round", density: "comfortable" },
  graphite: { ...DEFAULT_DRAFT, brand: SAMPLE_SEEDS.graphite.brand, accent: "", neutral: "pure", radius: "sharp", density: "compact", display: "sans" },
  forest: { ...DEFAULT_DRAFT, brand: "#2F6B3A", accent: "#E07A3F", neutral: "warm", radius: "default", density: "default", display: "serif" },
};

export function toSeeds(draft: ThemeDraft): ThemeSeeds {
  return {
    name: draft.name,
    brand: draft.brand.trim(),
    ...(draft.accent.trim() ? { accent: draft.accent.trim() } : {}),
    neutral: draft.neutral,
    radius: draft.radius,
    density: draft.density,
    fonts: { display: FONTS[draft.display].stack, sans: FONTS[draft.sans].stack },
  };
}

export type FieldErrors = Partial<Record<"name" | "brand" | "accent", string>>;

export type Built = { ok: true; theme: Theme } | { ok: false; errors: FieldErrors; message?: string };

function colorError(value: string): string | undefined {
  try {
    parseColor(value.trim());
    return undefined;
  } catch {
    return "Use a HEX color (#2A5FAB) or oklch(55% 0.13 255).";
  }
}

/** Runs createTheme on the draft, or says which field to fix. */
export function buildTheme(draft: ThemeDraft): Built {
  const errors: FieldErrors = {};
  if (!NAME_RE.test(draft.name)) errors.name = "Lowercase letters, numbers and hyphens, starting with a letter.";
  else if (draft.name === "light" || draft.name === "dark") errors.name = `"${draft.name}" is the LIMIA theme's name.`;
  const brand = colorError(draft.brand);
  if (brand) errors.brand = brand;
  const accent = draft.accent.trim() ? colorError(draft.accent) : undefined;
  if (accent) errors.accent = accent;
  if (Object.keys(errors).length) return { ok: false, errors };
  try {
    return { ok: true, theme: createTheme(toSeeds(draft)) };
  } catch (error) {
    return { ok: false, errors: {}, message: error instanceof Error ? error.message : String(error) };
  }
}

/** The colors as a color input wants them (#rrggbb), or null for oklch() and other forms. */
export function asHex(value: string): string | null {
  const v = value.trim();
  if (/^#[0-9a-f]{6}$/i.test(v)) return v.toLowerCase();
  if (/^#[0-9a-f]{3}$/i.test(v)) return `#${[...v.slice(1)].map((c) => c + c).join("")}`.toLowerCase();
  return null;
}

/** The theme as JSON: the seeds for createTheme, and every CSS variable it sets in each mode. */
export function themeJson(draft: ThemeDraft, theme: Theme): string {
  const { fonts, ...rest } = toSeeds(draft);
  return `${JSON.stringify(
    {
      seeds: { ...rest, fonts },
      tokens: { light: themeDeclarations(theme, "light"), dark: themeDeclarations(theme, "dark") },
      adjustments: theme.adjustments,
    },
    null,
    2,
  )}\n`;
}

const KEY = "limia-playground-theme";

/** The draft and whether it is on, kept in this browser like the history. */
export interface SavedTheme {
  enabled: boolean;
  draft: ThemeDraft;
}

export function loadTheme(): SavedTheme {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? "null") as Partial<SavedTheme> | null;
    if (raw && typeof raw === "object" && raw.draft && typeof raw.draft === "object") {
      const draft = { ...DEFAULT_DRAFT, ...raw.draft };
      if (!(draft.display in FONTS)) draft.display = DEFAULT_DRAFT.display;
      if (!(draft.sans in FONTS)) draft.sans = DEFAULT_DRAFT.sans;
      return { enabled: raw.enabled === true, draft };
    }
  } catch {
    // Unreadable storage: start from the default.
  }
  return { enabled: false, draft: DEFAULT_DRAFT };
}

export function saveTheme(saved: SavedTheme): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(saved));
  } catch {
    // Storage full or blocked: the theme still works for this visit.
  }
}
