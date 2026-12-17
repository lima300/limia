# Architecture decision records (ADRs)

Each file records one technical decision: the context, what was decided, the alternatives and the cost. An accepted ADR is not edited; if the decision changes, a new ADR replaces the old one.

| # | Decision | Status |
|---|---|---|
| [0001](0001-monorepo.md) | Monorepo with pnpm, Turborepo and Changesets | Accepted |
| [0002](0002-computed-tokens.md) | Colors computed in TypeScript; the rest of the tokens in W3C JSON | Accepted |
| [0003](0003-css-layers.md) | CSS layers with the `limia.` prefix | Accepted |
| [0004](0004-react-aria.md) | React Aria for complex components | Accepted |
| [0005](0005-docs-site.md) | Astro for the documentation site | Accepted |
| [0006](0006-portfolio.md) | Portfolio in Astro, separate from the Playground | Replaced by 0008 |
| [0007](0007-ai-schema.md) | Zod for the AI layer schema | Accepted |
| [0008](0008-product-site.md) | A product site for LIMIA instead of a portfolio | Accepted |
| [0009](0009-flat-wire-format.md) | A flat wire format for generated screens | Accepted |
| [0010](0010-playground-hosting.md) | The playground calls Claude from a Vercel Function, under a daily cap | Accepted |
| [0011](0011-mcp-server.md) | An MCP server over stdio that checks screens and makes no model calls | Accepted |

"Proposed" means the recommendation is recorded, but the final decision is left for the phase where it matters, with whatever is known by then.
