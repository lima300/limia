import type { Meta, StoryObj } from "@storybook/react-vite";
import { Spinner } from "../Spinner/Spinner";
import { Button } from "../Button/Button";
import { Stack } from "../Layout/Layout";
import { Skeleton } from "./Skeleton";

const meta = {
  title: "States/Skeleton and Spinner",
  component: Skeleton,
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const LoadingCard: Story = {
  render: () => (
    <div aria-busy="true" style={{ maxInlineSize: "22rem" }}>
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
  render: () => (
    <Stack direction="row" gap={4} align="center">
      <Skeleton shape="circle" />
      <Skeleton shape="rect" width="8rem" height="4rem" />
      <Skeleton width="10rem" />
    </Stack>
  ),
};

export const Spinners: Story = {
  render: () => (
    <Stack direction="row" gap={4} align="center">
      <Spinner size="sm" />
      <Spinner size="md" label="Loading lessons" />
      <Spinner size="lg" />
      <Button variant="primary" loading>Saving</Button>
    </Stack>
  ),
};
