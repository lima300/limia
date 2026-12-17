import type { z } from "zod";
import { type ComponentName, componentNames, type PropSpec, specOf } from "./manifest.ts";
import { checkRules } from "./rules.ts";
import type { PropValue, UiNode, UiScreen } from "./tree.ts";
import { type WireNode, WireScreen } from "./wire.ts";

export interface Issue {
  severity: "error" | "warning";
  /** A stable rule id, such as unknown-prop or heading-order. */
  rule: string;
  /** The node the issue is about, when there is one. */
  nodeId?: string;
  /** What is wrong and how to fix it, in words a model can act on. */
  message: string;
}

export type ValidationResult =
  | { ok: true; screen: UiScreen; warnings: Issue[] }
  | { ok: false; errors: Issue[]; warnings: Issue[] };

export const LIMITS = { nodes: 300, depth: 16, propChars: 300, textChars: 2000 } as const;

const URL_PATTERN = /^(https:\/\/|http:\/\/|mailto:|\/|#)\S*$/;

/**
 * Checks a screen a model wrote and turns it into a tree. Accepts any value,
 * so it also guards input that did not come through structured outputs (an
 * MCP client, a saved file). Errors make the screen unusable; warnings are
 * design advice that still renders.
 */
export function validate(input: unknown): ValidationResult {
  const parsed = WireScreen.safeParse(input);
  if (!parsed.success) return { ok: false, errors: parsed.error.issues.map((issue) => wireIssue(issue, input)), warnings: [] };

  const { title, nodes } = parsed.data;
  const errors: Issue[] = [];
  const error = (rule: string, message: string, nodeId?: string) =>
    errors.push(nodeId === undefined ? { severity: "error", rule, message } : { severity: "error", rule, nodeId, message });

  if (nodes.length === 0) error("empty-screen", "The screen has no nodes. Add a root node, usually a Container or a Stack.");
  if (nodes.length > LIMITS.nodes) error("too-many-nodes", `The screen has ${nodes.length} nodes; the limit is ${LIMITS.nodes}. Split it or simplify it.`);
  if (errors.length) return { ok: false, errors, warnings: [] };

  // Ids
  const byId = new Map<string, WireNode>();
  for (const node of nodes) {
    if (!node.id.trim()) error("missing-id", `A ${node.component} node has an empty id. Give every node a unique id.`);
    else if (byId.has(node.id)) error("duplicate-id", `The id "${node.id}" is used more than once. Ids must be unique.`, node.id);
    else byId.set(node.id, node);
  }

  // One root, and every parent exists
  const roots = nodes.filter((node) => node.parent === null);
  if (roots.length !== 1) {
    error(
      "single-root",
      roots.length === 0
        ? "No node has parent null. Exactly one node, the root, must have parent null."
        : `${roots.length} nodes have parent null (${roots.map((r) => `"${r.id}"`).join(", ")}). Keep one root and put the others inside it.`,
    );
  }
  for (const node of nodes) {
    if (node.parent === null) continue;
    if (node.parent === node.id) error("self-parent", `"${node.id}" is its own parent.`, node.id);
    else if (!byId.has(node.parent)) error("unknown-parent", `"${node.id}" points to parent "${node.parent}", which does not exist.`, node.id);
  }
  if (errors.length) return { ok: false, errors, warnings: [] };

  // Each node: props, text, where it sits
  const props = new Map<string, Record<string, PropValue>>();
  for (const node of nodes) {
    const spec = specOf(node.component);
    props.set(node.id, convertProps(node, spec.props, error));

    if (node.text !== null && node.text.length > LIMITS.textChars) error("text-too-long", `The text of "${node.id}" is longer than ${LIMITS.textChars} characters.`, node.id);
    if (spec.text === "none" && node.text !== null && node.text !== "") {
      error("no-text", `${node.component} "${node.id}" takes no text. ${textHint(node.component)}`, node.id);
    }
    if (spec.text === "required" && !node.text?.trim()) error("missing-text", `${node.component} "${node.id}" needs text.`, node.id);

    const parent = node.parent === null ? null : byId.get(node.parent);
    if (!parent) {
      if (node.slot !== null) error("root-slot", `The root "${node.id}" cannot be in a slot.`, node.id);
      if (spec.parents) error("wrong-parent", `${node.component} "${node.id}" must be inside ${spec.parents.join(" or ")}, so it cannot be the root.`, node.id);
      continue;
    }
    const parentSpec = specOf(parent.component);
    if (spec.parents && !(spec.parents as readonly string[]).includes(parent.component)) {
      error("wrong-parent", `${node.component} "${node.id}" must be directly inside ${spec.parents.join(" or ")}, not ${parent.component}.`, node.id);
    }
    if (node.slot !== null) {
      const slot = parentSpec.slots?.[node.slot];
      if (!slot) {
        const names = Object.keys(parentSpec.slots ?? {});
        error(
          "unknown-slot",
          `${parent.component} has no slot "${node.slot}"${names.length ? `; its slots are ${names.join(", ")}` : ""}. Set slot to null for a regular child.`,
          node.id,
        );
      } else if (!slot.allowed.includes(node.component)) {
        error("slot-component", `The ${node.slot} slot of ${parent.component} takes ${slot.allowed.join(", ")}, not ${node.component}.`, node.id);
      }
    } else if (parentSpec.children === "none") {
      const slots = Object.keys(parentSpec.slots ?? {});
      error(
        "no-children",
        `${parent.component} "${parent.id}" takes no children${slots.length ? ` (use its ${slots.join(" or ")} slot for actions)` : ""}. Move "${node.id}" next to it.`,
        node.id,
      );
    } else if (parentSpec.children !== "any" && !parentSpec.children.includes(node.component)) {
      error("child-component", `${parent.component} "${parent.id}" only takes ${parentSpec.children.join(", ")} children, not ${node.component}.`, node.id);
    }
  }

  // Slot sizes
  for (const parent of nodes) {
    for (const [name, slot] of Object.entries(specOf(parent.component).slots ?? {})) {
      const count = nodes.filter((n) => n.parent === parent.id && n.slot === name).length;
      if (count > slot.max) error("slot-full", `The ${name} slot of "${parent.id}" takes at most ${slot.max}; it has ${count}.`, parent.id);
    }
  }
  if (errors.length) return { ok: false, errors, warnings: [] };

  // Build the tree; anything not reached from the root sits in a cycle
  const childrenOf = new Map<string, WireNode[]>();
  for (const node of nodes) if (node.parent !== null) childrenOf.set(node.parent, [...(childrenOf.get(node.parent) ?? []), node]);
  const reached = new Set<string>();
  const build = (wire: WireNode, depth: number): UiNode => {
    reached.add(wire.id);
    if (depth > LIMITS.depth) error("too-deep", `"${wire.id}" is nested ${depth} levels deep; the limit is ${LIMITS.depth}. Flatten the layout.`, wire.id);
    const node: UiNode = {
      id: wire.id,
      component: wire.component,
      props: props.get(wire.id) ?? {},
      text: wire.text === "" ? null : wire.text,
      children: [],
      slots: {},
    };
    for (const child of childrenOf.get(wire.id) ?? []) {
      if (reached.has(child.id) || depth > LIMITS.depth) continue;
      const built = build(child, depth + 1);
      if (child.slot === null) node.children.push(built);
      else (node.slots[child.slot] ??= []).push(built);
    }
    return node;
  };
  const root = build(roots[0] as WireNode, 1);
  const lost = nodes.filter((node) => !reached.has(node.id));
  if (lost.length) {
    error("cycle", `${lost.map((n) => `"${n.id}"`).join(", ")} cannot be reached from the root: their parents form a cycle.`);
  }
  if (errors.length) return { ok: false, errors, warnings: [] };

  const screen: UiScreen = { title, root };
  const issues = checkRules(screen);
  const ruleErrors = issues.filter((issue) => issue.severity === "error");
  const warnings = issues.filter((issue) => issue.severity === "warning");
  return ruleErrors.length ? { ok: false, errors: ruleErrors, warnings } : { ok: true, screen, warnings };
}

function convertProps(node: WireNode, specs: Record<string, PropSpec>, error: (rule: string, message: string, nodeId?: string) => void) {
  const out: Record<string, PropValue> = {};
  const where = `${node.component} "${node.id}"`;
  for (const { name, value } of node.props) {
    const spec = specs[name];
    if (!spec) {
      const known = Object.keys(specs);
      error("unknown-prop", `${where} has no prop "${name}". ${known.length ? `Its props are ${known.join(", ")}.` : "It takes no props."}`, node.id);
      continue;
    }
    if (name in out) {
      error("duplicate-prop", `${where} sets "${name}" more than once.`, node.id);
      continue;
    }
    const converted = convert(value.trim(), spec);
    if (converted === undefined) error("invalid-value", `${where}: "${value}" is not a valid ${name}. ${expected(spec)}`, node.id);
    else if (typeof converted === "string" && converted.length > LIMITS.propChars) error("value-too-long", `${where}: ${name} is longer than ${LIMITS.propChars} characters.`, node.id);
    else out[name] = converted;
  }
  for (const [name, spec] of Object.entries(specs)) {
    if (spec.required && !node.props.some((p) => p.name === name)) error("missing-prop", `${where} needs the prop "${name}" (${spec.description})`, node.id);
  }
  return out;
}

function convert(value: string, spec: PropSpec): PropValue | undefined {
  switch (spec.type) {
    case "enum":
      return spec.values.find((v) => String(v) === value);
    case "boolean":
      return value === "true" ? true : value === "false" ? false : undefined;
    case "url":
      return URL_PATTERN.test(value) ? value : undefined;
    case "string":
      return value === "" ? undefined : value;
  }
}

function expected(spec: PropSpec): string {
  switch (spec.type) {
    case "enum":
      return `Use one of: ${spec.values.join(", ")}.`;
    case "boolean":
      return 'Use "true" or "false".';
    case "url":
      return "Use a path (/pricing), an anchor (#plans) or an https URL.";
    case "string":
      return "Use non-empty text, or leave the prop out.";
  }
}

function textHint(component: ComponentName): string {
  const spec = specOf(component);
  const label = Object.entries(spec.props).find(([, p]) => p.type === "string" && p.required)?.[0];
  if (label) return `Put the words in its "${label}" prop.`;
  if (spec.children !== "none") return "Add a Text or Heading child instead.";
  return "Remove the text.";
}

/**
 * A schema error in words a model can act on: it names the node by id when
 * there is one, and lists the components when the name is not one of them.
 */
function wireIssue(issue: z.core.$ZodIssue, input: unknown): Issue {
  const [field, index, key] = issue.path;
  const nodes = (input as { nodes?: unknown } | null)?.nodes;
  const node = field === "nodes" && typeof index === "number" && Array.isArray(nodes) ? (nodes[index] as Record<string, unknown> | undefined) : undefined;
  const id = typeof node?.["id"] === "string" && node["id"] ? node["id"] : undefined;
  const base = { severity: "error" as const, rule: "wire-format", ...(id ? { nodeId: id } : {}) };
  if (key === "component" && typeof node?.["component"] === "string") {
    return { ...base, message: `"${id ?? String(index)}" uses "${String(node["component"])}", which is not a LIMIA component. Use one of: ${componentNames.join(", ")}.` };
  }
  const where = id ? `"${id}"${issue.path.length > 2 ? `, ${issue.path.slice(2).map(String).join(".")}` : ""}` : issue.path.map(String).join(".");
  return { ...base, message: `${where ? `At ${where}: ` : ""}${issue.message}.` };
}
