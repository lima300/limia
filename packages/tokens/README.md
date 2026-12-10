# @limia/tokens

Tokens da LIMIA em CSS, JS e JSON, e `createTheme` para criar temas próprios.

## Usar o tema padrão

```css
@import "@limia/fonts";
@import "@limia/tokens/css";
```

Sem nenhum atributo, a página segue o sistema (claro ou escuro). Para fixar: `<html data-theme="light">` ou `data-theme="dark"`. O atributo vale para qualquer trecho da página.

## Criar um tema

```ts
import { createTheme } from "@limia/tokens";

const acme = createTheme({
  name: "acme",
  brand: "#2A5FAB",
  accent: "#F5A91F",   // opcional
  neutral: "cool",      // warm | cool | pure
  radius: "round",      // sharp | default | round
  density: "default",   // compact | default | comfortable
  fonts: { sans: "Inter" },
});

acme.toCSS();        // CSS com [data-theme="acme"] e [data-theme="acme-dark"]
acme.adjustments;    // cores que mudaram para passar no contraste
acme.report;         // todos os pares conferidos
```

Com `{ strict: true }`, `createTheme` lança `ThemeContrastError` em vez de ajustar. Cores de status não podem ser sobrescritas. Detalhes em [docs/06-tokens.md, seção 6.8](../../docs/06-tokens.md#68-temas-personalizados).

## Desenvolvimento

```bash
pnpm build   # dist/: CSS, JS, JSON e tipos
pnpm test
```

Demonstração: `python3 -m http.server 4174 --directory packages` e abra `http://localhost:4174/tokens/demo/`.
