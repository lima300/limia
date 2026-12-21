// LIMIA token build.
//
// 1. Writes the computed parts (OKLCH colors, radii, control height, font
//    families and elevation) as DTCG JSON from limiaTheme. The rest (space,
//    typography, motion, layers) is hand-written in tokens/base.
// 2. Style Dictionary turns everything into CSS, JS/TS and JSON.
//
// Usage: node scripts/build.ts

import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import StyleDictionary from "style-dictionary";
import type { DesignTokens, TransformedToken } from "style-dictionary/types";
import { formattedVariables } from "style-dictionary/utils";
import {
  colorValue, CONTROL_SIZE, ELEVATION, INVERSE_SURFACE, limiaTheme, MODES, ROLE_NAMES, ROLES, sampleThemes,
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
    // LIMIA runs in strict mode, so every opaque color points to a primitive.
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

/** clamp() from `min` at 400px to `max` at 1280px viewport width. */
export function fluid(min: string, max: string): string {
  const a = parseFloat(min), b = parseFloat(max);
  const slope = (b - a) / (FLUID_VIEWPORT.max - FLUID_VIEWPORT.min);
  const intercept = a - slope * FLUID_VIEWPORT.min;
  return `clamp(${min}, ${round(intercept)}rem + ${round(slope * 100)}vw, ${max})`;
}

const KEBAB: Record<string, string> = {
  fontSize: "font-size", fontWeight: "font-weight", lineHeight: "line-height", letterSpacing: "letter-spacing",
};

// Expands each typography token into separate variables. The font family is
// left out of the CSS on purpose: a variable that points to another one is
// resolved at :root, so a theme that changes --lm-font-family-* on part of the
// page would never reach it.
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
    return `// Generated by @limia-ds/tokens. Do not edit.\nexport const tokens = ${JSON.stringify(Object.fromEntries(entries), null, 2)};\n`;
  },
});

StyleDictionary.registerFormat({
  name: "limia/dts-names",
  format: async ({ dictionary }) => {
    const names = dictionary.allTokens.map((t: TransformedToken) => JSON.stringify(t.path.join(".")));
    return `// Generated by @limia-ds/tokens. Do not edit.\nexport type TokenName =\n  | ${names.join("\n  | ")};\nexport declare const tokens: Record<TokenName, string>;\n`;
  },
});

const transforms = ["attribute/cti", "name/kebab", "cubicBezier/css"];
const base = [join(root, "tokens/base/*.json"), join(gen, "primitives.json")];
const isSemantic = (t: TransformedToken) => /(light|dark)\.json$/.test(t.filePath);

// An inverse surface takes the opposite mode's semantic tokens, so everything
// inside it (text, buttons, links, focus) uses pairs already checked in that mode.
const INVERSE = INVERSE_SURFACE;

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
        { destination: "light-inverse.css", format: "limia/css-block", filter: isSemantic, options: { selector: `[data-theme="dark"] ${INVERSE}`, colorScheme: "light", outputReferences: true } },
        { destination: "light-inverse-auto.css", format: "limia/css-block", filter: isSemantic, options: { selector: `:root:not([data-theme]) ${INVERSE}`, colorScheme: "light", outputReferences: true } },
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
        { destination: "dark-inverse.css", format: "limia/css-block", filter: isSemantic, options: { selector: `:root ${INVERSE},\n[data-theme="light"] ${INVERSE}`, colorScheme: "dark", outputReferences: true } },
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

const css = `/* LIMIA design tokens. Generated by @limia-ds/tokens; do not edit. */

/* Layer order. App CSS stays unlayered and wins without !important. */
@layer limia.reset, limia.tokens, limia.components, limia.theme;

@layer limia.tokens {
${indent(part("primitives.css"))}

${indent(part("light.css"))}

${indent(part("dark.css"))}

  /* Inverse surfaces take the opposite mode. The block for dark pages comes
     last: on <html data-theme="dark"> it ties with ":root" and must win. */
${indent(part("dark-inverse.css"))}

${indent(part("light-inverse.css"))}

  /* Follow the system when the page has not chosen a theme. */
  @media (prefers-color-scheme: dark) {
${indent(part("dark-auto.css"), 4)}

${indent(part("light-inverse-auto.css"), 4)}
  }

  /* Compact density: tables and panels. */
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

// Test themes (not part of the default CSS): used by the demo and visual tests.
writeFileSync(join(dist, "css", "sample-themes.css"), sampleThemes.map((t) => t.toCSS()).join("\n"));

// Full DTCG, for Figma and for the AI manifest.
const readJSON = (f: string) => JSON.parse(readFileSync(f, "utf8"));
const baseFiles = ["space", "shape", "typography", "motion", "layout"].map((f) => readJSON(join(root, "tokens/base", `${f}.json`)));
write(join(dist, "json", "limia.dtcg.json"), {
  primitives: Object.assign({}, readJSON(join(gen, "primitives.json")), ...baseFiles),
  light: readJSON(join(gen, "light.json")),
  dark: readJSON(join(gen, "dark.json")),
});

console.log(`@limia-ds/tokens: ${css.split("\n").filter((l) => l.includes("--lm-")).length} declarations in dist/css/limia.css`);
