import type { WireNode, WireScreen } from "../src/wire.ts";

type Short = Partial<Omit<WireNode, "props">> & Pick<WireNode, "id" | "component"> & { props?: Record<string, string> };

/** Writes wire nodes the short way: props as an object, nulls by default. */
export function wire(nodes: Short[], title = "Test screen"): WireScreen {
  return {
    title,
    nodes: nodes.map((n, i) => ({
      id: n.id,
      parent: n.parent === undefined ? (i === 0 ? null : (nodes[0]?.id ?? null)) : n.parent,
      slot: n.slot ?? null,
      component: n.component,
      text: n.text ?? null,
      props: Object.entries(n.props ?? {}).map(([name, value]) => ({ name, value })),
    })),
  };
}

/** A sign-up screen that follows every rule. */
export const signUp = wire([
  { id: "page", component: "Container", props: { size: "prose" } },
  { id: "main", component: "Stack", parent: "page", props: { as: "main", gap: "6" } },
  { id: "title", component: "Heading", parent: "main", text: "Create your account", props: { level: "1" } },
  { id: "intro", component: "Text", parent: "main", text: "It takes a minute.", props: { tone: "secondary" } },
  { id: "email", component: "TextField", parent: "main", props: { label: "Email", type: "email", required: "true" } },
  { id: "plan", component: "RadioGroup", parent: "main", props: { label: "Plan", defaultValue: "free" } },
  { id: "plan-free", component: "Radio", parent: "plan", text: "Free", props: { value: "free" } },
  { id: "plan-pro", component: "Radio", parent: "plan", text: "Pro", props: { value: "pro" } },
  { id: "country", component: "Select", parent: "main", props: { label: "Country" } },
  { id: "br", component: "Option", parent: "country", text: "Brazil", props: { value: "br" } },
  { id: "pt", component: "Option", parent: "country", text: "Portugal", props: { value: "pt" } },
  { id: "terms", component: "Checkbox", parent: "main", text: "I accept the terms" },
  { id: "help", component: "Card", parent: "main", props: { title: "Need help?", headingLevel: "2" } },
  { id: "help-text", component: "Text", parent: "help", text: "Our team answers in a day." },
  { id: "help-link", component: "ButtonLink", parent: "help", slot: "actions", text: "Talk to us", props: { href: "/contact", variant: "secondary" } },
  { id: "actions", component: "Stack", parent: "main", props: { direction: "row", gap: "2" } },
  { id: "create", component: "Button", parent: "actions", text: "Create account", props: { type: "submit" } },
  { id: "cancel", component: "Button", parent: "actions", text: "Cancel", props: { variant: "ghost" } },
]);
