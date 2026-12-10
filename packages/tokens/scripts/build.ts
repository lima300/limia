// Build dos tokens da LIMIA.
//
// 1. Gera em DTCG as partes calculadas (cores em OKLCH, raios, altura dos
//    controles, famílias tipográficas e elevação) a partir de limiaTheme.
//    O resto (espaço, tipografia, movimento, camadas) é escrito à mão em tokens/base.
// 2. O Style Dictionary transforma tudo em CSS, JS/TS e JSON.
//
// Uso: node scripts/build.ts

import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import StyleDictionary from "style-dictionary";
import type { DesignTokens, TransformedToken } from "style-dictionary/types";
import { formattedVariables } from "style-dictionary/utils";
import {
  colorValue, CONTROL_SIZE, ELEVATION, limiaTheme, MODES, ROLE_NAMES, ROLES, sampleThemes,
  type Mode, type Role,
} from "../src/index.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const gen = join(dist, "dtcg");
const PREFIX = "lm";

// ---------- 1. DTCG gerado ----------

const set = (obj: Record<string, unknown>, path: string[], value: unknown) => {
  let node = obj;
  for (const key of path.slice(0, -1)) node = (node[key] ??= {}) as Record<string, unknown>;
  node[path.at(-1)!] = value;
};

function primitivesDTCG(): DesignTokens {
  const color: Record<string, unknown> = {
    $type: "color",
    white: { $value: "#FFFFFF" },
    black: { $value: "#000000" },
  };
  for (const [ramp, steps] of Object.entries(limiaTheme.ramps)) {
    color[ramp] = Object.fromEntries(
      Object.entries(steps).map(([step, sw]) => [step, { $value: sw.hex, $extensions: { "limia.oklch": sw.oklch } }]),
    );
  }
  return {
    color,
    radius: { $type: "dimension", ...Object.fromEntries(Object.entries(limiaTheme.radius).map(([k, v]) => [k, { $value: v }])) },
    size: {
      $type: "dimension",
      control: Object.fromEntries(Object.entries(limiaTheme.controlSize).map(([k, v]) => [k, { $value: v }])),
    },
    font: {
      family: {
        $type: "fontFamily",
        display: { $value: limiaTheme.fonts.display },
        sans: { $value: limiaTheme.fonts.sans },
        mono: { $value: limiaTheme.fonts.mono },
      },
    },
  } as DesignTokens;
}

function semanticDTCG(mode: Mode): DesignTokens {
  const out: Record<string, unknown> = {};
  for (const role of ROLE_NAMES) {
    const c = limiaTheme.colors[mode][role];
    const ref = ROLES[role as Role][mode];
    // A LIMIA roda em modo estrito, então toda cor opaca aponta para uma primitiva.
    const value = c.alpha < 1 || !c.primitive ? colorValue(c) : `{color.${c.primitive.replace("-", ".")}}`;
    set(out, ["color", ...role.split(".")], { $type: "color", $value: value, $extensions: { "limia.recipe": ref } });
  }
  out.elevation = Object.fromEntries(
    Object.entries(ELEVATION[mode]).map(([k, v]) => [k, { $type: "shadow", $value: v }]),
  );
  return out as DesignTokens;
}

rmSync(dist, { recursive: true, force: true });
mkdirSync(gen, { recursive: true });
const write = (file: string, data: unknown) => writeFileSync(file, JSON.stringify(data, null, 2) + "\n");
write(join(gen, "primitives.json"), primitivesDTCG());
for (const mode of MODES) write(join(gen, `${mode}.json`), semanticDTCG(mode));

// ---------- 2. Style Dictionary ----------

const FLUID_VIEWPORT = { min: 25, max: 80 }; // rem: 400px → 1280px
const round = (n: number) => Number(n.toFixed(4));

