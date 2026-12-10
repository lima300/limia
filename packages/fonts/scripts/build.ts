// Copia as fontes (Fontsource, licença OFL) e gera dist/fonts.css:
// - só os subconjuntos latin e latin-ext (português e línguas europeias);
// - Fraunces com os eixos de peso e SOFT; Atkinson Next e Mono com peso;
// - fallbacks com métricas ajustadas (size-adjust, ascent/descent-override),
//   para o texto não pular quando a fonte real carregar.

import { copyFileSync, mkdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import arial from "@capsizecss/metrics/arial";
import atkinsonMono from "@capsizecss/metrics/atkinsonHyperlegibleMono";
import atkinsonNext from "@capsizecss/metrics/atkinsonHyperlegibleNext";
import courierNew from "@capsizecss/metrics/courierNew";
import fraunces from "@capsizecss/metrics/fraunces";
import georgia from "@capsizecss/metrics/georgia";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const require = createRequire(import.meta.url);

interface Metrics { ascent: number; descent: number; lineGap: number; unitsPerEm: number; xWidthAvg: number }

const FAMILIES = [
  {
    family: "Fraunces", pkg: "@fontsource-variable/fraunces", file: "fraunces", axes: "soft",
    weight: "100 900", metrics: fraunces, fallback: { metrics: georgia, local: ["Georgia"] },
  },
  {
    family: "Atkinson Hyperlegible Next", pkg: "@fontsource-variable/atkinson-hyperlegible-next", file: "atkinson-hyperlegible-next", axes: "wght",
    weight: "200 800", metrics: atkinsonNext, fallback: { metrics: arial, local: ["Arial", "ArialMT"] },
  },
  {
    family: "Atkinson Hyperlegible Mono", pkg: "@fontsource-variable/atkinson-hyperlegible-mono", file: "atkinson-hyperlegible-mono", axes: "wght",
    weight: "200 800", metrics: atkinsonMono, fallback: { metrics: courierNew, local: ["Courier New", "CourierNewPSMT"] },
  },
] as const;

const SUBSETS = {
  latin: "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD",
  "latin-ext": "U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF",
} as const;

const pct = (n: number) => `${(n * 100).toFixed(2)}%`;

/** Métricas do fallback para ocupar o mesmo espaço que a fonte real. */
export function fallbackFace(name: string, font: Metrics, fallback: Metrics, local: readonly string[]): string {
  const sizeAdjust = (font.xWidthAvg / font.unitsPerEm) / (fallback.xWidthAvg / fallback.unitsPerEm);
  return `@font-face {
  font-family: "${name} Fallback";
  src: ${local.map((l) => `local("${l}")`).join(", ")};
  size-adjust: ${pct(sizeAdjust)};
  ascent-override: ${pct(font.ascent / font.unitsPerEm / sizeAdjust)};
  descent-override: ${pct(Math.abs(font.descent) / font.unitsPerEm / sizeAdjust)};
  line-gap-override: ${pct(font.lineGap / font.unitsPerEm / sizeAdjust)};
}`;
}

rmSync(dist, { recursive: true, force: true });
mkdirSync(join(dist, "files"), { recursive: true });

const faces: string[] = [];
const sizes: Record<string, number> = {};
for (const f of FAMILIES) {
  const pkgDir = dirname(require.resolve(`${f.pkg}/package.json`));
  for (const style of ["normal", "italic"] as const) {
    for (const [subset, range] of Object.entries(SUBSETS)) {
      const name = `${f.file}-${subset}-${f.axes}-${style}.woff2`;
      const src = join(pkgDir, "files", name);
      copyFileSync(src, join(dist, "files", name));
      sizes[name] = statSync(src).size;
      faces.push(`@font-face {
  font-family: "${f.family}";
  font-style: ${style};
  font-weight: ${f.weight};
  font-display: swap;
  src: url("./files/${name}") format("woff2");
  unicode-range: ${range};
}`);
    }
  }
  faces.push(fallbackFace(f.family, f.metrics, f.fallback.metrics, f.fallback.local));
  copyFileSync(join(pkgDir, "LICENSE"), join(dist, "files", `${f.file}-LICENSE.txt`));
}

writeFileSync(join(dist, "fonts.css"), `/* Fontes da LIMIA. Gerado por @limia/fonts; não edite. Licença: SIL OFL 1.1 (dist/files/*-LICENSE.txt). */\n\n${faces.join("\n\n")}\n`);

// Orçamento: a primeira visita em português baixa só os arquivos latin, sem itálico.
const firstVisit = Object.entries(sizes).filter(([n]) => /-latin-(?!ext-)/.test(n) && n.endsWith("-normal.woff2"));
const total = firstVisit.reduce((s, [, b]) => s + b, 0);
writeFileSync(join(dist, "budget.json"), JSON.stringify({ firstVisitBytes: total, files: Object.fromEntries(firstVisit) }, null, 2) + "\n");
console.log(`@limia/fonts: ${faces.length} @font-face; primeira visita ${(total / 1024).toFixed(1)} KB`);
