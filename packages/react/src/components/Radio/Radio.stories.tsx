import type { Meta, StoryObj } from "@storybook/react-vite";
import { Radio, RadioGroup } from "./Radio.tsx";

const meta = {
  title: "Forms/RadioGroup",
  component: RadioGroup,
  parameters: {
    docs: {
      description: {
        component:
          "One choice among a few options that are all visible at once, grouped under a label. Arrow keys move between options. For many options, use Select.",
      },
    },
    specimen: { width: "26rem" },
  },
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
