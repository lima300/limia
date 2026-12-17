import { describe, expect, it } from "vitest";
import { validate } from "../src/validate.ts";
import { signUp, wire } from "./helpers.ts";

function rules(input: unknown) {
  const result = validate(input);
  return result.ok ? [] : result.errors.map((e) => e.rule);
}

describe("validate", () => {
  it("turns the flat list into a tree with typed props", () => {
    const result = validate(signUp);
    if (!result.ok) throw new Error(JSON.stringify(result.errors, null, 2));
    expect(result.warnings).toEqual([]);
    const main = result.screen.root.children[0];
    expect(main?.props).toEqual({ as: "main", gap: 6 });
    expect(main?.children.map((c) => c.id)).toEqual(["title", "intro", "email", "plan", "country", "terms", "help", "actions"]);
    const help = main?.children.find((c) => c.id === "help");
    expect(help?.slots["actions"]?.map((c) => c.id)).toEqual(["help-link"]);
    expect(main?.children.find((c) => c.id === "email")?.props["required"]).toBe(true);
  });

  it("rejects input that is not the wire format", () => {
    expect(rules({ nodes: "nope" })).toEqual(["wire-format", "wire-format"]);
    expect(rules(wire([{ id: "a", component: "Stack" }]).nodes)).toEqual(["wire-format"]);
    const unknown = validate({ title: "T", nodes: [{ id: "grid", parent: null, slot: null, component: "DataTable", text: null, props: [] }] });
    expect(unknown.ok).toBe(false);
    if (!unknown.ok) {
      expect(unknown.errors[0]?.nodeId).toBe("grid");
      expect(unknown.errors[0]?.message).toContain('"DataTable", which is not a LIMIA component. Use one of: Stack, Grid');
    }
  });

  it("explains props that do not exist or have the wrong value", () => {
    const result = validate(
      wire([
        { id: "root", component: "Stack", props: { color: "red", gap: "7" } },
        { id: "go", component: "Button", text: "Save", props: { variant: "primary", disabled: "yes" } },
      ]),
    );
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.errors.map((e) => e.rule)).toEqual(["unknown-prop", "invalid-value", "invalid-value"]);
    expect(result.errors[0]?.message).toContain("Its props are direction, gap");
    expect(result.errors[1]?.message).toContain("Use one of: 0, 0.5, 1, 2");
    expect(result.errors[2]?.message).toContain('Use "true" or "false"');
  });

  it("requires required props and text", () => {
    expect(
      rules(
        wire([
          { id: "root", component: "Stack" },
          { id: "h", component: "Heading", text: "Hi" },
          { id: "b", component: "Button" },
          { id: "f", component: "TextField" },
        ]),
      ),
    ).toEqual(["missing-prop", "missing-text", "missing-prop"]);
  });

  it("refuses text where a component takes none, and says where the words go", () => {
    const result = validate(wire([{ id: "root", component: "Card", text: "Plans", props: { title: "Plans" } }]));
    expect(result.ok || result.errors[0]?.message).toContain('Put the words in its "title" prop');
  });

  it("checks the structure: one root, known parents, unique ids, no cycles", () => {
    expect(rules(wire([{ id: "a", component: "Stack" }, { id: "b", component: "Stack", parent: null }]))).toEqual(["single-root"]);
    expect(rules(wire([{ id: "a", component: "Stack" }, { id: "b", component: "Stack", parent: "x" }]))).toEqual(["unknown-parent"]);
    expect(rules(wire([{ id: "root", component: "Stack" }, { id: "a", component: "Stack" }, { id: "a", component: "Stack" }]))).toEqual(["duplicate-id"]);
    expect(
      rules(
        wire([
          { id: "root", component: "Stack" },
          { id: "b", component: "Stack", parent: "c" },
          { id: "c", component: "Stack", parent: "b" },
        ]),
      ),
    ).toEqual(["cycle"]);
  });

  it("checks what each component may contain", () => {
    expect(
      rules(
        wire([
          { id: "root", component: "Stack" },
          { id: "b", component: "Button", text: "Save" },
          { id: "inside", component: "Text", parent: "b", text: "No" },
          { id: "loose", component: "Option", text: "A", props: { value: "a" } },
          { id: "s", component: "Select", props: { label: "Pick" } },
          { id: "wrong", component: "Text", parent: "s", text: "No" },
        ]),
      ),
    ).toEqual(["no-children", "wrong-parent", "child-component"]);
  });

  it("checks slots", () => {
    const base = [
      { id: "root", component: "Stack" as const },
      { id: "card", component: "Card" as const, props: { title: "Plan" } },
    ];
    expect(rules(wire([...base, { id: "x", component: "Button", parent: "card", slot: "footer", text: "Save" }]))).toEqual(["unknown-slot"]);
    expect(rules(wire([...base, { id: "x", component: "Text", parent: "card", slot: "actions", text: "Hi" }]))).toEqual(["slot-component"]);
    expect(
      rules(
        wire([
          ...base,
          ...["a", "b", "c"].map((id) => ({ id, component: "Button" as const, parent: "card", slot: "actions", text: "Save", props: { variant: "ghost" } })),
        ]),
      ),
    ).toEqual(["slot-full"]);
  });

  it("rejects unsafe links", () => {
    expect(rules(wire([{ id: "root", component: "Link", text: "Home", props: { href: "javascript:alert(1)" } }]))).toEqual(["invalid-value"]);
  });
});

