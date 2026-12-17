import type { Meta, StoryObj } from "@storybook/react-vite";
import { Mail, Search } from "lucide-react";
import { Specimen, Specimens } from "../../storybook/Specimen.tsx";
import { Fieldset } from "../Fieldset/Fieldset.tsx";
import { TextField } from "../TextField/TextField.tsx";

const meta = {
  title: "Forms/TextField",
  component: TextField,
  parameters: {
    docs: {
      description: {
        component:
          "A single-line text input with its label, help text and error message wired up for screen readers. Use the right `type` and `autoComplete` so browsers and password managers can help.",
      },
    },
    specimen: { width: "26rem", fill: true },
  },
  args: { label: "Email", type: "email", autoComplete: "email" },
  argTypes: { iconStart: { control: false } },
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithHelp: Story = { args: { description: "We only use it to send your certificate." } };

export const Invalid: Story = {
  args: { defaultValue: "ana@example", error: "Enter a valid email, like name@example.com." },
};

export const Optional: Story = { args: { label: "Company", type: "text", optional: true, autoComplete: "organization" } };

export const Password: Story = { args: { label: "Password", type: "password", autoComplete: "new-password", description: "At least 12 characters." } };

export const WithIcon: Story = { args: { label: "Search lessons", type: "search", iconStart: <Search /> } };

/** Related fields in a Fieldset: the legend reads as the section title, above the fields' own labels. */
export const Grouped: Story = {
  render: () => (
    <Fieldset legend="Your details" description="We use these to confirm your booking.">
      <TextField label="Full name" autoComplete="name" />
      <TextField label="Email" type="email" autoComplete="email" />
    </Fieldset>
  ),
};

export const Counter: Story = { args: { label: "Headline", type: "text", maxLength: 60, showCount: true, defaultValue: "Accessible forms" } };

export const Sizes: Story = {
  parameters: { specimen: false },
  render: () => (
    <Specimens>
      <Specimen fill title="Small (sm)" description="32px. Dense forms and filters.">
        <TextField label="Small" size="sm" iconStart={<Mail />} />
      </Specimen>
      <Specimen fill title="Medium (md)" description="40px. The default.">
        <TextField label="Medium" size="md" iconStart={<Mail />} />
      </Specimen>
      <Specimen fill title="Large (lg)" description="48px. Short, touch-first forms.">
        <TextField label="Large" size="lg" iconStart={<Mail />} />
      </Specimen>
    </Specimens>
  ),
};

export const DisabledAndReadOnly: Story = {
  parameters: { specimen: false },
  render: () => (
    <Specimens>
      <Specimen fill title="Disabled" description="Can't be edited or focused, and isn't submitted.">
        <TextField label="Disabled" disabled defaultValue="Not editable now" />
      </Specimen>
      <Specimen fill title="Read only" description="Can be focused, read and copied, and is submitted.">
        <TextField label="Read only" readOnly defaultValue="ana@example.com" />
      </Specimen>
    </Specimens>
  ),
};
