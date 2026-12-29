import { expect, test } from "@playwright/test";
import { pageChecks } from "./checks";
import { pagesOf } from "./pages";

pageChecks(pagesOf("../site/dist"));

test("the theme toggle switches and remembers the theme", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Dark theme" });
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
  await toggle.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("the lesson quiz explains wrong answers and completes the lesson with the right one", async ({ page }) => {
  await page.goto("/learn/visible-focus/");
  const quiz = page.locator("form.quiz");
  await quiz.scrollIntoViewIfNeeded();
  await page.waitForFunction(() => !document.querySelector("astro-island[ssr]"));

  // Keyboard only: focus the first option, check it.
  await quiz.getByRole("radio", { name: "Only the button's text" }).focus();
  await page.keyboard.press("Space");
  await quiz.getByRole("button", { name: "Check answer" }).press("Enter");
  await expect(quiz.getByText("Almost.")).toBeVisible();

  await quiz.getByRole("radio", { name: /The colors next to it/ }).check();
  await quiz.getByRole("button", { name: "Check answer" }).click();
  await expect(quiz.getByText("Right.")).toBeVisible();

  const bar = page.getByRole("progressbar", { name: "Track progress" });
  await expect(bar).toHaveAttribute("aria-valuenow", "1");
  await expect(page.getByRole("status").filter({ hasText: "Lesson complete" })).toBeVisible();

  // Completion is remembered.
  await page.reload();
  await expect(bar).toHaveAttribute("aria-valuenow", "1");
});

for (const lesson of [
  { path: "/learn/semantics-before-aria/", wrong: /role="button"/, almost: /A role only changes/, right: /title a link/ },
  { path: "/learn/contrast-and-color/", wrong: /borders need 7:1/, almost: /Borders and other parts/, right: /A second signal/ },
]) {
  test(`the quiz on ${lesson.path} explains the chosen wrong answer, then completes`, async ({ page }) => {
    await page.goto(lesson.path);
    const quiz = page.locator("form.quiz");
    await quiz.scrollIntoViewIfNeeded();
    await page.waitForFunction(() => !document.querySelector("astro-island[ssr]"));

    await quiz.getByRole("radio", { name: lesson.wrong }).check();
    await quiz.getByRole("button", { name: "Check answer" }).click();
    await expect(quiz.getByText(lesson.almost)).toBeVisible();

    await quiz.getByRole("radio", { name: lesson.right }).check();
    await quiz.getByRole("button", { name: "Check answer" }).click();
    await expect(quiz.getByText("Right.")).toBeVisible();
    await expect(page.getByRole("progressbar", { name: "Track progress" })).toHaveAttribute("aria-valuenow", /^[23]$/);
  });
}

test("each lesson links the previous and next ones", async ({ page }) => {
  await page.goto("/learn/visible-focus/");
  const nav = page.getByRole("navigation", { name: "Lessons" });
  await nav.getByRole("link", { name: "Next: Semantics before ARIA" }).click();
  await expect(page).toHaveURL(/\/learn\/semantics-before-aria\/$/);
  await nav.getByRole("link", { name: "Next: Contrast and color" }).click();
  await expect(page).toHaveURL(/\/learn\/contrast-and-color\/$/);
  await expect(nav.getByText("Next: Keyboard patterns (coming soon)")).toBeVisible();
  await nav.getByRole("link", { name: "Previous: Semantics before ARIA" }).click();
  await expect(page).toHaveURL(/\/learn\/semantics-before-aria\/$/);
});

test("the landing page links its Portuguese version", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("design system");
  await page.getByRole("navigation", { name: "Language" }).getByRole("link", { name: "PT" }).click();
  await expect(page).toHaveURL(/\/pt\/$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("o mais fácil");
});

test("the landing page leads to the lessons", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "All lessons" }).click();
  await expect(page).toHaveURL(/\/learn\/$/);
  await page.getByRole("link", { name: /Visible focus/ }).click();
  await expect(page).toHaveURL(/\/learn\/visible-focus\/$/);
});

test("the lesson links its other language", async ({ page }) => {
  await page.goto("/learn/visible-focus/");
  await page.getByRole("navigation", { name: "Language" }).getByRole("link", { name: "PT" }).click();
  await expect(page).toHaveURL(/\/pt\/learn\/visible-focus\/$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Foco visível");
});
