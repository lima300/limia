import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../Button/Button";
import { EmptyState } from "./EmptyState";

const meta = {
  title: "States/EmptyState",
  component: EmptyState,
  args: {
    title: "Your track starts here",
    description: "Pick a short lesson to begin. You can switch tracks any time.",
    action: <Button variant="primary">Explore lessons</Button>,
  },
  argTypes: { action: { control: false }, illustration: { control: false } },
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithIllustration: Story = {
  args: {
    illustration: (
      <svg viewBox="0 0 96 96" aria-hidden="true">
        <circle cx="48" cy="48" r="44" fill="none" stroke="currentColor" strokeWidth="4" />
        <path d="M48 48 L48 10 A38 38 0 0 1 82 36 Z" fill="var(--lm-color-brand-polpa)" />
      </svg>
    ),
  },
};
