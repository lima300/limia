import type { Meta, StoryObj } from "@storybook/react-vite";
import { Specimen, Specimens } from "../../storybook/Specimen.tsx";
import { Link } from "../Link/Link.tsx";
import { Alert } from "./Alert.tsx";

const meta = {
  title: "Feedback/Alert",
  component: Alert,
  parameters: {
    docs: {
      description: {
        component:
          "An inline message about the page or a task: news, success, a warning or an error to fix. It is announced politely; set `urgent` only for errors that block the person.",
      },
    },
    specimen: { width: "36rem", fill: true },
  },
  args: { tone: "info", title: "New lesson available", children: "\"Screen readers in practice\" is now in your track." },
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Info: Story = {};

export const Tones: Story = {
  parameters: { specimen: false },
  render: () => (
    <Specimens min="28rem">
      <Specimen fill title="Info" description="News or context. Announced politely.">
        <Alert tone="info" title="New lesson available">"Screen readers in practice" is now in your track.</Alert>
      </Specimen>
      <Specimen fill title="Success" description="Confirms that something worked.">
        <Alert tone="success" title="Track completed">You finished all 12 accessibility lessons.</Alert>
      </Specimen>
      <Specimen fill title="Warning, with action" description="Something needs attention soon; the action fixes it.">
        <Alert tone="warning" title="Your access ends in 3 days" action={<Link href="#">Renew access</Link>}>
          Renew to keep the exercises.
        </Alert>
      </Specimen>
      <Specimen fill title="Danger, urgent" description="A blocking error. urgent announces it right away.">
        <Alert tone="danger" urgent title="Fix 2 fields to continue">
          <Link href="#email">Email</Link> and <Link href="#password">Password</Link>.
        </Alert>
      </Specimen>
    </Specimens>
  ),
};

export const TitleOnly: Story = { args: { tone: "success", title: "Draft saved", children: undefined } };
