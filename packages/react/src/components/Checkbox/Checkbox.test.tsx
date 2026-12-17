import { render, screen } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { Radio, RadioGroup } from "../Radio/Radio.tsx";
import { Switch } from "../Switch/Switch.tsx";
import { Checkbox } from "./Checkbox.tsx";

describe("Checkbox", () => {
  it("toggles from a click anywhere on the label", async () => {
    render(<Checkbox>Send me new lessons</Checkbox>);
    const box = screen.getByRole("checkbox", { name: "Send me new lessons" }) as HTMLInputElement;
    await userEvent.click(screen.getByText("Send me new lessons"));
    expect(box.checked).toBe(true);
  });

  it("supports the mixed state", () => {
    render(<Checkbox indeterminate>All lessons</Checkbox>);
    expect((screen.getByRole("checkbox", { name: "All lessons" }) as HTMLInputElement).indeterminate).toBe(true);
  });

  it("links its error message", () => {
    render(<Checkbox error="Accept the terms to continue.">I accept the terms</Checkbox>);
    const box = screen.getByRole("checkbox", { name: "I accept the terms" });
    expect(box.getAttribute("aria-invalid")).toBe("true");
    expect(document.getElementById(box.getAttribute("aria-describedby") ?? "")?.textContent).toBe("Accept the terms to continue.");
  });
});

describe("RadioGroup", () => {
  it("is a fieldset named by its legend, and arrow keys change the choice", async () => {
    const onChange = vi.fn();
    render(
      <RadioGroup label="Plan" defaultValue="monthly" onChange={onChange}>
        <Radio value="monthly">Monthly</Radio>
        <Radio value="yearly">Yearly</Radio>
      </RadioGroup>,
    );
    expect(screen.getByRole("group", { name: "Plan" })).toBeTruthy();
    await userEvent.tab();
    expect(document.activeElement).toBe(screen.getByRole("radio", { name: "Monthly" }));
    await userEvent.keyboard("{ArrowDown}");
    expect((screen.getByRole("radio", { name: "Yearly" }) as HTMLInputElement).checked).toBe(true);
    expect(onChange).toHaveBeenCalledWith("yearly");
  });

  it("works controlled", async () => {
    function Controlled() {
      const [value, setValue] = useState("a");
      return (
        <RadioGroup label="Letter" value={value} onChange={setValue}>
          <Radio value="a">A</Radio>
          <Radio value="b">B</Radio>
          <output>{value}</output>
        </RadioGroup>
      );
    }
    render(<Controlled />);
    await userEvent.click(screen.getByText("B"));
    expect(screen.getByRole("status").textContent).toBe("b");
  });
});

describe("Switch", () => {
  it("exposes role=switch and its state", async () => {
    render(<Switch>Email notifications</Switch>);
    const toggle = screen.getByRole("switch", { name: "Email notifications" }) as HTMLInputElement;
    expect(toggle.checked).toBe(false);
    await userEvent.click(toggle);
    expect(toggle.checked).toBe(true);
  });

  it("RadioGroup passes data attributes to its fieldset", () => {
    render(
      <RadioGroup label="Level" data-lm-node="level">
        <Radio value="a">A</Radio>
      </RadioGroup>,
    );
    expect(screen.getByRole("group", { name: "Level" }).getAttribute("data-lm-node")).toBe("level");
  });
});
