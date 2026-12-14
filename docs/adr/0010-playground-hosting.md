# 0010. The playground calls Claude from a Vercel Function, under a daily cap

**Status:** accepted · **Date:** 2026-12-14

## Context

The playground ([8.2](../08-applications.md#82-product-interface-limia-playground)) has to call a model, and the API key cannot reach the browser. The options were: the maintainer's key on a server, so anyone can try it; each visitor's own key, which costs the project nothing but few visitors have one; or no hosted playground, only the MCP server.

## Decision

The playground is a static app ([`apps/playground`](../../apps/playground)) with one Vercel Function, `/api/generate`, that holds the maintainer's key. Each request:

1. **Counts the visitor.** A hash of the IP address, never the address itself, with a daily limit (`PLAYGROUND_PER_VISITOR`, 20 by default).
2. **Reserves money before each model call.** It sets aside the most the call can cost, then corrects that to the real cost from the response's usage. When the day's total (`PLAYGROUND_DAILY_USD`, $5 by default, UTC days) would pass the cap, it refuses with a clear message. Reserving first means simultaneous visitors cannot overspend together.
3. **Asks Claude Opus 5.5** for the screen with structured outputs ([0009](0009-flat-wire-format.md)), at medium effort, with server-side refusal fallbacks. It validates the answer and sends the errors back, up to two fixes.
4. **Streams milestones** as newline-delimited JSON, which the page announces in a polite live region.

The counters live in Redis (Upstash, through its REST API), so every function instance shares them. In production and preview deployments, without Redis, the function refuses to call the model; it never runs without the cap.

## Why

The playground is the demonstration of the AI layer, so anyone should be able to try it without setup. The cap bounds the worst case to a known amount per day, whatever the traffic.

## Cost

- Up to `PLAYGROUND_DAILY_USD` a day, paid by the maintainer. A monthly spend limit on the Anthropic Console workspace is a second guard.
- A shared Redis database (Upstash's free tier is enough).
- IP addresses are a coarse visitor identity: people behind one address share a limit, and someone who changes address gets a new one. The daily cap still holds.

## Alternatives

- **Visitors' own keys:** no cost, but most visitors could not try it, and pasting a key into a website is a habit worth not teaching.
- **Only the MCP server:** no cost, but no demonstration on the site.
- **A monthly Console limit alone:** simpler, but one busy day could use the whole month.
