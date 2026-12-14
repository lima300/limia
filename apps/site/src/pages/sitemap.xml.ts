// The sitemap, built from the page files, with each page's other language as
// an hreflang alternate. Needs SITE_URL: without a domain there are no
// absolute URLs to list, so it stays empty.
import type { APIRoute } from "astro";

const files = Object.keys(import.meta.glob("./**/*.astro"));

/** "./pt/learn/index.astro" → "/pt/learn/"; "./learn/visible-focus.astro" → "/learn/visible-focus/". */
const toPath = (file: string) => `${file.slice(1).replace(/\.astro$/, "").replace(/(^|\/)index$/, "")}/`.replace(/\/+/g, "/");

const pages = files.map(toPath).sort();
const pt = (path: string) => (path === "/" ? "/pt/" : `/pt${path}`);
const en = (path: string) => path.replace(/^\/pt\//, "/");

export const GET: APIRoute = ({ site }) => {
  const urls = site
    ? pages.map((path) => {
        const english = en(path);
        const alternates = [
          { lang: "en", href: english },
          { lang: "pt-BR", href: pt(english) },
          { lang: "x-default", href: english },
        ].filter((alt) => pages.includes(alt.href));
        const links = alternates.length > 1
          ? alternates.map((alt) => `\n    <xhtml:link rel="alternate" hreflang="${alt.lang}" href="${new URL(alt.href, site)}"/>`).join("")
          : "";
        return `  <url>\n    <loc>${new URL(path, site)}</loc>${links}\n  </url>`;
      })
    : [];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
