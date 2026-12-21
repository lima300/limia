# 6. Token architecture

Tokens are the system's *mise en place*: everything separated, named and in place before cooking. This section is for people who implement and for people who are learning: each block starts with the concept and ends with the code.

## 6.1 The three levels

```
Primitives            Semantic                      Component
(what exists)         (what it is for)              (where it is used)

lime-400  ─────────►  color.action.primary.bg  ───► button.primary.bg
  #BDE33A             (dark theme)                   (dark theme)

casca-800 ─────────►  color.action.primary.bg  ───► button.primary.bg
  #1C3A29             (light theme)                  (light theme)
```

| Level | Question it answers | Example | Who can use it |
|---|---|---|---|
| **1. Primitives** | Which values exist? | `color.lime.400`, `space.4`, `duration.base` | Only semantic tokens |
| **2. Semantic** | What is this value for? | `color.text.primary`, `color.border.control`, `color.feedback.danger.text` | Components and pages |
| **3. Component** | Which decision is specific to this component? | `button.primary.bg`, `input.border.invalid` | Only the component itself |

**Rules:**
1. Components **never** read primitives. This is what lets you swap the theme (or the whole brand) without touching components.
2. A component token exists only when the decision is truly specific. If `card.bg` is always `color.surface.default`, the component uses the semantic token directly.
3. Themes change **only** the semantic layer.

## 6.2 Naming convention

- **Code, tokens and documentation in English** (international collaboration). Only the README also has a Portuguese version (`README.md` in Portuguese, `README.en.md` in English).
- **Brand proper nouns** stay in the primitives (`casca`, `lioz`, `atlantico`), because they tell the story. In the semantic tokens, only function names.
- **CSS prefix:** `--lm-`.

| Level | Pattern | Examples |
|---|---|---|
| Primitive | `{category}.{family}.{step}` | `color.casca.800`, `space.6`, `radius.md`, `font.family.display` |
| Semantic | `{category}.{role}.{variant}.{state}` | `color.text.secondary`, `color.action.primary.bg-hover`, `color.feedback.success.text` |
| Component | `{component}.{part}.{property}.{state}` | `button.primary.bg`, `input.border.focus`, `tabs.indicator.color` |

In CSS, dots become hyphens: `color.action.primary.bg-hover` → `--lm-color-action-primary-bg-hover`.

## 6.3 Example in JSON (W3C Design Tokens format)

`tokens/primitives/color.json`
```json
{
  "color": {
    "$type": "color",
    "lime": {
      "200": { "$value": "#D9F397", "$extensions": { "limia.oklch": "oklch(92.5% 0.12 122)" } },
      "400": { "$value": "#BDE33A", "$description": "Polpa: signature energy color", "$extensions": { "limia.oklch": "oklch(86% 0.19 122)" } }
    },
    "casca": {
      "700": { "$value": "#2A4E3A" },
      "800": { "$value": "#1C3A29", "$description": "Casca: structural color" },
      "900": { "$value": "#0F271A" },
      "950": { "$value": "#07180F" }
    },
    "lioz": {
      "50":  { "$value": "#FCFAF6" },
      "500": { "$value": "#96928B" },
      "700": { "$value": "#585550" }
    }
  }
}
```

`tokens/semantic/light.json`
```json
{
  "color": {
    "$type": "color",
    "bg":      { "page": { "$value": "{color.lioz.50}" } },
    "surface": { "default": { "$value": "{color.white}" } },
    "text": {
      "primary":   { "$value": "{color.casca.950}" },
      "secondary": { "$value": "{color.lioz.700}" }
    },
    "border":  { "control": { "$value": "{color.lioz.500}", "$description": "3.10:1 on white (computed)" } },
    "action": {
      "primary": {
        "bg":       { "$value": "{color.casca.800}" },
        "bg-hover": { "$value": "{color.casca.900}" },
        "fg":       { "$value": "{color.white}" }
      }
    },
    "focus": {
      "ring": { "$value": "{color.casca.950}" },
      "halo": { "$value": "{color.lime.300}" }
    }
  }
}
```

