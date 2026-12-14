import { describe, expect, it } from "vitest";
import { componentNames, manifest } from "../src/manifest.ts";
import { wireJsonSchema } from "../src/wire.ts";

type Schema = Record<string, unknown>;

function* objects(schema: unknown): Generator<Schema> {
  if (Array.isArray(schema)) for (const item of schema) yield* objects(item);
  else if (schema && typeof schema === "object") {
    yield schema as Schema;
    for (const value of Object.values(schema)) yield* objects(value);
  }
}

// Structured outputs accept a subset of JSON Schema. These limits come from
// the Claude API documentation; a schema past them fails at request time.
describe("wire schema fits structured outputs", () => {
  const schema = wireJsonSchema();
  const all = [...objects(schema)];

  it("is not recursive and uses no $ref", () => {
    expect(JSON.stringify(schema)).not.toContain("$ref");
  });

  it("closes every object", () => {
    for (const node of all.filter((n) => n["type"] === "object")) expect(node["additionalProperties"]).toBe(false);
  });

  it("uses no unsupported keywords", () => {
    const unsupported = ["oneOf", "minLength", "maxLength", "minimum", "maximum", "exclusiveMinimum", "exclusiveMaximum", "multipleOf", "minItems", "maxItems", "pattern"];
    for (const node of all) for (const key of unsupported) expect(node, key).not.toHaveProperty(key);
  });

  it("stays within the optional and union field limits", () => {
    let optional = 0;
    let unions = 0;
    for (const node of all) {
      if (node["type"] === "object") {
        const props = Object.keys((node["properties"] as Schema | undefined) ?? {});
        const required = (node["required"] as string[] | undefined) ?? [];
        optional += props.filter((p) => !required.includes(p)).length;
      }
      if ("anyOf" in node || Array.isArray(node["type"])) unions += 1;
    }
    expect(optional).toBeLessThanOrEqual(24);
    expect(unions).toBeLessThanOrEqual(16);
  });

  it("lists every component of the catalog", () => {
    expect(JSON.stringify(schema)).toContain(JSON.stringify(componentNames));
    expect(componentNames).toEqual(Object.keys(manifest));
  });
});
