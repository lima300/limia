import type { Meta, StoryObj } from "@storybook/react-vite";
import { Box, Container, Grid, Stack } from "./Layout";

const meta = {
  title: "Layout/Primitives",
  component: Stack,
} satisfies Meta<typeof Stack>;

export default meta;
type Story = StoryObj<typeof meta>;

const Cell = ({ children }: { children: string }) => (
  <Box padding={4} surface="sunken" radius="md">{children}</Box>
);

export const StackColumn: Story = {
  render: () => (
    <Stack gap={3}>
      <Cell>One</Cell>
      <Cell>Two</Cell>
      <Cell>Three</Cell>
    </Stack>
  ),
};

export const StackRow: Story = {
  render: () => (
    <Stack direction="row" gap={3} wrap>
      <Cell>One</Cell>
      <Cell>Two</Cell>
      <Cell>Three</Cell>
    </Stack>
  ),
};

export const ResponsiveGrid: Story = {
  render: () => (
    <Grid columns={{ base: 1, sm: 2, lg: 4 }} gap={4}>
      {["One", "Two", "Three", "Four"].map((n) => <Cell key={n}>{n}</Cell>)}
    </Grid>
  ),
};

export const AutoFitGrid: Story = {
  render: () => (
    <Grid minItemWidth="12rem" gap={4}>
      {["One", "Two", "Three", "Four", "Five"].map((n) => <Cell key={n}>{n}</Cell>)}
    </Grid>
  ),
};

export const Surfaces: Story = {
  render: () => (
    <Stack direction="row" gap={4} wrap>
      <Box padding={6} surface="default" border radius="lg">Default</Box>
      <Box padding={6} surface="raised" radius="lg" elevation={1}>Raised</Box>
      <Box padding={6} surface="sunken" radius="lg">Sunken</Box>
      <Box padding={6} surface="inverse" radius="lg">Inverse</Box>
    </Stack>
  ),
};

export const ProseContainer: Story = {
  parameters: { layout: "fullscreen" },
  render: () => (
    <Container size="prose">
      <p>A prose container keeps lines between 60 and 75 characters, which is comfortable for long reading.</p>
    </Container>
  ),
};
