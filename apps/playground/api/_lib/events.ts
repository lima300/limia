import type { GenerateOutcome, GenerateStatus, WireScreen } from "@limia-ds/ai";

/**
 * What /api/generate streams back, one JSON object per line: status
 * milestones, then one outcome. The outcome's cost stays on the server.
 */
export type GenerateEvent =
  | GenerateStatus
  | DistributiveOmit<GenerateOutcome, "usd">
  | { type: "error"; code: "bad-request" | "visitor-limit" | "unavailable"; message: string };

type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;

export type ErrorCode = Extract<GenerateEvent, { type: "error" }>["code"];

export interface GenerateRequest {
  /** What the person wants, in their words. */
  prompt: string;
  /** The current screen, when the request changes it instead of starting over. */
  base?: WireScreen;
}
