# 0006. Portfolio in Astro, separate from the Playground

**Status:** accepted · **Date:** 2026-12-10 · **Accepted:** 2026-12-11

## Recommendation

**Astro** for the portfolio and a separate React (Vite) application for the Playground.

## Why

The portfolio is content with a few interactive parts; the Playground is an application with state, streaming and calls to a model. Keeping them separate keeps the portfolio light. If the Playground needs server routes (for example, to keep the model's API key out of the browser), the alternative is **Next.js for both**.

## Decided in Phase 4

The portfolio (introduction page and lessons) is built in [`apps/site`](../../apps/site) with Astro; the docs site is a separate Astro app. Where the Phase 5 model call runs is still open, but it no longer decides the framework: Astro can add server routes with an adapter, so the Playground can keep the model's API key on a server without moving to Next.js. The Playground stays a separate app, as recommended.
