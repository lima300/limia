import { createRequire } from "node:module";
import { McpServer } from "@modelcontextprotocol/server";
import {
  componentNames, describeCatalog, describeComponent, LIMITS, manifest, SCREEN_RULES, toJsx, validate, wireJsonSchema,
} from "@limia-ds/ai";
import { z } from "zod";
import { TOKEN_GROUPS, tokensOf } from "./tokens.ts";

const { version } = createRequire(import.meta.url)("../package.json") as { version: string };

export const INSTRUCTIONS = `LIMIA is an accessible React design system (@limia-ds/react). This server lets you build screens with its components only, and checks them.

To build a screen: read get_screen_format once, look up the components you need with get_component, write the screen as a flat list of nodes, and call validate_screen. Fix every error it reports and call it again until the screen is valid; it then returns the screen as React code. For custom CSS around LIMIA, use the tokens from get_tokens, never raw colors or sizes.`;

/** The screen rules for an assistant that reads the catalog through tools, not below the rules. */
export const FORMAT_RULES = SCREEN_RULES.replace(
  "the components in the catalog below",
  "the components in the LIMIA catalog (list_components, get_component)",
);

// The same shape as the wire format, but loose: a wrong component name or an
// extra field reaches the validator, whose messages say how to fix it.
const ScreenInput = z.object({
  title: z.string().describe("A short name for the screen."),
  nodes: z
    .array(
      z.object({
        id: z.string().describe("Unique, short and readable, such as save-button."),
        parent: z.string().nullable().describe("The id of the parent node. null only for the single root."),
        slot: z.string().nullable().describe("A named slot of the parent, such as actions on a Card. null for regular children."),
        component: z.string().describe("A component name from list_components."),
        text: z.string().nullable().describe("Text content, such as a button label. null for components without text."),
        props: z.array(z.object({ name: z.string(), value: z.string() })).describe('Props as text: "primary", "4", "true".'),
      }),
    )
    .describe("Every node of the screen, parents before their children."),
});

const IssueOutput = z.object({
  severity: z.enum(["error", "warning"]),
  rule: z.string(),
  nodeId: z.string().optional(),
  message: z.string(),
});

const text = (value: string) => ({ content: [{ type: "text" as const, text: value }] });

