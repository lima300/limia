# 6. Arquitetura de tokens

Tokens são a *mise en place* do sistema: tudo separado, nomeado e no lugar antes de cozinhar. Esta seção serve para quem implementa e para quem está aprendendo: cada bloco começa pelo conceito e termina no código.

## 6.1 Os três níveis

```
Primitivos            Semânticos                    De componente
(o que existe)        (para que serve)              (onde é usado)

lime-400  ─────────►  color.action.primary.bg  ───► button.primary.bg
  #BDE33A             (tema escuro)                  (tema escuro)

casca-800 ─────────►  color.action.primary.bg  ───► button.primary.bg
  #1C3A29             (tema claro)                   (tema claro)
```

| Nível | Pergunta que responde | Exemplo | Quem pode usar |
|---|---|---|---|
| **1. Primitivos** | Quais valores existem? | `color.lime.400`, `space.4`, `duration.base` | Só os tokens semânticos |
| **2. Semânticos** | Para que serve este valor? | `color.text.primary`, `color.border.control`, `color.feedback.danger.text` | Componentes e páginas |
| **3. De componente** | Qual decisão é específica deste componente? | `button.primary.bg`, `input.border.invalid` | Só o próprio componente |

**Regras:**
1. Componentes **nunca** leem primitivos. Isso é o que permite trocar o tema (ou a marca inteira) sem tocar em componentes.
2. Token de componente só existe quando a decisão é realmente específica. Se `card.bg` é sempre `color.surface.default`, o componente usa o semântico direto.
3. Os temas mudam **apenas** a camada semântica.

## 6.2 Convenção de nomes

- **Código e tokens em inglês** (colaboração internacional); documentação em português primeiro.
- **Nomes próprios da marca** ficam nos primitivos (`casca`, `lioz`, `atlantico`), porque contam a história. Nos semânticos, só nomes de função.
- **Prefixo CSS:** `--lm-`.

| Nível | Padrão | Exemplos |
|---|---|---|
| Primitivo | `{categoria}.{família}.{degrau}` | `color.casca.800`, `space.6`, `radius.md`, `font.family.display` |
| Semântico | `{categoria}.{papel}.{variante}.{estado}` | `color.text.secondary`, `color.action.primary.bg-hover`, `color.feedback.success.text` |
| Componente | `{componente}.{parte}.{propriedade}.{estado}` | `button.primary.bg`, `input.border.focus`, `tabs.indicator.color` |

No CSS, pontos viram hífens: `color.action.primary.bg-hover` → `--lm-color-action-primary-bg-hover`.

## 6.3 Exemplo em JSON (formato W3C Design Tokens)

`tokens/primitives/color.json`
```json
{
  "color": {
    "$type": "color",
    "lime": {
      "200": { "$value": "#D9F397", "$extensions": { "limia.oklch": "oklch(92.5% 0.12 122)" } },
      "400": { "$value": "#BDE33A", "$description": "Polpa: cor-assinatura de energia", "$extensions": { "limia.oklch": "oklch(86% 0.19 122)" } }
    },
    "casca": {
      "700": { "$value": "#2A4E3A" },
      "800": { "$value": "#1C3A29", "$description": "Casca: cor estrutural" },
      "900": { "$value": "#0F271A" },
      "950": { "$value": "#07180F" }
    },
    "lioz": {
      "50":  { "$value": "#FCFAF6" },
      "500": { "$value": "#96928B" },
      "700": { "$value": "#585550" }
    }
  }
}
```

`tokens/semantic/light.json`
```json
{
  "color": {
    "$type": "color",
    "bg":      { "page": { "$value": "{color.lioz.50}" } },
    "surface": { "default": { "$value": "{color.white}" } },
    "text": {
      "primary":   { "$value": "{color.casca.950}" },
      "secondary": { "$value": "{color.lioz.700}" }
    },
    "border":  { "control": { "$value": "{color.lioz.500}", "$description": "3,10:1 sobre branco (calculado)" } },
    "action": {
      "primary": {
        "bg":       { "$value": "{color.casca.800}" },
        "bg-hover": { "$value": "{color.casca.900}" },
        "fg":       { "$value": "{color.white}" }
      }
    },
    "focus": {
      "ring": { "$value": "{color.casca.950}" },
      "halo": { "$value": "{color.lime.300}" }
    }
  }
}
```

