# 0004. React Aria for complex components

**Status:** accepted · **Date:** 2026-12-10 (proposed), accepted 2026-12-10 in Phase 3

## Context

Tabs, Menu, Combobox, Table, Tooltip and Toast have keyboard and screen reader behavior with many edge cases.

## Decision

Use **React Aria hooks** (`react-aria` and `react-stately`) in the complex components and native elements in the simple ones. The styling stays 100% LIMIA: CSS Modules, tokens and the `limia.components` layer.

| Component | Base |
|---|---|
| Tabs, Tooltip | React Aria hooks (`useTabList`, `useTooltipTrigger`, `useOverlayPosition`) |
| Dialog | Native `<dialog>` with `showModal()`: top layer, focus kept inside and Esc for free |
| Button, Link, Checkbox, Radio, Switch, Select, text fields | Native elements |
| Menu, Combobox, Table, Toast (P1) | React Aria hooks, same pattern |

We use the hooks, not React Aria Components. The hooks leave all markup and class names to us, which keeps stable `lm-*` class names for apps and the AI layer.

## Alternatives

- **Radix UI:** good API, less coverage of screen reader and internationalization cases.
- **Ariakit:** light and well made; smaller community.
- **React Aria Components:** less code for us, but it brings its own markup and render-prop class names.
- **Writing from scratch:** more control, much more risk, and nothing to prove by it.

## Consequences

Measured with `size-limit` (minified and brotli, without React):

| Import | Size | Budget |
|---|---|---|
| Button | 1.5 KB | 2 KB |
| Dialog (native) | 2.8 KB | 3.5 KB |
| TextField | 3.5 KB | 4.5 KB |
| IconButton + Tooltip (React Aria) | 11.1 KB | 14 KB |
| Tabs (React Aria) | 22.0 KB | 26 KB |
| All components | 33.0 KB | 40 KB |

React Aria costs about 10 to 20 KB per complex component, shared between them. That is the price of tested keyboard, focus and screen reader behavior. It supports React 19. The budgets live in `packages/react/.size-limit.json`; `pnpm --filter @limia-ds/react size` fails above them.
