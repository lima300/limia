# @limia-ds/docs

The LIMIA documentation site, built with Astro, MDX and React islands ([decision 0005](../../docs/adr/0005-docs-site.md)).

```bash
pnpm dev:docs            # from the repository root
```

## Where the content comes from

Most pages are generated, so the site can't drift from the code:

| Page | Source |
|---|---|
| Component pages | Stories in `packages/react` (description and examples), [docs/07](../../docs/07-components.md) (specification), [ACCESSIBILITY.md](../../packages/react/ACCESSIBILITY.md) (keyboard and screen readers). Mapping in [`src/lib/components.ts`](src/lib/components.ts) |
| Color, typography, space and shape | `@limia-ds/tokens`: ramps, roles and the contrast report |
| Themes | `sampleThemes` from `@limia-ds/tokens`, with a live preview |
| Accessibility | Sections of ACCESSIBILITY.md |
| Getting started | [`src/pages/getting-started.mdx`](src/pages/getting-started.mdx), written by hand |

Components and stories are rendered from source (`packages/react/src`), with the package's class names. Every example is rendered on the server; components listed in `INTERACTIVE` hydrate when they scroll into view and load only their own story file.

## Deploy

Set `DOCS_SITE_URL` when building, so pages get canonical links.
