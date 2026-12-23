/// <reference types="vitest/config" />
import { basename } from "node:path";
import react from "@vitejs/plugin-react";
import { playwright } from "@vitest/browser-playwright";
import { defineConfig } from "vite";

const external = [/^react($|\/)/, /^react-dom($|\/)/, /^react-aria($|\/)/, /^react-stately($|\/)/, /^lucide-react($|\/)/];

export default defineConfig({
  plugins: [react()],
  css: {
    modules: {
      // Stable, readable class names (lm-button-root) so apps, tests and the
      // AI layer can target them. Component names are unique in the package.
      generateScopedName: (local, file) =>
        `lm-${basename(file).replace(/\.module\.css(\?.*)?$/, "").replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase()}-${local}`,
    },
  },
  build: {
    lib: { entry: "src/index.ts", formats: ["es"], fileName: (_format, entry) => `${entry}.js`, cssFileName: "limia-react" },
    // Browsers from 2024 on: native nesting, @layer, :has() and light-dark().
    target: "es2023",
    cssTarget: ["chrome123", "edge123", "firefox120", "safari17.5"],
    cssCodeSplit: false,
    sourcemap: true,
    rolldownOptions: { external, output: { preserveModules: true, preserveModulesRoot: "src" } },
  },
  // Pre-bundled so the first test run doesn't re-optimize mid-run.
  optimizeDeps: { include: ["react-dom/server"] },
  test: {
    include: ["src/**/*.test.tsx"],
    globals: true,
    setupFiles: ["src/test/setup.ts"],
    // One file at a time: files that run together share the browser's focus,
    // and a combobox that loses focus reverts its text. Just as fast here.
    fileParallelism: false,
    browser: {
      enabled: true,
      headless: true,
      // Uses the installed Google Chrome, so no browser download is needed.
      provider: playwright({ launchOptions: { channel: "chrome" } }),
      instances: [{ browser: "chromium" }],
    },
  },
});
