# 9. Phased implementation plan

The original 6-week plan (design system + AI layer) gains a validation phase and an identity phase. Total estimate: **10 to 11 weeks** at the pace of a side project alongside work.

```
F0 Validation ─► F1 Identity ─► F2 Tokens ─► F3 P0 components ─► F4 Docs + portfolio ─► F5 AI layer ─► F6 Final validation
   1 wk            1–2 wk          1 wk         2 wk                 2 wk                   2 wk           1 wk
                     └──────── F2 can start in parallel with the end of F1 (the colors already exist) ──┘
```

## F0 — Strategy validation (1 week)

**Deliverables:**
- Perception test with 5 to 8 people (recruiters and tech leads, devs, people learning): show the Corte territory and the other two, collect adjectives.
- Symbol test: show it at 16, 32 and 160px to people who do not know the brand and ask "what do you see?".
- Prior-rights search: INPI (classes 9, 41 and 42), domain, npm name (`limia`, `@limia-ds/*`), GitHub and social networks.
- Typography test: Fraunces × Newsreader in a real hero, with PT-BR sentences.

**Depends on:** nothing.
**Completion criteria:**
- At least 4 of the 5 target attributes come up spontaneously; no "is not" attribute comes up for more than one person.
- The Rodela lapidada is described as sophisticated, elegant or well-made by at least 3 of 5 people, and as a juice or food brand by at most 1.
- Name with no blocking conflict in the relevant classes (or a documented decision to go ahead anyway).

## F1 — Identity (1 to 2 weeks)

