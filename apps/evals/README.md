# LIMIA AI evals

Measures how well Claude builds screens with LIMIA: 58 prompts, each sent through `generateScreen()` from [`@limia-ds/ai`](../../packages/ai), the same function the playground uses. The latest published results are in [docs/generated/ai-evals.md](../../docs/generated/ai-evals.md).

## What is measured

| Metric | How | Threshold |
|---|---|---|
| Valid screens | The screen passes the validator within three tries (the answer and two fixes) | 95% |
| Tokens only | In the rendered HTML, every class is a LIMIA class and every inline style sets a custom property to a token or a catalog value | 100% |
| Accessibility | axe (WCAG 2.2 A and AA) on each screen as a page, in the light and dark themes | 0 violations |
| Answers the prompt | The screen has the components the prompt needed (a pricing page has Cards) | reported |
| Valid on the first try, design warnings, axe best practices, cost, time | | reported |

A run that misses a threshold exits with an error.

## The prompts

[`src/cases.ts`](src/cases.ts): forms, settings, dashboards, marketing sections, reading pages, empty, loading and error states, shopping, sign-in and onboarding; 8 in Portuguese; 4 that change an existing screen; and 6 that ask for things the catalog does not have (a red button, a data table, a chart, a custom font), to check that the model stays inside the system.

## Run

```sh
pnpm evals                                  # all prompts; updates docs/generated/ai-evals.md
pnpm evals -- --only pricing,forms          # some prompts, by id or kind
pnpm --filter @limia-ds/evals evals --fake     # the harness with a stand-in model: no key, no cost
pnpm evals -- --rescore                     # score the last run's answers again: no model calls, no cost
```

`--rescore` reads `results/latest.json`, renders each saved screen with the current packages and checks it again. Use it after a component or token change; the cost and time columns keep the original run's numbers.

Each prompt costs about $0.10, so a full run is about $6. The run stops at `EVAL_MAX_USD` ($10 by default): every call first reserves the most it can cost. The key comes from `ANTHROPIC_API_KEY`, `apps/evals/.env.local` or `apps/playground/.env.local`.

On GitHub, run the **AI evals** workflow from the Actions tab. It needs the `ANTHROPIC_API_KEY` repository secret, and shows the report in the run summary.
