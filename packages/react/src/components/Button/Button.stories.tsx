import type { Meta, StoryObj } from "@storybook/react-vite";
import { ArrowRight, Plus, Save } from "lucide-react";
import { Stack } from "../Layout/Layout";
import { Button } from "./Button";

const meta = {
  title: "Actions/Button",
  component: Button,
  args: { children: "Save changes", variant: "primary" },
  argTypes: { iconStart: { control: false }, iconEnd: { control: false } },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};

export const Variants: Story = {
  render: () => (
    <Stack direction="row" gap={3} wrap align="center">
      <Button variant="primary">Save changes</Button>
      <Button variant="secondary">Preview</Button>
      <Button variant="ghost">Cancel</Button>
      <Button variant="danger">Delete lesson</Button>
      <Button variant="accent">Start the course</Button>
    </Stack>
  ),
};

export const Sizes: Story = {
  render: () => (
    <Stack direction="row" gap={3} wrap align="center">
      <Button variant="primary" size="sm">Small</Button>
      <Button variant="primary" size="md">Medium</Button>
      <Button variant="primary" size="lg">Large</Button>
    </Stack>
  ),
};

export const WithIcons: Story = {
  render: () => (
    <Stack direction="row" gap={3} wrap align="center">
      <Button variant="primary" iconStart={<Save />}>Save</Button>
      <Button variant="secondary" iconStart={<Plus />}>New lesson</Button>
      <Button variant="ghost" iconEnd={<ArrowRight />}>Continue</Button>
    </Stack>
  ),
};

export const States: Story = {
  render: () => (
    <Stack direction="row" gap={3} wrap align="center">
      <Button variant="primary" loading>Saving</Button>
      <Button variant="secondary" loading iconStart={<Save />}>Saving</Button>
      <Button variant="primary" disabled>Disabled</Button>
      <Button variant="secondary" disabled focusableWhenDisabled title="Fill in the required fields first">
        Focusable when disabled
      </Button>
    </Stack>
  ),
};

export const FullWidthOnMobile: Story = {
  args: { fullWidth: "mobile", children: "Create account" },
  parameters: { viewport: { defaultViewport: "mobile1" } },
};
