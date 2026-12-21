# 0011. An MCP server over stdio that checks screens and makes no model calls

**Status:** accepted · **Date:** 2026-12-17

## Context

The playground shows LIMIA's AI layer with one model and the maintainer's key ([0010](0010-playground-hosting.md)). People also build interfaces inside their own assistants (Claude Code, Claude Desktop, Cursor), and those assistants know nothing about LIMIA: they invent props, use raw colors and skip heading levels. MCP lets an assistant call tools that a server provides, so the catalog and the validator can reach it.

## Decision

A separate package, [`@limia-ds/mcp`](../../packages/mcp), with a `limia-mcp` command that serves MCP over stdio, built on the official TypeScript SDK (v2, `@modelcontextprotocol/server`).

- **No model calls.** The connected assistant writes the screen; the server only describes the system and checks the result. So it needs no key, costs nothing to run, and works with any model.
- **Tools for what an assistant does while writing:** list the components, read one, read the format, read the tokens, and validate. Validation returns the same errors the playground sends back to Claude, and the JSX once the screen is valid. The catalog and the JSON Schema are also resources, for clients that read resources instead of calling tools.
- **One source.** Every description, rule and check comes from [`@limia-ds/ai`](../../packages/ai), so the server, the playground and the evals cannot drift apart. The screen rules (`SCREEN_RULES`) and the per-component text (`describeComponent`) were split out of the system prompt for this, with the prompt kept byte for byte.
- **Loose input, strict check.** The `validate_screen` input has the shape of the wire format, so the assistant sees it in the tool's schema, but takes any component name and any extra field. The validator then reports the mistake by node, with the list of valid components, instead of the SDK rejecting the call with a generic schema error.
- **Semantic tokens only.** `get_tokens` lists color roles, not the primitive ramps, so custom CSS next to LIMIA keeps working with every theme.

## Alternatives

- **Inside `@limia-ds/ai`:** one package less, but every app that renders screens would install the MCP SDK and get a command it does not use.
- **A tool that generates the screen with Claude:** a second model inside the assistant's model, with a key and a cost, for something the assistant can do itself once it has the catalog and the validator.
- **Streamable HTTP, hosted:** no install, but a public endpoint to run and protect. Stdio fits the clients people use for code today; the same `createServer()` can be served over HTTP later.

## Cost

- One more package to publish and version (Phase 6).
- The validator cannot run axe: that needs a browser. The MCP output is checked for structure, props, placement and the design rules; contrast and the rest are guaranteed by the components themselves, and measured by the evals.
