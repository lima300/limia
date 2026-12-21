# @limia-ds/ai

## 1.0.0

### Major Changes

- c4b426c: LIMIA 1.0, the first release on npm. Every checklist item and audit gap behind it is recorded in [docs/14](https://github.com/lima300/limia/blob/main/docs/14-release-review.md). Accessibility target: WCAG 2.2 AA; verification with screen readers is in progress.

### Minor Changes

- 93ebf61: First release of `@limia-ds/ai`: the catalog of components a model may use, the output schema (a flat node list that fits structured outputs), a validator that turns the list into a tree and returns errors a model can fix, a renderer with `@limia-ds/react` and a JSX export.
- fce1850: Add `generateScreen()`: asks Claude for a screen with structured outputs, validates it and sends the errors back up to twice, with hooks to reserve and settle spending. The playground and the evals both use it. The Anthropic SDK is an optional peer; only its types are used. Also exports `costOf()` and `maxCostOf()`.
- 2bce676: Add `@limia-ds/mcp`, an MCP server over stdio (`limia-mcp`) that lets any AI assistant list LIMIA components, read one, read the screen format and the tokens, and validate a screen, getting fixable errors or React code back. It makes no model calls. `@limia-ds/ai` now exports `describeComponent()`, `SCREEN_RULES` and `specOf()`, and a wire-format error names the node and lists the components when a name is not one of them.
- 78719de: `renderScreen(screen, { annotate: true })` puts each node's id on its element as `data-lm-node`, so tools can point at the rendered screen. The playground uses it to outline the selected component. `NODE_ATTRIBUTE` is exported. `Tabs` and `RadioGroup` now pass `data-*` attributes to their root element, like the other components.

### Patch Changes

- 5d2686f: Fieldset leaves room between the legend and its fields. Around text fields, selects or text areas it now reads as a form section: the legend takes the small heading style and the fields are spaced like a form. Groups of checkboxes and radios keep their compact look.
- f44b59e: Inverse surfaces now take the opposite mode. The tokens give `[data-surface="inverse"]` the other mode's semantic colors (a dark band on a light page, a light band on a dark page), and `createTheme` writes the same blocks for custom themes. `Box surface="inverse"` uses that mode's page and text colors, so headings, text, buttons and links inside keep their contrast without overrides. The band on a light page is now a little darker (casca-950 instead of casca-800). Exports `INVERSE_SURFACE`.
- Updated dependencies [aaea0d0]
- Updated dependencies [5d2686f]
- Updated dependencies [7985ce4]
- Updated dependencies [f44b59e]
- Updated dependencies [78719de]
- Updated dependencies [827edf3]
- Updated dependencies [c4b426c]
- Updated dependencies [21f04c2]
  - @limia-ds/react@1.0.0
