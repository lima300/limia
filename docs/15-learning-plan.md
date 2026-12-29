# 15. Learning plan

The lessons at `/learn/` started as one accessibility track ([8.3](08-applications.md#83-educational-experience)). This plan widens them to cover most of modern frontend development: 13 tracks, 85 lessons. Accessibility stays the first track and runs through all the others, and LIMIA is the worked example wherever it fits.

The site lists the same tracks, in both languages, in [`apps/site/src/content/lessons.ts`](../apps/site/src/content/lessons.ts). Keep the two in step.

## Principles

- **Each track opens with a question and ends with something built** ([8.3](08-applications.md#83-educational-experience)). The question is on the track's card; the last lesson builds the thing.
- **Short:** 10 to 12 minutes per lesson. One idea per lesson, taught well, beats a survey.
- **Accessibility in every lesson,** not only in track 1. A CSS lesson on motion covers reduced motion; a React lesson on forms covers errors that a screen reader announces.
- **LIMIA as the example:** each lesson's "In practice" note shows where LIMIA applies the idea, with the real numbers from the repository.
- **Checked facts:** WCAG criteria by number and name, specs and MDN for the platform, and numbers from LIMIA's generated reports. No claim that can't be traced.

## Definition of done for a lesson

A lesson ships when it has all of these:

1. The text in English and Portuguese (`Body.en.astro`, `Body.pt.astro`), in the [tone of voice](05-foundations.md): no "please", "simply", "por favor", "simplesmente" or exclamation marks.
2. One "corte" illustration (1.5px strokes, polpa only as a ring, dot or underline) with a caption that says everything the picture shows.
3. An "In practice" Alert that connects the idea to LIMIA.
4. A code sample.
5. A quiz with feedback that explains the right answer and each wrong one.
6. A page per language, an entry in `lessons.ts`, and a quiz test in `apps/e2e/tests/site.spec.ts`.
7. The page passes the site's e2e checks (axe in light and dark, reflow at 320px, keyboard at 1280px and 390px), the release audit with 0 findings, and Lighthouse 100.

## Release order

Two lessons at a time, as a pull request; merging to `main` deploys the site. Track 1 first, then the tracks in the order below, which goes from the platform up: each track leans on the ones before it.

| | Track | Lessons | Status |
|---|---|---|---|
| 1 | Accessibility | 8 | Lessons 1 to 3 published |
| 2 | HTML and the browser | 6 | Planned |
| 3 | Modern CSS | 8 | Planned |
| 4 | JavaScript and TypeScript | 8 | Planned |
| 5 | React | 8 | Planned |
| 6 | Design systems | 8 | Planned |
| 7 | Testing and quality | 6 | Planned |
| 8 | Performance | 6 | Planned |
| 9 | Data and state | 6 | Planned |
| 10 | Tooling and delivery | 6 | Planned |
| 11 | Internationalization | 4 | Planned |
| 12 | Security and privacy | 5 | Planned |
| 13 | AI in the interface | 6 | Planned |

## The tracks

### 1. Accessibility

**Question:** Who can use what you build? **Builds:** an audit of a real page, with findings ranked and fixed.

| # | Lesson | Covers |
|---|---|---|
| 1 | Visible focus *(published)* | `:focus-visible`, 3:1 against adjacent colors, two-tone rings, Focus Not Obscured |
| 2 | Semantics before ARIA *(published)* | Role, name and state; the accessibility tree; landmarks and headings; when ARIA helps and how it breaks pages |
| 3 | Contrast and color *(published)* | The contrast ratio, 4.5:1 and 3:1, Non-text Contrast, Use of Color, checking every theme |
| 4 | Keyboard patterns | Tab order, roving tabindex, arrows inside composite widgets, Escape, focus traps in dialogs, returning focus |
| 5 | Forms that explain themselves | Labels, hints, required fields, `autocomplete`, errors tied with `aria-describedby`, error summaries |
| 6 | Names and announcements | Accessible name computation, Label in Name, live regions, status messages (4.1.3) |
| 7 | Motion, zoom and reflow | `prefers-reduced-motion`, reflow at 320px, text resize and spacing, target size (2.5.8) |
| 8 | Testing accessibility | What axe catches and misses, a first pass with VoiceOver and NVDA, writing up an audit |

### 2. HTML and the browser

**Question:** What happens between a URL and a pixel? **Builds:** a fast article page that works before any JavaScript loads.

| # | Lesson | Covers |
|---|---|---|
| 1 | From URL to pixels | Requests, parsing, the critical rendering path, what blocks rendering |
| 2 | The document | `<head>`, metadata, `lang`, the outline, landmarks |
| 3 | The platform's own widgets | Forms and native validation, `<dialog>`, the `popover` attribute, `<details>` |
| 4 | Images and media | `srcset` and `sizes`, `loading`, dimensions, alt text, captions and transcripts |
| 5 | Progressive enhancement | Server-rendered HTML first, JavaScript as an upgrade, features that work without it |
| 6 | Custom elements | Web components and shadow DOM: when the platform is the framework |

### 3. Modern CSS

**Question:** How do you style something when you can't know its size? **Builds:** a responsive, themeable layout with tokens, Grid and container queries.

| # | Lesson | Covers |
|---|---|---|
| 1 | The cascade | Specificity, inheritance, `@layer`, `:where()` for zero specificity |
| 2 | Custom properties and tokens | Variables, fallbacks, primitive and semantic tokens |
| 3 | Flexbox or Grid | One dimension or two, `gap`, alignment, subgrid |
| 4 | Intrinsic layout | `clamp()`, `min()`, `auto-fill`, container queries, fewer breakpoints |
| 5 | Logical properties | `inline` and `block`, writing modes, layouts that flip for right-to-left |
| 6 | Color in CSS | `oklch()`, `color-mix()`, `light-dark()`, themes, forced colors |
| 7 | Modern selectors | `:has()`, `:is()`, nesting, `:focus-visible`, `:user-invalid` |
| 8 | Motion | Transitions, `@starting-style`, view transitions, reduced motion |

### 4. JavaScript and TypeScript

**Question:** What does the browser do while your code waits? **Builds:** a typed search field that fetches results, cancels stale requests and announces them.

| # | Lesson | Covers |
|---|---|---|
| 1 | Values and references | Primitives, objects, copying, immutability |
| 2 | Functions and modules | Closures, ES modules, imports and exports |
| 3 | The event loop | Tasks, microtasks, rendering, why long tasks hurt INP |
| 4 | Async code | Promises, `async`/`await`, errors, `AbortController` |
| 5 | The DOM and events | Delegation, passive listeners, custom events |
| 6 | Fetching data | `fetch`, status codes, JSON, retries, debouncing |
| 7 | TypeScript basics | Types, unions, narrowing, `unknown` |
| 8 | TypeScript for interfaces | Generics, prop types, strict options such as `exactOptionalPropertyTypes` |

### 5. React

**Question:** Where should this piece of state live? **Builds:** a filterable lesson catalog with LIMIA components, rendered on the server.

| # | Lesson | Covers |
|---|---|---|
| 1 | Components and composition | Props, children, composing instead of configuring |
| 2 | State and events | `useState`, events, derived values |
| 3 | Rendering | Why components re-render, keys, lists |
| 4 | Effects | Synchronizing with the outside, and when you don't need an effect |
| 5 | Sharing state | Lifting state, context, reducers |
| 6 | Forms | Controlled and uncontrolled fields, actions, validation |
| 7 | Server rendering | SSR, hydration, Server Components, islands |
| 8 | Staying fast | `memo`, transitions, Suspense, lazy loading |

### 6. Design systems

**Question:** How do a hundred screens end up feeling like one? **Builds:** a small design system: tokens, three components, docs and a release.

| # | Lesson | Covers |
|---|---|---|
| 1 | What a design system is | Foundations, components, patterns, and who it serves |
| 2 | Design tokens | Primitives, semantic roles, component tokens, Style Dictionary |
| 3 | Theming | Light and dark, brand themes, contrast checked by script |
| 4 | Component APIs | Props, variants, composition, escape hatches |
| 5 | Headless primitives | Building on React Aria: behavior from the library, look from the system |
| 6 | Documentation | Storybook stories, a docs site, writing usage guidance |
| 7 | Testing a design system | Interaction, visual and accessibility tests on every component |
| 8 | Releasing | Semantic versioning, Changesets, npm, deprecations |

### 7. Testing and quality

**Question:** How do you know it still works tomorrow? **Builds:** a CI pipeline that tests a component in a real browser.

| # | Lesson | Covers |
|---|---|---|
| 1 | What to test | The testing pyramid and its critics, testing behavior instead of implementation |
| 2 | Unit tests | Vitest, pure functions, mocks and when to avoid them |
| 3 | Component tests | Testing Library, queries by role, tests in a real browser |
| 4 | End-to-end tests | Playwright, user flows, flaky tests and how to fix them |
| 5 | Visual and accessibility checks | Screenshot baselines, axe in CI |
| 6 | Linting, types and CI | ESLint or Biome, `tsc`, Stylelint, a pipeline that blocks merges |

### 8. Performance

**Question:** Why does this page feel slow? **Builds:** a slow page, measured and fixed, with the numbers before and after.

| # | Lesson | Covers |
|---|---|---|
| 1 | Core Web Vitals | LCP, INP, CLS, and what each one measures |
| 2 | Measuring | Lab and field data, Lighthouse, the DevTools Performance panel |
| 3 | Loading | Images, fonts, critical CSS, preload |
| 4 | JavaScript cost | Bundle size, code splitting, size budgets |
| 5 | Rendering strategies | Static, server, client, islands, streaming |
| 6 | Caching | HTTP caching, CDNs, immutable assets |

### 9. Data and state

**Question:** What does someone see while the data is on its way? **Builds:** a dashboard with loading, empty, error and optimistic states.

| # | Lesson | Covers |
|---|---|---|
| 1 | The four states | Loading, empty, error and success, designed together; skeletons |
| 2 | Server state | Caching, revalidation, query libraries |
| 3 | The URL as state | Routing, search parameters, the back button |
| 4 | Optimistic updates | Updating first, rolling back, undo |
| 5 | Real time | Polling, server-sent events, WebSockets |
| 6 | Offline | Local storage, IndexedDB, service workers |

### 10. Tooling and delivery

**Question:** What happens when you run the build? **Builds:** a package in a monorepo, from the first commit to npm.

| # | Lesson | Covers |
|---|---|---|
| 1 | Package managers | Dependencies, lockfiles, workspaces, pnpm |
| 2 | Bundlers and dev servers | ES modules, Vite, what a build does |
| 3 | Monorepos | Workspaces, Turborepo, caching tasks |
| 4 | Git and review | Branches, pull requests, writing commits and reviews |
| 5 | CI/CD | GitHub Actions, preview deploys, protected branches |
| 6 | Publishing a package | `exports`, types, semver, provenance |

### 11. Internationalization

**Question:** Does your interface speak more than one language? **Builds:** a page in two languages, with dates, plurals and a right-to-left layout.

| # | Lesson | Covers |
|---|---|---|
| 1 | Language and translation | `lang`, writing strings that translate, text expansion |
| 2 | `Intl` | Dates, numbers, currencies, plurals, lists |
| 3 | Right to left | `dir`, logical properties, mirrored icons |
| 4 | Localized URLs | Routes per language, `hreflang`, the language switch |

### 12. Security and privacy

**Question:** What can a stranger do with your page? **Builds:** a sign-up form with safe rendering, a Content Security Policy and no needless data.

| # | Lesson | Covers |
|---|---|---|
| 1 | Cross-site scripting | Safe rendering, sanitizing, `dangerouslySetInnerHTML` |
| 2 | Security headers | Content Security Policy, HSTS, framing |
| 3 | Auth in the browser | Cookies, tokens, CSRF, where secrets must never go |
| 4 | Third parties | Third-party scripts, Subresource Integrity, the supply chain |
| 5 | Privacy by design | Consent, analytics without tracking, collecting less |

### 13. AI in the interface

**Question:** How do you ship an interface you didn't write? **Builds:** a feature that generates screens from a design system, with evals.

| # | Lesson | Covers |
|---|---|---|
| 1 | Calling a model | Keys on the server, costs, errors and timeouts |
| 2 | Streaming, accessibly | Streaming responses, announcing milestones instead of tokens |
| 3 | Structured output | JSON schemas, validation, repair loops |
| 4 | Generative UI | Constraining a model to a design system, as in the LIMIA playground |
| 5 | Evals | Measuring an AI feature, thresholds in CI |
| 6 | Tools and MCP | Letting assistants use your system through an MCP server |
