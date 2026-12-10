# 0005. Astro for the documentation site

**Status:** proposed (final decision at the start of Phase 4) · **Date:** 2026-12-10

## Recommendation

**Astro**, with MDX and React islands for the interactive examples.

## Why

The documentation is almost all static content. Astro ships HTML with no JavaScript by default and loads React only where there is a live example, which helps meet LCP < 2.0s and INP < 200ms.

## Alternatives

- **Storybook as the site:** great for states, weak for long text and guides.
- **Next.js:** capable, but loads more JavaScript for a content site.
- **Docusaurus:** ready to use, but with its own look and structure that are hard to adapt to the LIMIA identity.
