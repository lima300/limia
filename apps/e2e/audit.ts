// The release audit: measures the docs/10 checklist items that no test
// covers yet, on every page of the site and the docs and on the playground.
// Writes docs/generated/release-audit.md. Needs the apps built.
//
//   node audit.ts
//
// What it measures, per page:
// - polpa's share of the screen in the light theme (at most 10% on functional screens);
// - polpa as text or icon on a light background (never);
// - Fraunces below 32px or in more than two weights, and Atkinson outside the type scale's weights;
// - interactive targets under 24 × 24px that are not links inside text (2.5.8);
// - accessible names that leave out the visible text (2.5.3);
// - text clipped or sideways scrolling with the WCAG 1.4.12 text spacing;
// - sideways scrolling at 1920px;
// - animations that never stop, with and without reduced motion (2.2.2);
// - the wheel's size and clear space (docs/04, 4.8).
import { writeFileSync } from "node:fs";
import { chromium, type Page } from "@playwright/test";
import { type PreviewServer, preview } from "vite";
import { pagesOf } from "./tests/pages.ts";

const SITES = [
  { name: "site", root: "../site", port: 4341, dist: "../site/dist" },
  { name: "docs", root: "../docs", port: 4342, dist: "../docs/dist" },
  { name: "playground", root: "../playground", port: 4343, dist: null },
];

interface Finding {
  page: string;
  check: string;
  detail: string;
}

interface PageResult {
  page: string;
  polpa: number;
  h1: number;
  /** Fraunces at 32px or more: the page's expressive moments. */
  display: number;
  /** Primary and accent buttons outside cards and dialogs. */
  primary: number;
  /** Font bytes on a first visit, from the network. */
  fontKb: number | null;
}

const servers: PreviewServer[] = [];
for (const site of SITES) servers.push(await preview({ root: site.root, logLevel: "warn", preview: { port: site.port, strictPort: true } }));

const browser = await chromium.launch({ channel: "chrome" });
const findings: Finding[] = [];
const results: PageResult[] = [];

/** Share of the page's pixels that are polpa (lime 300 to 500), from a full-page screenshot. */
async function polpaShare(page: Page): Promise<number> {
  const png = await page.screenshot({ fullPage: true });
  return page.evaluate(async (data) => {
    const img = new Image();
    img.src = `data:image/png;base64,${data}`;
    await img.decode();
    const canvas = new OffscreenCanvas(img.width, img.height);
    const ctx = canvas.getContext("2d")!;
    ctx.drawImage(img, 0, 0);
    const { data: px } = ctx.getImageData(0, 0, img.width, img.height);
    const limes = [[0xca, 0xed, 0x67], [0xbd, 0xe3, 0x3a], [0xa4, 0xc9, 0x15]];
    let hits = 0;
    for (let i = 0; i < px.length; i += 4) {
      const [r, g, b] = [px[i]!, px[i + 1]!, px[i + 2]!];
      if (limes.some(([lr, lg, lb]) => Math.hypot(r - lr!, g - lg!, b - lb!) < 28)) hits++;
    }
    return hits / (px.length / 4);
  }, png.toString("base64"));
}