/** clamp() que vai de `min` em 400px a `max` em 1280px de largura. */
export function fluid(min: string, max: string): string {
  const a = parseFloat(min), b = parseFloat(max);
  const slope = (b - a) / (FLUID_VIEWPORT.max - FLUID_VIEWPORT.min);
  const intercept = a - slope * FLUID_VIEWPORT.min;
  return `clamp(${min}, ${round(intercept)}rem + ${round(slope * 100)}vw, ${max})`;
}

const KEBAB: Record<string, string> = {
  fontSize: "font-size", fontWeight: "font-weight", lineHeight: "line-height", letterSpacing: "letter-spacing",
};

// Expande cada token de tipografia em variáveis separadas. A família fica de fora
// do CSS de propósito: uma variável que aponta para outra é resolvida no :root, e
// um tema que troca --lm-font-family-* num trecho da página não chegaria até ela.
StyleDictionary.registerPreprocessor({
  name: "limia/typography",
  preprocessor: (tokens) => {
    const typo = (tokens as Record<string, Record<string, any>>).typography;
    if (!typo) return tokens;
    for (const [name, token] of Object.entries(typo)) {
      if (name.startsWith("$")) continue;
      const v = token.$value as Record<string, string | number>;
      const fluidExt = token.$extensions?.["limia.fluid"] as { min: string; max: string } | undefined;
      const group: Record<string, unknown> = {};
      for (const [prop, cssName] of Object.entries(KEBAB)) {
        let value = v[prop];
        if (prop === "fontSize" && fluidExt) value = fluid(fluidExt.min, fluidExt.max);
        group[cssName] = { $type: prop === "fontWeight" ? "fontWeight" : prop === "lineHeight" ? "number" : "dimension", $value: value };
      }
      const fvs = token.$extensions?.["limia.fontVariationSettings"];
      if (fvs) group["font-variation-settings"] = { $type: "string", $value: fvs };
      typo[name] = group;
    }
    delete typo.$type;
    return tokens;
  },
});

StyleDictionary.registerFormat({
  name: "limia/css-block",
  format: async ({ dictionary, options }) => {
    const vars = formattedVariables({
      format: "css", dictionary, outputReferences: options.outputReferences, usesDtcg: true,
    });
    const extra = options.colorScheme ? `  color-scheme: ${options.colorScheme};\n` : "";
    return `${options.selector} {\n${extra}${vars}\n}\n`;
  },
});

StyleDictionary.registerFormat({
  name: "limia/js-names",
  format: async ({ dictionary }) => {
    const entries = dictionary.allTokens.map((t: TransformedToken) => [t.path.join("."), `var(--${t.name})`]);
    return `// Gerado por @limia/tokens. Não edite.\nexport const tokens = ${JSON.stringify(Object.fromEntries(entries), null, 2)};\n`;
  },
});

StyleDictionary.registerFormat({
  name: "limia/dts-names",
  format: async ({ dictionary }) => {
    const names = dictionary.allTokens.map((t: TransformedToken) => JSON.stringify(t.path.join(".")));
    return `// Gerado por @limia/tokens. Não edite.\nexport type TokenName =\n  | ${names.join("\n  | ")};\nexport declare const tokens: Record<TokenName, string>;\n`;
  },
});

const transforms = ["attribute/cti", "name/kebab", "cubicBezier/css"];
const base = [join(root, "tokens/base/*.json"), join(gen, "primitives.json")];
const isSemantic = (t: TransformedToken) => /(light|dark)\.json$/.test(t.filePath);

const sdLight = new StyleDictionary({
  source: [...base, join(gen, "light.json")],
  preprocessors: ["limia/typography"],
  usesDtcg: true,
  log: { verbosity: "silent", warnings: "disabled" },
  platforms: {
    css: {
      transforms, prefix: PREFIX, buildPath: join(dist, "parts") + "/",
      files: [
        { destination: "primitives.css", format: "limia/css-block", filter: (t) => !isSemantic(t), options: { selector: ":root", outputReferences: true } },
        { destination: "light.css", format: "limia/css-block", filter: isSemantic, options: { selector: ':root,\n[data-theme="light"]', colorScheme: "light", outputReferences: true } },
      ],
    },
    js: {
      transforms, prefix: PREFIX, buildPath: dist + "/",
      files: [
        { destination: "tokens.js", format: "limia/js-names" },
        { destination: "tokens.d.ts", format: "limia/dts-names" },
      ],
    },
    json: {
      transforms, prefix: PREFIX, buildPath: join(dist, "json") + "/",
      files: [{ destination: "tokens.flat.json", format: "json/flat" }],
    },
  },
});

