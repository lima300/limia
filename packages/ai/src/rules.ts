import { type UiNode, type UiScreen, walk } from "./tree.ts";
import type { Issue } from "./validate.ts";

/**
 * Design system and accessibility rules for a screen that is already well
 * formed. Each rule comes from the written spec (docs/05, docs/07) or from
 * WCAG, so a generated screen follows the same rules as a hand-built one.
 */
export function checkRules(screen: UiScreen): Issue[] {
  const issues: Issue[] = [];
  const add = (severity: Issue["severity"], rule: string, node: UiNode, message: string) =>
    issues.push({ severity, rule, nodeId: node.id, message });

  headingOrder(screen.root, add);
  onePrimaryPerContext(screen.root, add);

  let display: UiNode | undefined;
  walk(screen.root, (node) => {
    const { props } = node;
    switch (node.component) {
      case "Heading":
        if (typeof props["size"] === "string" && props["size"].startsWith("display-")) {
          if (display) add("error", "one-display", node, `"${node.id}" uses a display size, and so does "${display.id}". The expressive face appears at most once per screen.`);
          else display = node;
        }
        break;
      case "Select":
        choices(node, "Option", 1, add);
        break;
      case "RadioGroup":
        choices(node, "Radio", 2, add);
        if (node.children.length > 5) add("warning", "radio-count", node, `"${node.id}" has ${node.children.length} options. Above five, use a Select.`);
        break;
      case "Tabs": {
        if (node.children.length < 2) add("error", "min-children", node, `Tabs "${node.id}" needs at least two TabItem children.`);
        const titles = node.children.map((child) => String(child.props["title"]));
        const repeated = titles.find((title, i) => titles.indexOf(title) !== i);
        if (repeated) add("error", "duplicate-value", node, `Two tabs of "${node.id}" are titled "${repeated}". Tab titles must differ.`);
        break;
      }
      case "Card":
        if (props["href"] !== undefined) {
          const inner = findInteractive(node);
          if (inner) add("error", "nested-interactive", node, `Card "${node.id}" is a link (href), so it cannot hold "${inner.id}" (${inner.component}). Remove the href or move the control out.`);
        }
        break;
      case "Button":
      case "ButtonLink":
        if (props["variant"] === "accent" && !onInverse(node, screen.root)) {
          add("warning", "accent-surface", node, `"${node.id}" uses the accent variant outside an inverse surface. Accent is for hero calls to action on a Box with surface inverse.`);
        }
        if (node.text && VAGUE_ACTIONS.has(node.text.trim().toLowerCase())) {
          add("warning", "action-label", node, `"${node.text}" does not say what happens. Start the label with a verb, such as "Save changes".`);
        }
        break;
      case "Link":
        if (node.text && VAGUE_LINKS.has(node.text.trim().toLowerCase())) {
          add("warning", "link-text", node, `"${node.text}" does not say where the link goes (WCAG 2.4.4). Name the destination.`);
        }
        break;
      case "Stack":
      case "Grid":
      case "Box":
      case "Container":
      case "Fieldset":
        if (node.children.length === 0) add("warning", "empty-layout", node, `${node.component} "${node.id}" is empty. Remove it or give it content.`);
        break;
    }
  });

  let mains = 0;
  walk(screen.root, (node) => {
    if (node.component === "Stack" && node.props["as"] === "main") mains += 1;
  });
  if (mains > 1) issues.push({ severity: "error", rule: "one-main", message: `The screen has ${mains} main regions. Use as="main" once.` });

  return issues;
}

type Add = (severity: Issue["severity"], rule: string, node: UiNode, message: string) => void;

const VAGUE_ACTIONS = new Set(["ok", "okay", "submit", "click here", "click", "go", "yes", "no"]);
const VAGUE_LINKS = new Set(["click here", "here", "read more", "more", "link", "this"]);
const INTERACTIVE = new Set(["Button", "ButtonLink", "Link", "TextField", "Textarea", "Select", "Checkbox", "Switch", "RadioGroup", "Tabs", "Card"]);

/** Headings in reading order: one level 1, and never more than one level deeper than the one before. */
function headingOrder(root: UiNode, add: Add) {
  let previous: { node: UiNode; level: number } | undefined;
  let first: UiNode | undefined;
  walk(root, (node) => {
    const level = headingLevel(node);
    if (level === undefined) return;
    if (level === 1) {
      if (first) add("error", "one-h1", node, `"${node.id}" is a second level 1 heading ("${first.id}" is the first). Use level 2 or lower.`);
      else first = node;
    }
    if (previous && level > previous.level + 1) {
      add("error", "heading-order", node, `"${node.id}" is a level ${level} heading after a level ${previous.level} ("${previous.node.id}"). Use level ${previous.level + 1}, and set size if it should look smaller.`);
    }
    previous = { node, level };
  });
}

function headingLevel(node: UiNode): number | undefined {
  if (node.component === "Heading") return Number(node.props["level"]);
  if (node.component === "Card") return Number(node.props["headingLevel"] ?? 3);
  if (node.component === "EmptyState") return Number(node.props["headingLevel"] ?? 2);
  return undefined;
}

/** A Card or a TabItem is its own context; its primary action does not count for the screen. */
function onePrimaryPerContext(context: UiNode, add: Add) {
  const primaries: UiNode[] = [];
  const visit = (node: UiNode) => {
    for (const child of [...node.children, ...Object.values(node.slots).flat()]) {
      if (child.component === "Card" || child.component === "TabItem") {
        onePrimaryPerContext(child, add);
        continue;
      }
      if ((child.component === "Button" || child.component === "ButtonLink") && (child.props["variant"] ?? "primary") === "primary") primaries.push(child);
      visit(child);
    }
  };
  visit(context);
  for (const extra of primaries.slice(1)) {
    add(
      "error",
      "one-primary",
      extra,
      `"${extra.id}" is a second primary action next to "${primaries[0]?.id}". Keep one primary per context and make the others secondary or ghost. A Button without a variant is primary.`,
    );
  }
}

function choices(node: UiNode, child: string, min: number, add: Add) {
  const values = node.children.map((c) => String(c.props["value"]));
  if (values.length < min) add("error", "min-children", node, `"${node.id}" needs at least ${min} ${child} ${min === 1 ? "child" : "children"}.`);
  const repeated = values.find((value, i) => values.indexOf(value) !== i);
  if (repeated !== undefined) add("error", "duplicate-value", node, `Two ${child} nodes of "${node.id}" have the value "${repeated}". Values must differ.`);
  const initial = node.props["defaultValue"];
  if (initial !== undefined && !values.includes(String(initial))) {
    add("error", "default-value", node, `The defaultValue "${initial}" of "${node.id}" matches none of its ${child} values (${values.join(", ")}).`);
  }
}

function findInteractive(card: UiNode): UiNode | undefined {
  let found: UiNode | undefined;
  for (const child of [...card.children, ...Object.values(card.slots).flat()]) {
    walk(child, (node) => {
      if (!found && INTERACTIVE.has(node.component)) found = node;
    });
  }
  return found;
}

function ancestors(target: UiNode, root: UiNode): UiNode[] {
  const path: UiNode[] = [];
  const search = (node: UiNode): boolean => {
    if (node === target) return true;
    path.push(node);
    for (const child of [...node.children, ...Object.values(node.slots).flat()]) if (search(child)) return true;
    path.pop();
    return false;
  };
  search(root);
  return path;
}

function onInverse(node: UiNode, root: UiNode): boolean {
  return ancestors(node, root).some((a) => a.component === "Box" && a.props["surface"] === "inverse");
}
