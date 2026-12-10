# Architecture decision records (ADRs)

Each file records one technical decision: the context, what was decided, the alternatives and the cost. An accepted ADR is not edited; if the decision changes, a new ADR replaces the old one.

| # | Decision | Status |
|---|---|---|
| [0001](0001-monorepo.md) | Monorepo with pnpm, Turborepo and Changesets | Accepted |
| [0002](0002-computed-tokens.md) | Colors computed in TypeScript; the rest of the tokens in W3C JSON | Accepted |
| [0003](0003-css-layers.md) | CSS layers with the `limia.` prefix | Accepted |
| [0004](0004-react-aria.md) | React Aria for complex components | Proposed (Phase 3) |
| [0005](0005-docs-site.md) | Astro for the documentation site | Proposed (Phase 4) |
| [0006](0006-portfolio.md) | Portfolio in Astro, separate from the Playground | Proposed (Phase 4) |
| [0007](0007-ai-schema.md) | Zod for the AI layer schema | Proposed (Phase 5) |

"Proposed" means the recommendation is recorded, but the final decision is left for the phase where it matters, with whatever is known by then.
