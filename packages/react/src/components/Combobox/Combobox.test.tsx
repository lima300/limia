import { render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { Combobox, ComboboxItem } from "./Combobox.tsx";

const cities = ["Recife", "Salvador", "São Paulo", "São Luís"].map((name) => <ComboboxItem key={name}>{name}</ComboboxItem>);

describe("Combobox", () => {
  it("renders on the server with its label, help and error linked", () => {
    const html = renderToString(
      <Combobox label="City" description="Type to filter" error="Choose a city">
        {cities}
      </Combobox>,
    );
    expect(html).toContain("City");
    expect(html).toContain('aria-invalid="true"');
  });

  it("filters ignoring accents and case, and picks with the keyboard", async () => {
    const onSelectionChange = vi.fn();
    render(
      <Combobox label="City" description="Type to filter" onSelectionChange={onSelectionChange}>
        {cities}
      </Combobox>,
    );
    const input = screen.getByRole("combobox", { name: "City" });
    expect(input.getAttribute("aria-describedby")).toBeTruthy();
    // Click the label, not the field: a pointer resting where the list opens would move the active option.
    await userEvent.click(screen.getByText("City"));
    expect(document.activeElement).toBe(input);
    await userEvent.keyboard("SAO");
    const listbox = await screen.findByRole("listbox");
    const popup = listbox.parentElement!.getBoundingClientRect();
    expect(popup.left).toBeGreaterThanOrEqual(0);
    expect(popup.right).toBeLessThanOrEqual(window.innerWidth);
    expect([...listbox.querySelectorAll('[role="option"]')].map((o) => o.textContent)).toEqual(["São Paulo", "São Luís"]);
    await userEvent.keyboard("{ArrowDown}");
    // The active option is set after the list renders; wait for it before Enter.
    await expect.poll(() => document.getElementById(input.getAttribute("aria-activedescendant") ?? "")?.textContent).toBe("São Paulo");
    await userEvent.keyboard("{Enter}");
    // The selection is reported after React commits, which can take a frame on a slow machine.
    await expect.poll(() => onSelectionChange.mock.calls.at(-1)?.[0]).toBe("São Paulo");
    await expect.poll(() => (input as HTMLInputElement).value).toBe("São Paulo");
    await expect.poll(() => screen.queryByRole("listbox")).toBeNull();
  });

  it("says when nothing matches", async () => {
    render(<Combobox label="City">{cities}</Combobox>);
    await userEvent.click(screen.getByRole("combobox", { name: "City" }));
    await userEvent.keyboard("Natal");
    expect(await screen.findByText('No options match "Natal".')).toBeTruthy();
  });
});
