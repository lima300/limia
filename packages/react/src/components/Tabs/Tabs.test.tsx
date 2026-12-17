import { render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { userEvent } from "vitest/browser";
import { TabItem, Tabs } from "./Tabs.tsx";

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

describe("Tabs on the server", () => {
  it("renders the first enabled tab selected, with its panel", () => {
    const html = renderToString(
      <Tabs aria-label="Course" disabledKeys={["overview"]}>
        <TabItem key="overview" title="Overview">Overview panel.</TabItem>
        <TabItem key="lessons" title="Lessons">Lessons panel.</TabItem>
      </Tabs>,
    );
    const page = new DOMParser().parseFromString(html, "text/html");
    expect(page.querySelector('[role="tab"][aria-selected="true"]')?.textContent).toBe("Lessons");
    expect(page.querySelector('[role="tabpanel"]')?.textContent).toBe("Lessons panel.");
  });

  it("passes data attributes to its root", () => {
    const { container } = render(
      <Tabs aria-label="Course" data-lm-node="tabs">
        <TabItem key="a" title="A">
          A panel.
        </TabItem>
      </Tabs>,
    );
    expect(container.firstElementChild?.getAttribute("data-lm-node")).toBe("tabs");
  });
});
