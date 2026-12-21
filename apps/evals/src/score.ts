import type { ComponentName, UiScreen } from "@limia-ds/ai";
import { walk } from "@limia-ds/ai";

/**
 * Tokens only, measured on the rendered HTML: every class is a LIMIA class
 * (lm-…, or the lucide icons the components draw themselves), and every
 * inline style sets a custom property to a token or to a plain value from
 * the catalog. A color, a length in pixels or a style
 * property set directly would show that something escaped the system.
 */
export function tokensOnly(html: string): string[] {
  const problems: string[] = [];
  for (const [, classes] of html.matchAll(/\sclass="([^"]*)"/g)) {
    for (const name of (classes ?? "").split(/\s+/).filter(Boolean)) {
      if (!SYSTEM_CLASS.test(name)) problems.push(`class "${name}" is not a LIMIA class`);
    }
  }
  for (const [, style] of html.matchAll(/\sstyle="([^"]*)"/g)) {
    for (const declaration of decode(style ?? "").split(";").map((d) => d.trim()).filter(Boolean)) {
      const colon = declaration.indexOf(":");
      const property = declaration.slice(0, colon).trim();
      const value = declaration.slice(colon + 1).trim();
      if (!property.startsWith("--")) problems.push(`style sets "${property}" directly`);
      else if (!ALLOWED_VALUE.test(value)) problems.push(`style sets ${property} to "${value}", not a token`);
    }
  }
  if (/<style[\s>]/.test(html)) problems.push("a <style> element");
  return [...new Set(problems)];
}

/** LIMIA's component classes, and the icon set its components use (Badge and Alert icons). */
const SYSTEM_CLASS = /^(lm-|lucide$|lucide-)/;

/** A token, a number, a rem or ch length, a percentage or a keyword. Never a color or a pixel length. */
const ALLOWED_VALUE = /^(var\(--lm-[a-z0-9-]+\)|-?\d+(\.\d+)?(rem|ch|%|fr)?|[a-z-]+|repeat\(.*\)|minmax\(.*\))$/;

function decode(value: string): string {
  return value.replaceAll("&quot;", '"').replaceAll("&#x27;", "'").replaceAll("&amp;", "&");
}

/** Components the prompt asked for that the screen does not have. */
export function missingComponents(screen: UiScreen, includes: readonly ComponentName[] = []): ComponentName[] {
  const used = new Set<string>();
  walk(screen.root, (node) => used.add(node.component));
  return includes.filter((name) => !used.has(name));
}

export function countNodes(screen: UiScreen): number {
  let count = 0;
  walk(screen.root, () => {
    count += 1;
  });
  return count;
}
