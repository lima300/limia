---
"@limia/mcp": minor
"@limia/ai": minor
---

Add `@limia/mcp`, an MCP server over stdio (`limia-mcp`) that lets any AI assistant list LIMIA components, read one, read the screen format and the tokens, and validate a screen, getting fixable errors or React code back. It makes no model calls. `@limia/ai` now exports `describeComponent()`, `SCREEN_RULES` and `specOf()`, and a wire-format error names the node and lists the components when a name is not one of them.
