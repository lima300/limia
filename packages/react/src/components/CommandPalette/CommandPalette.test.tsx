import { render, screen } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { Button } from "../Button/Button.tsx";
import { type Command, CommandPalette } from "./CommandPalette.tsx";

function Demo({ commands, onQueryChange }: { commands: Command[]; onQueryChange?: (q: string) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open</Button>
      <CommandPalette open={open} onOpenChange={setOpen} commands={commands} {...(onQueryChange ? { onQueryChange } : {})} />
    </>
  );
}

const make = (spy = vi.fn()): Command[] => [
  { id: "new", label: "Create a lesson", group: "Lessons", onSelect: () => spy("new") },
  { id: "publish", label: "Publish the lesson", group: "Lessons", disabled: true, onSelect: () => spy("publish") },
  { id: "dark", label: "Switch to the dark theme", group: "View", keywords: ["night"], onSelect: () => spy("dark") },
  { id: "settings", label: "Open the settings", group: "View", onSelect: () => spy("settings") },
];

const combobox = () => screen.getByRole("combobox", { name: "Commands" });
const activeLabel = () => document.getElementById(combobox().getAttribute("aria-activedescendant") ?? "")?.textContent;

describe("CommandPalette", () => {
  it("opens with ⌘K or Ctrl+K, focused on the search", async () => {
    render(<Demo commands={make()} />);
    await userEvent.keyboard("{Control>}k{/Control}");
    const dialog = screen.getByRole("dialog", { name: "Commands" }) as HTMLDialogElement;
    expect(dialog.open).toBe(true);
    expect(document.activeElement).toBe(combobox());
    expect(combobox().getAttribute("aria-expanded")).toBe("true");
    expect(activeLabel()).toBe("Create a lesson");
    await userEvent.keyboard("{Meta>}k{/Meta}");
    expect(dialog.open).toBe(false);
  });

  it("lists commands in labelled groups", async () => {
    render(<Demo commands={make()} />);
    await userEvent.click(screen.getByRole("button", { name: "Open" }));
    expect(screen.getByRole("group", { name: "Lessons" })).toBeTruthy();
    expect(screen.getAllByRole("option").map((o) => o.textContent)).toEqual(["Create a lesson", "Publish the lesson", "Switch to the dark theme", "Open the settings"]);
    expect(screen.getByRole("option", { name: "Publish the lesson" }).getAttribute("aria-disabled")).toBe("true");
  });

  it("moves with the arrows, skips disabled commands and wraps", async () => {
    render(<Demo commands={make()} />);
    await userEvent.click(screen.getByRole("button", { name: "Open" }));
    await userEvent.keyboard("{ArrowDown}");
    expect(activeLabel()).toBe("Switch to the dark theme");
    await userEvent.keyboard("{ArrowDown}{ArrowDown}");
    expect(activeLabel()).toBe("Create a lesson");
    await userEvent.keyboard("{ArrowUp}");
    expect(activeLabel()).toBe("Open the settings");
  });

  it("filters by label, group and keywords, ignoring accents and case", async () => {
    const queries: string[] = [];
    render(<Demo commands={make()} onQueryChange={(q) => queries.push(q)} />);
    await userEvent.click(screen.getByRole("button", { name: "Open" }));
    await userEvent.keyboard("NÍGHT");
    expect(screen.getAllByRole("option").map((o) => o.textContent)).toEqual(["Switch to the dark theme"]);
    expect(activeLabel()).toBe("Switch to the dark theme");
    expect(screen.getByRole("status").textContent).toBe("1 command");
    expect(queries.at(-1)).toBe("NÍGHT");
    await userEvent.clear(combobox());
    await userEvent.keyboard("zzz");
    expect(screen.queryAllByRole("option")).toEqual([]);
    expect(screen.getByText('No commands match "zzz".')).toBeTruthy();
  });

  it("runs the command after closing, with focus back on the trigger", async () => {
    const spy = vi.fn();
    render(<Demo commands={make(spy)} />);
    const trigger = screen.getByRole("button", { name: "Open" });
    await userEvent.click(trigger);
    await userEvent.keyboard("settings{Enter}");
    const dialog = screen.getByRole("dialog", { hidden: true }) as HTMLDialogElement;
    await vi.waitFor(() => expect(spy).toHaveBeenCalledWith("settings"));
    expect(dialog.open).toBe(false);
    expect(document.activeElement).toBe(trigger);
  });

  it("runs a command on click, but not a disabled one", async () => {
    const spy = vi.fn();
    render(<Demo commands={make(spy)} />);
    await userEvent.click(screen.getByRole("button", { name: "Open" }));
    await userEvent.click(screen.getByRole("option", { name: "Publish the lesson" }), { force: true });
    expect(spy).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole("option", { name: "Switch to the dark theme" }));
    await vi.waitFor(() => expect(spy).toHaveBeenCalledWith("dark"));
  });

  it("closes with Esc and starts empty the next time", async () => {
    render(<Demo commands={make()} />);
    await userEvent.click(screen.getByRole("button", { name: "Open" }));
    await userEvent.keyboard("dark");
    await userEvent.keyboard("{Escape}");
    expect((screen.getByRole("dialog", { hidden: true }) as HTMLDialogElement).open).toBe(false);
    await userEvent.click(screen.getByRole("button", { name: "Open" }));
    expect((combobox() as HTMLInputElement).value).toBe("");
    expect(screen.getAllByRole("option")).toHaveLength(4);
  });
});
