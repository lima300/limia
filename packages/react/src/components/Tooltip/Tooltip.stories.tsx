import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../Button/Button.tsx";
import { Tooltip } from "./Tooltip.tsx";

const meta = {
  title: "Overlays/Tooltip",
  component: Tooltip,
  parameters: {
    docs: {
      description: {
        component:
          "A short hint that names or explains a control on hover and keyboard focus. It holds plain text only, never links or anything the person must read to finish a task.",
      },
    },
    specimen: { width: "26rem" },
  },
  args: { content: "Saved drafts stay for 30 days", children: <Button>Save draft</Button> },
  argTypes: { children: { control: false } },
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Open: Story = { args: { defaultOpen: true } };
export const Bottom: Story = { args: { defaultOpen: true, placement: "bottom" } };
