import type { Meta, StoryObj } from "@storybook/react-vite";
import { Link } from "./Link.tsx";

const meta = {
  title: "Actions/Link",
  component: Link,
  parameters: {
    docs: {
      description: {
        component:
          "Takes the person to another page or place. Always underlined, so it never depends on color; `external` marks links that leave the site. To act on the current page, use Button.",
      },
    },
  },
  args: { href: "#", children: "Read the case study" },
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const External: Story = { args: { href: "https://www.w3.org/WAI/", external: true, children: "WCAG overview" } };

export const InRunningText: Story = {
  render: () => (
    <p style={{ maxInlineSize: "40ch" }}>
      Links in running text are always underlined, so they never depend on color. Read <Link href="#">how focus works</Link> or the{" "}
      <Link href="https://www.w3.org/WAI/" external>WCAG overview</Link>.
    </p>
  ),
};
