import { readdirSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

/** Every page of a built site, as a URL path ("/", "/learn/visible-focus/"). */
export function pagesOf(dist: string): string[] {
  const root = fileURLToPath(new URL(`../${dist}`, import.meta.url));
  const out: string[] = [];
  const walk = (dir: string) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) walk(path);
      else if (entry.name === "index.html") out.push(`/${relative(root, dir)}/`.replace(/\/+/g, "/"));
    }
  };
  walk(root);
  return out.sort();
}

