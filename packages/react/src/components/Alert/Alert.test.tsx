import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Badge } from "../Badge/Badge.tsx";
import { Card } from "../Card/Card.tsx";
import { EmptyState } from "../EmptyState/EmptyState.tsx";
import { Skeleton } from "../Skeleton/Skeleton.tsx";
import { Spinner } from "../Spinner/Spinner.tsx";
import { Alert } from "./Alert.tsx";

describe("Alert", () => {
  it("is a polite status by default and an alert only when urgent", () => {
    render(
      <>
        <Alert title="Saved" />
        <Alert tone="danger" urgent title="Fix 2 fields" />
      </>,
    );
    expect(screen.getByRole("status").textContent).toContain("Saved");
    expect(screen.getByRole("alert").textContent).toContain("Fix 2 fields");
  });
});

describe("Badge", () => {
  it("adds an icon to status tones, so status never relies on color", () => {
    const { container } = render(
      <>
        <Badge tone="success">Completed</Badge>
        <Badge>Draft</Badge>
      </>,
    );
    const [success, neutral] = container.querySelectorAll("[data-tone]");
    expect(success?.querySelector("svg")).not.toBeNull();
    expect(neutral?.querySelector("svg")).toBeNull();
  });
});

describe("Card", () => {
  it("has one link, inside a heading at the requested level", () => {
    render(<Card variant="interactive" href="#lesson" headingLevel={2} title="Accessible forms" description="Twelve minutes." />);
    const heading = screen.getByRole("heading", { level: 2, name: "Accessible forms" });
    expect(screen.getAllByRole("link")).toHaveLength(1);
    expect(heading.querySelector("a")?.getAttribute("href")).toBe("#lesson");
  });
});

describe("States", () => {
  it("Spinner announces a status; Skeleton is hidden from screen readers", () => {
    const { container } = render(
      <>
        <Spinner label="Loading lessons" />
        <Skeleton lines={2} />
        <EmptyState title="Your track starts here" />
      </>,
    );
    expect(screen.getByRole("status").textContent).toBe("Loading lessons");
    expect(container.querySelector("[aria-hidden='true'] span")).not.toBeNull();
    expect(screen.getByRole("heading", { level: 2, name: "Your track starts here" })).toBeTruthy();
  });
});
