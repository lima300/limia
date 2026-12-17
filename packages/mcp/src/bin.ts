#!/usr/bin/env node
// The LIMIA MCP server over stdio. An MCP client starts it as a command;
// see the README for the configuration.
import { serveStdio } from "@modelcontextprotocol/server/stdio";
import { createServer } from "./server.ts";

serveStdio(createServer, {
  // stdout carries the protocol, so errors go to stderr.
  onerror: (error) => console.error(`limia-mcp: ${error.message}`),
});
