import { handleGenerate } from "./_lib/handler.js";

// A Vercel Function with the Web API signature. Its maximum duration is set
// in vercel.json: a generation with two fixes can take a few minutes.
export function POST(request: Request): Promise<Response> {
  return handleGenerate(request);
}
