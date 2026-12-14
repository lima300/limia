# 0008. A product site for LIMIA instead of a portfolio

**Status:** accepted · **Date:** 2026-12-14 · **Replaces:** [0006](0006-portfolio.md)

## Decision

[`apps/site`](../../apps/site) becomes the public site of LIMIA as an open-source design system: a landing page that explains the system, plus the free lessons under `/learn/`. It is no longer a personal portfolio. The author appears only in a footer credit.

## Why

LIMIA will be open source. People find a design system by searching for it ("accessible React design system", "limia"), and the page that ranks should explain the system, show it and lead to the docs and the code, as other public design systems do. A portfolio page would compete with that page for the same name.

## What changes

- **Pages:** `/` and `/pt/` (landing), `/learn/` and `/pt/learn/` (lesson index), and the lessons. English is the default; every page has a Portuguese version linked with hreflang, and the language switch is in the header.
- **Search:** canonical and hreflang links, `x-default`, Open Graph, JSON-LD (`WebSite` and `SoftwareSourceCode`), and a `sitemap.xml` and `robots.txt` built from the page files. They need `SITE_URL` at build time.
- **Docs links:** the docs site stays a separate app ([0005](0005-docs-site.md)); its address comes from `DOCS_URL`.
- **What the page claims:** only what the repository shows. The AI layer (Phase 5) is presented as "coming next", and the numbers come from the checks in the repository.
- **Removed:** the profile, projects, timeline and contact sections, and the placeholder mechanism that listed missing personal content.

## Unchanged from 0006

Astro, React islands only where there is state, and the Playground as a separate app in Phase 5.

## Measured

Lighthouse on a phone with simulated 4G: every site page scores 100 in performance, accessibility, best practices and SEO, with LCP 0.75–0.91s and TBT 0ms (`pnpm lighthouse`).