/** Everything that can run in the page itself. Returns problems as strings. */
async function domChecks(page: Page): Promise<Record<string, string[]>> {
  return page.evaluate(() => {
    const out: Record<string, string[]> = { polpaText: [], fraunces: [], weights: [], targets: [], names: [], wheel: [] };
    const visible = (el: Element) => {
      const r = el.getBoundingClientRect();
      const s = getComputedStyle(el);
      return r.width > 0 && r.height > 0 && s.visibility !== "hidden" && s.display !== "none" && !el.closest("[aria-hidden='true'], [inert]");
    };
    const describe = (el: Element) => {
      const text = (el.getAttribute("aria-label") ?? (el as HTMLElement).innerText ?? "").trim().replace(/\s+/g, " ").slice(0, 40);
      return `${el.tagName.toLowerCase()}${el.id ? `#${el.id}` : ""} "${text}"`;
    };
    const rgb = (value: string) => (value.match(/[\d.]+/g) ?? []).map(Number);
    const luminance = ([r = 0, g = 0, b = 0]: number[]) => {
      const f = (c: number) => ((c /= 255) <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
      return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
    };
    const isPolpa = (value: string) => {
      const [r = 0, g = 0, b = 0, a = 1] = rgb(value);
      return a > 0.5 && [[0xca, 0xed, 0x67], [0xbd, 0xe3, 0x3a], [0xa4, 0xc9, 0x15]].some(([lr, lg, lb]) => Math.hypot(r - lr!, g - lg!, b - lb!) < 28);
    };
    const backgroundOf = (el: Element | null): number[] => {
      for (let node = el; node; node = node.parentElement) {
        const c = rgb(getComputedStyle(node).backgroundColor);
        if ((c[3] ?? 1) > 0.5) return c;
      }
      return [255, 255, 255];
    };
    const ownText = (el: Element) => [...el.childNodes].some((n) => n.nodeType === Node.TEXT_NODE && n.textContent?.trim());

    const weights = new Map<string, Set<string>>();
    for (const el of document.querySelectorAll("body *")) {
      if (!visible(el)) continue;
      const s = getComputedStyle(el);
      const family = s.fontFamily.split(",")[0]!.replace(/"/g, "").trim();
      if (ownText(el)) {
        if (!weights.has(family)) weights.set(family, new Set());
        weights.get(family)!.add(s.fontWeight);
        if (family === "Fraunces" && parseFloat(s.fontSize) < 32) out.fraunces!.push(`${describe(el)} at ${s.fontSize}`);
        if (isPolpa(s.color) && luminance(backgroundOf(el)) > 0.4) out.polpaText!.push(`text ${describe(el)}`);
      }
      if (el instanceof SVGElement && el.closest("svg") && !el.closest("[aria-hidden='true'] svg[data-wheel]")) {
        const icon = el.closest("svg")!;
        const big = icon.getBoundingClientRect().width > 40;
        if (!big && (isPolpa(s.stroke) || isPolpa(s.fill)) && luminance(backgroundOf(icon.parentElement)) > 0.4 && !icon.querySelector("circle[r='52.38']"))
          out.polpaText!.push(`icon in ${describe(icon.parentElement!)}`);
      }
    }
    // docs/05: Fraunces in at most two weights; Atkinson only in the scale's.
    const scale = new Set(["400", "500", "600", "700"]);
    for (const [family, set] of weights) {
      const list = [...set].sort().join(", ");
      if (family === "Fraunces" && set.size > 2) out.weights!.push(`${family}: ${list}`);
      if (family.startsWith("Atkinson") && [...set].some((weight) => !scale.has(weight))) out.weights!.push(`${family}: ${list}`);
    }

    const interactive = document.querySelectorAll(
      "a[href], button, input:not([type=hidden]), select, textarea, summary, [role=button], [role=tab], [role=switch], [role=checkbox], [role=radio], [role=option], [role=treeitem], [tabindex='0']:not([role=tabpanel])",
    );
    const small: { el: Element; box: DOMRect }[] = [];
    const boxes: DOMRect[] = [];
    for (const el of interactive) {
      if (!visible(el)) continue;
      const r = el.getBoundingClientRect();
      // Links inside a sentence are exempt (2.5.8 "inline").
      // A link is inside a sentence when its parent also holds text of its own.
      const inline =
        el.tagName === "A" &&
        getComputedStyle(el).display === "inline" &&
        [...(el.parentElement?.childNodes ?? [])].some((n) => n !== el && n.nodeType === Node.TEXT_NODE && n.textContent?.trim());
      // A tab panel is focusable so keyboard users can reach it; nobody points at it.
      if (el.getAttribute("role") === "tabpanel") continue;
      // Native checkboxes and radios are measured by their label row, which is the target.
      const labelled = (el as HTMLInputElement).labels?.[0];
      const box = labelled && (el as HTMLInputElement).type.match(/checkbox|radio/) ? labelled.getBoundingClientRect() : r;
      if (!inline && (box.width < 23.5 || box.height < 23.5)) small.push({ el, box });
      else boxes.push(box);

      const label = el.getAttribute("aria-label");
      const text = ((el as HTMLElement).innerText ?? "").trim().replace(/\s+/g, " ").toLowerCase();
      if (label && text && /[a-z]/i.test(text) && !label.toLowerCase().replace(/\s+/g, " ").includes(text)) out.names!.push(`${describe(el)}: name "${label}"`);
    }

    // 2.5.8 spacing exception: a small target passes when a 24px circle on its
    // center touches no other target, and no other small target's circle.
    const centre = (b: DOMRect) => ({ x: b.left + b.width / 2, y: b.top + b.height / 2 });
    const touchesRect = (c: { x: number; y: number }, b: DOMRect) => {
      const dx = Math.max(b.left - c.x, 0, c.x - b.right);
      const dy = Math.max(b.top - c.y, 0, c.y - b.bottom);
      return Math.hypot(dx, dy) < 12;
    };
    for (const { el, box } of small) {
      const c = centre(box);
      const crowded =
        boxes.some((b) => touchesRect(c, b)) ||
        small.some((o) => o.el !== el && !o.el.contains(el) && !el.contains(o.el) && Math.hypot(centre(o.box).x - c.x, centre(o.box).y - c.y) < 24);
      if (crowded) out.targets!.push(`${describe(el)} ${Math.round(box.width)}×${Math.round(box.height)}, too close to another target`);
    }

    // The wheel: 120-unit viewBox with the peel circle.
    for (const svg of document.querySelectorAll("svg")) {
      if (!svg.querySelector("circle[r='52.38']") || !visible(svg)) continue;
      const r = svg.getBoundingClientRect();
      const min = svg.querySelectorAll("path").length >= 8 ? 24 : 16;
      if (r.width < min) out.wheel!.push(`wheel ${Math.round(r.width)}px, minimum ${min}px`);
      // Clear space: 25% of the diameter to the nearest element with text, an image or a control.
      const clear = r.width * 0.25;
      for (const other of document.querySelectorAll("body *")) {
        if (other === svg || svg.contains(other) || other.contains(svg) || !visible(other)) continue;
        if (!(ownText(other) || other.matches("img, svg, button, input"))) continue;
        const o = other.getBoundingClientRect();
        const dx = Math.max(o.left - r.right, r.left - o.right, 0);
        const dy = Math.max(o.top - r.bottom, r.top - o.bottom, 0);
        const gap = Math.max(dx, dy);
        if (gap < clear - 0.5) {
          out.wheel!.push(`clear space ${gap.toFixed(1)}px to ${describe(other)}, needs ${clear.toFixed(1)}px (wheel ${Math.round(r.width)}px)`);
          break;
        }
      }
    }
    return out;
  });
}

/** WCAG 1.4.12 text spacing: content clipped, or sideways scrolling, with the spacing applied. */
async function textSpacing(page: Page): Promise<string[]> {
  // What overflows on purpose (a decorative mark cut by its card) overflows
  // before the spacing too, so only what the spacing clips counts.
  const scan = () =>
    page.evaluate(() => {
      const out: string[] = [];
      if (document.documentElement.scrollWidth > document.documentElement.clientWidth + 1) out.push("page scrolls sideways");
      for (const el of document.querySelectorAll<HTMLElement>("body *")) {
        const s = getComputedStyle(el);
        if (!/(hidden|clip)/.test(s.overflowX + s.overflowY) || !el.innerText?.trim()) continue;
        if (el.closest("[aria-hidden='true']") || (s.position === "absolute" && el.clientWidth <= 1)) continue;
        const name = `${el.tagName.toLowerCase()}.${[...el.classList].join(".")} "${el.innerText.trim().replace(/\s+/g, " ").slice(0, 30)}"`;
        const clippedX = el.scrollWidth > el.clientWidth + 1;
        const clippedY = el.scrollHeight > el.clientHeight + 1;
        if (s.textOverflow === "ellipsis" && clippedX) out.push(`${name} truncated with an ellipsis`);
        else if (clippedX || clippedY) out.push(`${name} clipped${clippedX ? " sideways" : ""}${clippedY ? " vertically" : ""}`);
      }
      return out;
    });
  const before = new Set(await scan());
  await page.addStyleTag({
    content: "* { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; } p { margin-block-end: 2em !important; }",
  });
  await page.waitForTimeout(100);
  return (await scan()).filter((problem) => !before.has(problem));
}

async function endless(page: Page): Promise<string[]> {
  return page.evaluate(() =>
    document
      .getAnimations()
      .filter((a) => a.effect?.getComputedTiming().iterations === Number.POSITIVE_INFINITY && a.playState === "running")
      // Docs examples that loop come with a pause button (WCAG 2.2.2).
      .filter((a) => !((a.effect as KeyframeEffect).target as Element | null)?.closest(".story__canvas")?.nextElementSibling?.matches(".story__pause"))
      .map((a) => {
        const target = (a.effect as KeyframeEffect).target as Element | null;
        return `${(a as CSSAnimation).animationName ?? "animation"} on ${target?.tagName.toLowerCase()}.${[...(target?.classList ?? [])].join(".")}`;
      }),
  );
}

async function open(page: Page, url: string, setup?: (page: Page) => Promise<void>) {
  await page.goto(url);
  await page.evaluate(() => document.fonts.ready);
  if (setup) await setup(page);
  await page.waitForTimeout(400);
}

const playgroundSample = async (page: Page) => {
  await page.getByRole("button", { name: "Open the sample screen" }).click();
};

const targets: { label: string; url: string; setup?: (page: Page) => Promise<void> }[] = [];
for (const site of SITES) {
  if (site.dist) for (const path of pagesOf(site.dist)) targets.push({ label: `${site.name} ${path}`, url: `http://localhost:${site.port}${path}` });
}
targets.push({ label: "playground (empty)", url: "http://localhost:4343/" });
targets.push({ label: "playground (sample screen)", url: "http://localhost:4343/", setup: playgroundSample });

// Font bytes on a first visit: a fresh context per page, counting font responses.
const fontBytes = new Map<string, number>();
for (const target of targets.filter((t) => !t.setup)) {
  const context = await browser.newContext();
  const page = await context.newPage();
  let bytes = 0;
  page.on("response", async (response) => {
    if (response.request().resourceType() === "font") bytes += (await response.body().catch(() => Buffer.alloc(0))).length;
  });
  await page.goto(target.url, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  fontBytes.set(target.url, Math.round(bytes / 1024));
  await context.close();
}

try {
  for (const target of targets) {
    for (const scheme of ["light", "dark"] as const) {
      const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, colorScheme: scheme });
      const page = await context.newPage();
      await open(page, target.url, target.setup);
      const tag = `${target.label} (${scheme})`;
      if (scheme === "light") {
        const counts = await page.evaluate(() => {
          const shown = (el: Element) => el.getClientRects().length > 0 && !el.closest("[aria-hidden='true'], [inert], iframe");
          return {
            h1: [...document.querySelectorAll("h1")].filter(shown).length,
            display: [...document.querySelectorAll("body *")].filter(
              (el) => shown(el) && getComputedStyle(el).fontFamily.replace(/"/g, "").startsWith("Fraunces") && parseFloat(getComputedStyle(el).fontSize) >= 32 && [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent?.trim()),
            ).length,
            primary: [...document.querySelectorAll("button, a")].filter(
              (el) => shown(el) && /primary|accent/.test(el.getAttribute("data-variant") ?? "") && !el.closest("article, dialog, [data-specimen], .lm-card-root"),
            ).length,
          };
        });
        results.push({ page: target.label, polpa: await polpaShare(page), ...counts, fontKb: fontBytes.get(target.url) ?? null });
      }
      const dom = await domChecks(page);
      const add = (check: string, list: string[] | undefined) => list?.forEach((detail) => findings.push({ page: tag, check, detail }));
      if (scheme === "light") add("Polpa as text or icon on a light background", dom["polpaText"]);
      add("Fraunces below 32px", dom["fraunces"]);
      add("Font weights outside the rules", dom["weights"]);
      add("Target under 24 × 24px without the spacing exception (2.5.8)", dom["targets"]);
      add("Accessible name without the visible text", dom["names"]);
      add("Wheel size or clear space", dom["wheel"]);
      if (scheme === "light") add("Animation that never stops", await endless(page));
      await context.close();
    }

    const reduced = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
    const rpage = await reduced.newPage();
    await open(rpage, target.url, target.setup);
    for (const detail of await endless(rpage)) findings.push({ page: target.label, check: "Animation that never stops, with reduced motion", detail });
    await reduced.close();

    const zoom = await browser.newContext({ viewport: { width: 640, height: 400 } });
    const zpage = await zoom.newPage();
    await open(zpage, target.url, target.setup);
    const zoverflow = await zpage.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (zoverflow > 0) findings.push({ page: target.label, check: "Sideways scrolling at 640px (200% zoom)", detail: `${zoverflow}px` });
    await zoom.close();

    const wide = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
    const wpage = await wide.newPage();
    await open(wpage, target.url, target.setup);
    const overflow = await wpage.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (overflow > 0) findings.push({ page: target.label, check: "Sideways scrolling at 1920px", detail: `${overflow}px` });
    await wide.close();

    const spaced = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const spage = await spaced.newPage();
    await open(spage, target.url, target.setup);
    for (const detail of await textSpacing(spage)) findings.push({ page: target.label, check: "Text spacing (1.4.12)", detail });
    await spaced.close();
    console.log(`checked ${target.label}`);
  }
} finally {
  await browser.close();
  await Promise.all(servers.map((server) => server.close()));
}

const checks = [...new Set(findings.map((f) => f.check))];
let md = `# Release audit\n\nGenerated by \`apps/e2e/audit.ts\` on ${new Date().toISOString().slice(0, 10)}, on ${targets.length} pages (the site, the docs and the playground) at 1280px, in light and dark. It measures the [checklist](../10-checklist.md) items no test covers; the [1.0 review](../14-release-review.md) reads it.\n\n`;
md += `## Per page (light theme)\n\n- **Polpa:** share of the screen. At most 10% on functional screens.\n- **h1:** level 1 headings; one per page.\n- **Display:** text in Fraunces at 32px or more, the expressive moment; one per functional screen.\n- **Primary:** primary and accent buttons outside cards and dialogs; one per screen. Docs pages show every variant, so they don't count.\n- **Fonts:** font kilobytes on a first visit; at most 120.\n\n| Page | Polpa | h1 | Display | Primary | Fonts |\n|---|---|---|---|---|---|\n`;
for (const r of results) md += `| ${r.page} | ${(r.polpa * 100).toFixed(1)}% | ${r.h1} | ${r.display} | ${r.primary} | ${r.fontKb === null ? "n/a" : `${r.fontKb} KB`} |\n`;
md += `\n## Findings\n\n`;
if (!findings.length) md += "None.\n";
for (const check of checks) {
  const list = findings.filter((f) => f.check === check);
  md += `### ${check} (${list.length})\n\n`;
  // The same problem on many pages is listed once, with the pages that have it.
  const byDetail = new Map<string, string[]>();
  for (const f of list) byDetail.set(f.detail, [...(byDetail.get(f.detail) ?? []), f.page]);
  for (const [detail, pages] of byDetail) md += `- ${detail.replace(/\|/g, "\\|")}: ${pages.length > 3 ? `${pages.slice(0, 3).join("; ")} and ${pages.length - 3} more` : pages.join("; ")}\n`;
  md += "\n";
}
writeFileSync(new URL("../../docs/generated/release-audit.md", import.meta.url), md);
console.log(`\n${findings.length} findings on ${targets.length} pages. Wrote docs/generated/release-audit.md.`);
