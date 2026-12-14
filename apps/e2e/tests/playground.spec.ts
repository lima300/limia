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
