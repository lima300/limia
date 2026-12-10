# Figma: status of the components file

File: [LIMIA Design System](https://www.figma.com/design/mbnRFaG4gaR5YxeTZhm9B2) (file key `mbnRFaG4gaR5YxeTZhm9B2`)
Updated: 2026-12-09

## Starter plan limits (discovered while building)

- **1 mode per variable collection.** That is why there are two color collections with the same names: `Color` (Light) and `Color (Dark)`. On the Professional plan, merge the two into one collection with Light/Dark modes.
- **3 pages per file.** Pages: `Fundamentos` (Foundations), `Componentes` (Components), `Revisão — Light e Dark` (Review — Light and Dark). The component groups become Sections inside `Componentes`.
- **Figma MCP server call quota.** The build stopped when the quota ran out (see "Pending").

## Done

**Variables**
- `Primitives` (89, hidden): OKLCH palette from `docs/generated/palette.json`, code syntax `var(--lm-color-*)`
- `Color` (58, Light) and `Color (Dark)` (58): semantics aliased to the primitives; scopes set
- `Spacing` (15, 4px base) and `Radius` (6)

**Styles:** 18 text styles (display in Fraunces, heading/body/label/caption/overline in Atkinson Hyperlegible Next, code in Atkinson Hyperlegible Mono) and 3 effect styles (`elevation/1-3`, casca-tinted shadows).

**Componentes page**
| Section | Components (variants) |
|---|---|
| Base — Ícones e Spinner (Base — Icons and Spinner) | 32 Lucide icons (1.5px stroke) · Spinner (3) |
| Ações (Actions) | Button (40: 5 variants × 6 states in md + sm/lg) · IconButton (18) · Link (6) |
| Formulários (Forms) | TextField (10) · Textarea (5) · Select (5) · Combobox (2) · Checkbox (12) · Radio (8) · Switch (8) |

Build decisions:
- Focus = 2px casca-950 ring offset 2px + polpa halo, drawn as rectangles (`focus-ring`, `focus-halo`), because shadows with variables did not render.
- Component properties: label (TEXT), icons (BOOLEAN + INSTANCE_SWAP).

## Part 2 in HTML

The MCP quota ran out. By the user's decision, the remaining components are in [design/prototypes/components.html](prototypes/components.html), in light and dark, with the same tokens. To bring them into Figma, use the html.to.design plugin: through the Chrome extension with the page open, or by serving the folder (`python3 -m http.server 4173 --directory design/prototypes`) and importing the URL.

On the page: brand (wheel + signature), Tabs, Breadcrumbs, Menu, header (desktop/mobile), SideNav, Command palette, Card (static/interactive/featured), Badge, List, Table, Timeline, Quote, CodeBlock, Progress, Tooltip, Popover, Dialog (default and destructive), Drawer, Toast, Alert, EmptyState, ErrorState, Skeleton, Spinner, foundations (palette, typography, space, radii, elevation, layout primitives) and a lesson screen composed in both themes.

## Validation findings

- **Control border contrast in dark:** `border/control` (casca-500) gives 2.76:1 on `surface/raised` (casca-800), below the 3:1 of WCAG 1.4.11 (it shows up in a checkbox inside Drawer/Dialog). On casca-900 it gives 3.51:1. Proposal: switch to casca-400 in dark (4.28:1 on casca-800, 5.45:1 on casca-900) and add the pair to `scripts/palette.mjs`.
- Focus of the Focus variants of Checkbox/Radio/Switch in Figma: the halo touches the label; increase the spacing.

## Pending in Figma (if quota returns or with the Professional plan)

- Merge `Color` and `Color (Dark)` into one collection with two modes
- Import part 2 from the HTML and replace it with native components with variables

## Differences to bring into Figma (Phase 2)

The code is now the source of truth (`packages/tokens`). At the next sync:

- **New roles:** `color/selection/fg` and `color/highlight/fg` (casca-950 in both modes). Without them, selected text in dark was light on lima-400 (1.42:1); the build's strict mode caught the error. Also `color/shadow/color` (casca-950 in light, black in dark), which sets the tone of the shadows.
- **`color/focus/halo` in dark:** casca-700 (as in the HTML prototype), not casca-900, which disappears on the surface.
- **`color/overlay/scrim`:** casca-950 at 50% in light and black at 60% in dark (the transparency is now part of the token).
- **Fluid typography:** the `clamp()` values for `display-xl/lg/md` were recalculated to go from 400px to 1280px ([05-foundations](../docs/05-foundations.md)).
- **Pending from before:** `border/control` in dark (casca-500 on casca-800 = 2.76:1). It stays out of the checked pairs, as agreed.
