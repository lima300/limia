# 9. Plano de implementação por fases

O plano original de 6 semanas (design system + camada de IA) ganha uma fase de validação e uma de identidade. Estimativa total: **10 a 11 semanas** em ritmo de projeto paralelo ao trabalho.

```
F0 Validação ─► F1 Identidade ─► F2 Tokens ─► F3 Componentes P0 ─► F4 Docs + portfólio ─► F5 Camada de IA ─► F6 Validação final
   1 sem          1–2 sem          1 sem         2 sem                 2 sem                  2 sem              1 sem
                     └──────── F2 pode começar em paralelo com o fim da F1 (as cores já existem) ──┘
```

## F0 — Validação da estratégia (1 semana)

**Entregas:**
- Teste de percepção com 5 a 8 pessoas (recrutadores e líderes técnicos, devs, pessoas aprendendo): mostrar o território Corte e os outros dois, coletar adjetivos.
- Teste do símbolo: mostrar em 16, 32 e 160px a pessoas que não conhecem a marca e perguntar "o que você vê?".
- Busca de anterioridade: INPI (classes 9, 41 e 42), domínio, nome no npm (`limia`, `@limia/*`), GitHub e redes.
- Teste tipográfico: Fraunces × Newsreader em um herói real, com frases em PT-BR.

**Depende de:** nada.
**Critérios de conclusão:**
- Pelo menos 4 dos 5 atributos-alvo aparecem espontaneamente; nenhum atributo "não é" aparece em mais de uma pessoa.
- A Rodela lapidada é descrita como sofisticada, elegante ou bem-feita por pelo menos 3 de 5 pessoas, e como marca de suco ou alimentação por no máximo 1.
- Nome sem conflito impeditivo nas classes relevantes (ou decisão documentada de seguir mesmo assim).

## F1 — Identidade (1 a 2 semanas)

**Entregas:** Rodela lapidada redesenhada no Figma com as correções ópticas da [seção 4.2](04-simbolo-e-identidade.md#42-o-símbolo-rodela-lapidada); wordmark "limia" desenhado; versões horizontal, vertical e reduzida; arquivos de favicon e ícones; página de diretrizes da marca.
**Depende de:** F0.
**Critérios de conclusão:** todos os arquivos da [seção 4.7](04-simbolo-e-identidade.md#47-favicon-e-ícone-de-aplicativo) exportados; símbolo conferido em 16px nos temas claro e escuro; usos inadequados documentados com exemplos.

## F2 — Fundação de tokens (1 semana)

**Entregas:** monorepo (pnpm + Turborepo) com a stack de [12](12-stack-tecnica.md); ADRs das decisões abertas ([docs/adr](adr/README.md)); `packages/tokens` com primitivos, semânticos (claro e escuro) e build Style Dictionary (CSS, TS, JSON); `createTheme` com relatório de contraste ([6.8](06-tokens.md#68-temas-personalizados)); `scripts/palette.mjs` integrado ao CI; variáveis do Figma sincronizadas; fontes hospedadas com fallbacks ajustados.
**Depende de:** paleta (pronta) e decisão tipográfica da F0.
**Critérios de conclusão:** CI reprova contraste abaixo do mínimo; troca de tema sem recarregar a página; stylelint bloqueia valores soltos; Figma e código com os mesmos nomes; o tema LIMIA é definido com `createTheme` e sai idêntico aos valores atuais; três temas de teste (frio, anguloso, alto contraste) são gerados sem nenhum par reprovado.

**Situação (10/12/2026):** feita, exceto a sincronização do Figma.

| Critério | Situação |
|---|---|
| CI reprova contraste abaixo do mínimo | Feito: LIMIA em modo estrito, 29 pares × 2 modos por tema |
| Troca de tema sem recarregar a página | Feito: conferido no navegador com `packages/tokens/demo` |
| stylelint bloqueia valores soltos | Feito: `@limia/stylelint-config`, 16 testes |
| LIMIA com `createTheme`, idêntica aos valores atuais | Feito: as 88 cores primitivas iguais às da fase 1; CSS e `createTheme` iguais papel por papel |
| Três temas de teste sem par reprovado | Feito: oceano, grafite e contraste, sem nenhum ajuste |
| Fontes hospedadas com fallbacks ajustados | Feito: 111,5 KB na primeira visita |
| Figma e código com os mesmos nomes | **Pendente:** a cota do plano Starter acabou. `dist/json/limia.dtcg.json` está pronto para importar; ver [figma-estado](../design/figma-estado.md) |

## F3 — Componentes P0 (2 semanas)

**Entregas:** os componentes P0 do [inventário](07-componentes.md#71-inventário-priorizado), com Storybook, testes (Vitest + Testing Library, Playwright + axe, regressão visual) e documentação de teclado e leitor de tela.
**Depende de:** F2.
**Critérios de conclusão:** zero violações do axe nas histórias, também num tema de teste; regressão visual rodada num segundo tema, provando que nenhum componente lê cor primitiva; todos os estados documentados; teste manual com VoiceOver e NVDA registrado por componente; ADR sobre React Aria escrito; teste de texto 30% mais longo sem quebra.

## F4 — Documentação e portfólio (2 semanas)

**Entregas:** site de documentação; página de apresentação pessoal ([8.1](08-aplicacoes.md#81-página-de-apresentação-pessoal)) no ar, usando só o sistema; primeira aula da experiência educacional ([8.3](08-aplicacoes.md#83-experiência-educacional)).
**Depende de:** F1 e F3.
**Critérios de conclusão:** Lighthouse ≥ 95 em acessibilidade e performance; LCP < 2,0s e INP < 200ms em 4G simulado; navegação completa por teclado; tema escuro e claro conferidos.

## F5 — Camada de IA (2 semanas)

**Entregas:** manifesto dos componentes; JSON Schema da árvore de UI; validador; renderizador; playground ([8.2](08-aplicacoes.md#82-interface-de-produto-limia-playground)) com construtor de temas; servidor MCP; conjunto de evals no CI.
**Depende de:** F3 (componentes estáveis).
**Critérios de conclusão:** evals com pelo menos 50 prompts; métricas publicadas (schema válido, uso só de tokens, violações de axe na tela gerada); streaming anunciado de forma acessível.

## F6 — Validação final e publicação (1 semana)

**Entregas:** repetição do teste de percepção da F0 com as aplicações reais; publicação dos pacotes no npm; estudo de caso; vídeo de 60 segundos; changelog 1.0.
**Depende de:** F4 e F5.
**Critérios de conclusão:** checklist da [seção 10](10-checklist.md) completo; auditoria da [seção 11](11-auditoria.md) revisada com as lacunas resolvidas ou assumidas por escrito.

## Prioridades se o tempo apertar

1. **Não corte:** F0, tokens, componentes P0, portfólio. São a base de tudo.
2. **Pode reduzir:** a experiência educacional (uma aula basta para demonstrar) e o número de componentes P1.
3. **Pode adiar:** servidor MCP (o playground já demonstra a ideia) e o tema de alto contraste.
