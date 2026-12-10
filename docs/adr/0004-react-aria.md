# 0004. React Aria for complex components

**Status:** proposed (final decision at the start of Phase 3) · **Date:** 2026-12-10

## Context

Tabs, Menu, Combobox, Table, Tooltip and Toast have keyboard and screen reader behavior with many edge cases.

## Recommendation

Use **React Aria** hooks in these components and native elements (`<button>`, `<dialog>`, `<select>`, checkbox) in the simple ones. The styling stays 100% LIMIA (CSS Modules and tokens).

## Alternatives

- **Radix UI:** good API, less coverage of screen reader and internationalization cases.
- **Ariakit:** light and well made; smaller community.
- **Writing from scratch:** more control, much more risk, and nothing to prove by it.

## To confirm in Phase 3

Bundle weight of each component (`size-limit` budget) and compatibility with the adopted React version.
