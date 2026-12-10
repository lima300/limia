# 0003. CSS layers with the `limia.` prefix

**Status:** accepted · **Date:** 2026-12-10

## Context

The planned order was `reset → tokens → components → theme → app`. Generic names collide with those of other libraries: Tailwind 4, for example, declares `@layer theme, base, components, utilities`. Layers with the same name merge.

## Decision

```css
@layer limia.reset, limia.tokens, limia.components, limia.theme;
```

The application's CSS stays **outside layers**. By the CSS rules, unlayered styles beat any layer, so the application overrides LIMIA without `!important` and without fighting specificity. Custom themes go into `limia.theme` and beat the default tokens even with selectors of the same specificity.

## Consequences

LIMIA's stylelint config forbids `!important`. People who use LIMIA with another library that also uses layers get no name conflicts.
