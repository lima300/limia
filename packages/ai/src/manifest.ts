/**
 * The catalog of what a generated screen may use: the LIMIA components, their
 * props and the values each prop accepts. It is plain data, so the same source
 * feeds the wire schema, the prompt, the validator, the renderer and the JSX
 * export. A prop that is not listed here cannot be generated, which is how
 * generated screens stay inside the design system: there is no style, class
 * or color prop to reach for.
 */

const SPACE = [0, 0.5, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24, 32] as const;
const SIZE = ["sm", "md", "lg"] as const;

export type PropSpec =
  | { type: "enum"; values: readonly (string | number)[]; description: string; required?: boolean }
  | { type: "string"; description: string; required?: boolean }
  | { type: "boolean"; description: string; required?: boolean }
  | { type: "url"; description: string; required?: boolean };

export interface SlotSpec {
  description: string;
  allowed: readonly string[];
  max: number;
}

export interface ComponentSpec {
  description: string;
  props: Record<string, PropSpec>;
  /** Text content: the label of a button, the words of a heading. */
  text: "none" | "optional" | "required";
  /** Components allowed as children: any catalog component, a list, or none. */
  children: "any" | "none" | readonly string[];
  /** When set, the node must sit directly inside one of these components. */
  parents?: readonly string[];
  /** Named places for other nodes, such as the actions of a card. */
  slots?: Record<string, SlotSpec>;
}

const fieldProps = {
  label: { type: "string", required: true, description: "Visible label. Never replaced by the placeholder." },
  description: { type: "string", description: "Help text under the label." },
  error: { type: "string", description: "Error message. Only for screens that show a validation state." },
  optional: { type: "boolean", description: "Marks the field as optional. Prefer this over marking required ones." },
  required: { type: "boolean", description: "The field must be filled." },
  disabled: { type: "boolean", description: "The field cannot be changed." },
} satisfies Record<string, PropSpec>;

const actions = ["Button", "ButtonLink", "Link"] as const;

