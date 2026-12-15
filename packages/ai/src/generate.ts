import type Anthropic from "@anthropic-ai/sdk";
import { describeCatalog } from "./catalog.ts";
import { costOf, maxCostOf } from "./cost.ts";
import { type Issue, validate } from "./validate.ts";
import { type WireScreen, wireJsonSchema } from "./wire.ts";

/**
 * Asks Claude for a screen and checks it, sending the errors back until it
 * passes. The playground, the evals and the MCP server all call this, so what
 * the evals measure is what people get.
 *
 * The SDK is a peer: this module only uses its types, and the caller passes
 * a client.
 */

export const DEFAULT_MODEL = "claude-opus-5-5";
const MAX_TOKENS = 16000;
/** The first answer plus two fixes. */
export const MAX_ATTEMPTS = 3;
/** A generous estimate of the input of the longest conversation, for reservations. */
const MAX_INPUT_TOKENS = 30000;

export const SYSTEM_PROMPT = `You design screens with LIMIA, an accessible design system. You build every screen only from the components in the catalog below, and you write it as a flat list of nodes: each node names its parent by id, and exactly one node, the root, has parent null. Children appear in the order of the list.

Write the screen's text in the language of the request, as real product copy: specific labels, buttons that start with a verb, no lorem ipsum. Follow the rules in each component's description. Give each node a short, readable id.

Props are text: write numbers and booleans as "4" or "true". Leave out props that keep their default.

# Catalog

${describeCatalog()}`;

export type GenerateStage = "planning" | "writing" | "checking" | "fixing";
export type GenerateErrorCode = "budget" | "refusal" | "too-long";

/** Milestones worth announcing while a screen is made; not every token. */
export interface GenerateStatus {
  type: "status";
  stage: GenerateStage;
  message: string;
}

export type GenerateOutcome =
  | { type: "result"; screen: WireScreen; warnings: Issue[]; attempts: number; usd: number }
  | { type: "invalid"; errors: Issue[]; attempts: number; usd: number }
  | { type: "error"; code: GenerateErrorCode; message: string; attempts: number; usd: number };

export interface GenerateOptions {
  client: Anthropic;
  /** What the person wants, in their words. */
  prompt: string;
  /** The current screen, when the request changes it instead of starting over. */
  base?: WireScreen;
  model?: string;
  effort?: "low" | "medium" | "high" | "xhigh" | "max";
  signal?: AbortSignal;
  onStatus?: (status: GenerateStatus) => void;
  /** Called before each model call with the most it can cost. Return false to stop. */
  reserve?: (maxUsd: number) => Promise<boolean>;
  /** Called after each call with what was reserved and what it really cost. */
  settle?: (reservedUsd: number, actualUsd: number) => Promise<void>;
}

export async function generateScreen(options: GenerateOptions): Promise<GenerateOutcome> {
  const { client, prompt, base, signal, onStatus = () => {}, reserve = async () => true, settle = async () => {} } = options;
  const model = options.model ?? DEFAULT_MODEL;
  const ask = base ? `This is the current screen:\n\n${JSON.stringify(base)}\n\nChange it as follows, and return the whole screen: ${prompt}` : prompt;
  const messages: Anthropic.Beta.BetaMessageParam[] = [{ role: "user", content: ask }];
  let errors: Issue[] = [];
  let usd = 0;

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt += 1) {
    const reserved = maxCostOf(MAX_INPUT_TOKENS, MAX_TOKENS);
    if (!(await reserve(reserved))) {
      return { type: "error", code: "budget", message: "The spending limit was reached. Try again later.", attempts: attempt - 1, usd };
    }

    let message: Anthropic.Beta.BetaMessage;
    try {
      if (attempt === 1) onStatus({ type: "status", stage: "planning", message: "Planning the screen" });
      const stream = client.beta.messages.stream(
        {
          model,
          max_tokens: MAX_TOKENS,
          // If a safety classifier declines, the API retries on another model in the same call.
          betas: ["server-side-fallback-2026-07-01"],
          fallbacks: "default",
          output_config: { effort: options.effort ?? "medium", format: { type: "json_schema", schema: wireJsonSchema() } },
          system: [{ type: "text", text: SYSTEM_PROMPT, cache_control: { type: "ephemeral" } }],
          messages,
        },
        signal ? { signal } : {},
      );
      let writing = false;
      stream.on("streamEvent", (event) => {
        if (!writing && event.type === "content_block_start" && event.content_block.type === "text") {
          writing = true;
          onStatus({ type: "status", stage: "writing", message: attempt === 1 ? "Writing the screen" : "Writing the fixed screen" });
        }
      });
      message = await stream.finalMessage();
    } catch (error) {
      await settle(reserved, 0).catch(() => undefined);
      throw error;
    }
    // The usage of a streamed message covers the whole call, fallbacks included.
    const cost = costOf(message.model, message.usage);
    usd += cost;
    await settle(reserved, cost);

    if (message.stop_reason === "refusal") {
      return { type: "error", code: "refusal", message: "The model declined this request. Describe the screen differently.", attempts: attempt, usd };
    }
    if (message.stop_reason === "max_tokens") {
      return { type: "error", code: "too-long", message: "The screen was too large to finish. Ask for a smaller screen, or split it.", attempts: attempt, usd };
    }

    onStatus({ type: "status", stage: "checking", message: "Checking the screen against the design system" });
    const text = message.content.findLast((block) => block.type === "text")?.text ?? "";
    let answer: unknown;
    try {
      answer = JSON.parse(text);
    } catch {
      answer = null;
    }
    const result = validate(answer);
    if (result.ok) return { type: "result", screen: answer as WireScreen, warnings: result.warnings, attempts: attempt, usd };

    errors = result.errors;
    if (attempt === MAX_ATTEMPTS) break;
    onStatus({ type: "status", stage: "fixing", message: explain(errors) });
    // Thinking blocks go back unchanged, as the API requires.
    messages.push({ role: "assistant", content: message.content as Anthropic.Beta.BetaContentBlockParam[] });
    messages.push({
      role: "user",
      content: `The screen breaks ${errors.length === 1 ? "one rule" : `${errors.length} rules`} of the design system:\n\n${errors
        .map((e) => `- ${e.message}`)
        .join("\n")}\n\nReturn the whole screen again with these fixed.`,
    });
  }

  return { type: "invalid", errors, attempts: MAX_ATTEMPTS, usd };
}

/** Says what went wrong in plain words, for a status line and a screen reader. */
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
