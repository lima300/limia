import { type ComponentName, manifest, type PropSpec, specOf } from "./manifest.ts";

/**
 * The catalog as text, for a system prompt or an MCP resource: every
 * component, what it is for, its props and values, and what it may contain.
 * The wire schema already limits component names; this tells the model how
 * to use them well.
 */
export function describeCatalog(): string {
  const sections = (Object.keys(manifest) as ComponentName[]).map((name) => {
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
  });
  return sections.join("\n\n");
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
