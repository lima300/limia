# @limia/mcp

An [MCP](https://modelcontextprotocol.io) server that lets any AI assistant (Claude, Cursor and others) build screens with LIMIA components only. The assistant asks which components exist and how to use them, writes a screen, and gets back either errors it can fix or React code that imports [`@limia/react`](../react).

The server makes no model calls and needs no key: the assistant that connects to it does the writing. Everything it serves comes from [`@limia/ai`](../ai), the same catalog and validator the playground uses.

## Tools

| Tool | What it returns |
|---|---|
| `list_components` | Every component a screen can use, with one line on what each is for |
| `get_component` | One component in detail: props and allowed values, text, children, parents and slots |
| `get_screen_format` | How to write a screen (a flat list of nodes), the limits, the design rules and the JSON Schema |
| `get_tokens` | The CSS custom properties of one group (color, space, radius, typography, motion, elevation, layout). Colors are semantic roles with light and dark values; primitive colors are left out on purpose |
| `validate_screen` | Every error with what to change, or, when the screen is valid, the screen as React code |

Also two resources, `limia://catalog` (the whole catalog as Markdown) and `limia://screen-schema` (the JSON Schema), and one prompt, `build_screen`, that asks for a screen and walks the assistant through the tools.

Every tool is read-only.

## Set up

The server runs over stdio, so the client starts it as a command. Node 22 or later.

**Claude Code:**

```sh
claude mcp add limia -- npx -y @limia/mcp
```

**Claude Desktop, Cursor and other clients** that use an `mcpServers` file:

```json
{
  "mcpServers": {
    "limia": { "command": "npx", "args": ["-y", "@limia/mcp"] }
  }
}
```

Until the package is on npm (Phase 6), build it from this repository and point the client at the file:

```sh
pnpm install && pnpm turbo run build --filter=@limia/mcp...
claude mcp add limia -- node /path/to/limia/packages/mcp/dist/bin.js
```

Then ask for a screen, for example "Build a LIMIA settings page for notifications", or run the `build_screen` prompt.

## In code

`createServer()` returns a new server with everything registered, for another transport or for tests:

```ts
import { createServer } from "@limia/mcp";
import { InMemoryTransport } from "@modelcontextprotocol/server";

const [clientSide, serverSide] = InMemoryTransport.createLinkedPair();
await createServer().connect(serverSide);
```

Why it is built this way: [ADR 0011](../../docs/adr/0011-mcp-server.md).
