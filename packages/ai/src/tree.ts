import type { ComponentName } from "./manifest.ts";

/** A prop value after conversion: enums keep their type (4, not "4"). */
export type PropValue = string | number | boolean;

/** A node of a validated screen, ready to render. */
export interface UiNode {
  id: string;
  component: ComponentName;
  props: Record<string, PropValue>;
  text: string | null;
  children: UiNode[];
  slots: Record<string, UiNode[]>;
}

export interface UiScreen {
  title: string;
  root: UiNode;
}

/** Visits nodes in reading order: the node, its children, then its slots. */
export function walk(node: UiNode, visit: (node: UiNode, parent: UiNode | null) => void, parent: UiNode | null = null): void {
  visit(node, parent);
  for (const child of node.children) walk(child, visit, node);
  for (const slot of Object.values(node.slots)) for (const child of slot) walk(child, visit, node);
}
