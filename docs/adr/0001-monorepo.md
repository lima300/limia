# 0001. Monorepo with pnpm, Turborepo and Changesets

**Status:** accepted · **Date:** 2026-12-10

## Context

LIMIA has packages that depend on each other (tokens → components → applications) and needs to publish versions with a clear history.

## Decision

- **pnpm workspaces** for packages (`packages/*`) and applications (`apps/*`). pnpm is strict: a package that uses something it has not declared fails right away.
- **Turborepo** to run build, tests and typecheck in the right order, with caching.
- **Changesets** for versions and the changelog.
- **Node 22.18 or newer:** the build scripts are TypeScript run directly by Node (type stripping), with no compile step. That is why `tsconfig` uses `erasableSyntaxOnly` (no `enum` or `namespace`).

## Alternatives

- **Nx:** more features, more configuration. More than the project's size needs.
- **npm or Yarn workspaces:** they work, but they do not flag undeclared dependencies.
- **Separate repositories:** every token change would become a release before reaching the components.

## Consequences

Contributors need pnpm (`corepack enable`). One changeset per published change.
