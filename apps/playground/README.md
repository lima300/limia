# LIMIA Playground

Describe a screen and Claude builds it with LIMIA components only. Every screen is checked by [`@limia-ds/ai`](../../packages/ai) before it appears, and the errors go back to the model until it passes.

- **Client** (`src/`): a React app built with Vite. The prompt, a live preview in an iframe (so the screen keeps its own headings, landmarks and theme), the checks, the component tree, the JSX export and a history kept in the browser. Progress is announced in a polite live region; Esc cancels.
- **Theme builder** (`src/ThemeBuilder.tsx`, `src/theme.ts`): the Theme tab edits the [`createTheme`](../../packages/tokens) seeds (brand, accent, neutrals, corners, density, fonts) and runs it in the browser on every change. The preview gets the theme's CSS and `data-theme`, as a product would; the tab shows the brand and accent scales, how many contrast pairs pass, what createTheme adjusted and every pair in the preview's mode. A wrong color keeps the last theme that built. The theme copies as CSS or as JSON (seeds and every variable), and stays in the browser. Fonts are limited to LIMIA's and the system's, the ones the preview can show. A built-in sample screen lets you try a theme without a generation.
- **Selected element** (`src/Tree.tsx`, `src/Preview.tsx`): the Components tab is an ARIA tree. The arrows move and select, Right and Left open, close and go to the parent, and Home and End go to the ends. The preview renders the screen with `renderScreen(screen, { annotate: true })`, finds the selected node's element and draws a polpa outline with its name over the frame, outside the generated screen's document. A field gets the outline around its label too. A node with no box of its own (an option, a closed tab) gets a dashed outline on its nearest visible ancestor.
- **Command palette** (⌘K or Ctrl+K, or the Commands button): every action in one search, from `CommandPalette` in `@limia-ds/react`. It covers the screen, the preview, the inspector tabs and the history. Typing "limia" turns the wheel in the top bar one segment, except with reduced motion.
- **Server** (`api/generate.ts`): a Vercel Function that holds the API key, enforces the limits, calls Claude Opus 5.5 with structured outputs and streams milestones as newline-delimited JSON. Why it works this way: [ADR 0010](../../docs/adr/0010-playground-hosting.md).

## Run it locally

```sh
cp apps/playground/.env.example apps/playground/.env.local   # then add your ANTHROPIC_API_KEY
pnpm dev:playground                                          # http://localhost:4323
```

Vite serves `/api/generate` with the same handler as the Vercel Function. Without Redis, the limits live in memory.

## Settings

| Variable | Default | What it does |
|---|---|---|
| `ANTHROPIC_API_KEY` | none | The key for the model calls. Without it the playground says it is not set up. |
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` | none | Upstash Redis for the shared counters (set by the Upstash integration on Vercel). Required in production and preview. |
| `PLAYGROUND_DAILY_USD` | `5` | The most the playground may spend per UTC day. |
| `PLAYGROUND_PER_VISITOR` | `20` | Generations one visitor may start per UTC day. |

## Deploy

A Vercel project with root directory `apps/playground`; [`vercel.json`](vercel.json) holds the build and the function's maximum duration (300 seconds). Set the variables above in the project, add the Upstash integration, and also set a monthly spend limit on the Anthropic Console workspace as a second guard.

## Tests

`pnpm --filter @limia-ds/playground test` covers the server with a fake model: the fix-up loop, refusals, the budget and the request checks. The e2e suite (`pnpm test:e2e:apps`) runs axe, reflow and keyboard checks on the built client and mocks `/api/generate` to test a whole generation.
