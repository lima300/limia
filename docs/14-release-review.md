# 14. Release review (1.0)

The release criterion from [F6](09-implementation-plan.md): every [checklist](10-checklist.md) item verified with evidence, and every [audit](11-audit.md) gap fixed or accepted in writing. This is the record of that review, done on 2026-12-20 against `main` at `78719de`.

**Status:**
- **Automated:** a test runs on every change in CI and passes.
- **Checked:** measured in this review with a script or by hand; the evidence is linked.
- **Open:** a finding that needs a decision before 1.0.
- **Needs a person:** it can't be done by a script.

**Evidence:**
- [release-audit.md](generated/release-audit.md): `pnpm --filter @limia-ds/apps-e2e audit` measures the site, the docs and the playground (38 pages, light and dark) for the items no test covers.
- [colors-and-contrast.md](generated/colors-and-contrast.md): `node scripts/palette.mjs`, 58 pairs per theme, 0 failures.
- Lighthouse: `pnpm --filter @limia-ds/apps-e2e lighthouse`, 36 of 36 site and docs pages pass (mobile, simulated throttling).
- The e2e suites: [apps/e2e/tests](../apps/e2e/tests) (pages) and [packages/react/e2e](../packages/react/e2e) (components in Storybook).

## Visual and brand

| Item | Status | Evidence |
|---|---|---|
| One protagonist: one primary action, one dominant title | Checked | Release audit: one h1 on every page. Primary buttons: one per functional page; the home page has 4 (header and hero "Get started", the showcase, "Star on GitHub"), a marketing page. |
| Polpa at most 10% on functional screens | Checked | Release audit: at most 0.4% on every page. |
| One, and only one, expressive moment | Checked | Release audit, Display column: 1 on docs pages, 0 to 2 on lessons, 0 in the playground. The home page has 14 Fraunces section titles; it's a marketing page, not a functional screen. |
| Polpa not text or icon on a light background | Checked | Release audit: no findings. |
| Polpa does not communicate success or state | Checked | Status colors come from their own tokens ([06](06-tokens.md)); the theming spec fails on any primitive color in a component. |
| At most one graphic element per composition | Checked | By eye on the site, docs and playground: the hatching appears only in the home showcase. |
| No interest as a literal object | Checked | No such image or icon in the repo; there are no raster images at all. |
| Fraunces from 32px, in two weights; Atkinson in the scale's weights | Checked | Release audit: no findings, after findings 1 to 3. |
| Multiples of 4px | Automated | The space scale is in 0.25rem steps; stylelint `limia/use-tokens` rejects raw lengths. |
| Dark theme checked separately | Automated, with one gap | axe and the palette run on dark; the release audit ran on dark. There are no visual baselines for dark (only light and ocean). |
| Symbol clear space and minimum size | Checked | Release audit: every wheel at least 24px (16px for the seal) with 25% clear space. |
| Tone of voice | Checked | No "please", "simply", "por favor", "simplesmente" or exclamation marks in UI source. |

## Functional

| Item | Status | Evidence |
|---|---|---|
| All states exist | Automated | Every component story covers its states ([07](07-components.md)); visual regression snapshots each one. |
| Text 30% longer | Automated | `resilience.spec.ts` with pseudo-localized text. |
| `Intl` for dates, numbers, currency | Checked | Only contrast ratios use `toFixed`, on English-only pages. The pt-BR pages show no dates, decimals or currency. |
| 320px to 1920px, no sideways scrolling (1.4.10) | Automated and checked | The 320px reflow test on every page and component; release audit at 1920px: no findings. |
| 200% zoom and text spacing (1.4.4, 1.4.12) | Checked | Release audit at 640px (200% of 1280) and with the 1.4.12 spacing: no new clipping. |
| Only semantic or component tokens | Automated | stylelint in `pnpm check`. |
| No theme means the LIMIA theme | Automated | `theming.spec.ts`. |
| Custom test theme, no hard-coded color | Automated | `theming.spec.ts` with the ocean theme. |
| `createTheme` contrast; locked status, focus and targets | Automated | `create-theme.test.ts` in `@limia-ds/tokens`. |
| Unit, interaction and visual tests in CI | Automated, with one gap | CI passes on `main`. Visual comparison is skipped in CI because the baselines are macOS-only (open finding 8). |
| Size budget; fonts up to 120 KB | Automated and checked | `size-limit` passes (all components 34.8 of 40 kB). Release audit: 17 to 78 KB of fonts on a first visit. |
| LCP < 2.0s, INP < 200ms, CLS < 0.1 | Checked, lab only | Lighthouse: LCP about 0.9s, CLS 0.000, TBT 0ms (the lab stand-in for INP). Field INP needs real traffic after launch. |

## Accessibility