const sdDark = new StyleDictionary({
  source: [...base, join(gen, "dark.json")],
  preprocessors: ["limia/typography"],
  usesDtcg: true,
  log: { verbosity: "silent", warnings: "disabled" },
  platforms: {
    css: {
      transforms, prefix: PREFIX, buildPath: join(dist, "parts") + "/",
      files: [
        { destination: "dark.css", format: "limia/css-block", filter: isSemantic, options: { selector: '[data-theme="dark"]', colorScheme: "dark", outputReferences: true } },
        { destination: "dark-auto.css", format: "limia/css-block", filter: isSemantic, options: { selector: ":root:not([data-theme])", colorScheme: "dark", outputReferences: true } },
      ],
    },
  },
});

await sdLight.buildAllPlatforms();
await sdDark.buildAllPlatforms();

// ---------- 3. CSS final ----------

const part = (f: string) => readFileSync(join(dist, "parts", f), "utf8").trimEnd();
const indent = (s: string, n = 2) => s.split("\n").map((l) => (l ? " ".repeat(n) + l : l)).join("\n");
const compact = Object.entries(CONTROL_SIZE.compact).map(([k, v]) => `  --${PREFIX}-size-control-${k}: ${v};`).join("\n");

const css = `/* LIMIA design tokens. Gerado por @limia/tokens; não edite. */

/* Ordem das camadas. O CSS da aplicação fica fora de camadas e vence sem !important. */
@layer limia.reset, limia.tokens, limia.components, limia.theme;

@layer limia.tokens {
${indent(part("primitives.css"))}

${indent(part("light.css"))}

${indent(part("dark.css"))}

  /* Segue o sistema quando a página não escolheu um tema. */
  @media (prefers-color-scheme: dark) {
${indent(part("dark-auto.css"), 4)}
  }

  /* Densidade compacta: tabelas e painéis. */
${indent(`[data-density="compact"] {\n${compact}\n}`)}

  @media (prefers-reduced-motion: reduce) {
    :root {
      --${PREFIX}-duration-fast: 0ms;
      --${PREFIX}-duration-base: 120ms;
      --${PREFIX}-duration-slow: 120ms;
      --${PREFIX}-duration-expressive: 0ms;
      --${PREFIX}-motion-distance: 0px;
    }
  }
}
`;

mkdirSync(join(dist, "css"), { recursive: true });
writeFileSync(join(dist, "css", "limia.css"), css);
rmSync(join(dist, "parts"), { recursive: true });

// Temas de teste (não fazem parte do CSS padrão): usados na demo e nos testes visuais.
writeFileSync(join(dist, "css", "sample-themes.css"), sampleThemes.map((t) => t.toCSS()).join("\n"));

// DTCG completo, para o Figma e para o manifesto da IA.
const readJSON = (f: string) => JSON.parse(readFileSync(f, "utf8"));
const baseFiles = ["space", "shape", "typography", "motion", "layout"].map((f) => readJSON(join(root, "tokens/base", `${f}.json`)));
write(join(dist, "json", "limia.dtcg.json"), {
  primitives: Object.assign({}, readJSON(join(gen, "primitives.json")), ...baseFiles),
  light: readJSON(join(gen, "light.json")),
  dark: readJSON(join(gen, "dark.json")),
});

console.log(`@limia/tokens: ${css.split("\n").filter((l) => l.includes("--lm-")).length} declarações em dist/css/limia.css`);
