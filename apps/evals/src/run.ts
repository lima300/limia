import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { parseArgs } from "node:util";
import Anthropic from "@anthropic-ai/sdk";
import { DEFAULT_MODEL, type GenerateOutcome, generateScreen, type Issue, validate } from "@limia-ds/ai";
import { chromium } from "playwright";
import { type Category, cases, type EvalCase } from "./cases.ts";
import { fakeAnswers } from "./fake.ts";
import { type AxeReport, axe, screenHtml } from "./page.ts";
import { type Meta, report } from "./report.ts";
import { countNodes, missingComponents, tokensOnly } from "./score.ts";

export interface CaseResult {
  id: string;
  category: Category;
  prompt: string;
  outcome: GenerateOutcome["type"];
  error?: string;
  attempts: number;
  usd: number;
  seconds: number;
  nodes?: number;
  errors?: Issue[];
  warnings?: string[];
  tokens?: string[];
  missing?: string[];
  axe?: { light: AxeReport; dark: AxeReport };
  screen?: unknown;
}

const here = dirname(new URL(import.meta.url).pathname);
const root = join(here, "../../..");

const { values } = parseArgs({
  options: {
    only: { type: "string" },
    limit: { type: "string" },
    concurrency: { type: "string", default: "4" },
    fake: { type: "boolean", default: false },
    rescore: { type: "boolean", default: false },
    "no-report": { type: "boolean", default: false },
  },
});

// The key comes from the environment, or from a local env file that is never committed.
for (const file of [join(here, "../.env.local"), join(root, "apps/playground/.env.local")]) {
  if (!process.env["ANTHROPIC_API_KEY"] && existsSync(file)) process.loadEnvFile(file);
}

const maxUsd = Number(process.env["EVAL_MAX_USD"] ?? 10);
let selected = cases;
if (values.only) {
  const ids = new Set(values.only.split(","));
  selected = cases.filter((c) => ids.has(c.id) || ids.has(c.category));
}
if (values.limit) selected = selected.slice(0, Number(values.limit));
const out = join(here, "../results");
// --rescore renders and scores the answers saved by the last run again, with no
// model calls: for checking a component or token change at no cost.
const saved = values.rescore
  ? (JSON.parse(readFileSync(join(out, "latest.json"), "utf8")) as { meta: Meta; results: CaseResult[] })
  : null;
if (saved) {
  const ids = new Set(saved.results.map((r) => r.id));
  selected = selected.filter((c) => ids.has(c.id));
}
if (!saved && !values.fake && !process.env["ANTHROPIC_API_KEY"]) {
  console.error("Set ANTHROPIC_API_KEY, or run with --fake to check the harness without the model.");
  process.exit(2);
}

// One cap for the whole run: each call reserves the most it can cost first.
let spent = 0;
const reserve = async (usd: number) => {
  if (spent + usd > maxUsd) return false;
  spent += usd;
  return true;
};
const settle = async (reserved: number, actual: number) => {
  spent += actual - reserved;
};

const client = values.fake || saved ? fakeAnswers() : new Anthropic();
const browser = await chromium.launch({ channel: "chrome" });

async function score(base: Omit<CaseResult, "outcome">, c: EvalCase, screen: unknown, warnings: string[]): Promise<CaseResult> {
  const checked = validate(screen);
  if (!checked.ok) return { ...base, outcome: "invalid", errors: checked.errors };
  const portuguese = c.category === "portuguese" || c.id === "change-translate";
  const html = screenHtml(checked.screen, portuguese ? "pt-BR" : "en-US");
  const lang = portuguese ? "pt-BR" : "en";
  return {
    ...base,
    outcome: "result",
    nodes: countNodes(checked.screen),
    warnings,
    tokens: tokensOnly(html),
    missing: missingComponents(checked.screen, c.includes),
    axe: { light: await axe(browser, c.id, html, lang, "light"), dark: await axe(browser, c.id, html, lang, "dark") },
    screen,
  };
}

async function rescoreCase(c: EvalCase): Promise<CaseResult> {
  const before = saved!.results.find((r) => r.id === c.id)!;
  if (before.outcome !== "result") return before;
  const { id, category, prompt, attempts, usd, seconds, warnings = [] } = before;
  return score({ id, category, prompt, attempts, usd, seconds }, c, before.screen, warnings);
}

async function runCase(c: EvalCase): Promise<CaseResult> {
  if (saved) return rescoreCase(c);
  const started = performance.now();
  let outcome: GenerateOutcome;
  try {
    outcome = await generateScreen({ client, prompt: c.prompt, ...(c.base ? { base: c.base } : {}), reserve, settle });
  } catch (error) {
    // A network or API failure is reported with the case, not thrown, so one bad call does not end the run.
    const message = `The request failed: ${error instanceof Error ? error.message : String(error)}`;
    return { id: c.id, category: c.category, prompt: c.prompt, outcome: "error", error: message, attempts: 0, usd: 0, seconds: (performance.now() - started) / 1000 };
  }
  const seconds = (performance.now() - started) / 1000;
  const base = { id: c.id, category: c.category, prompt: c.prompt, outcome: outcome.type, attempts: outcome.attempts, usd: outcome.usd, seconds };
  if (outcome.type === "error") return { ...base, error: outcome.message };
  if (outcome.type === "invalid") return { ...base, errors: outcome.errors };

  return score(base, c, outcome.screen, outcome.warnings.map((w) => w.rule));
}

const results: CaseResult[] = [];
const queue = [...selected];
let done = 0;
await Promise.all(
  Array.from({ length: Number(values.concurrency) }, async () => {
    for (let next = queue.shift(); next; next = queue.shift()) {
      const result = await runCase(next);
      results.push(result);
      done += 1;
      const mark = result.outcome === "result" ? "ok" : result.outcome;
      console.log(`[${done}/${selected.length}] ${result.id}: ${mark}, ${result.attempts} tries, $${result.usd.toFixed(3)}, ${result.seconds.toFixed(0)}s`);
    }
  }),
);
await browser.close();
const order = new Map(selected.map((c, i) => [c.id, i]));
results.sort((a, b) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0));

const meta: Meta = saved
  ? { ...saved.meta, cases: results.length, rescored: new Date().toISOString() }
  : { date: new Date().toISOString(), model: DEFAULT_MODEL, effort: "medium", fake: values.fake, cases: results.length };
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "latest.json"), `${JSON.stringify({ meta, results }, null, 2)}\n`);
const { markdown, passed, failures } = report(meta, results);
writeFileSync(join(out, "report.md"), markdown);
// Only a full run with the real model updates the published numbers.
if (!values["no-report"] && !meta.fake && !values.only && !values.limit) writeFileSync(join(root, "docs/generated/ai-evals.md"), markdown);
console.log(`\n${markdown}`);
if (!passed) {
  console.error(`Thresholds not met:\n${failures.map((f) => `- ${f}`).join("\n")}`);
  process.exit(1);
}