`tokens/semantic/dark.json` usa as mesmas chaves, com outros valores:
```json
{
  "color": {
    "$type": "color",
    "bg":      { "page": { "$value": "{color.casca.950}" } },
    "surface": { "default": { "$value": "{color.casca.900}" } },
    "text":    { "primary": { "$value": "{color.lioz.50}" }, "secondary": { "$value": "{color.lioz.300}" } },
    "action":  { "primary": { "bg": { "$value": "{color.lime.400}" }, "bg-hover": { "$value": "{color.lime.300}" }, "fg": { "$value": "{color.casca.950}" } } },
    "focus":   { "ring": { "$value": "{color.lime.400}" }, "halo": { "$value": "transparent" } }
  }
}
```

## 6.4 Exemplo em CSS Custom Properties (saída gerada)

```css
/* primitives.css — gerado; não editar */
:root {
  --lm-color-lime-400: #BDE33A;
  --lm-color-casca-800: #1C3A29;
  --lm-color-casca-950: #07180F;
  --lm-color-lioz-50: #FCFAF6;
  --lm-space-4: 1rem;
  --lm-radius-md: 0.5rem;
  --lm-duration-base: 220ms;
  --lm-ease-enter: cubic-bezier(0.05, 0.7, 0.1, 1);
}

/* semantic.css — temas */
:root,
[data-theme="light"] {
  color-scheme: light;
  --lm-color-bg-page: var(--lm-color-lioz-50);
  --lm-color-text-primary: var(--lm-color-casca-950);
  --lm-color-action-primary-bg: var(--lm-color-casca-800);
  --lm-color-action-primary-fg: #FFFFFF;
  --lm-color-focus-ring: var(--lm-color-casca-950);
}

[data-theme="dark"] {
  color-scheme: dark;
  --lm-color-bg-page: var(--lm-color-casca-950);
  --lm-color-text-primary: var(--lm-color-lioz-50);
  --lm-color-action-primary-bg: var(--lm-color-lime-400);
  --lm-color-action-primary-fg: var(--lm-color-casca-950);
  --lm-color-focus-ring: var(--lm-color-lime-400);
}

/* Segue o sistema quando a pessoa não escolheu um tema */
@media (prefers-color-scheme: dark) {
  :root:not([data-theme]) { /* mesmos valores de [data-theme="dark"] */ }
}

/* button.css — tokens de componente apontam para semânticos */
.lm-button {
  --lm-button-primary-bg: var(--lm-color-action-primary-bg);
  --lm-button-primary-fg: var(--lm-color-action-primary-fg);
  --lm-button-radius: var(--lm-radius-md);
}
```

**Alto contraste do sistema:** em `@media (forced-colors: active)`, os componentes usam as cores do sistema (`CanvasText`, `ButtonText`, `Highlight`) e bordas transparentes viram visíveis (`border: 1px solid transparent` aparece no modo forçado).

## 6.5 Organização de arquivos e build

Implementado em `packages/tokens` (Fase 2). As cores são **calculadas** em TypeScript e o resto é **declarado** em JSON W3C; o motivo está no [ADR 0002](adr/0002-tokens-calculados.md).

```
packages/tokens/
  src/
    ramps.ts          rampas OKLCH (as da LIMIA e as geradas por sementes)
    roles.ts          papéis semânticos (claro e escuro) e pares de contraste
    scales.ts         raios, altura dos controles, famílias, elevação
    create-theme.ts   createTheme: sementes → tema completo, com contraste conferido
    themes/limia.ts   o tema padrão, criado com createTheme em modo estrito
    themes/samples.ts três temas de teste (oceano, grafite, contraste)
  tokens/base/        JSON W3C escrito à mão: space, shape, typography, motion, layout
  scripts/build.ts    gera o JSON W3C das cores e roda o Style Dictionary
  dist/ (gerado)
    css/limia.css            tokens em @layer limia.tokens (claro, escuro, sistema, densidade compacta)
    css/sample-themes.css    temas de teste, fora do CSS padrão
    tokens.js, tokens.d.ts   nomes dos tokens (TokenName = "color.text.primary" | ...)
    json/tokens.flat.json    valores resolvidos (manifesto da IA)
    json/limia.dtcg.json     tudo em JSON W3C (importação no Figma)
packages/fonts/       fontes hospedadas e fallbacks com métricas ajustadas
packages/stylelint-config/  regras limia/use-tokens e limia/no-primitive-colors
```

