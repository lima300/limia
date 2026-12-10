import type { Meta, StoryObj } from "@storybook/react-vite";
import { Copy, Pencil, Trash2 } from "lucide-react";
import { Stack } from "../Layout/Layout";
import { IconButton } from "./IconButton";

const meta = {
  title: "Actions/IconButton",
  component: IconButton,
  args: { label: "Edit lesson", icon: <Pencil /> },
  argTypes: { icon: { control: false } },
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithTooltipOpen: Story = {
  args: { defaultTooltipOpen: true },
  parameters: { layout: "centered" },
};

export const Variants: Story = {
  render: () => (
    <Stack direction="row" gap={3} align="center">
      <IconButton label="Edit lesson" icon={<Pencil />} />
      <IconButton label="Copy link" icon={<Copy />} variant="secondary" />
      <IconButton label="Delete lesson" icon={<Trash2 />} variant="danger" />
      <IconButton label="Copy link" icon={<Copy />} size="sm" />
      <IconButton label="Copy link" icon={<Copy />} size="lg" variant="primary" />
    </Stack>
  ),
};
