import Anthropic from "@anthropic-ai/sdk";
import { generateScreen, WireScreen } from "@limia-ds/ai";
import { Budget, type Counter, MemoryCounter, RedisCounter } from "./budget.js";
import type { GenerateEvent, GenerateRequest } from "./events.js";

const MAX_PROMPT = 2000;

let memory: MemoryCounter | undefined;

function counterFromEnv(env: NodeJS.ProcessEnv): Counter | undefined {
  // Names set by the Upstash integration on Vercel, or by hand.
  const url = env["KV_REST_API_URL"] ?? env["UPSTASH_REDIS_REST_URL"];
  const token = env["KV_REST_API_TOKEN"] ?? env["UPSTASH_REDIS_REST_TOKEN"];
  if (url && token) return new RedisCounter(url, token);
  // Without Redis the cap cannot be shared between instances, so production refuses to run.
  if (env["VERCEL_ENV"] === "production" || env["VERCEL_ENV"] === "preview") return undefined;
  memory ??= new MemoryCounter();
  return memory;
}

function json(status: number, event: GenerateEvent): Response {
  return new Response(`${JSON.stringify(event)}\n`, { status, headers: { "Content-Type": "application/x-ndjson" } });
}

/** POST /api/generate: streams newline-delimited GenerateEvent objects. */
export async function handleGenerate(request: Request, env: NodeJS.ProcessEnv = process.env): Promise<Response> {
  if (request.method !== "POST") return new Response(null, { status: 405, headers: { Allow: "POST" } });

  // Browsers on other sites may not use this endpoint (the cap still covers everyone else).
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== new URL(request.url).host) {
    return json(403, { type: "error", code: "bad-request", message: "Requests from other sites are not allowed." });
  }

  let body: GenerateRequest;
  try {
    body = parseBody(await request.json());
  } catch (error) {
    return json(400, { type: "error", code: "bad-request", message: error instanceof Error ? error.message : "Invalid request." });
  }

  const counter = counterFromEnv(env);
  if (!env["ANTHROPIC_API_KEY"] || !counter) {
    return json(503, { type: "error", code: "unavailable", message: "The playground is not set up on this server yet." });
  }
  const budget = new Budget(counter, {
    dailyUsd: Number(env["PLAYGROUND_DAILY_USD"] ?? 5),
    perVisitor: Number(env["PLAYGROUND_PER_VISITOR"] ?? 20),
  });

  const visitor = request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (!(await budget.admitVisitor(visitor))) {
    return json(429, { type: "error", code: "visitor-limit", message: "You reached today's limit of generations. Try again tomorrow." });
  }

  const client = new Anthropic({ apiKey: env["ANTHROPIC_API_KEY"] });
  const encoder = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const emit = (event: GenerateEvent) => controller.enqueue(encoder.encode(`${JSON.stringify(event)}\n`));
      try {
        const outcome = await generateScreen({
          client,
          prompt: body.prompt,
          ...(body.base ? { base: body.base } : {}),
          signal: request.signal,
          onStatus: emit,
          reserve: (usd) => budget.reserve(usd),
          settle: (reserved, actual) => budget.settle(reserved, actual),
        });
        const { usd: _cost, ...event } = outcome;
        emit(event.type === "error" && event.code === "budget" ? { ...event, message: "The playground reached today's spending limit. Try again tomorrow." } : event);
      } catch (error) {
        if (!request.signal.aborted) {
          console.error("generate failed", error);
          emit({ type: "error", code: "unavailable", message: "The model could not be reached. Try again in a moment." });
        }
      } finally {
        controller.close();
      }
    },
  });
  return new Response(stream, { headers: { "Content-Type": "application/x-ndjson", "Cache-Control": "no-store" } });
}

function parseBody(value: unknown): GenerateRequest {
  if (!value || typeof value !== "object") throw new Error("Send a JSON object with a prompt.");
  const { prompt, base } = value as Record<string, unknown>;
  if (typeof prompt !== "string" || !prompt.trim()) throw new Error("Describe the screen you want.");
  if (prompt.length > MAX_PROMPT) throw new Error(`Keep the description under ${MAX_PROMPT} characters.`);
  if (base === undefined || base === null) return { prompt: prompt.trim() };
  const parsed = WireScreen.safeParse(base);
  if (!parsed.success) throw new Error("The current screen is not in the screen format.");
  return { prompt: prompt.trim(), base: parsed.data };
}
