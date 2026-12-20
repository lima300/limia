import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";
import { pageChecks } from "./checks";

pageChecks(["/"]);

const n = (id: string, parent: string | null, component: string, text: string | null, props: Record<string, string> = {}) => ({
  id,
  parent,
  slot: null,
  component,
  text,
  props: Object.entries(props).map(([name, value]) => ({ name, value })),
});

const screen = {
  title: "Yoga sign-up",
  nodes: [
    n("page", null, "Container", null, { size: "prose" }),
    n("main", "page", "Stack", null, { as: "main", gap: "6" }),
    n("title", "main", "Heading", "Join a class", { level: "1" }),
    n("email", "main", "TextField", null, { label: "Email", type: "email" }),
    n("go", "main", "Button", "Save my spot", { type: "submit" }),
  ],
};

/** Answers /api/generate like the server: status lines, then the result. */
async function mockGenerate(page: Page, events: object[]) {
  await page.route("/api/generate", (route) =>
    route.fulfill({ contentType: "application/x-ndjson", body: events.map((e) => `${JSON.stringify(e)}\n`).join("") }),
  );
}

test("generates a screen, renders it in the preview and announces it", async ({ page }) => {
  await mockGenerate(page, [
    { type: "status", stage: "planning", message: "Planning the screen" },
    { type: "status", stage: "checking", message: "Checking the screen against the design system" },
    { type: "result", screen, warnings: [], attempts: 1 },
  ]);
  await page.goto("/");
  await page.getByLabel("Describe the screen").fill("A sign-up form for a yoga studio");
  await page.getByRole("button", { name: "Generate" }).click();

  const preview = page.frameLocator("iframe");
  await expect(preview.getByRole("heading", { level: 1, name: "Join a class" })).toBeVisible();
  await expect(page.locator('[role="status"]').filter({ hasText: "Screen ready." })).toHaveCount(1);
  await expect(page.getByRole("button", { name: /Yoga sign-up/ })).toHaveAttribute("aria-current", "true");

  await page.getByRole("tab", { name: "Code" }).click();
  await expect(page.getByLabel("JSX for this screen")).toContainText('<Heading level={1}>Join a class</Heading>');

  // The playground and the generated screen together pass axe, iframe included.
  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa", "best-practice"]).analyze();
  expect(results.violations.map((v) => v.id)).toEqual([]);
});

test("shows what went wrong when the model cannot follow the rules", async ({ page }) => {
  await mockGenerate(page, [
    { type: "invalid", attempts: 3, errors: [{ severity: "error", rule: "unknown-prop", nodeId: "x", message: 'Stack "x" has no prop "color".' }] },
  ]);
  await page.goto("/");
  await page.getByLabel("Describe the screen").fill("Something red");
  await page.getByRole("button", { name: "Generate" }).click();
  await expect(page.locator(".lm-alert-root").getByText("The model could not follow the design system")).toBeVisible();
  await expect(page.getByText('Stack "x" has no prop "color".')).toBeVisible();
});

test("explains the daily limit", async ({ page }) => {
  await mockGenerate(page, [{ type: "error", code: "budget", message: "The playground reached today's spending limit. Try again tomorrow." }]);
  await page.goto("/");
  await page.getByLabel("Describe the screen").fill("A login screen");
  await page.getByRole("button", { name: "Generate" }).click();
  await expect(page.locator(".lm-alert-root").getByText("reached today's spending limit")).toBeVisible();
});

