# @limia-ds/fonts

The LIMIA fonts, self-hosted: Fraunces (display), Atkinson Hyperlegible Next (interface text) and Atkinson Hyperlegible Mono (code). Variable fonts with italics, split into Latin and Latin Extended so a page only downloads what it uses.

## Use

```css
@import "@limia-ds/fonts";
```

or, in JavaScript:

```ts
import "@limia-ds/fonts";
```

The tokens in `@limia-ds/tokens` already name these families, so there is nothing else to set.

## What's inside

- `@font-face` rules with `font-display: swap`.
- Fallback faces with adjusted metrics for each family (system fonts on macOS, Windows, Linux and Android), so the text doesn't jump when the web font arrives.
- The font files in `files/`, for preloading: `@limia-ds/fonts/files/<name>.woff2`.

A first visit to a page that uses all three families downloads about 114 KB of fonts.

## License

The CSS is MIT. The fonts are under the SIL Open Font License 1.1; their license texts are in `files/`.
