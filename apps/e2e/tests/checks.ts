import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";

async function open(page: Page, path: string) {
  await page.goto(path);
  await page.evaluate(() => document.fonts.ready);
}

/** The checks every page gets. These are real pages, so page-level rules stay on. */
export function pageChecks(pages: string[]) {
  for (const path of pages) {
    for (const scheme of ["light", "dark"] as const) {
      test(`axe: ${path} (${scheme})`, async ({ page }) => {
        await page.emulateMedia({ colorScheme: scheme });
        await open(page, path);
        const results = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"])
          // Open tooltips live at the end of <body>, outside the landmarks, by design.
          .exclude('[role="tooltip"]')
          .analyze();
        const problems = results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(" | ")}`);
        expect(problems).toEqual([]);
      });
    }

    test(`reflow at 320px: ${path}`, async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 640 });
      await open(page, path);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });

    // Tab through the page: every stop shows a focus indicator and nothing
    // sticky covers it (WCAG 2.4.7 and 2.4.11).
    for (const width of [1280, 390]) {
      test(`keyboard at ${width}px: ${path}`, async ({ page }) => {
        await page.setViewportSize({ width, height: 800 });
        await open(page, path);
        const seen = new Set<string>();
        const problems: string[] = [];
        for (let i = 0; i < 80; i++) {
          await page.keyboard.press("Tab");
          const stop = await page.evaluate(() => {
            const el = document.activeElement as HTMLElement | null;
            if (!el || el === document.body) return null;
            // Fields draw the ring on their box, a wrapper of the input, so for
            // inputs the three nearest ancestors count too.
            const shows = (node: Element) => {
              const style = getComputedStyle(node);
              return (style.outlineStyle !== "none" && parseFloat(style.outlineWidth) > 0) || style.boxShadow !== "none";
            };
            const levels = el.matches("input, textarea, select") ? 4 : 1;
            let ring = false;
            for (let node: Element | null = el, depth = 0; node && depth < levels && !ring; node = node.parentElement, depth++) ring = shows(node);
            const box = el.getBoundingClientRect();
            const hit = document.elementFromPoint(box.left + box.width / 2, box.top + Math.min(box.height / 2, 10));
            const covered = Boolean(hit && hit !== el && !el.contains(hit) && !hit.contains(el));
            const label = `${el.tagName.toLowerCase()} "${(el.getAttribute("aria-label") ?? el.textContent ?? "").trim().slice(0, 40)}"`;
            const id = `${label}@${Math.round(box.top + window.scrollY)},${Math.round(box.left)}`;
            return { id, label, ring, covered };
          });
          if (!stop) break;
          if (seen.has(stop.id)) break;
          seen.add(stop.id);
          if (!stop.ring) problems.push(`no focus ring: ${stop.label}`);
          if (stop.covered) problems.push(`covered: ${stop.label}`);
        }
        expect(seen.size).toBeGreaterThan(0);
        expect(problems).toEqual([]);
      });
    }
  }
}
