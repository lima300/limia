/** data-* attributes, which every component passes to its root element. */
export type DataAttributes = { [key: `data-${string}`]: string | number | boolean | undefined };

/** Picks the data-* attributes from props, for components that can't spread them all. */
export function dataAttributes(props: object): DataAttributes {
  const out: DataAttributes = {};
  for (const [key, value] of Object.entries(props)) {
    if (key.startsWith("data-")) out[key as `data-${string}`] = value as string;
  }
  return out;
}
