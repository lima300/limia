import { render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { userEvent } from "vitest/browser";
import { Button } from "../Button/Button.tsx";
import { Popover } from "./Popover.tsx";

const demo = (props: { defaultOpen?: boolean } = {}) => (
  <Popover {...props} trigger={<Button>Lesson details</Button>} title="Visible focus">
    <Button>Start the lesson</Button>
  </Popover>
);

describe("Popover", () => {
  it("renders on the server, closed, even when it starts open", () => {
    const html = renderToString(demo({ defaultOpen: true }));
    expect(html).toContain("Lesson details");
    expect(html).not.toContain("Start the lesson");
  });

  it("opens a dialog named by its title, and Esc closes it and returns focus", async () => {
    render(demo());
    const trigger = screen.getByRole("button", { name: "Lesson details" });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    await userEvent.click(trigger);
    const dialog = await screen.findByRole("dialog", { name: "Visible focus" });
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(dialog.contains(document.activeElement)).toBe(true);
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });
});
