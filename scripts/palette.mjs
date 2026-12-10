// LIMIA: gera a documentação de cores e contraste a partir de @limia/tokens.
// As rampas, os papéis e os pares de contraste vivem no pacote; este script só escreve.
//
// Uso:
//   node scripts/palette.mjs          → escreve docs/generated/cores-e-contraste.md e palette.json
//   node scripts/palette.mjs --check  → falha se os arquivos estiverem desatualizados (CI)
//
// O cálculo verifica a matemática do contraste. Ele não substitui o teste
// em telas reais, com pessoas e com tecnologias assistivas.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { contrast, contrastReport, LIMIA_RAMPS, limiaTheme, sampleThemes } from "../packages/tokens/src/index.ts";

const NAMES = {
  lime: "Lima (polpa) — cor-assinatura",
  casca: "Casca — verde profundo estrutural",
  lioz: "Lioz — neutro quente de pedra",
  atlantico: "Atlântico — azul profundo secundário",
  success: "Feedback — sucesso",
  warning: "Feedback — atenção",
  danger: "Feedback — erro",
  info: "Feedback — informação",
};

let md = `# Cores e contraste (gerado)\n\n`;
md += `> Arquivo gerado por \`node scripts/palette.mjs\` a partir de \`packages/tokens\`. Não edite à mão: ajuste as rampas em \`packages/tokens/src/ramps.ts\` ou os papéis em \`src/roles.ts\` e gere de novo.\n>\n`;
md += `> "Verificado" aqui significa que a razão de contraste foi **calculada** pela fórmula do WCAG 2.x com os HEX abaixo. Isso não é uma declaração de conformidade: falta validar em telas reais, com tecnologias assistivas e com pessoas.\n\n`;
md += `## Rampas primitivas\n\n`;
for (const key of Object.keys(LIMIA_RAMPS)) {
  md += `### ${NAMES[key]} (\`${key}\`)\n\n| Degrau | HEX | OKLCH |\n|---|---|---|\n`;
  for (const [step, sw] of Object.entries(limiaTheme.ramps[key])) md += `| ${step} | \`${sw.hex}\` | \`${sw.oklch}\` |\n`;
  md += `\n`;
}
md += `Croma reduzido automaticamente quando a cor não cabe no sRGB; o valor OKLCH acima já é o ajustado.\n\n`;
md += `## Papéis semânticos verificados por cálculo\n\n`;
md += `Cada par é conferido nos temas claro e escuro. A LIMIA roda em modo estrito: se um par cair abaixo do mínimo, o build falha.\n\n`;
md += contrastReport(limiaTheme);
md += `## Temas de teste\n\nGerados por \`createTheme\` para provar que os componentes não dependem das cores da LIMIA. Sementes em \`packages/tokens/src/themes/samples.ts\`.\n\n`;
for (const t of sampleThemes) md += contrastReport(t);
md += `## Por que lima não é texto sobre fundo claro\n\n`;
md += `Lima-400 (\`${limiaTheme.ramps.lime[400].hex}\`) sobre branco tem ${contrast(limiaTheme.ramps.lime[400].hex, "#FFFFFF").toFixed(2)}:1. Por isso a polpa é fundo, destaque ou sublinhado no tema claro, nunca texto.\n`;

const palette = { white: "#FFFFFF" };
for (const [ramp, steps] of Object.entries(limiaTheme.ramps)) {
  if (!(ramp in LIMIA_RAMPS)) continue;
  for (const [step, sw] of Object.entries(steps)) palette[`${ramp}-${step}`] = sw.hex;
}
const json = JSON.stringify(palette, null, 2);

const files = {
  "docs/generated/cores-e-contraste.md": md,
  "docs/generated/palette.json": json,
};

if (process.argv.includes("--check")) {
  const stale = Object.entries(files).filter(([f, c]) => !existsSync(f) || readFileSync(f, "utf8") !== c);
  if (stale.length) {
    console.error(`Desatualizado: ${stale.map(([f]) => f).join(", ")}. Rode node scripts/palette.mjs.`);
    process.exit(1);
  }
  console.log("Documentação de cores em dia.");
} else {
  mkdirSync("docs/generated", { recursive: true });
  for (const [f, c] of Object.entries(files)) writeFileSync(f, c);
  const fails = [limiaTheme, ...sampleThemes].flatMap((t) => t.report.filter((r) => !r.pass));
  console.log(`Pares conferidos: ${limiaTheme.report.length} por tema; falhas: ${fails.length}`);
}
