import type { Meta, StoryObj } from "@storybook/react-vite";
import { Radio, RadioGroup } from "./Radio";

const meta = {
  title: "Forms/RadioGroup",
  component: RadioGroup,
  args: {
    label: "Plan",
    defaultValue: "monthly",
    children: (
      <>
        <Radio value="monthly">Monthly</Radio>
        <Radio value="yearly" description="Two months free.">Yearly</Radio>
        <Radio value="lifetime" disabled>Lifetime</Radio>
      </>
    ),
  },
  argTypes: { children: { control: false } },
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Horizontal: Story = { args: { orientation: "horizontal" } };
export const Invalid: Story = {
  args: { error: "Choose a plan." },
  render: ({ defaultValue: _unused, ...args }) => <RadioGroup {...args} />,
};
