# @limia/tokens

## 0.2.0

### Minor Changes

- f44b59e: Inverse surfaces now take the opposite mode. The tokens give `[data-surface="inverse"]` the other mode's semantic colors (a dark band on a light page, a light band on a dark page), and `createTheme` writes the same blocks for custom themes. `Box surface="inverse"` uses that mode's page and text colors, so headings, text, buttons and links inside keep their contrast without overrides. The band on a light page is now a little darker (casca-950 instead of casca-800). Exports `INVERSE_SURFACE`.

### Patch Changes

- 67bcf18: Add metric-adjusted fallbacks for Linux (Liberation) and Android (Noto Serif, Roboto), so text no longer shifts when the fonts load on those platforms.
