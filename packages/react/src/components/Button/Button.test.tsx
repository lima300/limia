import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { IconButton } from "../IconButton/IconButton.tsx";
import { Button } from "./Button.tsx";
import { ButtonLink } from "./ButtonLink.tsx";

describe("Button", () => {
  it("is a native button with type=button by default", () => {
    render(<Button>Save changes</Button>);
    const button = screen.getByRole("button", { name: "Save changes" });
    expect(button.tagName).toBe("BUTTON");
    expect(button.getAttribute("type")).toBe("button");
  });

  it("keeps the label and the width while loading, and ignores clicks", async () => {
    const onClick = vi.fn();
    const { rerender } = render(<Button onClick={onClick}>Save changes</Button>);
    const button = screen.getByRole("button", { name: "Save changes" });
    const width = button.getBoundingClientRect().width;
    rerender(<Button onClick={onClick} loading>Save changes</Button>);
    expect(button.getAttribute("aria-busy")).toBe("true");
    expect(button.getAttribute("aria-disabled")).toBe("true");
    expect(button.getBoundingClientRect().width).toBe(width);
    // force: Playwright otherwise waits for an aria-disabled element to become enabled.
    await userEvent.click(button, { force: true });
    expect(onClick).not.toHaveBeenCalled();
  });

  it("stays focusable when disabled with focusableWhenDisabled", async () => {
    const onClick = vi.fn();
    render(<Button disabled focusableWhenDisabled onClick={onClick}>Publish</Button>);
    const button = screen.getByRole("button", { name: "Publish" });
    await userEvent.tab();
    expect(document.activeElement).toBe(button);
    expect(button.hasAttribute("disabled")).toBe(false);
    expect(button.getAttribute("aria-disabled")).toBe("true");
    await userEvent.keyboard("{Enter}");
    expect(onClick).not.toHaveBeenCalled();
  });

  it("uses the native disabled attribute otherwise", () => {
    render(<Button disabled>Publish</Button>);
    expect(screen.getByRole("button", { name: "Publish" }).hasAttribute("disabled")).toBe(true);
  });
});

describe("IconButton", () => {
  it("gets its accessible name from label and shows it as a tooltip on focus", async () => {
    render(<IconButton label="Edit lesson" icon={<svg />} />);
    const button = screen.getByRole("button", { name: "Edit lesson" });
    await userEvent.tab();
    expect(document.activeElement).toBe(button);
    const tooltip = await screen.findByRole("tooltip");
    expect(tooltip.textContent).toBe("Edit lesson");
    // The tooltip repeats the name, so it is not added as a description.
    expect(button.hasAttribute("aria-describedby")).toBe(false);
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("tooltip")).toBeNull();
  });
});

describe("ButtonLink", () => {
  it("is a native link with the Button look", () => {
    render(<ButtonLink href="#projects" variant="accent">See projects</ButtonLink>);
    const link = screen.getByRole("link", { name: "See projects" });
    expect(link.tagName).toBe("A");
    expect(link.getAttribute("href")).toBe("#projects");
    expect(link.dataset["variant"]).toBe("accent");
    expect(getComputedStyle(link).textDecorationLine).toBe("none");
  });
});
