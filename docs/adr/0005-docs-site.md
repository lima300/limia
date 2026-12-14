# 0005. Astro for the documentation site

**Status:** accepted · **Date:** 2026-12-10 · **Accepted:** 2026-12-11

## Recommendation

**Astro**, with MDX and React islands for the interactive examples.

## Why

The documentation is almost all static content. Astro ships HTML with no JavaScript by default and loads React only where there is a live example, which helps meet LCP < 2.0s and INP < 200ms.

## Alternatives

- **Storybook as the site:** great for states, weak for long text and guides.
- **Next.js:** capable, but loads more JavaScript for a content site.
- **Docusaurus:** ready to use, but with its own look and structure that are hard to adapt to the LIMIA identity.

## Outcome (Phase 4)

Built in [`apps/docs`](../../apps/docs) with Astro 7, MDX and React islands.

- **One source of truth:** component pages are generated from the Storybook stories (description and examples), from [docs/07](../07-components.md) (specification) and from [ACCESSIBILITY.md](../../packages/react/ACCESSIBILITY.md) (keyboard and screen readers). Nothing is copied by hand.
- **JavaScript only where needed:** every example is rendered on the server. Only components whose examples need state (Dialog, Tabs, Tooltip, IconButton, fields with counters, Checkbox) hydrate, when they scroll into view, and each loads only its own story file.
- **Measured:** Lighthouse on a phone with simulated 4G gives every page 100 in performance and accessibility, LCP 0.75–0.8s and TBT 0ms (`pnpm lighthouse`).
- **Cost:** Astro 7 needs Node 22.23.4 or newer, so the repository's minimum went up from 22.18.
