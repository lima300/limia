import type { Meta, StoryObj } from "@storybook/react-vite";
import { useRef, useState } from "react";
import { Button } from "../Button/Button.tsx";
import { Dialog } from "./Dialog.tsx";

const meta = {
  title: "Overlays/Dialog",
  component: Dialog,
  parameters: {
    docs: {
      description: {
        component:
          "A modal window that asks for one decision before the person goes on. It traps focus and returns it to the trigger on close. Use role=\"alertdialog\" for destructive confirmations.",
      },
    },
  },
  args: { open: true, onOpenChange: () => {}, title: "Save as draft?" },
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

function DialogDemo({ startOpen = true }: { startOpen?: boolean }) {
  const [open, setOpen] = useState(startOpen);
  return (
    <>
      <Button variant="primary" onClick={() => setOpen(true)}>Publish lesson</Button>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        title="Save as draft?"
        description="You can keep editing later. The lesson is only visible after you publish it."
        actions={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>Discard</Button>
            <Button variant="primary" onClick={() => setOpen(false)}>Save draft</Button>
          </>
        }
      />
    </>
  );
}

export const Default: Story = { render: () => <DialogDemo /> };

export const Closed: Story = { render: () => <DialogDemo startOpen={false} /> };

function DestructiveDemo() {
  const [open, setOpen] = useState(true);
  const cancel = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Button variant="danger" onClick={() => setOpen(true)}>Delete lesson</Button>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        role="alertdialog"
        size="sm"
        initialFocusRef={cancel}
        title={"Delete \"Focus and keyboard\"?"}
        description="The lesson and its 14 comments will be removed. This can't be undone."
        actions={
          <>
            <Button ref={cancel} variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
            <Button variant="danger" onClick={() => setOpen(false)}>Delete</Button>
          </>
        }
      />
    </>
  );
}

export const Destructive: Story = { render: () => <DestructiveDemo /> };
