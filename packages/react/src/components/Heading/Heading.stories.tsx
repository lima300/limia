import type { Meta, StoryObj } from "@storybook/react-vite";
import { Specimen, Specimens } from "../../storybook/Specimen.tsx";
import { Heading } from "./Heading.tsx";

const meta = {
  title: "Typography/Heading",
  component: Heading,
  parameters: {
    docs: {
      description: {
        component:
          "A section heading. The level places it in the page outline (h1 to h6) and the size sets how big it looks, so a heading never skips a level just to look smaller or bigger.",
      },
    },
  },
  args: { level: 2, children: "Your learning track" },
} satisfies Meta<typeof Heading>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Sizes: Story = {
  parameters: { specimen: false },
  render: () => (
    <Specimens min="18rem">
      <Specimen title="Extra large (xl)" description="Default for level 1. The page title in the product.">
        <Heading level={1}>Your learning track</Heading>
      </Specimen>
      <Specimen title="Large (lg)" description="Default for level 2. Page sections.">
        <Heading level={2}>Lessons this week</Heading>
      </Specimen>
      <Specimen title="Medium (md)" description="Default for level 3. Cards and dialogs.">
        <Heading level={3}>Visible focus</Heading>
      </Specimen>
      <Specimen title="Small (sm)" description="Default for levels 4 to 6. Groups of fields or items.">
        <Heading level={4}>Notifications</Heading>
      </Specimen>
    </Specimens>
  ),
};

export const Display: Story = {
  parameters: { specimen: false },
  render: () => (
    <Specimens min="22rem">
      <Specimen title="Display extra large (display-xl)" description="Fraunces. Hero titles only.">
        <Heading level={1} size="display-xl">Limia</Heading>
      </Specimen>
      <Specimen title="Display large (display-lg)" description="Fraunces. Section covers on marketing pages.">
        <Heading level={2} size="display-lg">Bem-feito</Heading>
      </Specimen>
      <Specimen title="Display medium (display-md)" description="Fraunces. Lesson titles and quotes: the screen's expressive moment.">
        <Heading level={2} size="display-md">Ação e coração</Heading>
      </Specimen>
    </Specimens>
  ),
};

export const LevelAndSize: Story = {
  name: "Level and size",
  parameters: { specimen: false },
  render: () => (
    <Specimens min="18rem">
      <Specimen title="Level 2, size sm" description="A sidebar section: second in the outline, small on screen.">
        <Heading level={2} size="sm">Filters</Heading>
      </Specimen>
      <Specimen title="Level 1, size display-md" description="A lesson page: the one h1, in the expressive face.">
        <Heading level={1} size="display-md">Visible focus</Heading>
      </Specimen>
    </Specimens>
  ),
};
