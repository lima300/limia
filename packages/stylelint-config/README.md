# @limia-ds/stylelint-config

stylelint rules for CSS built on LIMIA: values come from tokens, and colors come from semantic tokens only. They keep components themeable.

## Use

```sh
pnpm add -D stylelint @limia-ds/stylelint-config
```

```json
{
  "extends": ["@limia-ds/stylelint-config"]
}
```

## Rules

| Rule | What it rejects |
|---|---|
| `limia/use-tokens` | Raw values in color, space, shape, type, shadow, layer and motion properties: HEX, `rgb()`, `px`, `rem`, `ms` and numeric weights. Use a `var(--lm-...)` token. |
| `limia/no-primitive-colors` | Primitive colors such as `--lm-color-casca-800`. Use a role, such as `--lm-color-action-primary-bg`, so a theme can change it. |
| `declaration-no-important` | `!important`. With `@layer`, it is never needed. |

## License

MIT
