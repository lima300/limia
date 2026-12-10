import { defineConfig, devices } from "@playwright/test";

const ci = Boolean(process.env["CI"]);

/**
 * Runs against the static Storybook (pnpm build-storybook). Uses the installed
 * Google Chrome, which GitHub's Ubuntu runners also have.
 */
export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  forbidOnly: ci,
  reporter: ci ? "github" : "list",
  use: {
    ...devices["Desktop Chrome"],
    channel: "chrome",
    baseURL: "http://localhost:6007",
    viewport: { width: 960, height: 640 },
  },
  webServer: {
    command: "vite preview --outDir storybook-static --port 6007 --strictPort",
    port: 6007,
    reuseExistingServer: !ci,
  },
  expect: { toHaveScreenshot: { maxDiffPixelRatio: 0.002, animations: "disabled", caret: "hide" } },
  // Font rendering differs between macOS and Linux, so screenshot baselines
  // are per platform. Only the macOS ones are committed; CI skips the
  // comparison until Linux baselines exist.
  ignoreSnapshots: ci && process.platform !== "darwin",
});
