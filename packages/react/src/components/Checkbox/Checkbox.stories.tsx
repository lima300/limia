import type { Meta, StoryObj } from "@storybook/react-vite";
import { Fieldset } from "../Fieldset/Fieldset.tsx";
import { Checkbox } from "./Checkbox.tsx";

const meta = {
  title: "Forms/Checkbox",
  component: Checkbox,
  parameters: {
    docs: {
      description: {
        component:
          "An on/off choice that stands on its own (\"Send me new lessons\") or one of several in a Fieldset where any number can be picked. For one choice among many, use RadioGroup; for a setting that applies at once, use Switch.",
      },
    },
    specimen: { width: "26rem" },
  },
  args: { children: "Send me new lessons" },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Checked: Story = { args: { defaultChecked: true } };
export const Indeterminate: Story = { args: { indeterminate: true, children: "All lessons" } };
export const WithDescription: Story = { args: { description: "About one email a week. Unsubscribe any time." } };
export const Invalid: Story = { args: { children: "I accept the terms", error: "Accept the terms to continue." } };
export const Disabled: Story = { args: { disabled: true } };

export const Group: Story = {
  render: () => (
    <Fieldset legend="Show lessons" description="Choose at least one.">
      <Checkbox defaultChecked>Not started</Checkbox>
      <Checkbox>In progress</Checkbox>
      <Checkbox>Completed</Checkbox>
    </Fieldset>
  ),
};
