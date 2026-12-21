# @limia-ds/react

LIMIA's React components: accessible, token-driven and themeable. Simple components use native elements; complex ones use React Aria hooks ([ADR 0004](../../docs/adr/0004-react-aria.md)).

## Use

```tsx
import "@limia-ds/fonts";
import "@limia-ds/tokens/css";
import "@limia-ds/react/styles.css";
import { Button, LimiaProvider, TextField } from "@limia-ds/react";

export function SignUp() {
  return (
    <LimiaProvider locale="pt-BR">
      <form>
        <TextField label="E-mail" type="email" autoComplete="email" />
        <Button variant="primary" type="submit" fullWidth="mobile">Criar conta</Button>
      </form>
    </LimiaProvider>
  );
}
```

- **Data attributes:** every component passes `data-*` attributes to its root element (form fields, to their input), so tests and tools can find them.
- **Themes:** set `data-theme` on `<html>` (`light`, `dark`, or a theme made with `createTheme` from `@limia-ds/tokens`). Without it, LIMIA follows the system setting. Components read only semantic tokens, so they adapt to any theme.
- **Overrides:** component styles live in the `limia.components` CSS layer. Your own CSS, outside layers, wins without `!important`. Class names are stable (`lm-button-root`, `lm-card-title`).
- **Language:** `LimiaProvider` sets the language of the components' own text and of React Aria's behavior. English and Brazilian Portuguese are included.

## Components (P0)

| Group | Components |
|---|---|
| Layout | `Box`, `Stack`, `Grid`, `Container` |
| Actions | `Button`, `ButtonLink`, `IconButton`, `Link` |
| Forms | `TextField`, `Textarea`, `Select`, `Checkbox`, `RadioGroup` + `Radio`, `Switch`, `Fieldset` |
| Navigation | `Tabs` + `TabItem` |
| Content | `Card`, `Badge` |
| Overlays | `Tooltip`, `Dialog` |
| Feedback and states | `Alert`, `EmptyState`, `Skeleton`, `Spinner` |
| Utilities | `LimiaProvider`, `VisuallyHidden` |

Keyboard and screen reader behavior for each one: [ACCESSIBILITY.md](ACCESSIBILITY.md). Story format (description, centered cards, one card per variant): [docs/13](../../docs/13-storybook-stories.md).

## Develop

Tests run in Google Chrome (`channel: "chrome"`), so no Playwright browser download is needed.

| Command | What it does |
|---|---|
| `pnpm storybook` | Storybook on port 6006, with theme and language in the toolbar |
| `pnpm test` | Behavior tests in Chrome (Vitest browser mode) |
| `pnpm test:e2e` | Builds Storybook, then runs axe, visual, theming, reflow and long-text checks on every story |
| `pnpm lint` | stylelint: tokens only, semantic colors only |
| `pnpm size` | Bundle budgets per component (`.size-limit.json`) |

Visual baselines are per platform. The committed ones are from macOS; update them with `pnpm e2e --update-snapshots` after an intended visual change.

Sizes, minified and brotli without React: Button 1.5 KB, Dialog 2.8 KB, TextField 3.5 KB, Tooltip 11 KB, Tabs 22 KB, everything 33 KB. CSS: 33 KB, 5.7 KB gzipped.
