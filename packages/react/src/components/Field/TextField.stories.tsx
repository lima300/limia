import type { Meta, StoryObj } from "@storybook/react-vite";
import { Mail, Search } from "lucide-react";
import { Stack } from "../Layout/Layout";
import { TextField } from "../TextField/TextField";

const meta = {
  title: "Forms/TextField",
  component: TextField,
  args: { label: "Email", type: "email", autoComplete: "email" },
  argTypes: { iconStart: { control: false } },
  decorators: [(Story) => <div style={{ maxInlineSize: "24rem" }}><Story /></div>],
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithHelp: Story = { args: { description: "We only use it to send your certificate." } };

export const Invalid: Story = {
  args: { defaultValue: "ana@example", error: "Enter a valid email, like name@example.com." },
};

export const Optional: Story = { args: { label: "Company", type: "text", optional: true, autoComplete: "organization" } };

export const Password: Story = { args: { label: "Password", type: "password", autoComplete: "new-password", description: "At least 12 characters." } };

export const WithIcon: Story = { args: { label: "Search lessons", type: "search", iconStart: <Search /> } };

export const Counter: Story = { args: { label: "Headline", type: "text", maxLength: 60, showCount: true, defaultValue: "Accessible forms" } };

export const Sizes: Story = {
  render: () => (
    <Stack gap={4}>
      <TextField label="Small" size="sm" iconStart={<Mail />} />
      <TextField label="Medium" size="md" iconStart={<Mail />} />
      <TextField label="Large" size="lg" iconStart={<Mail />} />
    </Stack>
  ),
};

export const DisabledAndReadOnly: Story = {
  render: () => (
    <Stack gap={4}>
      <TextField label="Disabled" disabled defaultValue="Not editable now" />
      <TextField label="Read only" readOnly defaultValue="ana@example.com" />
    </Stack>
  ),
};
