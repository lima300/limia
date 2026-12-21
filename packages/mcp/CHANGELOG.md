# @limia-ds/mcp

## 1.0.0

### Major Changes

- c4b426c: LIMIA 1.0, the first release on npm. Every checklist item and audit gap behind it is recorded in [docs/14](https://github.com/lima300/limia/blob/main/docs/14-release-review.md). Accessibility target: WCAG 2.2 AA; verification with screen readers is in progress.

### Minor Changes

- 2bce676: Add `@limia-ds/mcp`, an MCP server over stdio (`limia-mcp`) that lets any AI assistant list LIMIA components, read one, read the screen format and the tokens, and validate a screen, getting fixable errors or React code back. It makes no model calls. `@limia-ds/ai` now exports `describeComponent()`, `SCREEN_RULES` and `specOf()`, and a wire-format error names the node and lists the components when a name is not one of them.

### Patch Changes

- Updated dependencies [93ebf61]
- Updated dependencies [aaea0d0]
- Updated dependencies [5d2686f]
- Updated dependencies [67bcf18]
- Updated dependencies [fce1850]
- Updated dependencies [7985ce4]
- Updated dependencies [f44b59e]
- Updated dependencies [2bce676]
- Updated dependencies [78719de]
- Updated dependencies [827edf3]
- Updated dependencies [c4b426c]
- Updated dependencies [21f04c2]
  - @limia-ds/ai@1.0.0
  - @limia-ds/react@1.0.0
  - @limia-ds/tokens@1.0.0
