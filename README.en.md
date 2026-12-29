# limia

[Português](README.md) · **English**

Visual identity and design system of **LIMIA**, the personal brand of Otávio Lima, a Brazilian frontend developer.

> **Status:** version 1.0, published on npm as `@limia-ds` (`npm install @limia-ds/react @limia-ds/tokens @limia-ds/fonts`). Accessibility target: WCAG 2.2 AA; the manual screen reader test (VoiceOver and NVDA) is still to be recorded. The identity is still a **proposal to validate**: nothing here has been tested with people yet. Color contrast was calculated by script, which is not a conformance claim. What's left is in the [release review](docs/14-release-review.md).

**Essence:** "Cuidar bem, crescer junto" (take good care, grow together). **Promise:** "Bem-feito, para todo mundo" (well made, for everyone).

![Rodela lapidada](assets/symbol/rodela/final/limia-rodela.svg)

## Documents

Documentation, code and comments are in English; only the README also has a Portuguese version.

| # | Document | Contents |
|---|---|---|
| 1 | [Brand strategy summary](docs/01-strategy.md) | Essence, purpose, positioning, values, three layers, principles, tone of voice |
| 2 | [Personality translation matrix](docs/02-translation-matrix.md) | Each personal requirement → design decision; resolved tensions |
| 3 | [Creative territories](docs/03-territories.md) | Corte, Lioz and Pista; recommendation: **Corte** |
| 4 | [Symbol and identity](docs/04-symbol-and-identity.md) | Rodela lapidada, wordmark, versions, favicon, misuse |
| 5 | [Visual foundations](docs/05-foundations.md) | Color, typography, layout, density, shapes, iconography, motion |
| 6 | [Token architecture](docs/06-tokens.md) | Three levels, naming, W3C JSON, CSS, custom themes, Figma |
| 7 | [Components](docs/07-components.md) | Prioritized inventory and core specs |
| 8 | [Demo applications](docs/08-applications.md) | Product site, AI playground, learning experience |
| 9 | [Implementation plan](docs/09-implementation-plan.md) | Phases, dependencies, completion criteria |
| 10 | [Validation checklist](docs/10-checklist.md) | Visual, functional and accessibility |
| 11 | [Adherence audit](docs/11-audit.md) | Each requirement from the brief, where it is met, gaps |
| 12 | [Tech stack and decisions](docs/12-tech-stack.md) | Each technology chosen and why; open decisions |
| 13 | [Storybook stories](docs/13-storybook-stories.md) | How every story is laid out: description, centered cards, one titled card per variant |
| 14 | [Release review](docs/14-release-review.md) | Each checklist item with its evidence, and the status of each audit gap for 1.0 |
| 15 | [Learning plan](docs/15-learning-plan.md) | The lessons at `/learn/`: 13 tracks on modern frontend, lesson by lesson, and what a lesson needs to ship |
| — | [Architecture decision records](docs/adr/README.md) | Monorepo, computed tokens, CSS layers and proposed decisions |
| — | [Colors and contrast (generated)](docs/generated/colors-and-contrast.md) | Every step in HEX and OKLCH; pairs checked in the LIMIA and test themes |

## Development

Requires Node 22.23.4 or newer (Astro 7 needs it) and pnpm (`corepack enable`).

```bash
pnpm install
pnpm check
```

`pnpm check` builds, typechecks and runs the tests of every package:

| Package | What it has |
|---|---|
| [`@limia-ds/tokens`](packages/tokens) | Tokens in CSS, JS and JSON; `createTheme` for custom themes; contrast report |
| [`@limia-ds/fonts`](packages/fonts) | Self-hosted Fraunces and Atkinson Hyperlegible, with metric-adjusted fallbacks |
| [`@limia-ds/stylelint-config`](packages/stylelint-config) | Rules that make components use semantic tokens only |
| [`@limia-ds/react`](packages/react) | P0 React components and a command palette, with Storybook, tests in Chrome and axe in every theme |
| [`@limia-ds/ai`](packages/ai) | Lets a model build screens with LIMIA components only: catalog, output schema, validator with fixable errors, renderer and JSX export |
| [`@limia-ds/mcp`](packages/mcp) | MCP server: any AI assistant (Claude, Cursor) reads the catalog and tokens and validates its screens, with no model calls |

Apps:

| App | What it has | Run |
|---|---|---|
| [`apps/site`](apps/site) | The LIMIA site: landing page that explains the system, and the lessons ("Visible focus" first), in English and Portuguese | `pnpm dev:site` |
| [`apps/docs`](apps/docs) | Documentation site: foundations, themes, accessibility and one page per component, generated from the stories | `pnpm dev:docs` |
| [`apps/evals`](apps/evals) | AI layer evals: 58 prompts scored on valid screens, tokens only, axe and cost; [results](docs/generated/ai-evals.md) | `pnpm evals` |
| [`apps/playground`](apps/playground) | AI playground: describe a screen and Claude builds it with LIMIA components only, validated before you see it, with a live theme builder | `pnpm dev:playground` |

App checks (axe in light and dark, reflow, keyboard, quiz): `pnpm test:e2e:apps`. Lighthouse on every page: `pnpm lighthouse`.

Storybook: `pnpm dev` (or `pnpm storybook`), on port 6006. End-to-end checks (axe, visual, reflow, 30% longer text): `pnpm test:e2e`. Tests use the installed Google Chrome.

Theme demo: run `python3 -m http.server 4174 --directory packages` and open `http://localhost:4174/tokens/demo/`.

## Palette and contrast

The palette is generated from OKLCH in `packages/tokens`, and semantic pairs are checked with the WCAG 2.x contrast formula:

```bash
node scripts/palette.mjs
```

It writes `docs/generated/colors-and-contrast.md` and `docs/generated/palette.json`. With `--check`, it fails if they are out of date.

## Symbol

The symbol is the **Rodela lapidada** (faceted lime wheel). The reference versions are generated from its geometry:

```bash
python3 scripts/symbol.py
```

It writes `assets/symbol/rodela/final/` and `assets/symbol/rodela/preview.html`. Earlier concepts live in `assets/symbol/archive/`. The final version will be redrawn in Figma (Phase 1).

## Context

LIMIA started as the "AI design system" portfolio project: a complete, accessible system where the AI only builds screens from its components and tokens, with automatic validation and evals in CI. That technical plan still holds; the brand gives it a personal identity. The AI layer is Phase 5 of the [implementation plan](docs/09-implementation-plan.md).

## Contributing

Contributions are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) for the setup, the flow (a pull request to `main` with a changeset) and the rules every change follows. Everyone follows the [code of conduct](CODE_OF_CONDUCT.md); report security problems privately, as in [SECURITY.md](SECURITY.md). LIMIA is under the [MIT license](LICENSE).