describe("design rules", () => {
  it("keeps headings in order, with one level 1", () => {
    expect(
      rules(
        wire([
          { id: "root", component: "Stack" },
          { id: "a", component: "Heading", text: "A", props: { level: "1" } },
          { id: "b", component: "Heading", text: "B", props: { level: "3" } },
          { id: "c", component: "Heading", text: "C", props: { level: "1" } },
        ]),
      ),
    ).toEqual(["heading-order", "one-h1"]);
  });

  it("counts card and empty state titles as headings", () => {
    expect(
      rules(
        wire([
          { id: "root", component: "Stack" },
          { id: "a", component: "Heading", text: "A", props: { level: "1" } },
          { id: "card", component: "Card", props: { title: "Plan" } },
        ]),
      ),
    ).toEqual(["heading-order"]);
  });

  it("allows one primary action per context", () => {
    const twoPrimaries = rules(
      wire([
        { id: "root", component: "Stack" },
        { id: "a", component: "Button", text: "Save" },
        { id: "b", component: "Button", text: "Publish", props: { variant: "primary" } },
      ]),
    );
    expect(twoPrimaries).toEqual(["one-primary"]);

    const onePerCard = validate(
      wire([
        { id: "root", component: "Stack" },
        { id: "h", component: "Heading", text: "Plans", props: { level: "2" } },
        { id: "a", component: "Card", props: { title: "Free" } },
        { id: "a-go", component: "Button", parent: "a", slot: "actions", text: "Start free" },
        { id: "b", component: "Card", props: { title: "Pro" } },
        { id: "b-go", component: "Button", parent: "b", slot: "actions", text: "Start trial" },
        { id: "save", component: "Button", text: "Save plan" },
      ]),
    );
    expect(onePerCard.ok).toBe(true);
  });

  it("uses the display face once", () => {
    expect(
      rules(
        wire([
          { id: "root", component: "Stack" },
          { id: "a", component: "Heading", text: "A", props: { level: "1", size: "display-lg" } },
          { id: "b", component: "Heading", text: "B", props: { level: "2", size: "display-md" } },
        ]),
      ),
    ).toEqual(["one-display"]);
  });

  it("keeps controls out of link cards", () => {
    expect(
      rules(
        wire([
          { id: "root", component: "Stack" },
          { id: "card", component: "Card", props: { title: "Lesson", headingLevel: "2", href: "/lesson" } },
          { id: "go", component: "Button", parent: "card", text: "Start" },
        ]),
      ),
    ).toEqual(["nested-interactive"]);
  });

  it("checks choices: count, unique values and the default", () => {
    expect(
      rules(
        wire([
          { id: "root", component: "Stack" },
          { id: "g", component: "RadioGroup", props: { label: "Size", defaultValue: "xl" } },
          { id: "s", component: "Radio", parent: "g", text: "Small", props: { value: "s" } },
          { id: "s2", component: "Radio", parent: "g", text: "Small again", props: { value: "s" } },
          { id: "t", component: "Tabs", props: { label: "Views" } },
          { id: "t1", component: "TabItem", parent: "t", props: { title: "One" } },
        ]),
      ),
    ).toEqual(["duplicate-value", "default-value", "min-children"]);
  });

  it("warns about vague labels without blocking the screen", () => {
    const result = validate(
      wire([
        { id: "root", component: "Stack" },
        { id: "ok", component: "Button", text: "OK" },
        { id: "more", component: "Link", text: "Click here", props: { href: "/docs" } },
      ]),
    );
    expect(result.ok).toBe(true);
    expect(result.warnings.map((w) => w.rule)).toEqual(["action-label", "link-text"]);
  });
});
