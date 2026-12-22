import { act, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { Toaster, toast } from "./Toast.tsx";

const keys: string[] = [];
const show = (...args: Parameters<typeof toast>) => {
  let key = "";
  act(() => {
    key = toast(...args);
  });
  keys.push(key);
  return key;
};

afterEach(() => {
  act(() => {
    for (const key of keys.splice(0)) toast.close(key);
  });
  vi.useRealTimers();
});

describe("Toast", () => {
  it("renders nothing on the server", () => {
    expect(renderToString(<Toaster />)).toBe("");
  });

  it("shows a toast in a named region, announced politely, and closes it", async () => {
    render(<Toaster />);
    show("Lesson saved");
    const region = await screen.findByRole("region", { name: "Notifications" });
    expect(region.textContent).toContain("Lesson saved");
    expect(screen.getByRole("status").textContent).toContain("Lesson saved");
    await userEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(screen.queryByText("Lesson saved")).toBeNull();
  });

  it("shows at most three at once, and only one Toaster renders them", async () => {
    render(
      <>
        <Toaster />
        <Toaster />
      </>,
    );
    for (const title of ["One", "Two", "Three", "Four"]) show(title);
    expect(screen.getAllByRole("region")).toHaveLength(1);
    expect(screen.getAllByRole("status")).toHaveLength(3);
  });

  it("stays at least 6 seconds, even when asked for less", () => {
    vi.useFakeTimers();
    render(<Toaster />);
    show("Lesson saved", { timeout: 1000 });
    act(() => vi.advanceTimersByTime(5900));
    expect(screen.queryByText("Lesson saved")).not.toBeNull();
    act(() => vi.advanceTimersByTime(200));
    expect(screen.queryByText("Lesson saved")).toBeNull();
  });

  it("runs the action and closes", async () => {
    const onAction = vi.fn();
    render(<Toaster />);
    show({ title: "Lesson archived", action: { label: "Undo", onAction } });
    await userEvent.click(await screen.findByRole("button", { name: "Undo" }));
    expect(onAction).toHaveBeenCalledOnce();
    expect(screen.queryByText("Lesson archived")).toBeNull();
  });
});
