# 0006. Portfolio in Astro, separate from the Playground

**Status:** proposed (final decision at the start of Phase 4) · **Date:** 2026-12-10

## Recommendation

**Astro** for the portfolio and a separate React (Vite) application for the Playground.

## Why

The portfolio is content with a few interactive parts; the Playground is an application with state, streaming and calls to a model. Keeping them separate keeps the portfolio light. If the Playground needs server routes (for example, to keep the model's API key out of the browser), the alternative is **Next.js for both**.

## To confirm in Phase 4

Where the Phase 5 model call runs, because that is what decides whether we need a server.
