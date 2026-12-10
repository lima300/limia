# 0002. Cores calculadas em TypeScript; o resto dos tokens em JSON W3C

**Status:** aceito · **Data:** 2026-12-10

## Contexto

O plano dizia que o JSON no formato W3C seria a única fonte dos tokens. Mas as cores não são declaradas: são **calculadas** a partir de curvas OKLCH, e o mesmo cálculo precisa rodar no navegador para o construtor de temas. Escrever as cores à mão no JSON criaria duas fontes que podem divergir.

## Decisão

- **Calculados em TypeScript** (`packages/tokens/src`): rampas de cor, papéis semânticos (claro e escuro), raios, altura dos controles, famílias tipográficas e elevação. O tema LIMIA é `limiaTheme`, criado com `createTheme` em modo estrito.
- **Declarados em JSON W3C** (`packages/tokens/tokens/base`): espaço, tipografia, movimento, camadas, containers e breakpoints.
- No build, a parte calculada vira JSON W3C (`dist/dtcg`), e o **Style Dictionary** junta tudo e gera CSS, JS e JSON. O arquivo `dist/json/limia.dtcg.json` reúne tudo para o Figma e para o manifesto da IA.
- Um teste confere, papel por papel, que o CSS do Style Dictionary e o `createTheme` dão as mesmas cores.

## Alternativas

- **Tudo em JSON, com createTheme lendo o JSON:** a LIMIA deixaria de ser "um tema como outro qualquer".
- **Tudo em TypeScript, sem Style Dictionary:** menos peças, mas perderíamos as saídas prontas para outras plataformas e o formato que o Figma lê.

## Consequências

Mudar uma cor é mudar `src/ramps.ts` ou `src/roles.ts`, não o JSON. A documentação de cores (`docs/generated`) é gerada pelo pacote, e o CI falha se ela estiver desatualizada.
