import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { describeCatalog } from "../src/catalog.ts";
import { toJsx } from "../src/jsx.ts";
import { manifest } from "../src/manifest.ts";
import { renderScreen } from "../src/render.tsx";
import { validate } from "../src/validate.ts";
import { signUp, wire } from "./helpers.ts";

function screenOf(input: unknown) {
  const result = validate(input);
  if (!result.ok) throw new Error(JSON.stringify(result.errors, null, 2));
  return result.screen;
}

describe("renderScreen", () => {
  it("renders the screen with the LIMIA components", () => {
    const html = renderToStaticMarkup(renderScreen(screenOf(signUp)));
    expect(html).toContain("<main");
    expect(html).toMatch(/<h1[^>]*>Create your account<\/h1>/);
    expect(html).toMatch(/<h2[^>]*>Need help\?<\/h2>/);
    expect(html).toMatch(/<input[^>]*type="email"[^>]*name="email"|<input[^>]*name="email"[^>]*type="email"/);
    expect(html).toMatch(/<option value="br">Brazil<\/option>/);
    expect(html).toMatch(/<a[^>]*href="\/contact"[^>]*>.*Talk to us/);
    expect(html).toMatch(/<button[^>]*type="submit"[^>]*>.*Create account/);
    expect(html).toMatch(/<button[^>]*type="button"[^>]*>.*Cancel/);
    expect(html).not.toMatch(/style="[^"]*(#|rgb)/);
  });

  it("marks every node's element with its id when asked, and only then", () => {
    const screen = screenOf(signUp);
    const plain = renderToStaticMarkup(renderScreen(screen));
    expect(plain).not.toContain("data-lm-node");
    const html = renderToStaticMarkup(renderScreen(screen, { annotate: true }));
    const marked = [...html.matchAll(/data-lm-node="([^"]+)"/g)].map((m) => m[1]);
    // Every node is on the page once, fields on their input.
    for (const id of ["page", "main", "title", "email", "plan", "plan-free", "country", "br", "terms", "help", "help-link", "create"]) {
      expect(marked.filter((m) => m === id)).toHaveLength(1);
    }
    expect(html).toMatch(/<input[^>]*data-lm-node="email"/);
    expect(html).toMatch(/<fieldset[^>]*data-lm-node="plan"/);
  });

  it("renders tabs with their first panel", () => {
    const html = renderToStaticMarkup(
      renderScreen(
        screenOf(
          wire([
            { id: "tabs", component: "Tabs", props: { label: "Lesson" } },
            { id: "read", component: "TabItem", parent: "tabs", props: { title: "Read" } },
            { id: "read-text", component: "Text", parent: "read", text: "Focus must be visible." },
            { id: "try", component: "TabItem", parent: "tabs", props: { title: "Try it" } },
            { id: "try-text", component: "Text", parent: "try", text: "Press Tab." },
          ]),
        ),
      ),
    );
    expect(html).toContain('aria-label="Lesson"');
    expect(html).toMatch(/role="tab"[^>]*>.*Read/);
    expect(html).toContain("Focus must be visible.");
  });
});

describe("toJsx", () => {
  it("writes code that imports what it uses from @limia-ds/react", () => {
    const code = toJsx(screenOf(signUp), "SignUp");
    expect(code).toMatch(/^import \{ Button, ButtonLink, Card, Checkbox, Container, Heading, Radio, RadioGroup, Select, Stack, Text, TextField \} from "@limia-ds\/react";/);
    expect(code).toContain("export function SignUp() {");
    expect(code).toContain('<Heading level={1}>Create your account</Heading>');
    expect(code).toContain('<TextField name="email" label="Email" type="email" required />');
    expect(code).toContain('<option value="br">Brazil</option>');
    expect(code).toContain('<Card title="Need help?" headingLevel={2} actions={<ButtonLink href="/contact" variant="secondary">Talk to us</ButtonLink>}>');
    expect(code).toContain('<Button type="submit">Create account</Button>');
    expect(code).toContain('<Button type="button" variant="ghost">Cancel</Button>');
  });

  it("escapes text that JSX would read as code", () => {
    const code = toJsx(screenOf(wire([{ id: "root", component: "Text", text: "Use {braces} and <tags>" }])));
    expect(code).toContain('{"Use {braces} and <tags>"}');
  });
});

describe("describeCatalog", () => {
  it("describes every component with its props", () => {
    const text = describeCatalog();
    for (const name of Object.keys(manifest)) expect(text).toContain(`## ${name}\n`);
    expect(text).toContain('- level (required): "1" | "2" | "3" | "4" | "5" | "6".');
  });
});
