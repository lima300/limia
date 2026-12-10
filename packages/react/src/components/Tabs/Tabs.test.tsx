import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { userEvent } from "vitest/browser";
import { TabItem, Tabs } from "./Tabs";

function Course() {
  return (
    <Tabs aria-label="Course">
      <TabItem key="overview" title="Overview">Overview panel</TabItem>
      <TabItem key="lessons" title="Lessons">Lessons panel</TabItem>
      <TabItem key="projects" title="Projects">Projects panel</TabItem>
    </Tabs>
  );
}

describe("Tabs", () => {
  it("links tabs and panels", () => {
    render(<Course />);
    const tab = screen.getByRole("tab", { name: "Overview" });
    const panel = screen.getByRole("tabpanel");
    expect(tab.getAttribute("aria-selected")).toBe("true");
    expect(tab.getAttribute("aria-controls")).toBe(panel.id);
    expect(panel.getAttribute("aria-labelledby")).toBe(tab.id);
  });

  it("moves with arrows, Home and End, and activates on focus", async () => {
    render(<Course />);
    await userEvent.tab();
    expect(document.activeElement).toBe(screen.getByRole("tab", { name: "Overview" }));
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: "Lessons" }).getAttribute("aria-selected")).toBe("true");
    expect(screen.getByRole("tabpanel").textContent).toBe("Lessons panel");
    await userEvent.keyboard("{End}");
    expect(document.activeElement).toBe(screen.getByRole("tab", { name: "Projects" }));
    await userEvent.keyboard("{Home}");
    expect(document.activeElement).toBe(screen.getByRole("tab", { name: "Overview" }));
  });
});
