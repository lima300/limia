// Lighthouse on every page of both sites, on a phone with simulated 4G and a
// slower CPU (Lighthouse's mobile defaults). Phase 4 asks for 95 or more in
// accessibility and performance, and LCP under 2.0s. INP needs real users, so
// the lab stand-in is Total Blocking Time.
//
// Needs the sites built (astro build). Serves them itself with vite preview,
// unless something already answers on the ports.
import { launch } from "chrome-launcher";
import lighthouse from "lighthouse";
import { type PreviewServer, preview } from "vite";
import { pagesOf } from "./tests/pages.ts";

const SITES = [
  { base: "http://localhost:4321", root: "../site", port: 4321, dist: "../site/dist" },
  { base: "http://localhost:4322", root: "../docs", port: 4322, dist: "../docs/dist" },
];

const servers: PreviewServer[] = [];
for (const site of SITES) {
  const running = await fetch(site.base).then(() => true, () => false);
  if (!running) servers.push(await preview({ root: site.root, logLevel: "warn", preview: { port: site.port, strictPort: true } }));
}
const MIN_SCORE = 95;
const MAX_LCP_MS = 2000;

const chrome = await launch({ chromeFlags: ["--headless=new"] });
const rows: string[] = [];
let failed = 0;
try {
  for (const site of SITES) {
    for (const path of pagesOf(site.dist)) {
      const url = site.base + path;
      const result = await lighthouse(url, { port: chrome.port, output: "json", logLevel: "error", onlyCategories: ["performance", "accessibility", "best-practices", "seo"] });
      const lhr = result!.lhr;
      const score = (id: string) => Math.round((lhr.categories[id]?.score ?? 0) * 100);
      const lcp = lhr.audits["largest-contentful-paint"]?.numericValue ?? Infinity;
      const tbt = lhr.audits["total-blocking-time"]?.numericValue ?? Infinity;
      const cls = lhr.audits["cumulative-layout-shift"]?.numericValue ?? Infinity;
      const ok = score("performance") >= MIN_SCORE && score("accessibility") >= MIN_SCORE && lcp < MAX_LCP_MS;
      if (!ok) failed++;
      rows.push(
        `${ok ? "pass" : "FAIL"}  perf ${score("performance")}  a11y ${score("accessibility")}  bp ${score("best-practices")}  seo ${score("seo")}  LCP ${(lcp / 1000).toFixed(2)}s  TBT ${Math.round(tbt)}ms  CLS ${cls.toFixed(3)}  ${url}`,
      );
      console.log(rows.at(-1));
    }
  }
} finally {
  chrome.kill();
  await Promise.all(servers.map((server) => server.close()));
}
console.log(`\n${rows.length - failed} of ${rows.length} pages meet perf and a11y >= ${MIN_SCORE} and LCP < ${MAX_LCP_MS / 1000}s.`);
process.exitCode = failed ? 1 : 0;
