# @limia-ds/tokens

LIMIA tokens in CSS, JS and JSON, plus `createTheme` for building your own themes.

## Use the default theme

```css
@import "@limia-ds/fonts";
@import "@limia-ds/tokens/css";
```

With no attribute, the page follows the system (light or dark). To pin it: `<html data-theme="light">` or `data-theme="dark"`. The attribute works on any part of the page.

## Create a theme

```ts
import { createTheme } from "@limia-ds/tokens";

const acme = createTheme({
  name: "acme",
  brand: "#2A5FAB",
  accent: "#F5A91F",   // optional
  neutral: "cool",      // warm | cool | pure
  radius: "round",      // sharp | default | round
  density: "default",   // compact | default | comfortable
  fonts: { sans: "Inter" },
});

acme.toCSS();        // CSS with [data-theme="acme"] and [data-theme="acme-dark"]
acme.adjustments;    // colors that changed to pass contrast
acme.report;         // every pair checked
```

With `{ strict: true }`, `createTheme` throws `ThemeContrastError` instead of adjusting. Status colors can't be overridden. Details in [docs/06-tokens.md, section 6.8](../../docs/06-tokens.md#68-custom-themes).

## Development

```bash
pnpm build   # dist/: CSS, JS, JSON and types
pnpm test
```

Demo: `python3 -m http.server 4174 --directory packages`, then open `http://localhost:4174/tokens/demo/`.