test.describe("theme builder", () => {
  async function openBuilder(page: Page) {
    await page.goto("/");
    await page.getByRole("button", { name: "Open the sample screen" }).click();
    await page.getByRole("tab", { name: "Theme" }).click();
    await page.getByRole("switch", { name: "Use a custom theme" }).check();
  }

  const frameTheme = (page: Page) =>
    page.frames()[1]!.evaluate(() => ({
      name: document.documentElement.getAttribute("data-theme"),
      primary: getComputedStyle(document.documentElement).getPropertyValue("--lm-color-action-primary-bg").trim(),
    }));

  test("applies the seeds to the preview at once, in both modes", async ({ page }) => {
    await openBuilder(page);
    await expect.poll(async () => (await frameTheme(page)).name).toBe("my-theme");
    const before = (await frameTheme(page)).primary;

    await page.getByLabel("Brand", { exact: true }).fill("#2F6B3A");
    await expect.poll(async () => (await frameTheme(page)).primary).not.toBe(before);
    await expect(page.getByText(/pairs pass, light and dark/)).toBeVisible();

    await page.getByRole("switch", { name: "Dark theme" }).check();
    await expect.poll(async () => (await frameTheme(page)).name).toBe("my-theme-dark");
    await expect(page.getByRole("table")).toContainText("Primary text on page");

    // The builder, the themed preview and its contrast report pass axe.
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa", "best-practice"]).analyze();
    expect(results.violations.flatMap((v) => v.nodes.map((n) => `${v.id} ${n.target.join(" ")} ${n.failureSummary}`))).toEqual([]);

    await page.getByRole("switch", { name: "Use a custom theme" }).uncheck();
    await expect.poll(async () => (await frameTheme(page)).name).toBe("dark");
  });

  test("says what is wrong with a color and keeps the last theme", async ({ page }) => {
    await openBuilder(page);
    await expect.poll(async () => (await frameTheme(page)).name).toBe("my-theme");
    const before = (await frameTheme(page)).primary;
    await page.getByLabel("Brand", { exact: true }).fill("not a color");
    await expect(page.getByText("Use a HEX color")).toBeVisible();
    await expect(page.getByText("Showing the last theme that built.")).toBeVisible();
    expect((await frameTheme(page)).primary).toBe(before);
    await expect(page.getByRole("button", { name: "Copy the CSS" })).toHaveCount(0);
  });

  test("exports the theme and keeps it after a reload", async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await openBuilder(page);
    await page.getByRole("button", { name: "Graphite" }).click();
    await page.getByRole("button", { name: "Copy the CSS" }).click();
    const css = await page.evaluate(() => navigator.clipboard.readText());
    expect(css).toContain('[data-theme="my-theme-dark"]');
    expect(css).toContain("@layer limia.theme");

    await page.getByRole("button", { name: "Copy the JSON" }).click();
    const json = JSON.parse(await page.evaluate(() => navigator.clipboard.readText())) as { seeds: { brand: string; radius: string } };
    expect(json.seeds).toMatchObject({ brand: "#3D3D45", radius: "sharp" });

    await page.reload();
    await page.getByRole("tab", { name: "Theme" }).click();
    await expect(page.getByRole("switch", { name: "Use a custom theme" })).toBeChecked();
    await expect(page.getByRole("radio", { name: "Sharp" })).toBeChecked();
  });
});

