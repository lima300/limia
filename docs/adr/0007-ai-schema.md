# 0007. Zod for the AI layer schema

**Status:** proposed (final decision at the start of Phase 5) · **Date:** 2026-12-10

## Recommendation

**Zod** to describe the UI tree the AI can generate.

## Why

A single definition generates the JSON Schema (for the model and for the MCP server) and the TypeScript types (for the renderer). The validation error messages are readable enough to send back to the model and ask for a fix.

## Alternatives

- **Hand-written JSON Schema + Ajv:** an open standard, but the TypeScript types live somewhere else and drift apart.
- **Valibot:** smaller, but with less support for converting to JSON Schema.
- **TypeBox:** generates JSON Schema directly; less familiar API.
