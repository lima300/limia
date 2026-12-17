# @limia/react

## 0.2.0

### Minor Changes

- aaea0d0: Adds `CommandPalette`: a searchable list of commands in a modal dialog, opened with ⌘K or Ctrl+K. Search ignores accents and case and also matches keywords, commands sit in named groups with optional icons and shortcuts, the arrows skip disabled commands, and a command runs after focus is back where it was. It follows the ARIA combobox pattern, with the number of results announced as you type, in English and Portuguese.
- 7985ce4: Add Heading and Text. Heading separates the outline level (h1 to h6) from the visual size, including the Fraunces display sizes; Text covers body sizes, captions, a secondary tone and a reading measure.

### Patch Changes

- 5d2686f: Fieldset leaves room between the legend and its fields. Around text fields, selects or text areas it now reads as a form section: the legend takes the small heading style and the fields are spaced like a form. Groups of checkboxes and radios keep their compact look.
- f44b59e: Inverse surfaces now take the opposite mode. The tokens give `[data-surface="inverse"]` the other mode's semantic colors (a dark band on a light page, a light band on a dark page), and `createTheme` writes the same blocks for custom themes. `Box surface="inverse"` uses that mode's page and text colors, so headings, text, buttons and links inside keep their contrast without overrides. The band on a light page is now a little darker (casca-950 instead of casca-800). Exports `INVERSE_SURFACE`.
- 827edf3: Fix the published types for projects that use `moduleResolution: "NodeNext"` or `"Node16"`. Relative imports in the declarations had no file extension, so those projects saw every component as `any`.
