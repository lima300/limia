import type { Meta, StoryObj } from "@storybook/react-vite";
import { Select } from "./Select";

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
  args: { label: "Level", children: options },
  argTypes: { children: { control: false } },
  decorators: [(Story) => <div style={{ maxInlineSize: "20rem" }}><Story /></div>],
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Invalid: Story = { args: { error: "Choose a level to see matching lessons." } };
export const Disabled: Story = { args: { disabled: true } };