`tokens/semantic/dark.json` uses the same keys, with different values:
```json
{
  "color": {
    "$type": "color",
    "bg":      { "page": { "$value": "{color.casca.950}" } },
    "surface": { "default": { "$value": "{color.casca.900}" } },
    "text":    { "primary": { "$value": "{color.lioz.50}" }, "secondary": { "$value": "{color.lioz.300}" } },
    "action":  { "primary": { "bg": { "$value": "{color.lime.400}" }, "bg-hover": { "$value": "{color.lime.300}" }, "fg": { "$value": "{color.casca.950}" } } },
    "focus":   { "ring": { "$value": "{color.lime.400}" }, "halo": { "$value": "transparent" } }
  }
}
```

## 6.4 Example in CSS Custom Properties (generated output)

```css
/* primitives.css — generated; do not edit */
:root {
  --lm-color-lime-400: #BDE33A;
  --lm-color-casca-800: #1C3A29;
  --lm-color-casca-950: #07180F;
  --lm-color-lioz-50: #FCFAF6;
  --lm-space-4: 1rem;
  --lm-radius-md: 0.5rem;
  --lm-duration-base: 220ms;
  --lm-ease-enter: cubic-bezier(0.05, 0.7, 0.1, 1);
}

/* semantic.css — themes */
:root,
[data-theme="light"] {
  color-scheme: light;
  --lm-color-bg-page: var(--lm-color-lioz-50);
  --lm-color-text-primary: var(--lm-color-casca-950);
  --lm-color-action-primary-bg: var(--lm-color-casca-800);
  --lm-color-action-primary-fg: #FFFFFF;
  --lm-color-focus-ring: var(--lm-color-casca-950);
}

[data-theme="dark"] {
  color-scheme: dark;
  --lm-color-bg-page: var(--lm-color-casca-950);
  --lm-color-text-primary: var(--lm-color-lioz-50);
  --lm-color-action-primary-bg: var(--lm-color-lime-400);
  --lm-color-action-primary-fg: var(--lm-color-casca-950);
  --lm-color-focus-ring: var(--lm-color-lime-400);
}

/* Follows the system when the person has not chosen a theme */
@media (prefers-color-scheme: dark) {
  :root:not([data-theme]) { /* same values as [data-theme="dark"] */ }
}

/* Inverse surfaces take the opposite mode */
:root [data-surface="inverse"],
[data-theme="light"] [data-surface="inverse"] { color-scheme: dark; /* dark values */ }
[data-theme="dark"] [data-surface="inverse"] { color-scheme: light; /* light values */ }

/* button.css — component tokens point to semantic tokens */
.lm-button {
  --lm-button-primary-bg: var(--lm-color-action-primary-bg);
  --lm-button-primary-fg: var(--lm-color-action-primary-fg);
  --lm-button-radius: var(--lm-radius-md);
}
```

**Inverse surfaces:** `<Box surface="inverse">` renders `data-surface="inverse"`, and the tokens give that scope the opposite mode's semantic values: a light page gets a dark band, a dark page a light one. The band's background is that mode's `bg/page`, and every component inside (text, buttons, links, fields, focus) uses pairs already checked for that mode, with no per-component overrides. `createTheme` writes the same blocks for custom themes. Limit: in a region with its own `data-theme` inside a page with another theme, the page's dark rule wins; one theme per page plus inverse bands is the supported case.

**System high contrast:** in `@media (forced-colors: active)`, components use the system colors (`CanvasText`, `ButtonText`, `Highlight`) and transparent borders become visible (`border: 1px solid transparent` shows up in forced mode).

## 6.5 File organization and build

Implemented in `packages/tokens` (Phase 2). Colors are **computed** in TypeScript and the rest is **declared** in W3C JSON; the reason is in [ADR 0002](adr/0002-computed-tokens.md).

