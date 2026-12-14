import { marked } from "marked";

const REPO = "https://github.com/lima300/limia/blob/main/";

/**
 * Returns the body of the "### heading" section of a Markdown file, as HTML.
 * Relative links point to the file on GitHub, since the docs site doesn't
 * publish the repository's Markdown.
 */
export function section(markdown: string, heading: string, fileDir: string): string | null {
  const parts = markdown.split(/^### /m);
  const match = parts.find((part) => part.split("\n", 1)[0]?.trim() === heading);
  if (!match) return null;
  const body = match.slice(match.indexOf("\n") + 1).split(/^## /m)[0] ?? "";
  return toHtml(body, fileDir);
}

/** The body of a "## heading" section, including its subsections. */
export function chapter(markdown: string, heading: string, fileDir: string): string | null {
  const parts = markdown.split(/^## /m);
  const match = parts.find((part) => part.split("\n", 1)[0]?.trim() === heading);
  if (!match) return null;
  return toHtml(match.slice(match.indexOf("\n") + 1), fileDir);
}

function toHtml(body: string, fileDir: string): string {
  const html = marked.parse(body.trim(), { async: false });
  return html
    .replace(/href="(?!https?:|#|\/|mailto:)([^"]+)"/g, (_all, href: string) => `href="${new URL(href, REPO + fileDir)}"`)
    .replace(/<table>/g, '<div class="table-wrap"><table>')
    .replace(/<\/table>/g, "</table></div>")
    .replace(/<h3>/g, "<h4>")
    .replace(/<\/h3>/g, "</h4>");
}

/** Escapes text and turns `code` spans into <code>, for one-line descriptions. */
export function inlineMarkdown(text: string): string {
  const escaped = text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return escaped.replace(/`([^`]+)`/g, "<code>$1</code>");
}
