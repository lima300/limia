import type { Meta, StoryObj } from "@storybook/react-vite";
import { BookOpen, FilePlus, Moon, Settings } from "lucide-react";
import { useState } from "react";
import { Button } from "../Button/Button.tsx";
import { Text } from "../Text/Text.tsx";
import { type Command, CommandPalette } from "./CommandPalette.tsx";

const meta = {
  title: "Overlays/CommandPalette",
  component: CommandPalette,
  parameters: {
    docs: {
      description: {
        component:
          "A searchable list of every action in an app, opened with ⌘K or Ctrl+K. Use it as a shortcut to actions that also exist on screen, never as the only way to reach them.",
      },
    },
  },
  args: { open: true, onOpenChange: () => {}, commands: [] },
} satisfies Meta<typeof CommandPalette>;

export default meta;
type Story = StoryObj<typeof meta>;

function PaletteDemo({ startOpen = true, query }: { startOpen?: boolean; query?: string }) {
  const [open, setOpen] = useState(startOpen);
  const [ran, setRan] = useState<string | null>(null);
  const command = (id: string, label: string, group: string, extra: Partial<Command> = {}): Command => ({
    id,
    label,
    group,
    onSelect: () => setRan(label),
    ...extra,
  });
  const commands: Command[] = [
    command("new", "Create a lesson", "Lessons", { icon: <FilePlus />, shortcut: "⌘N" }),
    command("open", "Open the course outline", "Lessons", { icon: <BookOpen />, keywords: ["syllabus", "contents"] }),
    command("publish", "Publish the lesson", "Lessons", { disabled: true, keywords: ["release"] }),
    command("theme", "Switch to the dark theme", "View", { icon: <Moon />, keywords: ["night", "mode"] }),
    command("settings", "Open the settings", "View", { icon: <Settings />, shortcut: "⌘," }),
  ];
  return (
    <>
      <Button variant="secondary" aria-keyshortcuts="Meta+K Control+K" onClick={() => setOpen(true)}>
        Commands ⌘K
      </Button>
      {ran && <Text size="sm" tone="secondary">{`Ran: ${ran}`}</Text>}
      <CommandPalette open={open} onOpenChange={setOpen} commands={query ? commands.filter((c) => c.label.toLowerCase().includes(query)) : commands} />
    </>
  );
}

export const Default: Story = { render: () => <PaletteDemo /> };

/** Closed: the button and ⌘K open it. */
export const Closed: Story = { render: () => <PaletteDemo startOpen={false} /> };

/** Nothing matches the search. */
export const NoResults: Story = { render: () => <PaletteDemo query="zzz" /> };
