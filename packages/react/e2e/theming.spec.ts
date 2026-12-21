import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { expect, test } from "@playwright/test";
import { openStory, stories } from "./stories";

const require = createRequire(import.meta.url);
const tokens = JSON.parse(readFileSync(require.resolve("@limia-ds/tokens/json"), "utf8")) as Record<string, string>;

function rgb(hex: string): string {
  const n = Number.parseInt(hex.slice(1), 16);
  return `rgb(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255})`;
}

// LIMIA's own ramps. Status ramps are shared by every theme on purpose.
const limiaPrimitives = Object.entries(tokens)
  .filter(([name, value]) => /^lm-color-(lime|casca|lioz|atlantico)-\d+$/.test(name) && value.startsWith("#"))
  .map(([name, value]) => ({ name, value: rgb(value) }));

const PROPS = ["color", "background-color", "border-top-color", "border-right-color", "border-bottom-color", "border-left-color", "outline-color", "text-decoration-color", "fill", "stroke"];

for (const theme of ["ocean", "graphite-dark"]) {
  test(`no component shows a LIMIA primitive color in the ${theme} theme`, async ({ page }) => {
    test.setTimeout(180_000);
    const leaks: string[] = [];
    for (const story of stories) {
      await openStory(page, story.id, theme);
      const found = await page.evaluate(
        ({ primitives, props }) => {
          // Colors the theme's own roles resolve to are fine, even if one matches a LIMIA value.
          const root = getComputedStyle(document.documentElement);
          const probe = document.createElement("span");
          document.body.append(probe);
          const allowed = new Set<string>();
          for (let i = 0; i < root.length; i++) {
            const name = root.item(i);
            if (!name.startsWith("--lm-color-") || /-\d+$/.test(name)) continue;
            probe.style.color = `var(${name})`;
            allowed.add(getComputedStyle(probe).color);
          }
          probe.remove();
          const banned = new Map(primitives.filter((p) => !allowed.has(p.value)).map((p) => [p.value, p.name]));
          const out: string[] = [];
          for (const element of document.querySelectorAll("#storybook-root *, body > [role='tooltip']")) {
            const style = getComputedStyle(element);
            for (const prop of props) {
              const hit = banned.get(style.getPropertyValue(prop));
              if (hit) out.push(`${element.className || element.tagName} ${prop}: ${hit}`);
            }
          }
          return out;
        },
        { primitives: limiaPrimitives, props: PROPS },
      );
      leaks.push(...found.map((line) => `${story.id}: ${line}`));
    }
    expect(leaks).toEqual([]);
  });
}
