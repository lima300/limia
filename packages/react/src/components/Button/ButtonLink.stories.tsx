import type { Meta, StoryObj } from "@storybook/react-vite";
import { ArrowRight, Download } from "lucide-react";
import { Specimen, Specimens } from "../../storybook/Specimen.tsx";
import { ButtonLink } from "./ButtonLink.tsx";

const meta = {
  title: "Actions/ButtonLink",
  component: ButtonLink,
  parameters: {
    docs: {
      description: {
        component:
          "A link with the look of a Button, for calls to action that go somewhere: another page, a section, a file. It is a native `<a>`, so it opens in a new tab and shows its address. To act on the current page, use Button.",
      },
    },
  },
  args: { href: "#projects", children: "See projects", variant: "primary" },
  argTypes: { iconStart: { control: false }, iconEnd: { control: false } },
} satisfies Meta<typeof ButtonLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  parameters: { specimen: false },
  render: () => (
    <Specimens>
      <Specimen title="Primary" description="The main call to action of a section.">
        <ButtonLink href="#projects" variant="primary">See projects</ButtonLink>
      </Specimen>
      <Specimen title="Secondary" description="An alternative next to a primary or accent.">
        <ButtonLink href="#resume" variant="secondary" iconStart={<Download />}>Download résumé</ButtonLink>
      </Specimen>
      <Specimen title="Ghost" description="Low emphasis, like a “see all” link in a header.">
        <ButtonLink href="#lessons" variant="ghost" iconEnd={<ArrowRight />}>All lessons</ButtonLink>
      </Specimen>
    </Specimens>
  ),
};

/** The dark mode of the theme in the toolbar: "ocean" becomes "ocean-dark", "light" becomes "dark". */
function darkOf(theme: unknown): string {
  const name = typeof theme === "string" ? theme : "light";
  if (name === "light" || name === "dark") return "dark";
  return name.endsWith("-dark") ? name : `${name}-dark`;
}

export const Accent: Story = {
  parameters: { specimen: false },
  render: (_args, context) => (
    <div data-theme={darkOf(context.globals?.["theme"])} style={{ display: "contents" }}>
      <Specimens>
        <Specimen title="Accent, on a dark surface" description="Expressive layer only: the hero's call to action.">
          <ButtonLink href="#projects" variant="accent" iconEnd={<ArrowRight />}>See projects</ButtonLink>
        </Specimen>
      </Specimens>
    </div>
  ),
};
