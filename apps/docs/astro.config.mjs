import { basename, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import { defineConfig } from "astro/config";

const here = dirname(fileURLToPath(import.meta.url));
const reactSrc = resolve(here, "../../packages/react/src");

// The docs render the components and their stories from source, so a page
// always shows what Storybook shows. Same class names as the package build.
export default defineConfig({
  // The public address, for canonical and hreflang links. Unset until a
  // domain is chosen; the pages leave those links out without it.
  site: process.env["DOCS_SITE_URL"],
  integrations: [react(), mdx()],
  trailingSlash: "always",
  vite: {
    resolve: {
      alias: [{ find: /^@limia-ds\/react$/, replacement: resolve(reactSrc, "index.ts") }],
      dedupe: ["react", "react-dom"],
    },
    css: {
      modules: {
        generateScopedName: (local, file) =>
          `lm-${basename(file).replace(/\.module\.css(\?.*)?$/, "").replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase()}-${local}`,
      },
    },
    server: { fs: { allow: [resolve(here, "../..")] } },
  },
});
