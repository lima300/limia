# @limia/site

The public site of LIMIA: the landing page that explains the design system, and the free lessons. It is built with Astro and LIMIA components only ([decision 0008](../../docs/adr/0008-product-site.md)).

| Page | English | Portuguese |
|---|---|---|
| Landing | `/` | `/pt/` |
| Lessons | `/learn/` | `/pt/learn/` |
| Lesson 1, "Visible focus" | `/learn/visible-focus/` | `/pt/learn/visible-focus/` |

```bash
pnpm dev:site            # from the repository root: builds the packages, then astro dev
pnpm test:e2e:apps       # axe, reflow, keyboard, quiz and language checks
pnpm lighthouse          # every page, phone with simulated 4G
```

## Copy

Everything the site says outside the lessons is in [`src/content/site.ts`](src/content/site.ts), in English and Portuguese: header, footer, landing sections, the component list and the code samples. Its numbers and claims come from the repository, so update them when the system changes:

- **Quality metrics:** axe and reflow from `pnpm test:e2e`, Lighthouse from `pnpm lighthouse`, font weight from the fonts package.
- **Install note:** says LIMIA isn't on npm yet. Remove it when 1.0 is published.
- **Coming next:** the AI layer (Phase 5). Move it into the features once it ships.
- **Components:** one entry per docs page in `apps/docs/src/pages/components`.

## Lessons

A lesson is a folder in `src/lessons/` with its text in each language (`Body.en.astro`, `Body.pt.astro`), the page strings and the quiz (`strings.ts`), and a page per language in `src/pages/`. The layout gives it the header with the language switch, breadcrumbs, the track progress and the previous and next links. The track, in both languages, is listed in [`src/content/lessons.ts`](src/content/lessons.ts).

## Search engines

Every page has a title and description in its language, a canonical link, hreflang links to its other language (English is `x-default`), Open Graph tags, and the landing page has JSON-LD (`WebSite` and `SoftwareSourceCode`). `sitemap.xml` and `robots.txt` are built from the files in `src/pages/`, so a new page is listed without extra steps.

## Deploy

Set two addresses when building; the build warns when either is missing:

| Variable | Example | Without it |
|---|---|---|
| `SITE_URL` | `https://example.com` | No canonical, hreflang or Open Graph URL, and an empty sitemap |
| `DOCS_URL` | `https://docs.example.com` | "Docs" links point to the docs source on GitHub |

```bash
SITE_URL=https://example.com DOCS_URL=https://docs.example.com pnpm --filter @limia/site build
```

After the first deploy, submit `https://<domain>/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
