import { defineConfig } from "@playwright/test";

const ci = Boolean(process.env["CI"]);

// Runs against the built sites (astro build). vite preview serves dist/ as
// plain files; astro preview moves itself to the background when it has no
// terminal, which Playwright reads as the server exiting.
export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  forbidOnly: ci,
  retries: ci ? 1 : 0,
  reporter: ci ? "github" : "list",
  use: { channel: "chrome" },
  projects: [
    { name: "site", testMatch: "site.spec.ts", use: { baseURL: "http://localhost:4321" } },
    { name: "docs", testMatch: "docs.spec.ts", use: { baseURL: "http://localhost:4322" } },
  ],
  webServer: [
    { command: "vite preview ../site --port 4321 --strictPort", port: 4321, reuseExistingServer: !ci },
    { command: "vite preview ../docs --port 4322 --strictPort", port: 4322, reuseExistingServer: !ci },
  ],
});
