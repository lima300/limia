import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../Button/Button.tsx";
import { Link } from "../Link/Link.tsx";
import { Text } from "../Text/Text.tsx";
import { Popover } from "./Popover.tsx";

const meta = {
  title: "Overlays/Popover",
  component: Popover,
  parameters: {
    docs: {
      description: {
        component:
          "Extra content next to the button that opens it: details, a short form or a filter, which may be interactive. For a plain hint on hover use Tooltip; for a list of actions use Menu; for anything that needs the person's full attention use Dialog.",
      },
    },
    specimen: { width: "26rem" },
  },
  args: {
    trigger: <Button>Lesson details</Button>,
    title: "Visible focus",
    children: (
      <>
        <Text size="sm">12 minutes · Beginner track. Why the focus ring matters, and how LIMIA draws it.</Text>
        <Link href="#syllabus">See the syllabus</Link>
      </>
    ),
  },
  argTypes: { trigger: { control: false }, children: { control: false } },
} satisfies Meta<typeof Popover>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Open, below its button. Esc, a click outside or Tab past the end closes it. */
export const Open: Story = { args: { defaultOpen: true } };

/** Above the button, when there is more room there. It flips on its own if it doesn't fit. */
export const Top: Story = { args: { defaultOpen: true, placement: "top" } };