- **Build:** Style Dictionary v5 junta o JSON escrito à mão e o gerado, e produz CSS, JS e JSON. `pnpm build` na raiz.
- **CI:** o tema LIMIA roda em modo estrito, então um par abaixo do mínimo derruba o build. Um teste confere, papel por papel, que o CSS do Style Dictionary e o `createTheme` dão as mesmas cores. `node scripts/palette.mjs --check` falha se [a documentação de cores](generated/cores-e-contraste.md) estiver desatualizada.
- **Lint:** `@limia/stylelint-config` recusa HEX, `rgb()`, `px`, `rem`, durações e pesos soltos nos componentes (`limia/use-tokens`) e qualquer cor primitiva (`limia/no-primitive-colors`). Tokens de componente (`--lm-button-gap: 6px`) podem ter valor próprio.
- **Camadas:** `@layer limia.reset, limia.tokens, limia.components, limia.theme`. O CSS da aplicação fica fora de camadas e vence sem `!important` ([ADR 0003](adr/0003-camadas-css.md)).

## 6.6 Correspondência entre Figma e código

| Figma | Código |
|---|---|
| Coleção de variáveis **Primitives** (um modo) | `primitives` em `dist/json/limia.dtcg.json` |
| Coleção **Semantic** com modos **Light** e **Dark** | `light` e `dark` em `dist/json/limia.dtcg.json` |
| Coleção **Component** (só onde há decisão específica) | tokens de componente, a partir da Fase 3 |
| Nome da variável `color/text/primary` | Token `color.text.primary` → `--lm-color-text-primary` |
| Estilos de texto `display/xl`, `body/md` | Tokens compostos `typography.display-xl` |
| Estilos de efeito `elevation/2` | `--lm-elevation-2` |

**Fonte da verdade:** o pacote `@limia/tokens` no repositório. O Figma sincroniza a partir de `dist/json/limia.dtcg.json` (plugin de importação de variáveis ou script pela API REST de variáveis). Mudança de token entra por pull request, com changeset e nota no changelog.

## 6.7 Tokens compostos de tipografia

```json
{
  "typography": {
    "$type": "typography",
    "display-xl": {
      "$value": {
        "fontFamily": "{font.family.display}",
        "fontSize": { "value": 3, "unit": "rem" },
        "fontWeight": 400,
        "lineHeight": 1.02,
        "letterSpacing": { "value": -0.02, "unit": "em" }
      },
      "$extensions": {
        "limia.fluid": { "min": "3rem", "max": "5.5rem", "minViewport": "25rem", "maxViewport": "90rem" },
        "limia.fontVariationSettings": "'SOFT' 50, 'WONK' 0"
      }
    },
    "body-md": {
      "$value": {
        "fontFamily": "{font.family.sans}",
        "fontSize": { "value": 1, "unit": "rem" },
        "fontWeight": 400,
        "lineHeight": 1.6,
        "letterSpacing": { "value": 0, "unit": "em" }
      }
    }
  }
}
```

O formato W3C espera dimensões fixas, então o tamanho fluido fica em `$extensions.limia.fluid` (só `min` e `max`). O build monta um `clamp()` que vai do mínimo em 400px ao máximo em 1280px de largura, e usa o valor mínimo nas plataformas sem suporte a valores fluidos.

No CSS, cada token de tipografia vira variáveis separadas (`--lm-typography-body-md-font-size`, `-line-height`, `-font-weight`, `-letter-spacing` e, nos títulos em Fraunces, `-font-variation-settings`). A família **não** entra nessas variáveis: componentes usam `--lm-font-family-sans` ou `-display` direto. Uma variável que aponta para outra é resolvida no `:root`, e um tema que troca a família num trecho da página não chegaria até ela.

## 6.8 Temas personalizados

Quem usa o sistema pode criar o próprio tema, e todos os componentes se adaptam. **O padrão continua sendo o tema LIMIA**, claro e escuro: sem nenhum tema configurado, tudo aparece exatamente como foi desenhado.

### Por que os componentes se adaptam sozinhos

