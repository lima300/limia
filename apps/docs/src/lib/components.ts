// The component pages, built from three sources that already exist:
// - the stories (description, examples), in packages/react
// - the specification, in docs/07-components.md
// - keyboard and screen reader behavior, in packages/react/ACCESSIBILITY.md
import specMd from "../../../../docs/07-components.md?raw";
import a11yMd from "../../../../packages/react/ACCESSIBILITY.md?raw";
import { section } from "./markdown";
import { type StoryLike, type StoryModule, storyModules } from "./story-modules";
import { exportOrder } from "./story-order";

export interface StoryEntry {
  exportName: string;
  name: string;
}

export interface ComponentDoc {
  slug: string;
  name: string;
  group: string;
  description: string;
  file: string;
  stories: StoryEntry[];
  specHtml: string | null;
  a11yHtml: string | null;
  /** Hydrate the examples: only components whose examples need JavaScript. */
  interactive: boolean;
}

/** Display names and slugs that differ from the story title. */
const RENAME: Record<string, { name: string; slug: string }> = {
  "Layout/Primitives": { name: "Layout", slug: "layout" },
};

/** Section headings in docs/07-components.md. */
const SPEC: Record<string, string> = {
  Heading: "Heading and Text",
  Text: "Heading and Text",
  Button: "Button",
  ButtonLink: "Button",
  Link: "Link",
  IconButton: "IconButton",
  TextField: "TextField (and Field)",
  Textarea: "TextField (and Field)",
  Checkbox: "Checkbox, Radio and Switch",
  RadioGroup: "Checkbox, Radio and Switch",
  Switch: "Checkbox, Radio and Switch",
  Select: "Select",
  Combobox: "Combobox",
  Tabs: "Tabs",
  Menu: "Menu",
  Popover: "Popover",
  Toast: "Alert and Toast",
  Card: "Card",
  Alert: "Alert and Toast",
  Dialog: "Dialog and Drawer",
  CommandPalette: "Command palette",
  Tooltip: "Tooltip",
  EmptyState: "EmptyState, loading and error",
  "Skeleton and Spinner": "EmptyState, loading and error",
};

/** Section headings in packages/react/ACCESSIBILITY.md. */
const A11Y: Record<string, string> = {
  Heading: "Heading and Text",
  Text: "Heading and Text",
  Button: "Button",
  ButtonLink: "ButtonLink",
  IconButton: "IconButton",
  Link: "Link",
  TextField: "TextField, Textarea and Select",
  Textarea: "TextField, Textarea and Select",
  Select: "TextField, Textarea and Select",
  Checkbox: "Checkbox, RadioGroup, Switch and Fieldset",
  RadioGroup: "Checkbox, RadioGroup, Switch and Fieldset",
  Switch: "Checkbox, RadioGroup, Switch and Fieldset",
  Tabs: "Tabs (React Aria)",
  Tooltip: "Tooltip (React Aria)",
  Combobox: "Combobox (React Aria)",
  Menu: "Menu (React Aria)",
  Popover: "Popover (React Aria)",
  Toast: "Toast (React Aria)",
  Dialog: "Dialog",
  CommandPalette: "CommandPalette",
  Alert: "Alert",
  Badge: "Badge",
  Card: "Card",
  EmptyState: "EmptyState, Skeleton and Spinner",
  "Skeleton and Spinner": "EmptyState, Skeleton and Spinner",
  Layout: "Layout (Box, Stack, Grid, Container)",
};

/** Components whose examples need JavaScript (state, overlays, counters). The rest ship as HTML only. */
const INTERACTIVE = new Set(["Dialog", "Tabs", "Tooltip", "IconButton", "TextField", "Textarea", "Checkbox", "Combobox", "Menu", "Popover", "Toast"]);

/** Stories left out of the site: they open a modal on load, which would cover the page. */
const SKIP: Record<string, string[]> = {
  Dialog: ["Default", "Destructive"],
  CommandPalette: ["Default", "NoResults"],
  // Open on load: a modal popover would cover the page, and the toasts would stay in its corner.
  Menu: ["Open", "Selection"],
  Popover: ["Open", "Top"],
  Toast: ["Open"],
};

const GROUP_ORDER = ["Layout", "Typography", "Actions", "Forms", "Navigation", "Content", "Indicators", "Overlays", "Feedback", "States"];

function sentenceCase(exportName: string): string {
  const words = exportName.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

function slugify(name: string): string {
  return name.replace(/([a-z])([A-Z])/g, "$1-$2").replace(/\s+/g, "-").toLowerCase();
}

function isStory(value: unknown): value is StoryLike {
  return typeof value === "object" && value !== null;
}

function build(file: string, mod: StoryModule): ComponentDoc {
  const title = mod.default.title;
  const [group = "Other", rawName = title] = title.split("/");
  const { name, slug } = RENAME[title] ?? { name: rawName, slug: slugify(rawName) };
  const skip = SKIP[name] ?? [];
  const stories = exportOrder(file)
    .filter((key) => !skip.includes(key) && isStory(mod[key]))
    .map((exportName) => ({ exportName, name: (mod[exportName] as StoryLike).name ?? sentenceCase(exportName) }));
  const specHeading = SPEC[name];
  const a11yHeading = A11Y[name];
  return {
    slug,
    name,
    group,
    description: mod.default.parameters?.docs?.description?.component ?? "",
    file,
    stories,
    specHtml: specHeading ? section(specMd, specHeading, "docs/") : null,
    a11yHtml: a11yHeading ? section(a11yMd, a11yHeading, "packages/react/") : null,
    interactive: INTERACTIVE.has(name),
  };
}

export const components: ComponentDoc[] = Object.entries(storyModules)
  .map(([file, mod]) => build(file, mod))
  .sort((a, b) => GROUP_ORDER.indexOf(a.group) - GROUP_ORDER.indexOf(b.group) || a.name.localeCompare(b.name));

export const groups = GROUP_ORDER.map((group) => ({ group, items: components.filter((c) => c.group === group) })).filter(
  (g) => g.items.length > 0,
);
