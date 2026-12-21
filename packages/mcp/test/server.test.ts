import { fileURLToPath } from "node:url";
import { Client } from "@modelcontextprotocol/client";
import { StdioClientTransport } from "@modelcontextprotocol/client/stdio";
import { InMemoryTransport } from "@modelcontextprotocol/server";
import { componentNames } from "@limia-ds/ai";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createServer } from "../src/server.ts";

const textOf = (result: { content?: unknown }) =>
  (result.content as { type: string; text?: string }[]).map((c) => c.text ?? "").join("\n");

const VALID = {
  title: "Sign in",
  nodes: [
    { id: "root", parent: null, slot: null, component: "Container", text: null, props: [{ name: "size", value: "prose" }] },
    { id: "main", parent: "root", slot: null, component: "Stack", text: null, props: [{ name: "gap", value: "4" }] },
    { id: "title", parent: "main", slot: null, component: "Heading", text: "Sign in", props: [{ name: "level", value: "1" }] },
    { id: "email", parent: "main", slot: null, component: "TextField", text: null, props: [{ name: "label", value: "Email" }, { name: "type", value: "email" }] },
    { id: "submit", parent: "main", slot: null, component: "Button", text: "Sign in", props: [] },
  ],
};

describe("LIMIA MCP server", () => {
  const client = new Client({ name: "test", version: "0.0.0" });

  beforeAll(async () => {
    const [clientSide, serverSide] = InMemoryTransport.createLinkedPair();
    await createServer().connect(serverSide);
    await client.connect(clientSide);
  });
  afterAll(() => client.close());

  it("says how to use it, and lists its tools, resources and prompts", async () => {
    expect(client.getInstructions()).toContain("validate_screen");
    const tools = (await client.listTools()).tools.map((t) => t.name);
    expect(tools.sort()).toEqual(["get_component", "get_screen_format", "get_tokens", "list_components", "validate_screen"]);
    const resources = (await client.listResources()).resources.map((r) => r.uri);
    expect(resources.sort()).toEqual(["limia://catalog", "limia://screen-schema"]);
    expect((await client.listPrompts()).prompts.map((p) => p.name)).toEqual(["build_screen"]);
  });

  it("lists every component", async () => {
    const result = await client.callTool({ name: "list_components", arguments: {} });
    const { components } = result.structuredContent as { components: { name: string }[] };
    expect(components.map((c) => c.name)).toEqual(componentNames);
  });

  it("describes one component, and refuses one that does not exist", async () => {
    const button = await client.callTool({ name: "get_component", arguments: { name: "Button" } });
    expect(textOf(button)).toContain("## Button");
    expect(textOf(button)).toContain('"primary"');
    const unknown = await client.callTool({ name: "get_component", arguments: { name: "DataTable" } });
    expect(unknown.isError).toBe(true);
  });

  it("explains the format without pointing to a catalog it does not show", async () => {
    const result = textOf(await client.callTool({ name: "get_screen_format", arguments: {} }));
    expect(result).toContain("list_components, get_component");
    expect(result).not.toContain("catalog below");
    expect(result).toContain('"nodes"');
  });

  it("gives semantic colors with both modes, and no primitives", async () => {
    const result = await client.callTool({ name: "get_tokens", arguments: { group: "color" } });
    const { tokens } = result.structuredContent as { tokens: { name: string; value: string; dark?: string }[] };
    const page = tokens.find((t) => t.name === "--lm-color-bg-page");
    expect(page?.dark).toBeDefined();
    expect(page?.value).not.toBe(page?.dark);
    expect(tokens.some((t) => /--lm-color-(casca|lime|lioz)-/.test(t.name))).toBe(false);

    const space = await client.callTool({ name: "get_tokens", arguments: { group: "space" } });
    expect(textOf(space)).toContain("--lm-space-4: 1rem");
  });

  it("returns React code for a valid screen", async () => {
    const result = await client.callTool({ name: "validate_screen", arguments: { screen: VALID } });
    const out = result.structuredContent as { valid: boolean; jsx?: string };
    expect(out.valid).toBe(true);
    expect(out.jsx).toContain('from "@limia-ds/react"');
    expect(textOf(result)).toContain("```tsx");
  });

  it("returns fixable errors for an invalid screen", async () => {
    const screen = {
      ...VALID,
      nodes: [
        ...VALID.nodes.slice(0, 3),
        { id: "grid", parent: "main", slot: null, component: "DataTable", text: null, props: [] },
        { id: "submit", parent: "main", slot: null, component: "Button", text: "Sign in", props: [{ name: "variant", value: "red" }] },
      ],
    };
    const result = await client.callTool({ name: "validate_screen", arguments: { screen } });
    const out = result.structuredContent as { valid: boolean; errors: { nodeId?: string; message: string }[] };
    expect(out.valid).toBe(false);
    expect(out.errors[0]?.nodeId).toBe("grid");
    expect(out.errors[0]?.message).toContain("not a LIMIA component");
    expect(textOf(result)).toContain("call validate_screen again");

    // Once the shape is right, the validator checks every prop and rule.
    const fixed = { ...screen, nodes: screen.nodes.filter((n) => n.id !== "grid") };
    const second = await client.callTool({ name: "validate_screen", arguments: { screen: fixed } });
    const errors = (second.structuredContent as { errors: { nodeId?: string; message: string }[] }).errors;
    expect(errors.map((e) => e.nodeId)).toEqual(["submit"]);
    expect(errors[0]?.message).toContain('"red"');
  });

  it("serves the catalog and the schema as resources", async () => {
    const catalog = await client.readResource({ uri: "limia://catalog" });
    expect((catalog.contents[0] as { text: string }).text).toContain("## TextField");
    const schema = await client.readResource({ uri: "limia://screen-schema" });
    expect(JSON.parse((schema.contents[0] as { text: string }).text)).toHaveProperty("properties.nodes");
  });

  it("builds the prompt from the request", async () => {
    const prompt = await client.getPrompt({ name: "build_screen", arguments: { request: "a pricing page" } });
    expect(JSON.stringify(prompt.messages)).toContain("a pricing page");
  });
});

describe("the limia-mcp command", () => {
  it("answers over stdio", async () => {
    const client = new Client({ name: "test", version: "0.0.0" });
    const bin = fileURLToPath(new URL("../src/bin.ts", import.meta.url));
    await client.connect(new StdioClientTransport({ command: process.execPath, args: [bin], stderr: "pipe" }));
    try {
      const result = await client.callTool({ name: "validate_screen", arguments: { screen: VALID } });
      expect((result.structuredContent as { valid: boolean }).valid).toBe(true);
    } finally {
      await client.close();
    }
  }, 20000);
});
