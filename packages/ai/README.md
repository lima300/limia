# @limia-ds/ai

Lets a model build screens with LIMIA components only. A model writes a screen as data; this package checks it against the design system and renders it with [`@limia-ds/react`](../react).

- **Catalog** (`manifest`, `describeCatalog()`): the 26 components a screen may use, their props and the values each prop accepts. There is no style, class or color prop, so a generated screen uses tokens only.
- **Wire format** (`WireScreen`, `wireJsonSchema()`): what the model writes, a flat list of nodes that fits Claude's structured outputs. Why it is flat: [ADR 0009](../../docs/adr/0009-flat-wire-format.md).
- **Validator** (`validate()`): turns the list into a tree and checks the structure, the props, what goes where, and the design and accessibility rules. Each error says what to fix, so it can go back to the model.
- **Output** (`renderScreen()`, `toJsx()`): renders the screen, or writes it as React code to copy into a project.

## Use

```ts
import { describeCatalog, renderScreen, toJsx, validate, wireJsonSchema } from "@limia-ds/ai";

// 1. Ask a model for a screen, with describeCatalog() in the prompt
//    and wireJsonSchema() as the output format.
const answer = await askModel(describeCatalog(), wireJsonSchema());

// 2. Check it.
const result = validate(answer);
if (!result.ok) {
  // Send result.errors back to the model and ask for a fixed screen.
} else {
  renderScreen(result.screen); // a React element
  renderScreen(result.screen, { annotate: true }); // each element carries data-lm-node="<node id>"
  toJsx(result.screen, "SignUp"); // the same screen as code
}
```

A screen as the model writes it:

```json
{
  "title": "Sign up",
  "nodes": [
    { "id": "page", "parent": null, "slot": null, "component": "Stack", "text": null, "props": [{ "name": "gap", "value": "4" }] },
    { "id": "title", "parent": "page", "slot": null, "component": "Heading", "text": "Create your account", "props": [{ "name": "level", "value": "1" }] },
    { "id": "email", "parent": "page", "slot": null, "component": "TextField", "text": null, "props": [{ "name": "label", "value": "Email" }, { "name": "type", "value": "email" }] },
    { "id": "create", "parent": "page", "slot": null, "component": "Button", "text": "Create account", "props": [{ "name": "type", "value": "submit" }] }
  ]
}
```

## Rules the validator applies

Errors block the screen; warnings render but are worth fixing.

| Rule | Severity |
|---|---|
| One root, unique ids, parents that exist, no cycles, at most 300 nodes and 16 levels | Error |
| Props exist on the component, values come from the catalog, required props are set | Error |
| Children and slots allowed by the component; Option, Radio and TabItem inside their parent | Error |
| One level 1 heading; headings never skip a level going down (Card and EmptyState titles count) | Error |
| One primary action per context (the screen, each Card, each tab panel) | Error |
| The display face at most once per screen | Error |
| No controls inside a Card that is a link | Error |
| Select, RadioGroup and Tabs have enough choices, unique values and a default that exists | Error |
| One `main` region | Error |
| Vague action or link text ("OK", "click here"), accent outside an inverse surface, empty layout, more than five radios | Warning |

The model call, the playground, the MCP server and the evals come next ([plan, F5](../../docs/09-implementation-plan.md#f5--ai-layer-2-weeks)).
