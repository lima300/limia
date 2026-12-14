# 13. Storybook stories

Every component in [`packages/react`](../packages/react) follows the same story format, so the catalog reads the same everywhere. Follow this when you add a component or change its stories.

## 13.1 The rules

1. **A short description under the title.** Each `*.stories.tsx` sets `parameters.docs.description.component` on `meta`. It has one or two sentences: what the component is, then when to use it (and, if there is one, which component to use instead). The docs page shows it right under the component's name.
2. **Every story sits in a card, centered on the screen.** The stage centers the card, and the card centers the component, on both axes. This happens automatically: the decorator in [`.storybook/preview.tsx`](../packages/react/.storybook/preview.tsx) wraps every story in a `Specimen` card. A single-variant story (`Default`, `Disabled`, `WithIcon`…) needs nothing extra.
3. **One card per variant.** A story that shows several variants, sizes or states (`Variants`, `Sizes`, `Tones`, `States`…) gives each one its own card, in a `Specimens` grid. It sets `parameters: { specimen: false }` so the decorator doesn't add a second card around the grid.
4. **Every card in a multi-variant story has a title.** The title names the variant or prop value (`Primary`, `Small (sm)`, `Read only`). The description is one short line on when to use it.

5. **Stories also render outside Storybook.** The docs site ([`apps/docs`](../apps/docs)) renders every story on the server and shows them on the component's page, in source order. So a story can't depend on Storybook alone: read `context.globals` with optional chaining (it is empty there), and don't touch `document` while rendering. A story that opens a modal on load is left out of the docs site (the `SKIP` list in `apps/docs/src/lib/components.ts`).

## 13.2 The helpers

They live in [`src/storybook/Specimen.tsx`](../packages/react/src/storybook/Specimen.tsx). They are for Storybook only: the package doesn't export them, and the type build skips them.

| Helper | What it does |
|---|---|
| `Specimen` | One card. Props: `title`, `description`, `width` (default `24rem`), `fill`. |
| `Specimens` | A grid of cards, all the same width. A short last row stays centered. Props: `min` (card width, default `17rem`), `max` (grid width, default `60rem`). |
| `Stage` | The page background. The preview decorator uses it; stories don't. |

**`fill`:** the component normally keeps its own size in the middle of the card. Fields, alerts, tabs and other full-width components set `fill` so they stretch to the card's width.

**Card options for single stories** go in `parameters.specimen`. Options set on `meta` apply to every story in the file, and a story can override them:

```tsx
parameters: { specimen: { width: "26rem", fill: true } }
```

## 13.3 Template

```tsx
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Specimen, Specimens } from "../../storybook/Specimen";
import { Thing } from "./Thing";

const meta = {
  title: "Group/Thing",
  component: Thing,
  parameters: {
    docs: {
      description: {
        component: "What it is, in one sentence. When to use it, and what to use instead when it isn't the right fit.",
      },
    },
    // Only if the component needs a wider card or should fill it:
    specimen: { width: "26rem", fill: true },
  },
  args: { /* the default story's props */ },
} satisfies Meta<typeof Thing>;

export default meta;
type Story = StoryObj<typeof meta>;

// One variant: the decorator puts it in a centered card.
export const Default: Story = {};
export const Disabled: Story = { args: { disabled: true } };

// Several variants: one titled card each.
export const Variants: Story = {
  parameters: { specimen: false },
  render: () => (
    <Specimens>
      <Specimen title="Primary" description="The main action. At most one per context.">
        <Thing variant="primary" />
      </Specimen>
      <Specimen title="Secondary" description="Alternative actions next to a primary.">
        <Thing variant="secondary" />
      </Specimen>
    </Specimens>
  ),
};
```

## 13.4 Checklist for a new component

- [ ] `parameters.docs.description.component` written: what it is, and when to use it.
- [ ] `Default` story (or the main variant) driven by `args`, so the controls work.
- [ ] One story per group of variants (`Variants`, `Sizes`, `States`…), each value in its own titled `Specimen`, with `specimen: false`.
- [ ] No hand-made wrappers (`<div style={{ maxInlineSize }}>`, `<Stack>` of variants): use `specimen.width`, `fill` and `Specimens`.
- [ ] Realistic text from the LIMIA context (lessons, tracks), not "Lorem ipsum" or "Button".
- [ ] The component page on the docs site shows the examples (`pnpm dev:docs`). If the examples need JavaScript (state, overlays), add the component to `INTERACTIVE` in `apps/docs/src/lib/components.ts`; for its specification and accessibility sections, map it in `SPEC` and `A11Y` there.
- [ ] `pnpm test:e2e` passes. After an intended visual change, update the baselines with `pnpm e2e --update-snapshots` and delete those of renamed or removed stories.
