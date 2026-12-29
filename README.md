# limia

**Português** · [English](README.en.md)

Identidade visual e design system da **LIMIA**, a marca autoral de Otávio Lima, desenvolvedor frontend brasileiro.

> **Status:** versão 1.0, publicada no npm como `@limia-ds` (`npm install @limia-ds/react @limia-ds/tokens @limia-ds/fonts`). Alvo de acessibilidade: WCAG 2.2 AA; falta registrar o teste manual com leitores de tela (VoiceOver e NVDA). Identidade ainda **proposta a validar**: nada aqui foi testado com pessoas ainda. Contrastes de cor foram calculados por script, o que não é uma declaração de conformidade. O que falta está na [revisão da versão](docs/14-release-review.md).

**Essência:** cuidar bem, crescer junto. **Promessa:** bem-feito, para todo mundo.

![Rodela lapidada](assets/symbol/rodela/final/limia-rodela.svg)

## Documentos

A documentação, o código e os comentários estão em inglês; só este README tem versão em português.

| # | Documento | Conteúdo |
|---|---|---|
| 1 | [Síntese estratégica](docs/01-strategy.md) | Essência, propósito, posicionamento, valores, três camadas, princípios, tom de voz |
| 2 | [Matriz de tradução](docs/02-translation-matrix.md) | Cada requisito pessoal → decisão de design; tensões resolvidas |
| 3 | [Territórios criativos](docs/03-territories.md) | Corte, Lioz e Pista; recomendação: **Corte** |
| 4 | [Símbolo e identidade](docs/04-symbol-and-identity.md) | Rodela lapidada, wordmark, versões, favicon, usos inadequados |
| 5 | [Fundamentos visuais](docs/05-foundations.md) | Cores, tipografia, layout, densidade, formas, iconografia, movimento |
| 6 | [Arquitetura de tokens](docs/06-tokens.md) | Três níveis, nomes, JSON W3C, CSS, temas personalizados, Figma |
| 7 | [Componentes](docs/07-components.md) | Inventário priorizado e especificações essenciais |
| 8 | [Aplicações demonstrativas](docs/08-applications.md) | Site do produto, playground de IA, experiência educacional |
| 9 | [Plano de implementação](docs/09-implementation-plan.md) | Fases, dependências, critérios de conclusão |
| 10 | [Checklist de validação](docs/10-checklist.md) | Visual, funcional e acessibilidade |
| 11 | [Auditoria de aderência](docs/11-audit.md) | Cada requisito da história, onde foi atendido, lacunas |
| 12 | [Stack técnica e decisões](docs/12-tech-stack.md) | Cada tecnologia escolhida e por quê; decisões abertas |
| 13 | [Stories do Storybook](docs/13-storybook-stories.md) | Como toda story é montada: descrição, cards centralizados, um card com título por variante |
| 14 | [Revisão de lançamento](docs/14-release-review.md) | Cada item do checklist com sua evidência, e o estado de cada lacuna da auditoria para a 1.0 |
| 15 | [Plano de aulas](docs/15-learning-plan.md) | As aulas em `/learn/`: 13 trilhas de frontend moderno, aula por aula, e o que uma aula precisa para ser publicada |
| — | [Decisões técnicas (ADRs)](docs/adr/README.md) | Monorepo, tokens calculados, camadas CSS e decisões propostas |
| — | [Cores e contraste (gerado)](docs/generated/colors-and-contrast.md) | Todos os degraus em HEX e OKLCH; pares verificados nos temas LIMIA e de teste |

## Desenvolvimento

Requer Node 22.23.4 ou mais novo (o Astro 7 exige) e pnpm (`corepack enable`).

```bash
pnpm install
pnpm check
```

`pnpm check` constrói, confere os tipos e roda os testes de todos os pacotes:

