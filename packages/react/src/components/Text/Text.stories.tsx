import type { Meta, StoryObj } from "@storybook/react-vite";
import { Specimen, Specimens } from "../../storybook/Specimen.tsx";
import { Text } from "./Text.tsx";

const meta = {
  title: "Typography/Text",
  component: Text,
  parameters: {
    docs: {
      description: {
        component:
          "Body text on the LIMIA type scale: paragraphs, supporting text and captions. Sizes are in rem, so they follow browser zoom.",
      },
    },
  },
  args: { children: "Each lesson ends with something you can use the same day." },
} satisfies Meta<typeof Text>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Sizes: Story = {
  parameters: { specimen: false },
  render: () => (
    <Specimens min="18rem">
      <Specimen title="Large (lg)" description="Long reading: lessons and articles.">
        <Text size="lg">The focus ring is the keyboard user's cursor.</Text>
      </Specimen>
      <Specimen title="Medium (md)" description="The default. Interface text.">
        <Text>Choose a lesson to continue your track.</Text>
      </Specimen>
      <Specimen title="Small (sm)" description="Supporting text and compact lists.">
        <Text size="sm">Updated 2 days ago.</Text>
      </Specimen>
      <Specimen title="Caption" description="Metadata. The smallest size, 12px.">
        <Text size="caption">12 min · beginner</Text>
      </Specimen>
    </Specimens>
  ),
};

export const Tones: Story = {
  parameters: { specimen: false },
  render: () => (
    <Specimens min="18rem">
      <Specimen title="Primary" description="The default. Main content.">
        <Text>Your certificate is ready.</Text>
      </Specimen>
      <Specimen title="Secondary" description="Supporting information, next to primary text.">
        <Text tone="secondary">We sent a copy to your email.</Text>
      </Specimen>
    </Specimens>
  ),
};

export const Measure: Story = {
  parameters: { specimen: false },
  render: () => (
    <Specimens min="28rem">
      <Specimen title="With measure" description="About 66 characters per line, for comfortable reading.">
        <Text size="lg" measure>
          Visible focus shows where you are on the page when you use a keyboard. Without it, every press of Tab is a guess, and a form becomes a maze.
        </Text>
      </Specimen>
    </Specimens>
  ),
};
