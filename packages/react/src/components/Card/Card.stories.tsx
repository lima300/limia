import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "../Badge/Badge";
import { Button } from "../Button/Button";
import { Grid } from "../Layout/Layout";
import { Card } from "./Card";

const meta = {
  title: "Content/Card",
  component: Card,
  args: {
    eyebrow: "Lesson 4",
    title: "Accessible forms",
    description: "From the label to the error message: forms everyone can fill in.",
    meta: <><Badge tone="success">Completed</Badge><span>12 min</span></>,
  },
  argTypes: { meta: { control: false }, media: { control: false }, actions: { control: false } },
  decorators: [(Story, { parameters }) => <div style={{ maxInlineSize: parameters["wide"] ? "64rem" : "22rem" }}><Story /></div>],
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Static: Story = {};

export const Interactive: Story = { args: { variant: "interactive", href: "#lesson-4" } };

export const WithActions: Story = {
  args: { variant: "interactive", href: "#lesson-4", actions: <Button size="sm" variant="ghost">Save for later</Button> },
};

const arch = (
  <svg viewBox="0 0 320 200" role="img" aria-label="Lime wheel illustration">
    <rect width="320" height="200" fill="var(--lm-color-brand-casca)" />
    <circle cx="160" cy="130" r="70" fill="var(--lm-color-brand-polpa)" />
  </svg>
);

export const Featured: Story = {
  args: { variant: "featured", eyebrow: "Featured", title: "Well made, for everyone", media: arch, href: "#featured", meta: undefined },
};

export const InAGrid: Story = {
  parameters: { wide: true },
  render: (args) => (
    <Grid as="ul" columns={{ base: 1, md: 3 }} gap={5}>
      {["Semantics before ARIA", "Focus and keyboard", "Contrast and color"].map((title, index) => (
        <li key={title}>
          <Card {...args} variant="interactive" href={`#lesson-${index + 1}`} eyebrow={`Lesson ${index + 1}`} title={title} />
        </li>
      ))}
    </Grid>
  ),
};
