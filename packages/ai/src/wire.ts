import { z } from "zod";
import { componentNames } from "./manifest.ts";

/**
 * The wire format: what a model writes. A screen is a flat list of nodes that
 * point to their parent, not a nested tree, because structured outputs reject
 * recursive schemas. Props are name/value pairs of strings, so one small
 * schema covers every component; the validator checks each prop against the
 * manifest and converts the value to its type. See ADR 0009.
 *
 * Every field is required (nullable where it may be empty) and no string or
 * number constraint is used: structured outputs limit optional and union
 * fields and ignore length and range keywords. The validator enforces them.
 */

export const WireProp = z
  .strictObject({
    name: z.string().describe("A prop name from the catalog."),
    value: z.string().describe('The value as text: "primary", "4", "true".'),
  })
  .describe("One prop of a node.");

export const WireNode = z
  .strictObject({
    id: z.string().describe("Unique, short and readable, such as save-button."),
    parent: z.string().nullable().describe("The id of the parent node. null only for the single root."),
    slot: z.string().nullable().describe("A named slot of the parent, such as actions on a Card. null for regular children."),
    component: z.enum(componentNames).describe("A component from the catalog."),
    text: z.string().nullable().describe("Text content, such as a button label. null for components without text."),
    props: z.array(WireProp).describe("Props for this node. Leave out the ones that keep their default."),
  })
  .describe("One component on the screen. Children appear in the order of the list.");

export const WireScreen = z
  .strictObject({
    title: z.string().describe("A short name for the screen."),
    nodes: z.array(WireNode).describe("Every node of the screen, parents before their children."),
  })
  .describe("A screen built only from LIMIA components.");

export type WireProp = z.infer<typeof WireProp>;
export type WireNode = z.infer<typeof WireNode>;
export type WireScreen = z.infer<typeof WireScreen>;

/** The JSON Schema of the wire format, for structured outputs and the MCP server. */
export function wireJsonSchema(): Record<string, unknown> {
  return z.toJSONSchema(WireScreen) as Record<string, unknown>;
}
