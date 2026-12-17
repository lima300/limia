import type { Meta, StoryObj } from "@storybook/react-vite";
import { Spinner } from "../Spinner/Spinner.tsx";
import { Button } from "../Button/Button.tsx";
import { Stack } from "../Layout/Layout.tsx";
import { Specimen, Specimens } from "../../storybook/Specimen.tsx";
import { Skeleton } from "./Skeleton.tsx";

const meta = {
  title: "States/Skeleton and Spinner",
  component: Skeleton,
  parameters: {
    docs: {
      description: {
        component:
          "Skeleton holds the shape of content while it loads, so the layout doesn't jump. Spinner shows that an action is in progress when there is no layout to hold. Both respect reduced motion.",
      },
    },
  },
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const LoadingCard: Story = {
  parameters: { specimen: { width: "26rem", fill: true } },
  render: () => (
    <div aria-busy="true">
      <Stack gap={3}>
        <Skeleton shape="rect" />
        <Skeleton width="40%" />
        <Skeleton lines={3} />
      </Stack>
      <Spinner label="Loading lessons" size="sm" style={{ position: "absolute", opacity: 0 }} />
    </div>
  ),
};

export const Shapes: Story = {
  parameters: { specimen: false },
  render: () => (
    <Specimens>
      <Specimen title="Circle" description="Avatars and icons."><Skeleton shape="circle" /></Specimen>
      <Specimen title="Rect" description="Images, media and cards."><Skeleton shape="rect" width="8rem" height="4rem" /></Specimen>
      <Specimen title="Text" description="One line of text. Set lines for a paragraph."><Skeleton width="10rem" /></Specimen>
    </Specimens>
  ),
};

export const Spinners: Story = {
  parameters: { specimen: false },
  render: () => (
    <Specimens min="12rem">
      <Specimen title="Small (sm)" description="Inside buttons and inputs."><Spinner size="sm" /></Specimen>
      <Specimen title="Medium (md), with label" description="The label is announced to screen readers."><Spinner size="md" label="Loading lessons" /></Specimen>
      <Specimen title="Large (lg)" description="A whole panel or page."><Spinner size="lg" /></Specimen>
      <Specimen title="In a button" description="Button's loading state uses it."><Button variant="primary" loading>Saving</Button></Specimen>
    </Specimens>
  ),
};