export const manifest = {
  Stack: {
    description: "Places children in a column or a row with a gap from the space scale. The main layout tool.",
    props: {
      direction: { type: "enum", values: ["column", "row"], description: "Default column." },
      gap: { type: "enum", values: SPACE, description: "Space between children, in steps of the space scale (4 = 16px)." },
      align: { type: "enum", values: ["start", "center", "end", "stretch", "baseline"], description: "Cross-axis alignment." },
      justify: { type: "enum", values: ["start", "center", "end", "space-between"], description: "Main-axis distribution." },
      wrap: { type: "boolean", description: "Rows wrap onto new lines on narrow screens." },
      as: { type: "enum", values: ["div", "section", "header", "footer", "main", "aside", "article"], description: "HTML element. Use main once per screen." },
    },
    text: "none",
    children: "any",
  },
  Grid: {
    description: "A responsive grid. Prefer minItemWidth, which fits as many columns as there is room for.",
    props: {
      columns: { type: "enum", values: [1, 2, 3, 4, 5, 6], description: "A fixed number of columns." },
      minItemWidth: { type: "enum", values: ["12rem", "16rem", "20rem", "24rem"], description: "The narrowest a column may get." },
      gap: { type: "enum", values: SPACE, description: "Space between items." },
    },
    text: "none",
    children: "any",
  },
  Box: {
    description: "A surface with padding, background, radius, border and elevation, all from tokens.",
    props: {
      padding: { type: "enum", values: SPACE, description: "Padding on all sides." },
      paddingInline: { type: "enum", values: SPACE, description: "Left and right padding." },
      paddingBlock: { type: "enum", values: SPACE, description: "Top and bottom padding." },
      surface: { type: "enum", values: ["page", "default", "raised", "sunken", "inverse"], description: "Background. inverse is a band in the opposite mode (dark on a light page, light on a dark page) for expressive moments; everything inside it adapts." },
      radius: { type: "enum", values: ["none", "sm", "md", "lg", "xl"], description: "Corner radius." },
      border: { type: "boolean", description: "A subtle border." },
      elevation: { type: "enum", values: [1, 2, 3], description: "Shadow depth." },
    },
    text: "none",
    children: "any",
  },
  Container: {
    description: "Centers content with a maximum width. Usually the root of a page.",
    props: {
      size: { type: "enum", values: ["prose", "content", "wide"], description: "prose for reading, content for most screens, wide for dashboards." },
    },
    text: "none",
    children: "any",
  },
  Heading: {
    description: "A heading. level is its place in the outline; size is how big it looks. One level 1 per screen; never skip levels going down.",
    props: {
      level: { type: "enum", values: [1, 2, 3, 4, 5, 6], required: true, description: "Outline level, h1 to h6." },
      size: {
        type: "enum",
        values: ["sm", "md", "lg", "xl", "display-md", "display-lg", "display-xl"],
        description: "Defaults from the level. display sizes use the expressive face: at most one per screen.",
      },
    },
    text: "required",
    children: "none",
  },
  Text: {
    description: "Body text.",
    props: {
      size: { type: "enum", values: ["lg", "md", "sm", "caption"], description: "md is the default; caption for metadata." },
      tone: { type: "enum", values: ["primary", "secondary"], description: "secondary for supporting text." },
      as: { type: "enum", values: ["p", "span", "div"], description: "Default p." },
      measure: { type: "boolean", description: "Keeps lines to about 66 characters, for long reading." },
    },
    text: "required",
    children: "none",
  },
  Button: {
    description: "An action on the current screen. The label starts with a verb. At most one primary per context (the screen, a card, a tab panel).",
    props: {
      variant: { type: "enum", values: ["primary", "secondary", "ghost", "danger", "accent"], description: "Default primary. accent only on an inverse surface." },
      size: { type: "enum", values: SIZE, description: "Default md." },
      type: { type: "enum", values: ["button", "submit", "reset"], description: "Default button." },
      fullWidth: { type: "boolean", description: "Takes the full width." },
      disabled: { type: "boolean", description: "Cannot be pressed." },
    },
    text: "required",
    children: "none",
  },
  ButtonLink: {
    description: "A link that looks like a button, for calls to action that go somewhere else.",
    props: {
      href: { type: "url", required: true, description: "Where it goes: a path, an anchor or an https URL." },
      variant: { type: "enum", values: ["primary", "secondary", "ghost", "danger", "accent"], description: "Default primary." },
      size: { type: "enum", values: SIZE, description: "Default md." },
      fullWidth: { type: "boolean", description: "Takes the full width." },
    },
    text: "required",
    children: "none",
  },
  Link: {
    description: "A text link. The text says where it goes; never 'click here'.",
    props: {
      href: { type: "url", required: true, description: "A path, an anchor or an https URL." },
      external: { type: "boolean", description: "Opens another site in a new tab and says so." },
    },
    text: "required",
    children: "none",
  },
  Badge: {
    description: "A short status label.",
    props: {
      tone: { type: "enum", values: ["neutral", "brand", "success", "warning", "danger", "info"], description: "Default neutral." },
      size: { type: "enum", values: ["sm", "md"], description: "Default md." },
    },
    text: "required",
    children: "none",
  },
  Alert: {
    description: "A message about the screen or a task, with an optional action.",
    props: {
      tone: { type: "enum", values: ["info", "success", "warning", "danger"], description: "Default info." },
      title: { type: "string", description: "A short summary in bold." },
      urgent: { type: "boolean", description: "Announced right away. Only for errors that block the task." },
    },
    text: "required",
    children: "none",
    slots: { action: { description: "One action next to the message.", allowed: actions, max: 1 } },
  },
  Card: {
    description: "A titled group of related content. With href, the whole card is a link and must hold no other interactive element.",
    props: {
      title: { type: "string", required: true, description: "The card heading." },
      headingLevel: { type: "enum", values: [2, 3, 4, 5, 6], description: "Outline level of the title. Default 3." },
      variant: { type: "enum", values: ["static", "interactive", "featured"], description: "Default static." },
      eyebrow: { type: "string", description: "A small label above the title." },
      description: { type: "string", description: "One or two sentences under the title." },
      meta: { type: "string", description: "Metadata such as a date or a duration." },
      href: { type: "url", description: "Makes the whole card a link." },
    },
    text: "none",
    children: "any",
    slots: { actions: { description: "Actions at the bottom of the card.", allowed: actions, max: 2 } },
  },
  EmptyState: {
    description: "Explains why there is nothing here yet and what to do next.",
    props: {
      title: { type: "string", required: true, description: "What is empty, in plain words." },
      headingLevel: { type: "enum", values: [2, 3, 4, 5, 6], description: "Outline level of the title. Default 2." },
      description: { type: "string", description: "What the person can do." },
    },
    text: "none",
    children: "none",
    slots: { action: { description: "The next step.", allowed: actions, max: 1 } },
  },
  TextField: {
    description: "A one-line text input with a label.",
    props: {
      ...fieldProps,
      type: { type: "enum", values: ["text", "email", "password", "search", "number", "tel", "url"], description: "Default text." },
      placeholder: { type: "string", description: "An example value. Never the only label." },
      defaultValue: { type: "string", description: "Initial value." },
      size: { type: "enum", values: SIZE, description: "Default md." },
      showCount: { type: "boolean", description: "Shows the character count." },
    },
    text: "none",
    children: "none",
  },
  Textarea: {
    description: "A multi-line text input with a label.",
    props: {
      ...fieldProps,
      placeholder: { type: "string", description: "An example value. Never the only label." },
      defaultValue: { type: "string", description: "Initial value." },
      rows: { type: "enum", values: [2, 3, 4, 6, 8], description: "Visible lines." },
      showCount: { type: "boolean", description: "Shows the character count." },
    },
    text: "none",
    children: "none",
  },
  Select: {
    description: "Picks one option from a list. Children are Option nodes.",
    props: {
      ...fieldProps,
      defaultValue: { type: "string", description: "The value of the option selected at first." },
      size: { type: "enum", values: SIZE, description: "Default md." },
    },
    text: "none",
    children: ["Option"],
  },
  Option: {
    description: "One choice of a Select. Its text is what the person reads.",
    props: { value: { type: "string", required: true, description: "The value sent with the form." } },
    text: "required",
    children: "none",
    parents: ["Select"],
  },
  Checkbox: {
    description: "An on/off choice that takes effect when the form is sent. The text is its label.",
    props: {
      description: { type: "string", description: "Help text under the label." },
      defaultChecked: { type: "boolean", description: "Checked at first." },
      required: { type: "boolean", description: "Must be checked." },
      disabled: { type: "boolean", description: "Cannot be changed." },
      error: { type: "string", description: "Error message." },
    },
    text: "required",
    children: "none",
  },
  Switch: {
    description: "An on/off setting that takes effect right away. The text is its label.",
    props: {
      description: { type: "string", description: "Help text under the label." },
      defaultChecked: { type: "boolean", description: "On at first." },
      disabled: { type: "boolean", description: "Cannot be changed." },
    },
    text: "required",
    children: "none",
  },
  RadioGroup: {
    description: "One choice from two to five visible options. Children are Radio nodes.",
    props: {
      ...fieldProps,
      defaultValue: { type: "string", description: "The value of the radio selected at first." },
      orientation: { type: "enum", values: ["vertical", "horizontal"], description: "Default vertical." },
    },
    text: "none",
    children: ["Radio"],
  },
  Radio: {
    description: "One option of a RadioGroup. The text is its label.",
    props: {
      value: { type: "string", required: true, description: "The value sent with the form." },
      description: { type: "string", description: "Help text under the label." },
    },
    text: "required",
    children: "none",
    parents: ["RadioGroup"],
  },
  Fieldset: {
    description: "Groups related fields under a legend: a form section such as 'Your details', or the options of one question. Its children are spaced already; no Stack needed.",
    props: {
      legend: { type: "string", required: true, description: "What the fields have in common." },
      description: { type: "string", description: "Help text under the legend." },
      optional: { type: "boolean", description: "The whole group is optional." },
      error: { type: "string", description: "Error message for the group." },
    },
    text: "none",
    children: "any",
  },
  Tabs: {
    description: "Switches between views of the same subject. Children are TabItem nodes.",
    props: { label: { type: "string", required: true, description: "What the tabs are about, for screen readers." } },
    text: "none",
    children: ["TabItem"],
  },
  TabItem: {
    description: "One tab and its panel. Children are the panel content.",
    props: { title: { type: "string", required: true, description: "The tab label." } },
    text: "none",
    children: "any",
    parents: ["Tabs"],
  },
  Spinner: {
    description: "Shows that something is loading, for waits under a few seconds.",
    props: {
      size: { type: "enum", values: SIZE, description: "Default md." },
      label: { type: "string", description: "What is loading. Default 'Loading'." },
    },
    text: "none",
    children: "none",
  },
  Skeleton: {
    description: "A placeholder in the shape of content that is loading.",
    props: {
      shape: { type: "enum", values: ["text", "rect", "circle"], description: "Default text." },
      lines: { type: "enum", values: [1, 2, 3, 4, 5, 6], description: "Lines of text placeholder." },
    },
    text: "none",
    children: "none",
  },
} as const satisfies Record<string, ComponentSpec>;

export type ComponentName = keyof typeof manifest;

export const componentNames = Object.keys(manifest) as [ComponentName, ...ComponentName[]];

export function specOf(name: ComponentName): ComponentSpec {
  return manifest[name];
}
