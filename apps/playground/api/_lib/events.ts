import type { Issue, WireScreen } from "@limia/ai";

/**
 * What /api/generate streams back, one JSON object per line. Status events
 * are milestones worth announcing, not every token the model writes.
 */
export type GenerateEvent =
  | { type: "status"; stage: "planning" | "writing" | "checking" | "fixing"; message: string }
  | { type: "result"; screen: WireScreen; warnings: Issue[]; attempts: number }
  | { type: "invalid"; errors: Issue[]; attempts: number }
  | { type: "error"; code: ErrorCode; message: string };

export type ErrorCode = "bad-request" | "visitor-limit" | "budget" | "refusal" | "too-long" | "unavailable";

export interface GenerateRequest {
  /** What the person wants, in their words. */
  prompt: string;
  /** The current screen, when the request changes it instead of starting over. */
  base?: WireScreen;
}
