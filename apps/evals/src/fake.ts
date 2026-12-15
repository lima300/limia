import type Anthropic from "@anthropic-ai/sdk";

/**
 * A stand-in for the model, for `--fake`: it answers every prompt with the
 * same small valid screen, so the harness (rendering, axe, the report) can be
 * checked without a key and without cost.
 */
export function fakeAnswers(): Anthropic {
  const screen = {
    title: "Fake screen",
    nodes: [
      { id: "page", parent: null, slot: null, component: "Container", text: null, props: [{ name: "size", value: "prose" }] },
      { id: "main", parent: "page", slot: null, component: "Stack", text: null, props: [{ name: "as", value: "main" }, { name: "gap", value: "4" }] },
      { id: "title", parent: "main", slot: null, component: "Heading", text: "A fake screen", props: [{ name: "level", value: "1" }] },
      { id: "email", parent: "main", slot: null, component: "TextField", text: null, props: [{ name: "label", value: "Email" }, { name: "type", value: "email" }] },
      { id: "go", parent: "main", slot: null, component: "Button", text: "Continue", props: [{ name: "type", value: "submit" }] },
    ],
  };
  const message = {
    model: "fake",
    stop_reason: "end_turn",
    usage: { input_tokens: 0, output_tokens: 0 },
    content: [{ type: "text", text: JSON.stringify(screen) }],
  };
  return {
    beta: {
      messages: {
        stream() {
          return { on() {}, finalMessage: async () => message };
        },
      },
    },
  } as unknown as Anthropic;
}
