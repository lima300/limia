import type Anthropic from "@anthropic-ai/sdk";

/** A model answer as the SDK returns it: a thinking block, then the JSON text. */
export function answer(body: unknown, stop: string = "end_turn", usage = { input_tokens: 10_000, output_tokens: 2_000 }) {
  return {
    model: "claude-opus-5-5",
    stop_reason: stop,
    usage,
    content: [
      { type: "thinking", thinking: "", signature: "sig" },
      { type: "text", text: typeof body === "string" ? body : JSON.stringify(body) },
    ],
  };
}

export type Answer = ReturnType<typeof answer>;

/** A stand-in for the SDK client: returns the given answers in order and records each request. */
export function fakeClient(answers: Answer[] | ((request: { messages: unknown[] }) => Answer)) {
  const requests: { messages: unknown[]; params: Record<string, unknown> }[] = [];
  const client = {
    beta: {
      messages: {
        stream(params: { messages: unknown[] } & Record<string, unknown>) {
          requests.push({ messages: structuredClone(params.messages), params });
          const next = typeof answers === "function" ? answers(params) : answers.shift();
          if (!next) throw new Error("no more answers");
          const listeners: ((event: unknown) => void)[] = [];
          return {
            on(_name: string, listener: (event: unknown) => void) {
              listeners.push(listener);
            },
            async finalMessage() {
              for (const l of listeners) l({ type: "content_block_start", content_block: { type: "text" } });
              return next;
            },
          };
        },
      },
    },
  } as unknown as Anthropic;
  return { client, requests };
}
