import react from "@astrojs/react";
import { defineConfig } from "astro/config";

// Two addresses come from the environment when building for production:
// SITE_URL, this site's public address, for canonical and hreflang links and
// the sitemap; and DOCS_URL, the docs site, for every "Docs" link. Without
// them the pages leave the SEO links out and point "Docs" at GitHub.
if (process.argv.includes("build")) {
  const missing = ["SITE_URL", "DOCS_URL"].filter((name) => !process.env[name]);
  if (missing.length > 0) {
    console.warn(`\n[site] ${missing.join(" and ")} not set: see apps/site/README.md, "Deploy".\n`);
  }
}

export default defineConfig({
  site: process.env["SITE_URL"],
  integrations: [react()],
  trailingSlash: "always",
});
