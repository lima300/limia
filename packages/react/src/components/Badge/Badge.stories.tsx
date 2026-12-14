import type { Meta, StoryObj } from "@storybook/react-vite";
import { Specimen, Specimens } from "../../storybook/Specimen.tsx";
import { Badge } from "./Badge.tsx";

const meta = {
  title: "Indicators/Badge",
  component: Badge,
  parameters: {
    docs: {
      description: {
        component:
          "A short, static label for status or count: draft, completed, 12 lessons. It isn't interactive; the tone adds color, but the text alone must carry the meaning.",
      },
    },
  },
  args: { children: "Draft" },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Tones: Story = {
  parameters: { specimen: false },
  render: () => (
    <Specimens min="12rem">
      <Specimen title="Neutral" description="The default. Plain status."><Badge>Draft</Badge></Specimen>
      <Specimen title="Brand" description="Highlights something new."><Badge tone="brand">New</Badge></Specimen>
      <Specimen title="Success" description="Done or approved."><Badge tone="success">Completed</Badge></Specimen>
      <Specimen title="Warning" description="Needs attention soon."><Badge tone="warning">Pending</Badge></Specimen>
      <Specimen title="Danger" description="Failed or blocked."><Badge tone="danger">Failed</Badge></Specimen>
      <Specimen title="Info" description="Neutral information."><Badge tone="info">In review</Badge></Specimen>
    </Specimens>
  ),
};

export const Sizes: Story = {
  parameters: { specimen: false },
  render: () => (
    <Specimens min="12rem">
      <Specimen title="Medium (md)" description="The default."><Badge tone="brand">New</Badge></Specimen>
      <Specimen title="Small (sm)" description="Inside tabs, lists and other tight spots."><Badge size="sm" tone="brand">New</Badge></Specimen>
    </Specimens>
  ),
};
