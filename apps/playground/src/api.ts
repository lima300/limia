import type { GenerateEvent, GenerateRequest } from "../api/_lib/events.ts";

/** Calls /api/generate and hands each streamed event to onEvent as it arrives. */
export async function requestScreen(body: GenerateRequest, onEvent: (event: GenerateEvent) => void, signal: AbortSignal): Promise<void> {
  const response = await fetch("/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal,
  });
  if (!response.body) throw new Error(`The server answered ${response.status} with no body.`);
  const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
  let buffer = "";
  let events = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (value) buffer += value;
    let newline = buffer.indexOf("\n");
    while (newline >= 0) {
      const line = buffer.slice(0, newline).trim();
      buffer = buffer.slice(newline + 1);
      if (line) {
        events += 1;
        onEvent(JSON.parse(line) as GenerateEvent);
      }
      newline = buffer.indexOf("\n");
    }
    if (done) break;
  }
  // An error page from the platform (a timeout, a crash) carries no events.
  if (events === 0) throw new Error(`The server answered ${response.status} with no events.`);
}
