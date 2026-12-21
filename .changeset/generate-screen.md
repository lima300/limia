---
"@limia-ds/ai": minor
---

Add `generateScreen()`: asks Claude for a screen with structured outputs, validates it and sends the errors back up to twice, with hooks to reserve and settle spending. The playground and the evals both use it. The Anthropic SDK is an optional peer; only its types are used. Also exports `costOf()` and `maxCostOf()`.
