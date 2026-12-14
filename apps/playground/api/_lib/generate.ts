import type Anthropic from "@anthropic-ai/sdk";
import { describeCatalog, type Issue, validate, wireJsonSchema } from "@limia/ai";
import { type Budget, costOf, maxCostOf } from "./budget.js";
import type { GenerateEvent, GenerateRequest } from "./events.js";

export const MODEL = "claude-opus-5-5";
const MAX_TOKENS = 16000;
/** The first answer plus two fixes. */
const MAX_ATTEMPTS = 3;
/** A generous estimate of the input of the longest conversation, for the reservation. */
const MAX_INPUT_TOKENS = 30000;

const SYSTEM = `You design screens with LIMIA, an accessible design system. You build every screen only from the components in the catalog below, and you write it as a flat list of nodes: each node names its parent by id, and exactly one node, the root, has parent null. Children appear in the order of the list.

Write the screen's text in the language of the request, as real product copy: specific labels, buttons that start with a verb, no lorem ipsum. Follow the rules in each component's description. Give each node a short, readable id.

Props are text: write numbers and booleans as "4" or "true". Leave out props that keep their default.

# Catalog

${describeCatalog()}`;

export interface GenerateDeps {
  client: Anthropic;
  budget: Budget;
  signal?: AbortSignal;
}

/** Asks the model for a screen, checks it, and asks again with the errors until it passes. */
export async function generate(request: GenerateRequest, deps: GenerateDeps, emit: (event: GenerateEvent) => void): Promise<void> {
  const ask = request.base
    ? `This is the current screen:\n\n${JSON.stringify(request.base)}\n\nChange it as follows, and return the whole screen: ${request.prompt}`
    : request.prompt;
  const messages: Anthropic.Beta.BetaMessageParam[] = [{ role: "user", content: ask }];
  let errors: Issue[] = [];

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt += 1) {
    const reserved = maxCostOf(MAX_INPUT_TOKENS, MAX_TOKENS);
    if (!(await deps.budget.reserve(reserved))) {
      emit({ type: "error", code: "budget", message: "The playground reached today's spending limit. Try again tomorrow." });
      return;
    }

    let message: Anthropic.Beta.BetaMessage;
    try {
      if (attempt === 1) emit({ type: "status", stage: "planning", message: "Planning the screen" });
      const stream = deps.client.beta.messages.stream(
        {
          model: MODEL,
          max_tokens: MAX_TOKENS,
          // If a safety classifier declines, the API retries on another model in the same call.
          betas: ["server-side-fallback-2026-07-01"],
          fallbacks: "default",
          output_config: { effort: "medium", format: { type: "json_schema", schema: wireJsonSchema() } },
          system: [{ type: "text", text: SYSTEM, cache_control: { type: "ephemeral" } }],
          messages,
        },
        deps.signal ? { signal: deps.signal } : {},
      );
      let writing = false;
      stream.on("streamEvent", (event) => {
        if (!writing && event.type === "content_block_start" && event.content_block.type === "text") {
          writing = true;
          emit({ type: "status", stage: "writing", message: attempt === 1 ? "Writing the screen" : "Writing the fixed screen" });
        }
      });
      message = await stream.finalMessage();
    } catch (error) {
      await deps.budget.settle(reserved, 0).catch(() => undefined);
      throw error;
    }
    // The usage of a streamed message covers the whole call, fallbacks included.
    await deps.budget.settle(reserved, costOf(message.model, message.usage));

    if (message.stop_reason === "refusal") {
      emit({ type: "error", code: "refusal", message: "The model declined this request. Describe the screen differently." });
      return;
    }
    if (message.stop_reason === "max_tokens") {
      emit({ type: "error", code: "too-long", message: "The screen was too large to finish. Ask for a smaller screen, or split it." });
      return;
    }

    emit({ type: "status", stage: "checking", message: "Checking the screen against the design system" });
    const text = message.content.findLast((block) => block.type === "text")?.text ?? "";
    let answer: unknown;
    try {
      answer = JSON.parse(text);
    } catch {
      answer = null;
    }
    const result = validate(answer);
    if (result.ok) {
      emit({ type: "result", screen: answer as never, warnings: result.warnings, attempts: attempt });
      return;
    }

    errors = result.errors;
    if (attempt === MAX_ATTEMPTS) break;
    emit({ type: "status", stage: "fixing", message: explain(errors) });
    // Thinking blocks go back unchanged, as the API requires.
    messages.push({ role: "assistant", content: message.content as Anthropic.Beta.BetaContentBlockParam[] });
    messages.push({
      role: "user",
      content: `The screen breaks ${errors.length === 1 ? "one rule" : `${errors.length} rules`} of the design system:\n\n${errors
        .map((e) => `- ${e.message}`)
        .join("\n")}\n\nReturn the whole screen again with these fixed.`,
    });
  }

  emit({ type: "invalid", errors, attempts: MAX_ATTEMPTS });
}

/** Says what went wrong in plain words, for the status line and the screen reader. */
function explain(errors: Issue[]): string {
  const rule = errors[0]?.rule ?? "";
  const what =
    rule === "wire-format"
      ? "The answer was not in the screen format"
      : rule.includes("prop") || rule === "invalid-value"
        ? "The model used a prop or a value that does not exist"
        : rule.includes("heading") || rule === "one-h1"
          ? "The headings were out of order"
          : rule === "one-primary"
            ? "The screen had more than one primary action"
            : "The screen broke a design system rule";
  const more = errors.length > 1 ? ` (and ${errors.length - 1} more)` : "";
  return `${what}${more}. We asked for a new version.`;
}
