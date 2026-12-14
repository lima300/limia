import type { Meta, StoryObj } from "@storybook/react-vite";
import { ArrowRight, Plus, Save } from "lucide-react";
import { Specimen, Specimens } from "../../storybook/Specimen.tsx";
import { Button } from "./Button.tsx";

const meta = {
  title: "Actions/Button",
  component: Button,
  parameters: {
    docs: {
      description: {
        component:
          "Triggers an action on the current page: save, send, open a dialog. Use one `primary` per context so the main decision is obvious; to go to another page, use Link.",
      },
    },
  },
  args: { children: "Save changes", variant: "primary" },
  argTypes: { iconStart: { control: false }, iconEnd: { control: false } },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};

export const Variants: Story = {
  parameters: { specimen: false },
  render: () => (
    <Specimens>
      <Specimen title="Primary" description="The main action. At most one per context.">
        <Button variant="primary">Save changes</Button>
      </Specimen>
      <Specimen title="Secondary" description="Alternative actions next to a primary.">
        <Button variant="secondary">Preview</Button>
      </Specimen>
      <Specimen title="Ghost" description="Low emphasis: cancel, toolbars.">
        <Button variant="ghost">Cancel</Button>
      </Specimen>
      <Specimen title="Danger" description="Destructive actions.">
        <Button variant="danger">Delete lesson</Button>
      </Specimen>
      <Specimen title="Accent" description="Expressive layer only: hero calls to action.">
        <Button variant="accent">Start the course</Button>
      </Specimen>
    </Specimens>
  ),
};

export const Sizes: Story = {
  parameters: { specimen: false },
  render: () => (
    <Specimens>
      <Specimen title="Small (sm)" description="32px. Dense tables and toolbars.">
        <Button variant="primary" size="sm">Small</Button>
      </Specimen>
      <Specimen title="Medium (md)" description="40px. The default.">
        <Button variant="primary" size="md">Medium</Button>
      </Specimen>
      <Specimen title="Large (lg)" description="48px. Hero and touch-first screens.">
        <Button variant="primary" size="lg">Large</Button>
      </Specimen>
    </Specimens>
  ),
};

export const WithIcons: Story = {
  parameters: { specimen: false },
  render: () => (
    <Specimens>
      <Specimen title="Icon at the start" description="iconStart: reinforces the verb.">
        <Button variant="primary" iconStart={<Save />}>Save</Button>
      </Specimen>
      <Specimen title="Icon at the start, secondary" description="iconStart on a secondary action.">
        <Button variant="secondary" iconStart={<Plus />}>New lesson</Button>
      </Specimen>
      <Specimen title="Icon at the end" description="iconEnd: shows direction, like moving forward.">
        <Button variant="ghost" iconEnd={<ArrowRight />}>Continue</Button>
      </Specimen>
    </Specimens>
  ),
};

export const States: Story = {
  parameters: { specimen: false },
  render: () => (
    <Specimens>
      <Specimen title="Loading" description="Spinner in place of the icon; the width doesn't change.">
        <Button variant="primary" loading>Saving</Button>
      </Specimen>
      <Specimen title="Loading with icon" description="The spinner replaces iconStart.">
        <Button variant="secondary" loading iconStart={<Save />}>Saving</Button>
      </Specimen>
      <Specimen title="Disabled" description="Not focusable.">
        <Button variant="primary" disabled>Disabled</Button>
      </Specimen>
      <Specimen title="Focusable when disabled" description="Stays in the tab order so it can explain why.">
        <Button variant="secondary" disabled focusableWhenDisabled title="Fill in the required fields first">
          Focusable when disabled
        </Button>
      </Specimen>
    </Specimens>
  ),
};

export const FullWidthOnMobile: Story = {
  args: { fullWidth: "mobile", children: "Create account" },
  parameters: { viewport: { defaultViewport: "mobile1" }, specimen: { fill: true } },
};