/** A new server instance with every tool, resource and prompt registered. */
export function createServer(): McpServer {
  const server = new McpServer(
    { name: "limia", title: "LIMIA design system", version },
    { capabilities: { tools: {}, resources: {}, prompts: {} }, instructions: INSTRUCTIONS },
  );

  server.registerTool(
    "list_components",
    {
      title: "List LIMIA components",
      description: "Every component a LIMIA screen can use, with one line on what each is for. Call get_component for props and placement.",
      outputSchema: z.object({ components: z.array(z.object({ name: z.string(), description: z.string() })) }),
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    async () => {
      const components = componentNames.map((name) => ({ name, description: manifest[name].description }));
      return {
        ...text(components.map((c) => `- ${c.name}: ${c.description}`).join("\n")),
        structuredContent: { components },
      };
    },
  );

  server.registerTool(
    "get_component",
    {
      title: "Get a LIMIA component",
      description: "One component in detail: its props and the values allowed, whether it takes text, what it may contain, where it may go and its slots.",
      inputSchema: z.object({ name: z.enum(componentNames).describe("A name from list_components, such as Button.") }),
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    async ({ name }) => text(describeComponent(name)),
  );

  server.registerTool(
    "get_screen_format",
    {
      title: "How to write a LIMIA screen",
      description: "The rules and the JSON Schema for a screen: a flat list of nodes that name their parent. Read it once before writing a screen.",
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    async () =>
      text(
        [
          FORMAT_RULES,
          `Limits: at most ${LIMITS.nodes} nodes, ${LIMITS.depth} levels deep, ${LIMITS.textChars} characters of text per node.`,
          "The validator also checks the design rules: one level 1 heading and no skipped levels (Card titles count as h3, EmptyState titles as h2), one primary action per context, the display face once per screen, no controls inside a link card, and choices with unique values.",
          `JSON Schema:\n${JSON.stringify(wireJsonSchema(), null, 2)}`,
        ].join("\n\n"),
      ),
  );

  server.registerTool(
    "get_tokens",
    {
      title: "Get LIMIA design tokens",
      description: "The CSS custom properties for one group of tokens, for custom CSS next to LIMIA components. Colors are semantic roles with their light and dark values; use the variable, never the value, so themes keep working.",
      inputSchema: z.object({ group: z.enum(TOKEN_GROUPS).describe("Which tokens to list.") }),
      outputSchema: z.object({
        tokens: z.array(z.object({ name: z.string(), value: z.string(), dark: z.string().optional() })),
      }),
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    async ({ group }) => {
      const tokens = tokensOf(group);
      const lines = tokens.map((t) => `${t.name}: ${t.value}${t.dark ? ` (dark: ${t.dark})` : ""}`);
      return { ...text(lines.join("\n")), structuredContent: { tokens } };
    },
  );

  server.registerTool(
    "validate_screen",
    {
      title: "Validate a LIMIA screen",
      description: "Checks a screen against the catalog and the design and accessibility rules. Returns every error with what to change; fix them all and call it again. When the screen is valid, returns it as React code that imports @limia-ds/react.",
      inputSchema: z.object({ screen: ScreenInput }),
      outputSchema: z.object({
        valid: z.boolean(),
        errors: z.array(IssueOutput),
        warnings: z.array(IssueOutput),
        jsx: z.string().optional(),
      }),
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    async ({ screen }) => {
      const result = validate(screen);
      const line = (i: { rule: string; nodeId?: string; message: string }) => `- [${i.rule}]${i.nodeId ? ` ${i.nodeId}:` : ""} ${i.message}`;
      const warnings = result.warnings;
      const warningText = warnings.length ? `\n\nWarnings (worth fixing, not required):\n${warnings.map(line).join("\n")}` : "";
      if (!result.ok) {
        return {
          ...text(`The screen is not valid. Fix these ${result.errors.length} errors and call validate_screen again:\n${result.errors.map(line).join("\n")}${warningText}`),
          structuredContent: { valid: false, errors: result.errors, warnings },
        };
      }
      const jsx = toJsx(result.screen);
      return {
        ...text(`The screen is valid.${warningText}\n\n\`\`\`tsx\n${jsx}\`\`\``),
        structuredContent: { valid: true, errors: [], warnings, jsx },
      };
    },
  );

  server.registerResource(
    "catalog",
    "limia://catalog",
    { title: "LIMIA component catalog", description: "Every component with its props, text, children and slots.", mimeType: "text/markdown" },
    async (uri) => ({ contents: [{ uri: uri.href, mimeType: "text/markdown", text: `# LIMIA components\n\n${describeCatalog()}` }] }),
  );

  server.registerResource(
    "screen-schema",
    "limia://screen-schema",
    { title: "LIMIA screen JSON Schema", description: "The JSON Schema of a screen: a flat list of nodes.", mimeType: "application/schema+json" },
    async (uri) => ({ contents: [{ uri: uri.href, mimeType: "application/schema+json", text: JSON.stringify(wireJsonSchema(), null, 2) }] }),
  );

  server.registerPrompt(
    "build_screen",
    {
      title: "Build a screen with LIMIA",
      description: "Builds a screen from a description, with LIMIA components only, and checks it.",
      argsSchema: z.object({ request: z.string().describe("The screen to build, in your words.") }),
    },
    ({ request }) => ({
      messages: [
        {
          role: "user" as const,
          content: {
            type: "text" as const,
            text: `Build this screen with LIMIA: ${request}\n\nRead get_screen_format, look up each component you use with get_component, then write the screen and call validate_screen until it is valid. Reply with the React code it returns.`,
          },
        },
      ],
    }),
  );

  return server;
}
