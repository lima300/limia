# @limia-ds/site

The public site of LIMIA: the landing page that explains the design system, and the free lessons. It is built with Astro and LIMIA components only ([decision 0008](../../docs/adr/0008-product-site.md)).

| Page | English | Portuguese |
|---|---|---|
| Landing | `/` | `/pt/` |
| Lessons | `/learn/` | `/pt/learn/` |
| Lesson 1, "Visible focus" | `/learn/visible-focus/` | `/pt/learn/visible-focus/` |
| Lesson 2, "Semantics before ARIA" | `/learn/semantics-before-aria/` | `/pt/learn/semantics-before-aria/` |
| Lesson 3, "Contrast and color" | `/learn/contrast-and-color/` | `/pt/learn/contrast-and-color/` |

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

A lesson is a folder in `src/lessons/` with its text in each language (`Body.en.astro`, `Body.pt.astro`), its illustration, the page strings and the quiz (`strings.ts`), and a page per language in `src/pages/`. The layout gives it the header with the language switch, breadcrumbs, the track progress and the previous and next links, worked out from the track. The quiz (`src/lessons/Quiz.tsx`) and the strings every lesson shares (`src/lessons/strings.ts`) are one level up. The track and the planned tracks, in both languages, are listed in [`src/content/lessons.ts`](src/content/lessons.ts); the full plan, and what a lesson needs to ship, is in [docs 15](../../docs/15-learning-plan.md).

## Search engines

Every page has a title and description in its language, a canonical link, hreflang links to its other language (English is `x-default`), Open Graph tags, and the landing page has JSON-LD (`WebSite` and `SoftwareSourceCode`). `sitemap.xml` and `robots.txt` are built from the files in `src/pages/`, so a new page is listed without extra steps.

## Deploy

The site and the docs are two Vercel projects connected to this repository: `limia` (root `apps/site`) at [limia.otaviolima.dev](https://limia.otaviolima.dev) and `limia-docs` (root `apps/docs`) at [docs.limia.otaviolima.dev](https://docs.limia.otaviolima.dev). Every merge to `main` deploys both to production; every pull request gets a preview.

The build settings are in each app's `vercel.json`: install with pnpm through Corepack (upgraded first, since older versions can't run pnpm 12), then build the app and the packages it needs with Turborepo. The addresses are project environment variables:

| Variable | Project | Value | Without it |
|---|---|---|---|
| `SITE_URL` | `limia`, production | `https://limia.otaviolima.dev` | No canonical, hreflang or Open Graph URL, and an empty sitemap |
| `DOCS_URL` | `limia`, production and preview | `https://docs.limia.otaviolima.dev` | "Docs" links point to the docs source on GitHub |
| `PLAYGROUND_URL` | `limia`, production and preview | The `limia-playground` address | The playground link points to its source on GitHub |
| `DOCS_SITE_URL` | `limia-docs`, production | `https://docs.limia.otaviolima.dev` | No canonical URL, and an empty sitemap |

Previews leave `SITE_URL` unset on purpose, so they have no canonical links. A new address must also be added to `turbo.json` (`build.env`), or Turborepo hides it from the build.

To build locally as production does:

```bash
SITE_URL=https://limia.otaviolima.dev DOCS_URL=https://docs.limia.otaviolima.dev pnpm --filter @limia-ds/site build
```

After the first deploy, submit both sitemaps (`/sitemap.xml`) in Google Search Console and Bing Webmaster Tools.
