import {
  Alert,
  Badge,
  Box,
  Button,
  ButtonLink,
  Card,
  Checkbox,
  Container,
  EmptyState,
  Fieldset,
  Grid,
  Heading,
  Link,
  Radio,
  RadioGroup,
  Select,
  Skeleton,
  Spinner,
  Stack,
  Switch,
  TabItem,
  Tabs,
  Text,
  Textarea,
  TextField,
} from "@limia-ds/react";
import { type ComponentType, createElement, type ReactElement, type ReactNode } from "react";
import type { ComponentName } from "./manifest.ts";
import type { UiNode, UiScreen } from "./tree.ts";

export interface RenderOptions {
  /** Called with the node id when a generated Button is pressed. */
  onAction?: (nodeId: string) => void;
  /**
   * Puts the node id on each component's element, as data-lm-node, so a tool
   * can point at the rendered screen (the playground outlines the selected
   * node). Form fields carry it on their input, select or textarea.
   */
  annotate?: boolean;
}

/** The attribute annotate adds. */
export const NODE_ATTRIBUTE = "data-lm-node";

// The validator has already checked every prop against the manifest, so the
// props are passed through as they are. The cast is the one place the
// renderer trusts the validator instead of the type system.
type Any = ComponentType<Record<string, unknown>>;
const components = {
  Alert,
  Badge,
  Box,
  Button,
  ButtonLink,
  Card,
  Checkbox,
  Container,
  EmptyState,
  Fieldset,
  Grid,
  Heading,
  Link,
  Radio,
  RadioGroup,
  Select,
  Skeleton,
  Spinner,
  Stack,
  Switch,
  Tabs,
  Text,
  Textarea,
  TextField,
} as unknown as Record<Exclude<ComponentName, "Option" | "TabItem">, Any>;

/**
 * Renders a validated screen with the real LIMIA components. Only pass a
 * screen that came out of validate(): the renderer does not check props.
 */
export function renderScreen(screen: UiScreen, options: RenderOptions = {}): ReactElement {
  return renderNode(screen.root, options) as ReactElement;
}

function renderNode(node: UiNode, options: RenderOptions): ReactNode {
  const children = node.children.map((child) => renderNode(child, options));
  const slot = (name: string) => {
    const nodes = node.slots[name];
    if (!nodes?.length) return undefined;
    const rendered = nodes.map((child) => renderNode(child, options));
    return rendered.length === 1 ? rendered[0] : createElement(Stack, { direction: "row", gap: 2, wrap: true }, ...rendered);
  };
  // The key and, with annotate, the node id on the element.
  const key = node.id;
  const base = options.annotate ? { key, [NODE_ATTRIBUTE]: node.id } : { key };

  switch (node.component) {
    case "Option":
      return createElement("option", { ...base, value: node.props["value"] }, node.text);
    case "Tabs":
      return createElement(
        Tabs as unknown as Any,
        { ...base, "aria-label": node.props["label"] },
        node.children.map((item) =>
          createElement(TabItem as unknown as Any, { key: item.id, title: item.props["title"] }, ...item.children.map((c) => renderNode(c, options))),
        ),
      );
    case "Button":
      return createElement(
        components.Button,
        { ...base, type: "button", ...node.props, ...(options.onAction ? { onClick: () => options.onAction?.(node.id) } : {}) },
        node.text,
      );
    case "Card":
      return createElement(components.Card, { ...base, ...node.props, actions: slot("actions") }, ...children);
    case "EmptyState":
    case "Alert":
      return createElement(components[node.component], { ...base, ...node.props, action: slot("action") }, node.text);
    case "Select":
    case "RadioGroup":
      return createElement(components[node.component], { ...base, name: node.id, ...node.props }, ...children);
    case "TextField":
    case "Textarea":
    case "Checkbox":
    case "Switch":
      return createElement(components[node.component], { ...base, name: node.id, ...node.props }, node.text);
    case "TabItem":
      // Rendered by its Tabs; the validator keeps it from appearing elsewhere.
      return null;
    default:
      return createElement(components[node.component], { ...base, ...node.props }, node.text ?? undefined, ...children);
  }
}
