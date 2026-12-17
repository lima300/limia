# 12. Tech stack and decisions

Each choice serves the same goals as the design: work well, be accessible by default and show good judgment to whoever reads the code. This document says **what** was chosen and **why**. The decisions are recorded as ADRs in [`docs/adr/`](adr/README.md).

## 12.1 Repository and publishing

| Choice | Why |
|---|---|
| **pnpm workspaces** | Several packages (`tokens`, `react`, `ai`, docs, applications) in a single repository. pnpm is fast, uses less disk space and, because it is strict, flags when a package uses something it has not declared. |
| **Turborepo** | Builds in the right order (tokens → components → applications) and caches: CI only rebuilds what changed. |
| **Changesets** | Each change declares the version and the changelog line it produces. This is how real design systems publish, and it gives the Phase 6 1.0 a clean history. |

Planned structure:

```
packages/
  tokens/        # DTCG JSON, Style Dictionary build, createTheme, contrast report
  react/         # components, CSS Modules, Storybook stories
  ai/            # manifest, UI tree schema, validator, renderer
  mcp/           # MCP server for AI assistants
apps/
  docs/          # documentation site
  portfolio/     # personal presentation page
  playground/    # LIMIA Playground (includes the theme builder)
```

## 12.2 Tokens: a single source

| Choice | Why |
|---|---|
| **W3C Design Tokens format (DTCG JSON)** | It is the industry standard: Figma, Style Dictionary and other tools read the same file. No vendor lock-in. |
| **Three levels: primitives → semantic → component** | Components read only the semantic and component levels, never primitives. **This rule is what makes custom themes possible** ([6.8](06-tokens.md#68-custom-themes)). |
| **Style Dictionary v5** | Generates CSS, JS and JSON from the W3C JSON, and assembles the fluid typography `clamp()` values from `$extensions.limia.fluid`. Colors come in already computed by `createTheme` ([ADR 0002](adr/0002-computed-tokens.md)). |
| **CSS Custom Properties with the `--lm-` prefix** | Theme switching at runtime, with no rebuild and no JavaScript: one attribute is enough (`[data-theme="dark"]`). |
| **Colors in OKLCH + `scripts/palette.mjs`** | OKLCH keeps steps visually even across hues. The script checks the contrast of every allowed pair and, in CI, rejects any color change that breaks contrast. |

## 12.3 Components

| Choice | Why |
|---|---|
| **React + TypeScript** | It is what most companies use. Typed props turn rules into code: `IconButton` does not compile without `aria-label`. |
| **React Aria for complex components** (Tabs, Menu, Combobox, Table, Tooltip, Toast) | Keyboard and screen reader support in these components has dozens of edge cases, already tested by Adobe across several screen readers. Not rewriting it is the senior decision. |
| **Native elements for simple components** (`<button>`, `<dialog>`, `<select>`, native checkbox) | The browser already does it right, it works better on mobile and it costs no JavaScript. |
| **CSS Modules + `@layer`** | Styles isolated per component and zero runtime cost. The `limia.reset → limia.tokens → limia.components → limia.theme` layers are prefixed so they do not collide with other libraries' layers; the application's CSS stays outside layers and wins without `!important` ([ADR 0003](adr/0003-css-layers.md)). |
| **stylelint 17 with custom rules** | `limia/use-tokens` blocks raw colors, sizes, durations and weights; `limia/no-primitive-colors` blocks primitive colors. Custom rules explain the why in the message and do not depend on third-party plugins. |
| **Self-hosted fonts, with adjusted fallbacks** (Fraunces, Atkinson Hyperlegible Next and Mono) | No calls to Google at runtime (privacy and speed). The fallback fonts have adjusted metrics so the text does not jump when the real font loads. |

## 12.4 Quality

| Choice | Why |
|---|---|
| **Storybook** | Every state visible and documented; the stories are also the base for the tests. |
| **Vitest + Testing Library** | Fast tests that check what the person sees and does, not the implementation. |
| **Playwright + axe + visual regression** | Keyboard in a real browser, automatic accessibility checks on every story and screenshot comparison in the light theme, the dark theme and a test theme. |
| **Manual testing with VoiceOver and NVDA, recorded per component** | Automated tools catch only some accessibility problems. The manual record is what allows the documentation to claim more. |

## 12.5 AI layer (Phase 5)

| Choice | Why |
|---|---|
| **Component manifest + JSON Schema for the UI tree** | The AI does not write free-form JSX: it produces a tree that can only use components, props and tokens that exist. |
| **Validator + renderer** | Invalid output is rejected with a reason the model can fix. This is what makes "AI constrained to the design system" verifiable. |
| **MCP server** | Any AI assistant (Claude, Cursor and others) asks which components exist and how to use them, and gets validated output. |
| **Evals in CI** | At least 50 prompts scored on valid schema, token-only usage and axe violations. Numbers, not just a demo. |
| **Only semantic token names in the output** | The generated screen respects any active theme, including custom ones. |

## 12.6 Open decisions (proposed ADRs)

| Decision | Recommendation | Reason |
|---|---|---|
| Documentation site | **Astro** | Content is almost all static, fast, with React islands for the live examples. |
| Portfolio | **Astro** or Next.js | Astro if it is mostly content; Next.js if the playground and the portfolio share the same application. |
| Schema library for the AI layer | **Zod** | A single definition generates the JSON Schema and the TypeScript types. |
| React Aria | Confirm in Phase 3 | Already recommended in [7.1](07-components.md#71-prioritized-inventory); alternatives and costs in [ADR 0004](adr/0004-react-aria.md). |

The full records: [0005](adr/0005-docs-site.md) (documentation site), [0006](adr/0006-portfolio.md) (portfolio), [0007](adr/0007-ai-schema.md) (AI schema).

## 12.7 Environment

- **Node 22.18 or newer** (the project uses 22, in `.nvmrc`): the build scripts are TypeScript run directly by Node, with no compilation.
- **pnpm** (version pinned in `packageManager`; `corepack enable` installs it).
- Exact dependency versions, without `^`, so the build is reproducible.
