# 0009. A flat wire format for generated screens

**Status:** accepted · **Date:** 2026-12-14

## Context

The AI layer asks a model for a screen and must only accept screens built from LIMIA components, props and tokens. The natural shape is a tree (a Stack holds a Card, which holds a Button), and the safest way to get valid JSON from Claude is structured outputs, which constrain the answer to a JSON Schema. Structured outputs do not accept recursive schemas, limit how many optional and union fields a schema may have, and ignore length and range keywords. A schema with one branch per component and its exact props would be recursive and far past those limits.

## Decision

The model writes a **flat list of nodes**. Each node has an `id`, the `id` of its `parent` (null for the single root), an optional `slot` of the parent (such as the `actions` of a Card), a `component` from the catalog, its `text` and its `props` as name/value strings. Every field is required, so the schema has no optional fields and only three nullable ones.

[`validate()`](../../packages/ai/src/validate.ts) turns the list into a tree and checks everything the schema cannot:

- **Structure:** one root, unique ids, parents that exist, no cycles, at most 300 nodes and 16 levels.
- **Props:** each prop exists on the component, its value is one the catalog allows, and required props are there. Values are converted to their type (`"4"` becomes `4`).
- **Placement:** what each component may contain, which components must sit inside another (Option in Select, Radio in RadioGroup, TabItem in Tabs), and slot contents and sizes.
- **Design and accessibility rules:** one level 1 heading and no skipped levels, counting Card and EmptyState titles; one primary action per context; the display face once per screen; no controls inside a link card; choices with unique values and a default that exists. Vague labels ("OK", "click here") and an accent button off an inverse surface are warnings.

Each error names the node, the rule and the fix, in words a model can act on, so the screen can go back to the model with the errors until it passes.

## Why

- The schema stays small (under 2 KB) and fits the limits of structured outputs, which a test in [`wire.test.ts`](../../packages/ai/test/wire.test.ts) enforces.
- The catalog can grow without changing the schema: a new component is a new name in one enum.
- Generated screens use tokens only by construction. There is no style, class or color prop to write, and every spacing, size and tone is a value from the catalog.

## Cost

- The model sees props as strings, and the per-component rules live in the prompt (the catalog text) and the validator, not in the schema. A first answer can have invalid props; the validator's messages are how it gets fixed.
- Order matters: siblings render in the order of the list.

## Alternatives

- **A nested tree in the schema:** the clearest shape, but recursive, so structured outputs reject it.
- **A fixed depth (levels 1 to 4 spelled out):** not recursive, but it multiplies the schema by the depth and still passes the union limit.
- **JSX as text:** a model writes it well, but it has to be parsed, and anything (inline styles, raw HTML) can appear in it. Checking it is harder than checking data.
- **One tool per component:** the tool limit for strict tools is 20, and the catalog has 26 components.