- Os componentes leem só tokens semânticos (`action/primary/bg`) e de componente (`button-radius`), nunca primitivos (`lime-400`). O stylelint garante isso.
- Um tema é só outro conjunto de valores para os mesmos papéis. Trocar `data-theme` em qualquer elemento troca o tema de tudo o que está dentro: dá para aplicar a uma seção ou mostrar vários temas lado a lado na mesma página.
- Não há ThemeProvider obrigatório, nem novo render, nem JavaScript. Um `<ThemeProvider>` em React pode existir como conveniência opcional.
- O próprio LIMIA é definido com a mesma estrutura (`limiaTheme`). O tema padrão não tem acesso especial, o que mantém o sistema honesto.

### Nível 1: sementes (o caminho para a maioria)

Cerca de oito valores geram um tema completo:

```ts
import { createTheme } from "@limia/tokens";

export const acme = createTheme({
  name: "acme",
  brand: "#2A5FAB",          // cor principal: botões, foco, seleção
  accent: "#F5A91F",         // opcional: o momento expressivo
  neutral: "warm",           // warm | cool | pure
  radius: "round",           // sharp | default | round
  density: "comfortable",    // compact | default | comfortable
  fonts: { display: "Playfair Display", sans: "Inter" },
});
```

O que `createTheme` faz:

1. **Gera escalas completas** a partir de cada semente, com a mesma curva de luminosidade da paleta LIMIA (reaproveitando a lógica de `scripts/palette.mjs`). O tema novo herda o ritmo visual do sistema.
2. **Mapeia as escalas para os mesmos papéis** do LIMIA, nos temas claro e escuro, automaticamente.
3. **Confere o contraste** de todos os pares permitidos. Se um par falha, ajusta a luminosidade até passar e informa o que mudou. No modo estrito, falha em vez de ajustar.
4. **Gera um bloco CSS** com escopo em `[data-theme="acme"]` e `[data-theme="acme-dark"]`, dentro da camada `theme`.

### Nível 2: sobrescrever papéis (avançado)

Qualquer token semântico ou de componente pode ser sobrescrito, como `button-radius` ou `surface/default`. A mesma checagem de contraste se aplica.

### Nível 3: o que fica travado

| Regra | Por quê |
|---|---|
| **Cores de status** (sucesso, aviso, perigo, informação) não derivam da marca | A regra "a marca nunca comunica status" vale para qualquer tema: uma marca verde ainda tem um sucesso distinto. |
| **O anel de foco** sempre atinge 3:1 com o fundo | WCAG 2.4.7 e 1.4.11, em qualquer tema. |
| **Alvos de toque** nunca ficam abaixo de 24px (44px em toque) | A densidade muda o espaçamento, não o alvo mínimo (WCAG 2.5.8). |

### O que é da marca LIMIA e o que é do sistema

A Rodela, a máscara em arco e o sublinhado de polpa são da marca. Um tema personalizado troca as cores, mas os lugares da assinatura continuam existindo (o momento expressivo, o sublinhado dos links) e são preenchidos pela semente `accent`, ou pela `brand` quando não houver `accent`.

### Como está implementado

- **Receita única:** `src/roles.ts` liga cada um dos 61 papéis a um degrau de rampa (`brand`, `accent`, `neutral` ou de status) nos modos claro e escuro. A LIMIA é a mesma receita com as rampas `casca`, `lime` e `lioz`.
- **A semente define matiz e intensidade; a luminosidade vem da curva da LIMIA.** Por isso uma marca amarela viva não quebra o contraste: o degrau 800 continua escuro.
- **Ajuste automático:** quando um par falha, `createTheme` move a luminosidade da frente; se ela não tiver para onde ir (texto branco), move o fundo. Cada ajuste aparece em `theme.adjustments` e num comentário no CSS gerado.
- **Travas:** sobrescrever `feedback.*` ou `action.danger.*` lança erro; nenhuma densidade gera controle abaixo de 1,5rem (24px); o anel de foco está entre os pares conferidos.
- **Temas de teste:** `oceano` (azul e laranja, neutros frios, cantos redondos), `grafite` (neutros puros, cantos retos, compacto) e `contraste` (preto e amarelo). Os três passam sem nenhum ajuste.

### Distribuição

- `@limia/tokens/css` entrega só o tema LIMIA (claro e escuro).
- `createTheme` roda no build (gera CSS estático) ou em tempo de execução (para o construtor de temas do Playground).
- No Figma, cada tema personalizado vira mais um modo da coleção de cor. Isso exige o plano Professional; no Starter, seria mais uma coleção por tema.
