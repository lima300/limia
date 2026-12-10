import type { Meta, StoryObj } from "@storybook/react-vite";
import { Textarea } from "./Textarea";

const meta = {
  title: "Forms/Textarea",
  component: Textarea,
  args: { label: "Message", description: "Tell me about your project." },
  decorators: [(Story) => <div style={{ maxInlineSize: "28rem" }}><Story /></div>],
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Counter: Story = { args: { maxLength: 280, showCount: true } };
export const Invalid: Story = { args: { error: "Write at least one sentence." } };
