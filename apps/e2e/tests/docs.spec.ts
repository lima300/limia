import { expect, test } from "@playwright/test";
import { pageChecks } from "./checks";
import { pagesOf } from "./pages";

pageChecks(pagesOf("../docs/dist"));

test("the theme preview switches themes", async ({ page }) => {
  await page.goto("/themes/");
  const preview = page.locator("#theme-preview");
  await page.getByRole("button", { name: "Ocean dark" }).click();
  await expect(preview).toHaveAttribute("data-theme", "ocean-dark");
  await expect(page.getByRole("button", { name: "Ocean dark" })).toHaveAttribute("aria-pressed", "true");
});

test("interactive examples work after hydration", async ({ page }) => {
  await page.goto("/components/dialog/");
  const trigger = page.getByRole("button", { name: "Publish lesson" }).first();
  await trigger.scrollIntoViewIfNeeded();
  await expect(trigger).toBeVisible();
  // Wait for the island, then open the dialog with the keyboard.
  await page.waitForFunction(() => !document.querySelector("astro-island[ssr]"));
  await trigger.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog", { name: "Save as draft?" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(trigger).toBeFocused();
});