```
packages/tokens/
  src/
    ramps.ts          OKLCH ramps (LIMIA's and the ones generated from seeds)
    roles.ts          semantic roles (light and dark) and contrast pairs
    scales.ts         radii, control height, families, elevation
    create-theme.ts   createTheme: seeds → full theme, with contrast checked
    themes/limia.ts   the default theme, created with createTheme in strict mode
    themes/samples.ts three test themes (oceano, grafite, contraste)
  tokens/base/        hand-written W3C JSON: space, shape, typography, motion, layout
  scripts/build.ts    generates the W3C JSON for colors and runs Style Dictionary
  dist/ (generated)
    css/limia.css            tokens in @layer limia.tokens (light, dark, system, compact density)
    css/sample-themes.css    test themes, outside the default CSS
    tokens.js, tokens.d.ts   token names (TokenName = "color.text.primary" | ...)
    json/tokens.flat.json    resolved values (AI manifest)
    json/limia.dtcg.json     everything in W3C JSON (Figma import)
packages/fonts/       self-hosted fonts and fallbacks with adjusted metrics
packages/stylelint-config/  rules limia/use-tokens and limia/no-primitive-colors
```

- **Build:** Style Dictionary v5 merges the hand-written and the generated JSON, and produces CSS, JS and JSON. `pnpm build` at the root.
- **CI:** the LIMIA theme runs in strict mode, so a pair below the minimum breaks the build. A test checks, role by role, that the Style Dictionary CSS and `createTheme` produce the same colors. `node scripts/palette.mjs --check` fails if [the color documentation](generated/colors-and-contrast.md) is out of date.
- **Lint:** `@limia-ds/stylelint-config` rejects raw HEX, `rgb()`, `px`, `rem`, durations and weights in components (`limia/use-tokens`) and any primitive color (`limia/no-primitive-colors`). Component tokens (`--lm-button-gap: 6px`) may have their own value.
- **Layers:** `@layer limia.reset, limia.tokens, limia.components, limia.theme`. The application's CSS stays outside layers and wins without `!important` ([ADR 0003](adr/0003-css-layers.md)).

## 6.6 Mapping between Figma and code

| Figma | Code |
|---|---|
| **Primitives** variable collection (one mode) | `primitives` in `dist/json/limia.dtcg.json` |
| **Semantic** collection with **Light** and **Dark** modes | `light` and `dark` in `dist/json/limia.dtcg.json` |
| **Component** collection (only where there is a specific decision) | component tokens, from Phase 3 on |
| Variable name `color/text/primary` | Token `color.text.primary` → `--lm-color-text-primary` |
| Text styles `display/xl`, `body/md` | Composite tokens `typography.display-xl` |
| Effect styles `elevation/2` | `--lm-elevation-2` |

**Source of truth:** the `@limia-ds/tokens` package in the repository. Figma syncs from `dist/json/limia.dtcg.json` (a variable import plugin or a script using the Variables REST API). A token change comes in through a pull request, with a changeset and a changelog note.

## 6.7 Composite typography tokens

```json
{
  "typography": {
    "$type": "typography",
    "display-xl": {
      "$value": {
        "fontFamily": "{font.family.display}",
        "fontSize": { "value": 3, "unit": "rem" },
        "fontWeight": 400,
        "lineHeight": 1.02,
        "letterSpacing": { "value": -0.02, "unit": "em" }
      },
      "$extensions": {
        "limia.fluid": { "min": "3rem", "max": "5.5rem", "minViewport": "25rem", "maxViewport": "90rem" },
        "limia.fontVariationSettings": "'SOFT' 50, 'WONK' 0"
      }
    },
    "body-md": {
      "$value": {
        "fontFamily": "{font.family.sans}",
        "fontSize": { "value": 1, "unit": "rem" },
        "fontWeight": 400,
        "lineHeight": 1.6,
        "letterSpacing": { "value": 0, "unit": "em" }
      }
    }
  }
}
```

The W3C format expects fixed dimensions, so the fluid size lives in `$extensions.limia.fluid` (only `min` and `max`). The build assembles a `clamp()` that goes from the minimum at 400px to the maximum at 1280px wide, and uses the minimum value on platforms without support for fluid values.

In CSS, each typography token becomes separate variables (`--lm-typography-body-md-font-size`, `-line-height`, `-font-weight`, `-letter-spacing` and, in Fraunces headings, `-font-variation-settings`). The family does **not** go into these variables: components use `--lm-font-family-sans` or `-display` directly. A variable that points to another one is resolved at `:root`, and a theme that changes the family in one part of the page would not reach it.

