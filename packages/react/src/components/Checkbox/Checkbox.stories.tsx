import type { Meta, StoryObj } from "@storybook/react-vite";
import { Fieldset } from "../Fieldset/Fieldset";
import { Checkbox } from "./Checkbox";

const meta = {
  title: "Forms/Checkbox",
  component: Checkbox,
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
