// The docs sitemap: every page file plus one page per component. Needs
// DOCS_SITE_URL: without a domain there are no absolute URLs, so it stays empty.
import type { APIRoute } from "astro";
import { components } from "../lib/components";

const files = Object.keys(import.meta.glob("./**/*.{astro,mdx}")).filter((file) => !file.includes("["));

/** "./index.astro" → "/"; "./foundations/color.astro" → "/foundations/color/". */
const toPath = (file: string) => `${file.slice(1).replace(/\.(astro|mdx)$/, "").replace(/(^|\/)index$/, "")}/`.replace(/\/+/g, "/");

const pages = [...files.map(toPath), ...components.map((doc) => `/components/${doc.slug}/`)].sort();

export const GET: APIRoute = ({ site }) => {
  const urls = site ? pages.map((path) => `  <url><loc>${new URL(path, site)}</loc></url>`) : [];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
