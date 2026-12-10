import type { Theme } from "./create-theme.ts";

/** Relatório de contraste em Markdown, para a documentação e para o CI. */
export function contrastReport(theme: Theme): string {
  let md = `### Tema "${theme.name}"\n\n`;
  md += `| Modo | Par | Frente | Fundo | Razão | Mínimo | Resultado |\n|---|---|---|---|---|---|---|\n`;
  for (const r of theme.report) {
    const aaa = r.kind === "text" && r.ratio >= 7 ? " (AAA)" : "";
    md += `| ${r.mode === "light" ? "claro" : "escuro"} | ${r.label} | \`${r.fg}\` ${r.fgHex} | \`${r.bg}\` ${r.bgHex} | ${r.ratio.toFixed(2)}:1 | ${r.min}:1 | ${r.pass ? "passa" + aaa : "**não passa**"} |\n`;
  }
  if (theme.adjustments.length) {
    md += `\n**Ajustes feitos por createTheme:**\n\n`;
    for (const a of theme.adjustments) md += `- ${a.mode === "light" ? "Claro" : "Escuro"}, \`${a.role}\`: ${a.from} → ${a.to}. ${a.reason}.\n`;
  } else {
    md += `\nNenhum ajuste: as sementes já passam em todos os pares.\n`;
  }
  return md + "\n";
}
