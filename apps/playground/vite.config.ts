import { Readable } from "node:stream";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv, type Plugin } from "vite";

/**
 * In development, /api/generate runs the same handler as the Vercel Function,
 * so `pnpm dev:playground` needs no Vercel CLI. The key comes from .env.local.
 */
function api(): Plugin {
  return {
    name: "playground-api",
    configureServer(server) {
      Object.assign(process.env, loadEnv(server.config.mode, process.cwd(), ""));
      server.middlewares.use("/api/generate", async (req, res) => {
        const { handleGenerate } = (await server.ssrLoadModule("/api/_lib/handler.ts")) as typeof import("./api/_lib/handler.ts");
        const controller = new AbortController();
        res.on("close", () => controller.abort());
        const url = `http://${req.headers.host ?? "localhost"}${req.originalUrl ?? "/api/generate"}`;
        const headers = new Headers();
        for (const [name, value] of Object.entries(req.headers)) if (typeof value === "string") headers.set(name, value);
        const request = new Request(url, {
          method: req.method ?? "GET",
          headers,
          signal: controller.signal,
          ...(req.method === "POST" ? { body: Readable.toWeb(req) as ReadableStream, duplex: "half" } : {}),
        } as RequestInit);
        const response = await handleGenerate(request);
        res.statusCode = response.status;
        response.headers.forEach((value, name) => res.setHeader(name, value));
        if (!response.body) return res.end();
        for await (const chunk of response.body as unknown as AsyncIterable<Uint8Array>) res.write(chunk);
        res.end();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), api()],
  server: { port: 4323, strictPort: true },
  preview: { port: 4323, strictPort: true },
  build: { target: "es2023" },
});
