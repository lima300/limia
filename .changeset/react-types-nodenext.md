---
"@limia-ds/react": patch
---

Fix the published types for projects that use `moduleResolution: "NodeNext"` or `"Node16"`. Relative imports in the declarations had no file extension, so those projects saw every component as `any`.
