import type { WireScreen } from "@limia-ds/ai";
import type { HistoryEntry } from "./history.ts";

type Props = Record<string, string>;
type Component = WireScreen["nodes"][number]["component"];

const n = (id: string, parent: string | null, component: Component, text: string | null = null, props: Props = {}, slot: string | null = null) => ({
  id,
  parent,
  slot,
  component,
  text,
  props: Object.entries(props).map(([name, value]) => ({ name, value })),
});

/**
 * A screen that touches most roles a theme sets: page and surfaces, text
 * tones, links, every button, fields, checked controls, badges, an alert and
 * an inverse band. It needs no model call, so the theme builder works at once.
 */
const SCREEN: WireScreen = {
  title: "Theme sample",
  nodes: [
    n("page", null, "Container", null, { size: "content" }),
    n("main", "page", "Stack", null, { as: "main", gap: "6" }),
    n("intro", "main", "Stack", null, { gap: "2" }),
    n("eyebrow", "intro", "Badge", "Theme sample", { tone: "brand" }),
    n("title", "intro", "Heading", "Plan your week of classes", { level: "1", size: "display-md" }),
    n("lede", "intro", "Text", "Pick the sessions that fit your schedule. You can change them until the day before.", { size: "lg", tone: "secondary" }),
    n("notice", "main", "Alert", "Evening classes moved to the second floor this month.", { title: "Room change" }),
    n("grid", "main", "Grid", null, { minItemWidth: "16rem", gap: "4" }),
    n("morning", "grid", "Card", null, { title: "Morning flow", eyebrow: "Mon, Wed, Fri", description: "Slow movement and breathing to start the day.", meta: "45 minutes", headingLevel: "2" }),
    n("morning-go", "morning", "Button", "Book morning flow", { variant: "primary" }, "actions"),
    n("strength", "grid", "Card", null, { title: "Strength", eyebrow: "Tue, Thu", description: "Holds and balance for a steadier practice.", meta: "60 minutes", headingLevel: "2", variant: "featured" }),
    n("strength-go", "strength", "Button", "Book strength", { variant: "secondary" }, "actions"),
    n("form", "main", "Fieldset", null, { legend: "Your details", description: "We only use these to confirm your bookings." }),
    n("name", "form", "TextField", null, { label: "Name", defaultValue: "Ana Souza" }),
    n("email", "form", "TextField", null, { label: "Email", type: "email", placeholder: "you@example.com" }),
    n("level", "form", "RadioGroup", null, { label: "Level", defaultValue: "some", orientation: "horizontal" }),
    n("level-new", "level", "Radio", "New to yoga", { value: "new" }),
    n("level-some", "level", "Radio", "Some practice", { value: "some" }),
    n("level-reg", "level", "Radio", "Regular", { value: "regular" }),
    n("remind", "form", "Switch", "Remind me the evening before", { defaultChecked: "true" }),
    n("terms", "form", "Checkbox", "I read the studio guidelines", { defaultChecked: "true" }),
    n("actions", "main", "Stack", null, { direction: "row", gap: "3", wrap: "true" }),
    n("save", "actions", "Button", "Save my week", { type: "submit" }),
    n("later", "actions", "Button", "Decide later", { variant: "ghost" }),
    n("status", "actions", "Badge", "2 classes picked", { tone: "success" }),
    n("band", "main", "Box", null, { surface: "inverse", padding: "6", radius: "lg" }),
    n("band-stack", "band", "Stack", null, { gap: "3", align: "start" }),
    n("band-title", "band-stack", "Heading", "Bring a friend for free", { level: "2" }),
    n("band-text", "band-stack", "Text", "Your first shared class costs nothing. The offer ends on Sunday."),
    n("band-go", "band-stack", "Button", "Invite a friend", { variant: "accent" }),
    n("help", "main", "Link", "Read the studio guidelines", { href: "/guidelines" }),
  ],
};

export const SAMPLE: HistoryEntry = { id: "sample", title: SCREEN.title, prompt: "A sample screen for themes", screen: SCREEN, at: 0 };
