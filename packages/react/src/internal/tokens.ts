import type { CSSProperties } from "react";

/** Steps of the space scale (--lm-space-*). */
export type Space = 0 | 0.5 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 16 | 20 | 24 | 32;

export function space(step: Space): string {
  return `var(--lm-space-${String(step).replace(".", "-")})`;
}

/** Inline style with custom properties; undefined values are dropped. */
export function vars(entries: Record<string, string | number | undefined>, style?: CSSProperties): CSSProperties {
  const out: Record<string, string | number> = {};
  for (const [key, value] of Object.entries(entries)) if (value !== undefined) out[key] = value;
  return { ...out, ...style } as CSSProperties;
}

export type Size = "sm" | "md" | "lg";