## 6.8 Custom themes

People who use the system can create their own theme, and every component adapts. **The default is still the LIMIA theme**, light and dark: with no theme configured, everything looks exactly as designed.

### Why components adapt on their own

- Components read only semantic tokens (`action/primary/bg`) and component tokens (`button-radius`), never primitives (`lime-400`). Stylelint enforces this.
- A theme is just another set of values for the same roles. Changing `data-theme` on any element changes the theme of everything inside it: you can apply it to a section or show several themes side by side on the same page.
- There is no required ThemeProvider, no re-render and no JavaScript. A React `<ThemeProvider>` may exist as an optional convenience.
- LIMIA itself is defined with the same structure (`limiaTheme`). The default theme has no special access, which keeps the system honest.

### Level 1: seeds (the path for most people)

About eight values generate a full theme:

```ts
import { createTheme } from "@limia-ds/tokens";

export const acme = createTheme({
  name: "acme",
  brand: "#2A5FAB",          // main color: buttons, focus, selection
  accent: "#F5A91F",         // optional: the expressive moment
  neutral: "warm",           // warm | cool | pure
  radius: "round",           // sharp | default | round
  density: "comfortable",    // compact | default | comfortable
  fonts: { display: "Playfair Display", sans: "Inter" },
});
```

What `createTheme` does:

1. **Generates full scales** from each seed, with the same lightness curve as the LIMIA palette (reusing the logic from `scripts/palette.mjs`). The new theme inherits the system's visual rhythm.
2. **Maps the scales to the same roles** as LIMIA, in the light and dark themes, automatically.
3. **Checks the contrast** of every allowed pair. If a pair fails, it adjusts the lightness until it passes and reports what changed. In strict mode, it fails instead of adjusting.
4. **Generates a CSS block** scoped to `[data-theme="acme"]` and `[data-theme="acme-dark"]`, inside the `theme` layer.

### Level 2: overriding roles (advanced)

Any semantic or component token can be overridden, such as `button-radius` or `surface/default`. The same contrast check applies.

### Level 3: what stays locked

| Rule | Why |
|---|---|
| **Status colors** (success, warning, danger, info) do not derive from the brand | The rule "the brand never communicates status" holds for any theme: a green brand still has a distinct success color. |
| **The focus ring** always reaches 3:1 against the background | WCAG 2.4.7 and 1.4.11, in any theme. |
| **Touch targets** never go below 24px (44px on touch) | Density changes spacing, not the minimum target (WCAG 2.5.8). |

### What belongs to the LIMIA brand and what belongs to the system

The Rodela, the arch mask and the polpa underline belong to the brand. A custom theme changes the colors, but the signature spots still exist (the expressive moment, the link underline) and are filled by the `accent` seed, or by `brand` when there is no `accent`.

### How it is implemented

- **Single recipe:** `src/roles.ts` links each of the 61 roles to a ramp step (`brand`, `accent`, `neutral` or status) in light and dark modes. LIMIA is the same recipe with the `casca`, `lime` and `lioz` ramps.
- **The seed sets hue and chroma; lightness comes from the LIMIA curve.** That is why a bright yellow brand does not break contrast: step 800 stays dark.
- **Automatic adjustment:** when a pair fails, `createTheme` moves the foreground's lightness; if it has nowhere to go (white text), it moves the background. Each adjustment shows up in `theme.adjustments` and in a comment in the generated CSS.
- **Locks:** overriding `feedback.*` or `action.danger.*` throws an error; no density produces a control below 1.5rem (24px); the focus ring is among the checked pairs.
- **Test themes:** `oceano` (blue and orange, cool neutrals, round corners), `grafite` (pure neutrals, square corners, compact) and `contraste` (black and yellow). All three pass without any adjustment.

### Distribution

- `@limia-ds/tokens/css` ships only the LIMIA theme (light and dark).
- `createTheme` runs at build time (generates static CSS) or at runtime (for the Playground theme builder).
- In Figma, each custom theme becomes another mode of the color collection. This requires the Professional plan; on Starter, it would be one more collection per theme.
