import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";
import { openStory } from "./stories";

// States a story can't start in, such as a combobox with its list open:
// reached with the keyboard, then checked with axe and a screenshot.
const THEMES = ["light", "dark", "ocean", "graphite-dark", "contrast"];

async function axe(page: Page) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"])
    .disableRules(["region", "landmark-one-main", "page-has-heading-one", "heading-order"])
    .analyze();
  return results.violations.map((violation) => `${violation.id}: ${violation.nodes.map((node) => node.target.join(" ")).join(" | ")}`);
}

async function openCombobox(page: Page, theme: string) {
  await openStory(page, "forms-combobox--default", theme);
  await page.getByRole("combobox", { name: "City" }).click();
  await page.keyboard.type("sa");
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("listbox")).toBeVisible();
  await page.evaluate(() => Promise.all(document.getAnimations().map((animation) => animation.finished.catch(() => undefined))));
}

for (const theme of THEMES) {
  test(`axe: combobox with its list open (${theme})`, async ({ page }) => {
    await openCombobox(page, theme);
    expect(await axe(page)).toEqual([]);
  });
}

for (const theme of ["light", "ocean"]) {
  test(`visual: combobox with its list open (${theme})`, async ({ page }) => {
    await openCombobox(page, theme);
    await expect(page).toHaveScreenshot(`combobox-open--${theme}.png`);
  });
}
