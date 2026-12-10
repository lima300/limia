import { readFileSync } from "node:fs";
import type { Page } from "@playwright/test";

interface Entry {
  id: string;
  title: string;
  name: string;
  type: "story" | "docs";
}

const index = JSON.parse(readFileSync(new URL("../storybook-static/index.json", import.meta.url), "utf8")) as {
  entries: Record<string, Entry>;
};

export const stories = Object.values(index.entries).filter((entry) => entry.type === "story");

/** Opens one story in a theme and waits until it is still. */
export async function openStory(page: Page, id: string, theme = "light"): Promise<void> {
  await page.goto(`/iframe.html?id=${id}&viewMode=story&globals=theme:${theme}`);
  await page.locator("#storybook-root > *").first().waitFor();
  await page.evaluate(() => document.fonts.ready);
  // Let entrance transitions and the skeleton delay finish. Infinite
  // animations (spinner, pulse) never finish, so they are skipped.
  await page.evaluate(async () => {
    await new Promise((resolve) => setTimeout(resolve, 350));
    const finite = document.getAnimations().filter((animation) => {
      const timing = animation.effect?.getComputedTiming();
      return timing?.iterations !== Number.POSITIVE_INFINITY;
    });
    await Promise.all(finite.map((animation) => animation.finished.catch(() => undefined)));
  });
}
