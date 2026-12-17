import type { Meta, StoryObj } from "@storybook/react-vite";
import { Textarea } from "./Textarea.tsx";

const meta = {
  title: "Forms/Textarea",
  component: Textarea,
  parameters: {
    docs: {
      description: {
        component:
          "A multi-line text field for free answers: messages, notes, descriptions. Label, help, error and an optional character counter are built in.",
      },
    },
    specimen: { width: "30rem", fill: true },
  },
  args: { label: "Message", description: "Tell me about your project." },
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Counter: Story = { args: { maxLength: 280, showCount: true } };
export const Invalid: Story = { args: { error: "Write at least one sentence." } };
