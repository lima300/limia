import type { PropValue, UiNode, UiScreen } from "./tree.ts";

/**
 * Writes a validated screen as React code that imports @limia-ds/react, so a
 * screen made in the playground can be copied into a codebase as it is.
 */
export function toJsx(screen: UiScreen, componentName = "Screen"): string {
  const used = new Set<string>();
  const body = node(screen.root, 2, used);
  const imports = [...used].sort();
  return [
    `import { ${imports.join(", ")} } from "@limia-ds/react";`,
    "",
    `/** ${screen.title.replaceAll("*/", "* /")} */`,
    `export function ${componentName}() {`,
    "  return (",
    body,
    "  );",
    "}",
    "",
  ].join("\n");
}

function node(n: UiNode, depth: number, used: Set<string>): string {
  const pad = "  ".repeat(depth);
  const props: [string, PropValue | { jsx: string }][] = Object.entries(n.props);
  let tag: string = n.component;
  const children = n.children;

  switch (n.component) {
    case "Option":
      tag = "option";
      break;
    case "Tabs":
      props.splice(0, props.length, ["aria-label", n.props["label"] ?? ""]);
      break;
    case "TabItem":
      props.unshift(["key", n.id]);
      break;
    case "Button":
      if (!("type" in n.props)) props.unshift(["type", "button"]);
      break;
    case "Select":
    case "RadioGroup":
    case "TextField":
    case "Textarea":
    case "Checkbox":
    case "Switch":
      props.unshift(["name", n.id]);
      break;
  }
  if (tag !== "option") used.add(tag);

  for (const [name, slot] of Object.entries(n.slots)) {
    if (!slot.length) continue;
    const inner = slot.map((s) => node(s, 0, used).trim());
    // Same wrapper as the renderer, so the code looks like the preview.
    if (inner.length > 1) used.add("Stack");
    props.push([name, { jsx: inner.length === 1 ? (inner[0] as string) : `<Stack direction="row" gap={2} wrap>${inner.join("")}</Stack>` }]);
  }

  const attrs = props.map(([name, value]) => attr(name, value)).join(" ");
  const open = attrs ? `${tag} ${attrs}` : tag;
  const text = n.text === null ? null : textChild(n.text);

  if (!children.length && text === null) return `${pad}<${open} />`;
  if (!children.length && text !== null && text.length + open.length + pad.length < 90) return `${pad}<${open}>${text}</${tag}>`;
  const lines = [`${pad}<${open}>`];
  if (text !== null) lines.push(`${pad}  ${text}`);
  for (const child of children) lines.push(node(child, depth + 1, used));
  lines.push(`${pad}</${tag}>`);
  return lines.join("\n");
}

function attr(name: string, value: PropValue | { jsx: string }): string {
  if (typeof value === "object") return `${name}={${value.jsx}}`;
  if (value === true) return name;
  if (typeof value === "string") return /["\\{}\n]/.test(value) ? `${name}={${JSON.stringify(value)}}` : `${name}="${value}"`;
  return `${name}={${String(value)}}`;
}

function textChild(text: string): string {
  return /[{}<>\n]/.test(text) ? `{${JSON.stringify(text)}}` : text;
}