**Deliverables:** Rodela lapidada redrawn in Figma with the optical corrections from [section 4.2](04-symbol-and-identity.md#42-the-symbol-rodela-lapidada); "limia" wordmark drawn; horizontal, vertical and reduced versions; favicon and icon files; brand guidelines page.
**Depends on:** F0.
**Completion criteria:** all files from [section 4.7](04-symbol-and-identity.md#47-favicon-and-app-icon) exported; symbol checked at 16px in the light and dark themes; misuse documented with examples.

## F2 — Token foundation (1 week)

**Deliverables:** monorepo (pnpm + Turborepo) with the stack from [12](12-tech-stack.md); ADRs for the open decisions ([docs/adr](adr/README.md)); `packages/tokens` with primitives, semantics (light and dark) and a Style Dictionary build (CSS, TS, JSON); `createTheme` with a contrast report ([6.8](06-tokens.md#68-custom-themes)); `scripts/palette.mjs` integrated into CI; Figma variables synced; self-hosted fonts with adjusted fallbacks.
**Depends on:** palette (ready) and the F0 typography decision.
**Completion criteria:** CI fails contrast below the minimum; theme switching without reloading the page; stylelint blocks loose values; Figma and code with the same names; the LIMIA theme is defined with `createTheme` and comes out identical to the current values; three test themes (cool, angular, high contrast) are generated with no failing pair.

**Status (2026-12-10):** done, except for the Figma sync.

| Criterion | Status |
|---|---|
| CI fails contrast below the minimum | Done: LIMIA in strict mode, 29 pairs × 2 modes per theme |
| Theme switching without reloading the page | Done: checked in the browser with `packages/tokens/demo` |
| stylelint blocks loose values | Done: `@limia-ds/stylelint-config`, 16 tests |
| LIMIA with `createTheme`, identical to the current values | Done: the 88 primitive colors match those from phase 1; CSS and `createTheme` match role by role |
| Three test themes with no failing pair | Done: ocean, graphite and contrast, with no adjustments |
| Self-hosted fonts with adjusted fallbacks | Done: 111.5 KB on the first visit |
| Figma and code with the same names | **Pending:** the Starter plan quota ran out. `dist/json/limia.dtcg.json` is ready to import; see [figma-status](../design/figma-status.md) |

## F3 — P0 components (2 weeks)

**Deliverables:** the P0 components from the [inventory](07-components.md#71-prioritized-inventory), with Storybook, tests (Vitest + Testing Library, Playwright + axe, visual regression) and keyboard and screen reader documentation.
**Depends on:** F2.
**Completion criteria:** zero axe violations in the stories, also in a test theme; visual regression run on a second theme, proving that no component reads a primitive color; all states documented; manual test with VoiceOver and NVDA recorded per component; ADR on React Aria written; test with 30% longer text without breaking.

**Status (2026-12-10):** built in `packages/react`; the manual screen reader tests are still to do.

| Criterion | Status |
|---|---|
| Zero axe violations, also in a test theme | Done: 76 stories × 5 themes (LIMIA light and dark, ocean, graphite dark, contrast), 0 violations |
| Visual regression on a second theme; no primitive colors | Done: 152 baselines (LIMIA light and ocean). A runtime scan also checks that no element in ocean or graphite dark shows a LIMIA ramp color, and fails when one is planted |
| All states documented | Done: one story per variant and state, in Storybook |
| Manual test with VoiceOver and NVDA per component | **Pending:** needs a person with the screen readers. Log in [packages/react/ACCESSIBILITY.md](../packages/react/ACCESSIBILITY.md#manual-test-log) |
| ADR on React Aria | Done: [ADR 0004](adr/0004-react-aria.md) accepted, with measured bundle sizes |
| 30% longer text without breaking | Done: every story, with all text grown 30% at 390px; plus reflow at 320px |

Visual comparisons run on macOS only for now; CI skips them until Linux baselines exist.

## F4 — Documentation and portfolio (2 weeks)

**Deliverables:** documentation site; personal introduction page ([8.1](08-applications.md#81-personal-introduction-page)) live, using only the system; first lesson of the educational experience ([8.3](08-applications.md#83-educational-experience)).
**Depends on:** F1 and F3.
**Completion criteria:** Lighthouse ≥ 95 in accessibility and performance; LCP < 2.0s and INP < 200ms on simulated 4G; full keyboard navigation; dark and light themes checked.

**Status (2026-12-11):** built in `apps/site` (introduction page and lesson, in English and Portuguese) and `apps/docs` (30 pages in all). The personal content is placeholder text, listed by the build, and nothing is deployed yet.

**Change (2026-12-14):** the introduction page became a product site for LIMIA as an open-source design system ([ADR 0008](adr/0008-product-site.md)): a landing page in English and Portuguese, the lessons under `/learn/`, and search engine metadata. All 6 site pages score 100 in Lighthouse performance, accessibility, best practices and SEO.

| Criterion | Status |
|---|---|
| Lighthouse ≥ 95 in accessibility and performance | Done: all 30 pages score 100 in both, on a phone with simulated 4G (`pnpm lighthouse`, also in CI) |
| LCP < 2.0s on simulated 4G | Done: 0.75–0.92s |
| INP < 200ms | Lab stand-in only: Total Blocking Time is 0ms on every page. Real INP needs real visits, after deploy |
| Full keyboard navigation | Done: on every page, at 1280px and 390px, each Tab stop shows a focus ring and nothing sticky covers it; the quiz works with the keyboard alone |
| Dark and light themes checked | Done: axe in light and dark on every page, 0 violations; theme switch tested |
| Introduction page live, using only the system | **Changed, pending deploy:** now the LIMIA product site ([ADR 0008](adr/0008-product-site.md)), built with LIMIA components and tokens only; not deployed yet |
| First lesson | Done: "Visible focus", with an illustration, a code sample, a quiz with explained feedback and track progress |

Two server-rendering bugs found while building the docs were fixed in `@limia-ds/react`: an open Tooltip crashed on the server, and Tabs rendered no selected tab until hydration. `ButtonLink` (a link with the Button look) was added for calls to action that navigate.

## F5 — AI layer (2 weeks)

**Deliverables:** component manifest; JSON Schema for the UI tree; validator; renderer; playground ([8.2](08-applications.md#82-product-interface-limia-playground)) with theme builder; MCP server; eval suite in CI.
**Depends on:** F3 (stable components).
**Completion criteria:** evals with at least 50 prompts; published metrics (valid schema, tokens-only usage, axe violations on the generated screen); streaming announced accessibly.

| Deliverable | Status |
|---|---|
| Typography components | Done: Heading and Text, so generated screens never need raw HTML for text |
| Component manifest | Done: 26 components in [`packages/ai`](../packages/ai), with props, allowed values, children, parents and slots |
| JSON Schema for the UI tree | Done: a flat wire format that fits structured outputs ([ADR 0009](adr/0009-flat-wire-format.md)); Zod generates it ([ADR 0007](adr/0007-ai-schema.md)) |
| Validator | Done: structure, props, placement, and design and accessibility rules, with errors a model can fix |
| Renderer | Done: renders with `@limia-ds/react`; also exports the screen as JSX |
| Model call | Done: a Vercel Function calls Claude Opus 5.5 with structured outputs, validates the answer and sends the errors back up to twice ([ADR 0010](adr/0010-playground-hosting.md)) |
| Playground | Done. First version: prompt, live preview in an iframe, checks, component tree, JSX export, history, accessible progress announcements. Theme builder: the `createTheme` seeds live on the preview, a contrast report, CSS and JSON export, a sample screen. ⌘K: the command palette (screen, preview, inspector and history commands; typing "limia" turns the wheel). The component tree is an ARIA tree the arrows move through, and the preview outlines the selected element in polpa |
| Evals | Done: 58 prompts in [`apps/evals`](../apps/evals), scored on valid screens, tokens only, axe in two themes, cost and time; results in [docs/generated/ai-evals.md](generated/ai-evals.md). Runs from the Actions tab, since each run costs money |
| MCP server | Done: [`packages/mcp`](../packages/mcp), a stdio server any assistant can use to read the catalog and tokens and validate screens, with no model calls ([ADR 0011](adr/0011-mcp-server.md)) |

## F6 — Final validation and release (1 week)

**Deliverables:** repeat of the F0 perception test with the real applications; packages published to npm; case study; 60-second video; 1.0 changelog.
**Depends on:** F4 and F5.
**Completion criteria:** checklist from [section 10](10-checklist.md) complete; audit from [section 11](11-audit.md) reviewed with gaps resolved or accepted in writing.

## Priorities if time gets tight

1. **Do not cut:** F0, tokens, P0 components, portfolio. They are the foundation of everything.
2. **Can reduce:** the educational experience (one lesson is enough to demonstrate) and the number of P1 components.
3. **Can postpone:** MCP server (the playground already demonstrates the idea) and the high-contrast theme.
