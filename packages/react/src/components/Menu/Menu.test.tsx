import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { Button } from "../Button/Button.tsx";
import { IconButton } from "../IconButton/IconButton.tsx";
import { Menu, MenuItem, MenuSection } from "./Menu.tsx";

describe("Menu", () => {
  it("opens with the keyboard on the first item, skips disabled items and runs the chosen one", async () => {
    const onAction = vi.fn();
    render(
      <Menu trigger={<Button>Lesson actions</Button>} onAction={onAction} disabledKeys={["share"]}>
        <MenuItem key="edit">Edit the lesson</MenuItem>
        <MenuItem key="share">Share with the class</MenuItem>
        <MenuItem key="delete" tone="danger">
          Delete the lesson
        </MenuItem>
      </Menu>,
    );
    const trigger = screen.getByRole("button", { name: "Lesson actions" });
    expect(trigger.getAttribute("aria-haspopup")).toBe("true");
    trigger.focus();
    await userEvent.keyboard("{Enter}");
    const menu = await screen.findByRole("menu", { name: "Lesson actions" });
    expect(document.activeElement?.textContent).toBe("Edit the lesson");
    await userEvent.keyboard("{ArrowDown}");
    expect(document.activeElement?.textContent).toBe("Delete the lesson");
    await userEvent.keyboard("{Enter}");
    expect(onAction).toHaveBeenCalledWith("delete");
    expect(menu.isConnected).toBe(false);
    expect(document.activeElement).toBe(trigger);
  });

  it("works with an IconButton trigger and names sections", async () => {
    render(
      <Menu trigger={<IconButton label="More" icon={<span />} tooltip={false} />}>
        <MenuSection key="sort" title="Sort by">
          <MenuItem key="recent">Most recent</MenuItem>
        </MenuSection>
      </Menu>,
    );
    await userEvent.click(screen.getByRole("button", { name: "More" }));
    expect(await screen.findByRole("group", { name: "Sort by" })).toBeTruthy();
    expect(screen.getByRole("menuitem", { name: "Most recent" })).toBeTruthy();
  });

  it("checks items in a selection menu", async () => {
    render(
      <Menu trigger={<Button>Sort</Button>} selectionMode="single" defaultSelectedKeys={["recent"]} defaultOpen>
        <MenuItem key="recent">Most recent</MenuItem>
        <MenuItem key="title">Title</MenuItem>
      </Menu>,
    );
    const item = await screen.findByRole("menuitemradio", { name: "Most recent" });
    expect(item.getAttribute("aria-checked")).toBe("true");
  });
});