| Pacote | O que tem |
|---|---|
| [`@limia-ds/tokens`](packages/tokens) | Tokens em CSS, JS e JSON; `createTheme` para temas próprios; relatório de contraste |
| [`@limia-ds/fonts`](packages/fonts) | Fraunces e Atkinson Hyperlegible hospedadas, com fallbacks de métricas ajustadas |
| [`@limia-ds/stylelint-config`](packages/stylelint-config) | Regras que obrigam os componentes a usar só tokens semânticos |
| [`@limia-ds/react`](packages/react) | Componentes P0 em React e uma paleta de comandos, com Storybook, testes no Chrome e axe em todos os temas |
| [`@limia-ds/ai`](packages/ai) | Permite que um modelo monte telas só com componentes da LIMIA: catálogo, schema de saída, validador com erros corrigíveis, renderizador e exportação para JSX |
| [`@limia-ds/mcp`](packages/mcp) | Servidor MCP: qualquer assistente de IA (Claude, Cursor) consulta o catálogo e os tokens e valida suas telas, sem chamar modelo |

Aplicações:

| App | O que tem | Rodar |
|---|---|---|
| [`apps/site`](apps/site) | O site da LIMIA: landing page que explica o sistema, e as aulas ("Foco visível" primeiro), em inglês e português | `pnpm dev:site` |
| [`apps/docs`](apps/docs) | Site de documentação: fundamentos, temas, acessibilidade e uma página por componente, gerada a partir das stories | `pnpm dev:docs` |
| [`apps/evals`](apps/evals) | Evals da camada de IA: 58 prompts pontuados em telas válidas, só tokens, axe e custo; [resultados](docs/generated/ai-evals.md) | `pnpm evals` |
| [`apps/playground`](apps/playground) | Playground de IA: descreva uma tela e o Claude a monta só com componentes da LIMIA, validada antes de aparecer, com um construtor de temas ao vivo | `pnpm dev:playground` |

Testes das aplicações (axe em claro e escuro, reflow, teclado, quiz): `pnpm test:e2e:apps`. Lighthouse em todas as páginas: `pnpm lighthouse`.

Storybook: `pnpm dev` (ou `pnpm storybook`), na porta 6006. Testes de ponta a ponta (axe, visual, reflow, texto 30% maior): `pnpm test:e2e`. Os testes usam o Google Chrome instalado.

Demonstração dos temas: rode `python3 -m http.server 4174 --directory packages` e abra `http://localhost:4174/tokens/demo/`.

## Paleta e contraste

A paleta é gerada a partir de OKLCH em `packages/tokens`, e os pares semânticos são verificados pela fórmula de contraste do WCAG 2.x:

```bash
node scripts/palette.mjs
```

Gera `docs/generated/colors-and-contrast.md` e `docs/generated/palette.json`. Com `--check`, falha se estiverem desatualizados.

## Símbolo

O símbolo é a **Rodela lapidada**. As versões de referência são geradas a partir da geometria:

```bash
python3 scripts/symbol.py
```

Gera `assets/symbol/rodela/final/` e `assets/symbol/rodela/preview.html`. Os conceitos anteriores ficam em `assets/symbol/archive/`. A versão final será redesenhada no Figma (Fase 1).

## Contexto

A LIMIA começou como o projeto de portfólio "design system com IA": um sistema completo e acessível em que a IA só monta telas com os componentes e tokens dele, com validação automática e evals no CI. Esse plano técnico continua valendo; a marca dá a ele uma identidade autoral. A camada de IA corresponde à Fase 5 do [plano de implementação](docs/09-implementation-plan.md).

## Como contribuir

Contribuições são bem-vindas. Leia o [CONTRIBUTING.md](CONTRIBUTING.md) (em inglês) para a configuração, o fluxo (um pull request para `main` com um changeset) e as regras que toda mudança segue. Todos seguem o [código de conduta](CODE_OF_CONDUCT.md); problemas de segurança devem ser relatados em particular, como no [SECURITY.md](SECURITY.md). A LIMIA está sob a [licença MIT](LICENSE).
