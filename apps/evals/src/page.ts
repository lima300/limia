import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import AxeBuilder from "@axe-core/playwright";
import { renderScreen, type UiScreen } from "@limia-ds/ai";
import { LimiaProvider } from "@limia-ds/react";
import type { Browser } from "playwright";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

const css = ["@limia-ds/fonts", "@limia-ds/tokens/css", "@limia-ds/react/styles.css"].map((specifier) => fileURLToPath(import.meta.resolve(specifier)));
const dir = mkdtempSync(join(tmpdir(), "limia-evals-"));
/** What an app sets on its page: the background and text color of the theme. */
const PAGE = "body { margin: 0; padding: var(--lm-space-6); background: var(--lm-color-bg-page); color: var(--lm-color-text-primary); }";

/** The screen as static HTML, with the same providers as an app. */
export function screenHtml(screen: UiScreen, locale: string): string {
  return renderToStaticMarkup(createElement(LimiaProvider, { locale, children: renderScreen(screen) }));
}

export interface AxeFinding {
  id: string;
  impact: string | null | undefined;
  targets: string[];
}

export interface AxeReport {
  /** WCAG 2.2 A and AA rules: the ones a screen must pass. */
  wcag: AxeFinding[];
  /** axe's best practices, such as content outside landmarks. Advice, not failures. */
  bestPractice: AxeFinding[];
}

/** Runs axe on the screen as a real page, in one theme. */
export async function axe(browser: Browser, id: string, html: string, lang: string, theme: "light" | "dark"): Promise<AxeReport> {
  const file = join(dir, `${id}-${theme}.html`);
  const links = css.map((path) => `<link rel="stylesheet" href="file://${path}">`).join("");
  writeFileSync(
    file,
    `<!doctype html><html lang="${lang}" data-theme="${theme}"><head><meta charset="utf-8"><title>${id}</title>${links}<style>${PAGE}</style></head><body>${html}</body></html>`,
  );
  const context = await browser.newContext();
  try {
    const page = await context.newPage();
    await page.goto(`file://${file}`);
    await page.evaluate(() => document.fonts.ready);
    const run = (tags: string[]) => new AxeBuilder({ page }).withTags(tags).analyze();
    const wcag = await run(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]);
    const bestPractice = await run(["best-practice"]);
    const findings = (results: Awaited<ReturnType<typeof run>>) =>
      results.violations.map((v) => ({ id: v.id, impact: v.impact, targets: v.nodes.map((node) => node.target.join(" ")) }));
    return { wcag: findings(wcag), bestPractice: findings(bestPractice) };
  } finally {
    await context.close();
  }
}
