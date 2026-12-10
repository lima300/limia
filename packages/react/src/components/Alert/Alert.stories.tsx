import type { Meta, StoryObj } from "@storybook/react-vite";
import { Link } from "../Link/Link";
import { Stack } from "../Layout/Layout";
import { Alert } from "./Alert";

const meta = {
  title: "Feedback/Alert",
  component: Alert,
  args: { tone: "info", title: "New lesson available", children: "\"Screen readers in practice\" is now in your track." },
  decorators: [(Story) => <div style={{ maxInlineSize: "36rem" }}><Story /></div>],
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Info: Story = {};

export const Tones: Story = {
  render: () => (
    <Stack gap={3}>
      <Alert tone="info" title="New lesson available">"Screen readers in practice" is now in your track.</Alert>
      <Alert tone="success" title="Track completed">You finished all 12 accessibility lessons.</Alert>
      <Alert tone="warning" title="Your access ends in 3 days" action={<Link href="#">Renew access</Link>}>
        Renew to keep the exercises.
      </Alert>
      <Alert tone="danger" urgent title="Fix 2 fields to continue">
        <Link href="#email">Email</Link> and <Link href="#password">Password</Link>.
      </Alert>
    </Stack>
  ),
};

export const TitleOnly: Story = { args: { tone: "success", title: "Draft saved", children: undefined } };