test.describe("command palette", () => {
  test("opens with the keyboard, runs a command and returns focus", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open the sample screen" }).waitFor();
    await page.keyboard.press("ControlOrMeta+k");
    const search = page.getByRole("combobox", { name: "Commands" });
    await expect(search).toBeFocused();

    await search.fill("sample");
    await expect(page.locator('[role="status"]').filter({ hasText: "1 command" })).toHaveCount(1);
    await page.keyboard.press("Enter");
    await expect(page.getByRole("dialog", { name: "Commands" })).toBeHidden();
    await expect(page.frameLocator("iframe").getByRole("heading", { level: 1, name: "Plan your week of classes" })).toBeVisible();

    // A command that moves focus wins over the return to the page.
    await page.getByRole("button", { name: "Commands" }).click();
    await page.getByRole("combobox", { name: "Commands" }).fill("describe");
    await page.keyboard.press("Enter");
    await expect(page.getByLabel("Describe the change")).toBeFocused();
  });

  test("switches the inspector tab and passes axe while open", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Commands" }).click();
    await expect(page.getByRole("group", { name: "Inspector" })).toBeVisible();
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa", "best-practice"]).analyze();
    expect(results.violations.flatMap((v) => v.nodes.map((n) => `${v.id} ${n.target.join(" ")}`))).toEqual([]);
    await page.getByRole("option", { name: "Edit the theme" }).click();
    await expect(page.getByRole("tab", { name: "Theme" })).toHaveAttribute("aria-selected", "true");
  });

  test('turns the wheel when someone types "limia"', async ({ page }) => {
    await page.goto("/");
    const wheel = page.locator(".topbar__wheel");
    await page.keyboard.press("ControlOrMeta+k");
    await page.keyboard.type("limia");
    await expect(wheel).toHaveAttribute("style", /rotate: 45deg/);
    // Typing it again turns it one more segment.
    await page.keyboard.press("Backspace");
    await page.keyboard.type("a");
    await expect(wheel).toHaveAttribute("style", /rotate: 90deg/);
  });

  test("Esc closes the palette without canceling a generation", async ({ page }) => {
    // A generation that never finishes.
    await page.route("/api/generate", () => {});
    await page.goto("/");
    await page.getByLabel("Describe the screen").fill("A login screen");
    await page.getByRole("button", { name: "Generate" }).click();
    await expect(page.getByRole("button", { name: "Cancel" })).toBeVisible();
    await page.keyboard.press("ControlOrMeta+k");
    await expect(page.getByRole("option", { name: "Cancel the generation" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog", { name: "Commands" })).toBeHidden();
    await expect(page.getByRole("button", { name: "Cancel" })).toBeVisible();
  });
});

test.describe("selected element", () => {
  /** The outline's box and the element's box, both in page coordinates. */
  async function boxes(page: Page, id: string) {
    const frame = page.frames()[1]!;
    const inner = await frame.evaluate((nodeId) => {
      let el = document.querySelector(`[data-lm-node="${nodeId}"]`)!;
      if (el.matches("input, select, textarea")) el = el.closest(":has(> label)") ?? el;
      const r = el.getBoundingClientRect();
      return { x: r.x, y: r.y, width: r.width, height: r.height };
    }, id);
    const frameBox = (await page.locator("iframe").boundingBox())!;
    const outline = (await page.locator(".preview__outline").boundingBox())!;
    // The frame's 1px border.
    return { element: { ...inner, x: inner.x + frameBox.x + 1, y: inner.y + frameBox.y + 1 }, outline };
  }

  test("the tree moves with the arrows and the preview outlines the selection", async ({ page }) => {
    await mockGenerate(page, [{ type: "result", screen, warnings: [], attempts: 1 }]);
    await page.goto("/");
    await page.getByLabel("Describe the screen").fill("A sign-up form");
    await page.getByRole("button", { name: "Generate" }).click();
    await page.getByRole("tab", { name: "Components" }).click();

    const tree = page.getByRole("tree", { name: "Components on the screen" });
    await tree.getByRole("treeitem", { name: /Heading/ }).click();
    await expect(tree.getByRole("treeitem", { name: /Heading/ })).toHaveAttribute("aria-selected", "true");
    await expect(page.locator(".preview__tag")).toHaveText("Heading");
    const { element, outline } = await boxes(page, "title");
    expect(Math.abs(outline.x - element.x)).toBeLessThan(1.5);
    expect(Math.abs(outline.width - element.width)).toBeLessThan(1.5);

    // Down to the email field: the outline takes the whole field, label included.
    await page.keyboard.press("ArrowDown");
    await expect(tree.getByRole("treeitem", { name: /TextField/ })).toBeFocused();
    await expect(page.locator(".preview__tag")).toHaveText("TextField");
    await expect.poll(async () => (await boxes(page, "email")).outline.height).toBeGreaterThan(60);
    // The outline follows on the next animation frame: wait for it to settle.
    await expect.poll(async () => {
      const box = await boxes(page, "email");
      return Math.abs(box.outline.y - box.element.y);
    }).toBeLessThan(1.5);

    // Left goes to the parent, Left again closes it, Home goes to the root.
    await page.keyboard.press("ArrowLeft");
    const main = tree.getByRole("treeitem", { name: /Stack main/ });
    await expect(main).toBeFocused();
    await page.keyboard.press("ArrowLeft");
    await expect(main).toHaveAttribute("aria-expanded", "false");
    await expect(tree.getByRole("treeitem")).toHaveCount(2);
    await page.keyboard.press("ArrowRight");
    await expect(tree.getByRole("treeitem")).toHaveCount(5);
    await page.keyboard.press("Home");
    await expect(tree.getByRole("treeitem", { name: /Container/ })).toHaveAttribute("aria-selected", "true");

    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa", "best-practice"]).analyze();
    expect(results.violations.flatMap((v) => v.nodes.map((n) => `${v.id} ${n.target.join(" ")}`))).toEqual([]);
  });

  test("the outline leaves the generated screen untouched", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open the sample screen" }).click();
    await page.getByRole("tab", { name: "Components" }).click();
    await page.getByRole("treeitem", { name: /Card morning/ }).click();
    await expect(page.locator(".preview__outline")).toBeVisible();
    // Nothing was added to the frame, and the overlay never takes a click.
    expect(await page.frames()[1]!.evaluate(() => document.querySelectorAll(".preview__outline").length)).toBe(0);
    await expect(page.locator(".preview__overlay")).toHaveCSS("pointer-events", "none");
  });
});
