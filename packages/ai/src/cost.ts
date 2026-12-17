/** Dollars per million tokens. Unknown models are priced at the highest known rate, so estimates err high. */
const PRICES: Record<string, { input: number; output: number; cacheWrite: number; cacheRead: number }> = {
  "claude-opus-5-5": { input: 4, output: 20, cacheWrite: 5, cacheRead: 0.2 },
  "claude-opus-4-8": { input: 5, output: 25, cacheWrite: 6.25, cacheRead: 0.5 },
};
const HIGHEST = { input: 5, output: 25, cacheWrite: 6.25, cacheRead: 0.5 };

export interface Usage {
  input_tokens: number;
  output_tokens: number;
  cache_creation_input_tokens?: number | null;
  cache_read_input_tokens?: number | null;
}

/** What a call cost, from the usage in its response. */
export function costOf(model: string, usage: Usage): number {
  const price = PRICES[model] ?? HIGHEST;
  return (
    (usage.input_tokens * price.input +
      usage.output_tokens * price.output +
      (usage.cache_creation_input_tokens ?? 0) * price.cacheWrite +
      (usage.cache_read_input_tokens ?? 0) * price.cacheRead) /
    1_000_000
  );
}

/** The most one call can cost: a long conversation and every output token. */
export function maxCostOf(inputTokens: number, maxOutputTokens: number): number {
  return (inputTokens * HIGHEST.input + maxOutputTokens * HIGHEST.output) / 1_000_000;
}