| Item | Status | Evidence |
|---|---|---|
| axe, light and dark | Automated | `a11y.spec.ts` (components in 5 themes) and the page specs (light and dark). |
| `palette.mjs` | Automated | 58 pairs per theme, 0 failures. |
| Keyboard only, logical order, no traps (2.1.1, 2.1.2, 2.4.3) | Automated, partly | The tab-walk test on every page at 1280 and 390px; component interaction tests. Order and traps also need the manual pass. |
| Focus visible and not covered (2.4.7, 2.4.11) | Automated | The same tab-walk checks the ring and that nothing sticky covers it. |
| Targets of 24px (2.5.8) | Checked | Release audit, with the spacing exception: no findings. |
| Not by color alone (1.4.1) | Checked | Status always carries an icon and text; links are underlined. Testing with color-blind people is still open (gap 5). |
| Contrast in context (1.4.3, 1.4.11) | Automated | axe on real pages, and the palette. There are no images to put text over. |
| Labels and errors (3.3.1, 3.3.2) | Automated | Field interaction tests check the label, `aria-describedby` and `aria-invalid`. |
| Name contains the visible text (2.5.3) | Checked | Release audit: no findings. |
| Hover and focus content (1.4.13) | Checked | Tooltip by hand in Playwright: hoverable, stays 5s on focus, Esc dismisses. |
| Reduced motion; nothing moves for more than 5s (2.2.2) | Checked | Release audit: no findings. Looping docs demos have a pause button (finding 4); in a product, the spinner and skeleton stop when loading ends. |
| Headings, landmarks, `lang` | Automated | axe; release audit: one h1 on every page. |
| VoiceOver and NVDA, result recorded | **Needs a person** | The manual test log in [ACCESSIBILITY.md](../packages/react/ACCESSIBILITY.md#manual-test-log) is empty. |
| `forced-colors: active` | Checked | Screenshots of buttons, checkbox, tabs and a lesson: borders and the tab indicator show. |
| Alt text | Checked | There are no raster images; the wheel SVGs are decorative and hidden, or named where they are the link. |

**Statement:** until the VoiceOver and NVDA pass is recorded, the site and README keep "target: WCAG 2.2 AA; verification in progress".

## Open findings

Found in this review. Findings 1 to 7 are fixed; finding 8 is still open.

1. **Fraunces below 32px in components.** The Card `featured` title and the EmptyState title used Fraunces at 20px. *Fixed:* both use the sans heading style.
2. **Weights per family.** Atkinson used 400, 500, 600 and 700 on every page; Fraunces used three on some. *Fixed:* the rule in [05](05-foundations.md) now holds Fraunces to two weights (400 and 500) and Atkinson to the type scale's weights, each with one job. The Fraunces 600 came from the typed header name (finding 3), and the 700 from the titles in finding 1.
3. **The header wordmark was typed.** Site and docs headers rendered "limia" in Fraunces at 20px, which [04](04-symbol-and-identity.md) lists as misuse. *Fixed:* until the wordmark is drawn (gap 4), the headers set the name as plain interface text, "LIMIA" in Atkinson bold, a rule now in [4.3](04-symbol-and-identity.md#43-wordmark).
4. **Endless demo animations.** The spinner and skeleton demos on the docs pages looped forever. In a product they stop when loading ends; on a docs page they don't. *Fixed:* every docs example with a looping animation gets a "Pause animation" button.
5. **Stale home content.** "Coming next: an AI layer" while the playground existed, and the component list left out CommandPalette. *Fixed:* the section presents the playground and links to it (`PLAYGROUND_URL`, see the [site README](../apps/site/README.md)), and CommandPalette is in the list. The hero's "v0.1, pre-release" and the "not on npm yet" note stay until the release.
6. **The Heading docs page had 4 h1s.** The demos rendered real h1 elements. *Fixed:* the demos are level 3 headings with their size set, so the page keeps one h1.
7. **The Release workflow failed.** It couldn't open the version PR: "GitHub Actions is not permitted to create or approve pull requests". *Fixed* in the repository settings (Actions, General).
8. **Visual comparison doesn't run in CI.** The baselines are macOS-only. *Proposal:* generate Linux baselines in CI, and add dark to the visual themes.

## Audit gaps

The status of each [11.4](11-audit.md#114-gaps-and-next-steps) gap at release.

| Gap | Status | Decision |
|---|---|---|
| 1. Photography | Not done | Needs Otávio's photos. The site ships without photography; accept for 1.0 or block. |
| 2. Art direction guide | Not done | Proposal: after 1.0. |
| 3. "Boldness every day" testing | Not done | Measured polpa stays at 0.4% or less, far below the 10% cap. Proposal: accept, retest after real use of the playground. |
| 4. Wordmark | Not drawn | Needs Otávio. Until then the headers set the name as plain text (finding 3). |
| 5. Casca vs success green | Rules in place, not tested with people | Proposal: run a color-blindness simulation before 1.0; testing with people after. |
| 6. Validation with people | Not done | Needs people. |
| 7. Brazilian foundry | After 1.0 | As planned. |
| 8. Atkinson Next and Mono | Resolved | Shipped through `@limia-ds/fonts`: Next and Mono as variable fonts (every weight), with italics, in Latin and Latin Extended subsets. |
