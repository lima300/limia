import type { Meta, StoryObj } from "@storybook/react-vite";
import { useEffect } from "react";
import { Button } from "../Button/Button.tsx";
import { Specimen, Specimens } from "../../storybook/Specimen.tsx";
import { Toaster, toast } from "./Toast.tsx";

const meta = {
  title: "Feedback/Toast",
  component: Toaster,
  parameters: {
    docs: {
      description: {
        component:
          "A short confirmation in the corner after an action, such as \"Lesson saved\". It stays at least 6 seconds, pauses while the pointer or focus is on it, and is announced politely. For messages that must stay on the page, use Alert.",
      },
    },
  },
} satisfies Meta<typeof Toaster>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Render <Toaster /> once near the root; call toast() from anywhere. */
export const Default: Story = {
  render: () => (
    <>
      <Button variant="primary" onClick={() => toast("Lesson saved")}>
        Save lesson
      </Button>
      <Toaster />
    </>
  ),
};

/** The tone sets the icon. Success is the default: a toast usually confirms. */
export const Tones: Story = {
  parameters: { specimen: false },
  render: () => (
    <>
      <Specimens>
        <Specimen title="Success" description="An action worked.">
          <Button onClick={() => toast({ title: "Lesson saved", tone: "success" })}>Show</Button>
        </Specimen>
        <Specimen title="Info" description="Something changed in the background.">
          <Button onClick={() => toast({ title: "New lesson in your track", tone: "info" })}>Show</Button>
        </Specimen>
        <Specimen title="Warning" description="It worked, with a catch.">
          <Button onClick={() => toast({ title: "Saved offline", description: "It will sync when you're back online.", tone: "warning" })}>Show</Button>
        </Specimen>
        <Specimen title="Danger" description="It failed; say what to do next.">
          <Button onClick={() => toast({ title: "Couldn't save the lesson", description: "Check your connection and try again.", tone: "danger" })}>Show</Button>
        </Specimen>
      </Specimens>
      <Toaster />
    </>
  ),
};

// Storybook can mount a story twice without unmounting it, so the open story
// replaces any toasts it showed before instead of adding more.
let shown: string[] = [];

/** Shown on load, with an action and a description, and kept until closed. */
export const Open: Story = {
  render: function OpenToasts() {
    useEffect(() => {
      shown.forEach(toast.close);
      shown = [
        toast({ title: "Lesson saved" }, { timeout: false }),
        toast(
          { title: "Lesson moved to the archive", description: "It no longer shows in the track.", action: { label: "Undo", onAction: () => {} } },
          { timeout: false },
        ),
      ];
    }, []);
    return <Toaster />;
  },
};
