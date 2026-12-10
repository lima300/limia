import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { openStory, stories } from "./stories";

// LIMIA light and dark, plus test themes made with createTheme.
const THEMES = ["light", "dark", "ocean", "graphite-dark", "contrast"];

for (const story of stories) {
  for (const theme of THEMES) {
    test(`axe: ${story.id} (${theme})`, async ({ page }) => {
      await openStory(page, story.id, theme);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"])
        // Page-level rules: a story is a fragment, not a page.
        .disableRules(["region", "landmark-one-main", "page-has-heading-one", "heading-order"])
        .analyze();
      const problems = results.violations.map((violation) => `${violation.id}: ${violation.nodes.map((node) => node.target.join(" ")).join(" | ")}`);
      expect(problems).toEqual([]);
    });
  }
}
