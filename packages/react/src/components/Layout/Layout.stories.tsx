import type { Meta, StoryObj } from "@storybook/react-vite";
import { Specimen, Specimens } from "../../storybook/Specimen.tsx";
import { Box, Container, Grid, Stack } from "./Layout.tsx";

const meta = {
  title: "Layout/Primitives",
  component: Stack,
  parameters: {
    docs: {
      description: {
        component:
          "Primitives that place other components with the space tokens: Stack (one direction), Grid (columns, responsive or auto-fit), Box (padding, surface, border) and Container (page and reading widths).",
      },
    },
  },
} satisfies Meta<typeof Stack>;

export default meta;
type Story = StoryObj<typeof meta>;

const Cell = ({ children }: { children: string }) => (
  <Box padding={4} surface="sunken" radius="md">{children}</Box>
);

export const StackColumn: Story = {
  parameters: { specimen: { width: "20rem", fill: true } },
  render: () => (
    <Stack gap={3}>
      <Cell>One</Cell>
      <Cell>Two</Cell>
      <Cell>Three</Cell>
    </Stack>
  ),
};

export const StackRow: Story = {
  parameters: { specimen: { width: "28rem" } },
  render: () => (
    <Stack direction="row" gap={3} wrap>
      <Cell>One</Cell>
      <Cell>Two</Cell>
      <Cell>Three</Cell>
    </Stack>
  ),
};

export const ResponsiveGrid: Story = {
  parameters: { specimen: { width: "56rem", fill: true } },
  render: () => (
    <Grid columns={{ base: 1, sm: 2, lg: 4 }} gap={4}>
      {["One", "Two", "Three", "Four"].map((n) => <Cell key={n}>{n}</Cell>)}
    </Grid>
  ),
};

export const AutoFitGrid: Story = {
  parameters: { specimen: { width: "56rem", fill: true } },
  render: () => (
    <Grid minItemWidth="12rem" gap={4}>
      {["One", "Two", "Three", "Four", "Five"].map((n) => <Cell key={n}>{n}</Cell>)}
    </Grid>
  ),
};

export const Surfaces: Story = {
  parameters: { specimen: false },
  render: () => (
    <Specimens min="12rem">
      <Specimen title="Default" description="The base surface, with a border.">
        <Box padding={6} surface="default" border radius="lg">Default</Box>
      </Specimen>
      <Specimen title="Raised" description="Sits above the page: menus, popovers.">
        <Box padding={6} surface="raised" radius="lg" elevation={1}>Raised</Box>
      </Specimen>
      <Specimen title="Sunken" description="Recessed areas: wells, code, placeholders.">
        <Box padding={6} surface="sunken" radius="lg">Sunken</Box>
      </Specimen>
      <Specimen title="Inverse" description="High-contrast blocks on the opposite theme.">
        <Box padding={6} surface="inverse" radius="lg">Inverse</Box>
      </Specimen>
    </Specimens>
  ),
};

export const ProseContainer: Story = {
  parameters: { specimen: { width: "56rem", fill: true } },
  render: () => (
    <Container size="prose">
      <p>A prose container keeps lines between 60 and 75 characters, which is comfortable for long reading.</p>
    </Container>
  ),
};
