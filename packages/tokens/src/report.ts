import type { Theme } from "./create-theme.ts";

/** Markdown contrast report, for the docs and for CI. */
export function contrastReport(theme: Theme): string {
  let md = `### Theme "${theme.name}"\n\n`;
  md += `| Mode | Pair | Foreground | Background | Ratio | Minimum | Result |\n|---|---|---|---|---|---|---|\n`;
  for (const r of theme.report) {
    const aaa = r.kind === "text" && r.ratio >= 7 ? " (AAA)" : "";
    md += `| ${r.mode} | ${r.label} | \`${r.fg}\` ${r.fgHex} | \`${r.bg}\` ${r.bgHex} | ${r.ratio.toFixed(2)}:1 | ${r.min}:1 | ${r.pass ? "pass" + aaa : "**fail**"} |\n`;
  }
  if (theme.adjustments.length) {
    md += `\n**Adjustments made by createTheme:**\n\n`;
    for (const a of theme.adjustments) md += `- ${a.mode === "light" ? "Light" : "Dark"}, \`${a.role}\`: ${a.from} → ${a.to}. ${a.reason}.\n`;
  } else {
    md += `\nNo adjustments: the seeds already pass every pair.\n`;
  }
  return md + "\n";
}
