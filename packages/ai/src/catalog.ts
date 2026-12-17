import { type ComponentName, manifest, type PropSpec, specOf } from "./manifest.ts";

/**
 * How to write a screen: the wire format in words and the copy rules. The
 * model call puts it before the catalog; the MCP server serves it on its own.
 */
export const SCREEN_RULES = `You design screens with LIMIA, an accessible design system. You build every screen only from the components in the catalog below, and you write it as a flat list of nodes: each node names its parent by id, and exactly one node, the root, has parent null. Children appear in the order of the list.

Write the screen's text in the language of the request, as real product copy: specific labels, buttons that start with a verb, no lorem ipsum. Follow the rules in each component's description. Give each node a short, readable id.

Props are text: write numbers and booleans as "4" or "true". Leave out props that keep their default.`;

/**
 * The catalog as text, for a system prompt or an MCP resource: every
 * component, what it is for, its props and values, and what it may contain.
 * The wire schema already limits component names; this tells the model how
 * to use them well.
 */
export function describeCatalog(): string {
  return (Object.keys(manifest) as ComponentName[]).map(describeComponent).join("\n\n");
}

/** One component of the catalog as text: what it is for, its props, text, children and slots. */
export function describeComponent(name: ComponentName): string {
  const spec = specOf(name);
  const lines = [`## ${name}`, spec.description];
  const props = Object.entries(spec.props);
  if (props.length) {
    lines.push("Props:");
    for (const [prop, p] of props) lines.push(`- ${prop}${p.required ? " (required)" : ""}: ${valueText(p)}. ${p.description}`);
  }
  lines.push(`Text: ${spec.text === "none" ? "none, leave text null" : spec.text}.`);
  lines.push(`Children: ${spec.children === "any" ? "any component" : spec.children === "none" ? "none" : spec.children.join(", ")}.`);
  if (spec.parents) lines.push(`Only directly inside: ${spec.parents.join(", ")}.`);
  for (const [slot, s] of Object.entries(spec.slots ?? {})) lines.push(`Slot "${slot}": ${s.description} Takes ${s.allowed.join(", ")}, at most ${s.max}.`);
  return lines.join("\n");
}

function valueText(spec: PropSpec): string {
  switch (spec.type) {
    case "enum":
      return spec.values.map((v) => `"${v}"`).join(" | ");
    case "boolean":
      return '"true" | "false"';
    case "url":
      return "a path, an anchor or an https URL";
    case "string":
      return "text";
  }
}
