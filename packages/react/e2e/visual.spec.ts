import { expect, test } from "@playwright/test";
import { openStory, stories } from "./stories";

// The same stories in LIMIA and in a test theme. If a component read a
// primitive color, the ocean screenshots would show LIMIA's green.
const THEMES = ["light", "ocean"];

for (const story of stories) {
  for (const theme of THEMES) {
    test(`visual: ${story.id} (${theme})`, async ({ page }) => {
      await openStory(page, story.id, theme);
      await expect(page).toHaveScreenshot(`${story.id}--${theme}.png`);
    });
  }
}
