import { createHash } from "node:crypto";

/**
 * The daily spending cap and the per-visitor limit. Counters live in Redis
 * (Upstash, through its REST API) so every function instance shares them; in
 * local development, without Redis, they live in memory.
 *
 * Before each model call the budget reserves the most that call can cost; after
 * the call it corrects the reservation to the real cost. Reserving first means
 * many visitors at once cannot overspend the cap together.
 */

export interface Counter {
  /** Adds to a counter that expires after ttl seconds and returns the new total. */
  add(key: string, amount: number, ttlSeconds: number): Promise<number>;
}

export class RedisCounter implements Counter {
  private readonly url: string;
  private readonly token: string;

  constructor(url: string, token: string) {
    this.url = url;
    this.token = token;
  }

  async add(key: string, amount: number, ttlSeconds: number): Promise<number> {
    const response = await fetch(`${this.url}/pipeline`, {
      method: "POST",
      headers: { Authorization: `Bearer ${this.token}`, "Content-Type": "application/json" },
      body: JSON.stringify([
        ["INCRBYFLOAT", key, String(amount)],
        ["EXPIRE", key, String(ttlSeconds), "NX"],
      ]),
    });
    if (!response.ok) throw new Error(`Redis answered ${response.status}`);
    const [first] = (await response.json()) as [{ result?: string; error?: string }];
    if (!first || first.error !== undefined || first.result === undefined) throw new Error(`Redis error: ${first?.error ?? "no result"}`);
    return Number(first.result);
  }
}

export class MemoryCounter implements Counter {
  private readonly values = new Map<string, { value: number; expires: number }>();

  async add(key: string, amount: number, ttlSeconds: number): Promise<number> {
    const now = Date.now();
    const current = this.values.get(key);
    const entry = current && current.expires > now ? current : { value: 0, expires: now + ttlSeconds * 1000 };
    entry.value += amount;
    this.values.set(key, entry);
    return entry.value;
  }
}

export interface BudgetConfig {
  /** The most the playground may spend per UTC day, in US dollars. */
  dailyUsd: number;
  /** Generations one visitor may start per UTC day. */
  perVisitor: number;
}

const DAY = 60 * 60 * 26; // a little over a day, so a key outlives its date

export class Budget {
  private readonly counter: Counter;
  private readonly config: BudgetConfig;
  private readonly now: () => Date;

  constructor(counter: Counter, config: BudgetConfig, now: () => Date = () => new Date()) {
    this.counter = counter;
    this.config = config;
    this.now = now;
  }

  private day() {
    return this.now().toISOString().slice(0, 10);
  }

  /** Counts a generation for a visitor; false when they reached today's limit. */
  async admitVisitor(visitor: string): Promise<boolean> {
    // Only a hash of the address is stored, never the address itself.
    const id = createHash("sha256").update(visitor).digest("hex").slice(0, 32);
    const count = await this.counter.add(`playground:visitor:${this.day()}:${id}`, 1, DAY);
    return count <= this.config.perVisitor;
  }

  /** Reserves money for one call; false (and nothing reserved) when the cap would be passed. */
  async reserve(usd: number): Promise<boolean> {
    const key = `playground:spend:${this.day()}`;
    const total = await this.counter.add(key, usd, DAY);
    if (total <= this.config.dailyUsd) return true;
    await this.counter.add(key, -usd, DAY);
    return false;
  }

  /** Replaces a reservation with what the call really cost. */
  async settle(reserved: number, actual: number): Promise<void> {
    if (actual !== reserved) await this.counter.add(`playground:spend:${this.day()}`, actual - reserved, DAY);
  }
}

/** Dollars per million tokens. Unknown models are priced at the highest known rate. */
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
