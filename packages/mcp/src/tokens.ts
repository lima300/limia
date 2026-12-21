import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { colorValue, limiaTheme, ROLE_NAMES, roleVar } from "@limia-ds/tokens";

export const TOKEN_GROUPS = ["color", "space", "radius", "typography", "motion", "elevation", "layout"] as const;
export type TokenGroup = (typeof TOKEN_GROUPS)[number];

export interface TokenEntry {
  /** The CSS custom property, such as --lm-space-4. */
  name: string;
  /** The value in the light theme, or the only value when it does not change. */
  value: string;
  /** The value in the dark theme, for colors. */
  dark?: string;
}

const PREFIXES: Record<Exclude<TokenGroup, "color">, string[]> = {
  space: ["space-"],
  radius: ["radius-"],
  typography: ["typography-", "font-"],
  motion: ["duration-", "ease-", "motion-"],
  elevation: ["elevation-"],
  layout: ["layer-", "container-", "breakpoint-", "size-", "border-", "focus-"],
};

let flat: Record<string, string | number> | undefined;
function flatTokens(): Record<string, string | number> {
  flat ??= JSON.parse(readFileSync(fileURLToPath(import.meta.resolve("@limia-ds/tokens/json")), "utf8")) as Record<string, string | number>;
  return flat;
}

/**
 * The tokens a screen or a custom style may use. Colors are the semantic roles
 * only, with their light and dark values: the primitive ramps (casca-800,
 * lime-400) are left out on purpose, since using them breaks themes.
 */
export function tokensOf(group: TokenGroup): TokenEntry[] {
  if (group === "color") {
    return ROLE_NAMES.map((role) => ({
      name: roleVar(role),
      value: colorValue(limiaTheme.colors.light[role]),
      dark: colorValue(limiaTheme.colors.dark[role]),
    }));
  }
  return Object.entries(flatTokens())
    .filter(([key]) => PREFIXES[group].some((p) => key.startsWith(`lm-${p}`)))
    .map(([key, value]) => ({ name: `--${key}`, value: String(value) }));
}
