import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { userEvent } from "vitest/browser";
import { Select } from "../Select/Select.tsx";
import { Textarea } from "../Textarea/Textarea.tsx";
import { TextField } from "./TextField.tsx";

describe("TextField", () => {
  it("links label, help text and error to the input", () => {
    render(<TextField label="Email" description="For your certificate." error="Enter a valid email." />);
    const input = screen.getByRole("textbox", { name: "Email" });
    expect(input.getAttribute("aria-invalid")).toBe("true");
    const described = (input.getAttribute("aria-describedby") ?? "").split(" ").map((id) => document.getElementById(id)?.textContent);
    expect(described).toEqual(["Enter a valid email.", "For your certificate."]);
  });

  it("is not invalid without an error", () => {
    render(<TextField label="Name" />);
    expect(screen.getByRole("textbox", { name: "Name" }).hasAttribute("aria-invalid")).toBe(false);
  });

  it("marks optional fields in the label", () => {
    render(<TextField label="Company" optional />);
    expect(screen.getByRole("textbox", { name: "Company (optional)" })).toBeTruthy();
  });

  it("shows and hides a password with a toggle button", async () => {
    render(<TextField label="Password" type="password" />);
    const input = screen.getByLabelText("Password", { selector: "input" });
    const toggle = screen.getByRole("button", { name: "Show password" });
    expect(input.getAttribute("type")).toBe("password");
    expect(toggle.getAttribute("aria-pressed")).toBe("false");
    await userEvent.click(toggle);
    expect(input.getAttribute("type")).toBe("text");
    expect(toggle.getAttribute("aria-pressed")).toBe("true");
  });

  it("counts characters and announces the count near the limit", async () => {
    render(<TextField label="Headline" maxLength={10} showCount />);
    const input = screen.getByRole("textbox", { name: "Headline" });
    await userEvent.type(input, "Accessib");
    expect(screen.getByText("8/10")).toBeTruthy();
    expect(document.querySelector('[aria-live="polite"]')?.textContent).toBe("");
    await userEvent.type(input, "le");
    expect(document.querySelector('[aria-live="polite"]')?.textContent).toBe("10 of 10 characters");
  });
});

describe("Textarea and Select", () => {
  it("label their controls", () => {
    render(
      <>
        <Textarea label="Message" />
        <Select label="Level"><option>Beginner</option></Select>
      </>,
    );
    expect(screen.getByRole("textbox", { name: "Message" }).tagName).toBe("TEXTAREA");
    expect(screen.getByRole("combobox", { name: "Level" }).tagName).toBe("SELECT");
  });
});
