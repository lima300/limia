import { expect, test } from "@playwright/test";
import { openStory, stories } from "./stories";

// WCAG 1.4.10: content reflows at 320 CSS px without horizontal scrolling.
test.describe("reflow at 320px", () => {
  test.use({ viewport: { width: 320, height: 640 } });
  for (const story of stories) {
    test(`reflow: ${story.id}`, async ({ page }) => {
      await openStory(page, story.id);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
});

// Translations run about 30% longer than English. Grow every text by 30%
// and check that nothing is clipped and the page doesn't scroll sideways.
test.describe("30% longer text", () => {
  test.use({ viewport: { width: 390, height: 844 } });
  for (const story of stories) {
    test(`long text: ${story.id}`, async ({ page }) => {
      await openStory(page, story.id);
      const problems = await page.evaluate(() => {
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        const nodes: Text[] = [];
        while (walker.nextNode()) {
          const node = walker.currentNode as Text;
          if (node.data.trim() && !node.parentElement?.closest("script, style")) nodes.push(node);
        }
        for (const node of nodes) {
          const text = node.data.trim();
          node.data = `${node.data} ${text.slice(0, Math.ceil(text.length * 0.3))}`;
        }
        const out: string[] = [];
        if (document.documentElement.scrollWidth > document.documentElement.clientWidth) out.push("page scrolls sideways");
        for (const element of document.querySelectorAll<HTMLElement>("#storybook-root *, dialog *")) {
          const style = getComputedStyle(element);
          const clips = ["hidden", "clip"].includes(style.overflowX) && style.textOverflow !== "ellipsis";
          // Screen-reader-only text (1px wide) is clipped on purpose.
          if (clips && element.clientWidth > 1 && element.scrollWidth > element.clientWidth + 1) {
            out.push(`clipped: ${element.className || element.tagName}`);
          }
        }
        return out;
      });
      expect(problems).toEqual([]);
    });
  }
});
