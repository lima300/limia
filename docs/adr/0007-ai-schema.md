# 0007. Zod for the AI layer schema

**Status:** accepted · **Proposed:** 2026-12-10 · **Accepted:** 2026-12-14

## Decision

**Zod** describes the wire format a model writes ([0009](0009-flat-wire-format.md)). It generates the JSON Schema sent to the model (structured outputs) and to the MCP server, gives the TypeScript types, and parses input that did not come through structured outputs.

The component catalog itself is plain data in [`packages/ai/src/manifest.ts`](../../packages/ai/src/manifest.ts), not a Zod schema per component. The validator reads it to check each prop and to write the error message. A Zod schema per component would not fit the limits of structured outputs (see 0009), and a hand-written check gives messages that name the component, the prop and the values allowed, which is what a model needs to fix its answer.

## Why

A single definition generates the JSON Schema and the TypeScript types, so they cannot drift apart. Zod 4 converts to JSON Schema on its own (`z.toJSONSchema`), and the Anthropic SDK accepts Zod schemas directly.

## Alternatives

- **Hand-written JSON Schema + Ajv:** an open standard, but the TypeScript types live somewhere else and drift apart.
- **Valibot:** smaller, but with less support for converting to JSON Schema.
- **TypeBox:** generates JSON Schema directly; less familiar API.
