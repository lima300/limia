import type { Meta, StoryObj } from "@storybook/react-vite";
import { Copy, Pencil, Trash2 } from "lucide-react";
import { Specimen, Specimens } from "../../storybook/Specimen.tsx";
import { IconButton } from "./IconButton.tsx";

const meta = {
  title: "Actions/IconButton",
  component: IconButton,
  parameters: {
    docs: {
      description: {
        component:
          "A button with only an icon, for compact toolbars and repeated actions. Its label is required: it names the button for screen readers and appears as a tooltip.",
      },
    },
  },
  args: { label: "Edit lesson", icon: <Pencil /> },
  argTypes: { icon: { control: false } },
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithTooltipOpen: Story = { args: { defaultTooltipOpen: true } };

export const Variants: Story = {
  parameters: { specimen: false },
  render: () => (
    <Specimens min="12rem">
      <Specimen title="Ghost" description="The default. Toolbars and repeated actions.">
        <IconButton label="Edit lesson" icon={<Pencil />} />
      </Specimen>
      <Specimen title="Secondary" description="Needs a visible boundary.">
        <IconButton label="Copy link" icon={<Copy />} variant="secondary" />
      </Specimen>
      <Specimen title="Primary" description="The main action of a compact area.">
        <IconButton label="Copy link" icon={<Copy />} variant="primary" />
      </Specimen>
      <Specimen title="Danger" description="Destructive actions.">
        <IconButton label="Delete lesson" icon={<Trash2 />} variant="danger" />
      </Specimen>
    </Specimens>
  ),
};

export const Sizes: Story = {
  parameters: { specimen: false },
  render: () => (
    <Specimens min="12rem">
      <Specimen title="Small (sm)" description="32px. Dense tables."><IconButton label="Copy link" icon={<Copy />} size="sm" /></Specimen>
      <Specimen title="Medium (md)" description="40px. The default."><IconButton label="Copy link" icon={<Copy />} size="md" /></Specimen>
      <Specimen title="Large (lg)" description="48px. Touch-first screens."><IconButton label="Copy link" icon={<Copy />} size="lg" /></Specimen>
    </Specimens>
  ),
};
