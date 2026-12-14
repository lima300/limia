// Server only: reads the story sources, so they never reach the browser bundle.
/** The source of each story file, to keep the stories in the order they were written. */
const storySources = import.meta.glob<string>("../../../../packages/react/src/components/*/*.stories.tsx", {
  eager: true,
  query: "?raw",
  import: "default",
});

/** Export names in source order (a module namespace lists them alphabetically). */
export function exportOrder(file: string): string[] {
  const source = storySources[file] ?? "";
  return [...source.matchAll(/^export const (\w+)/gm)].map((match) => match[1] ?? "");
}
