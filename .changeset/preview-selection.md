---
"@limia-ds/ai": minor
"@limia-ds/react": patch
---

`renderScreen(screen, { annotate: true })` puts each node's id on its element as `data-lm-node`, so tools can point at the rendered screen. The playground uses it to outline the selected component. `NODE_ATTRIBUTE` is exported. `Tabs` and `RadioGroup` now pass `data-*` attributes to their root element, like the other components.
