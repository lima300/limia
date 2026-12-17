import type { Meta, StoryObj } from "@storybook/react-vite";
import { Select } from "./Select.tsx";

const options = (
  <>
    <option value="">Choose a level</option>
    <option value="beginner">Beginner</option>
    <option value="intermediate">Intermediate</option>
    <option value="advanced">Advanced</option>
  </>
);

const meta = {
  title: "Forms/Select",
  component: Select,
  parameters: {
    docs: {
      description: {
        component:
          "A native dropdown for picking one option from a known list, with label, help and error built in. Best for 5 to 15 options; for fewer, RadioGroup shows them all at once.",
      },
    },
    specimen: { width: "22rem", fill: true },
  },
  args: { label: "Level", children: options },
  argTypes: { children: { control: false } },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Invalid: Story = { args: { error: "Choose a level to see matching lessons." } };
export const Disabled: Story = { args: { disabled: true } };
