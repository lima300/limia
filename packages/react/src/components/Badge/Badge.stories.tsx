import type { Meta, StoryObj } from "@storybook/react-vite";
import { Stack } from "../Layout/Layout";
import { Badge } from "./Badge";

const meta = {
  title: "Indicators/Badge",
  component: Badge,
  args: { children: "Draft" },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Tones: Story = {
  render: () => (
    <Stack direction="row" gap={2} wrap align="center">
      <Badge>Draft</Badge>
      <Badge tone="brand">New</Badge>
      <Badge tone="success">Completed</Badge>
      <Badge tone="warning">Pending</Badge>
      <Badge tone="danger">Failed</Badge>
      <Badge tone="info">In review</Badge>
    </Stack>
  ),
};

export const Small: Story = {
  render: () => (
    <Stack direction="row" gap={2} align="center">
      <Badge size="sm" tone="brand">New</Badge>
      <Badge size="sm">12 lessons</Badge>
      <Badge size="sm" tone="success">Done</Badge>
    </Stack>
  ),
};
