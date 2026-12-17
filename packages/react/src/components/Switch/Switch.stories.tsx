import type { Meta, StoryObj } from "@storybook/react-vite";
import { Switch } from "./Switch.tsx";

const meta = {
  title: "Forms/Switch",
  component: Switch,
  parameters: {
    docs: {
      description: {
        component:
          "Turns a setting on or off, and the change applies at once, with no save button. For choices that are submitted with a form, use Checkbox.",
      },
    },
    specimen: { width: "26rem", fill: true },
  },
  args: { children: "Email notifications" },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const On: Story = { args: { defaultChecked: true } };
export const WithDescription: Story = { args: { description: "A summary every Monday." } };
export const Disabled: Story = { args: { disabled: true } };
