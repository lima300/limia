# 12. Stack técnica e decisões

Cada escolha serve aos mesmos objetivos do design: funcionar bem, ser acessível por padrão e mostrar bom critério para quem lê o código. Este documento diz **o que** foi escolhido e **por quê**. As decisões ficam registradas como ADRs em [`docs/adr/`](adr/README.md).

## 12.1 Repositório e publicação

| Escolha | Por quê |
|---|---|
| **pnpm workspaces** | Vários pacotes (`tokens`, `react`, `ai`, docs, aplicações) num repositório só. O pnpm é rápido, ocupa menos disco e, por ser estrito, acusa quando um pacote usa algo que não declarou. |
| **Turborepo** | Constrói na ordem certa (tokens → componentes → aplicações) e guarda cache: o CI só reconstrói o que mudou. |
| **Changesets** | Cada mudança declara a versão e a linha de changelog que gera. É como design systems reais publicam, e deixa o 1.0 da Fase 6 com histórico limpo. |

Estrutura prevista:

```
packages/
  tokens/        # DTCG JSON, build Style Dictionary, createTheme, relatório de contraste
  react/         # componentes, CSS Modules, histórias do Storybook
  ai/            # manifesto, schema da árvore de UI, validador, renderizador, servidor MCP, evals
apps/
  docs/          # site de documentação
  portfolio/     # página de apresentação pessoal
  playground/    # LIMIA Playground (inclui o construtor de temas)
```

## 12.2 Tokens: uma única fonte

| Escolha | Por quê |
|---|---|
| **Formato W3C Design Tokens (DTCG JSON)** | É o padrão da indústria: Figma, Style Dictionary e outras ferramentas leem o mesmo arquivo. Sem dependência de fornecedor. |
| **Três níveis: primitivos → semânticos → componente** | Os componentes leem só os níveis semântico e de componente, nunca os primitivos. **É essa regra que torna os temas personalizados possíveis** ([6.8](06-tokens.md#68-temas-personalizados)). |
| **Style Dictionary v5** | Gera CSS, JS e JSON a partir do JSON W3C, e monta os `clamp()` da tipografia fluida a partir de `$extensions.limia.fluid`. As cores entram já calculadas pelo `createTheme` ([ADR 0002](adr/0002-tokens-calculados.md)). |
| **CSS Custom Properties com prefixo `--lm-`** | Troca de tema em tempo de execução, sem rebuild e sem JavaScript: basta um atributo (`[data-theme="dark"]`). |
| **Cores em OKLCH + `scripts/palette.mjs`** | O OKLCH mantém os degraus visualmente regulares entre matizes. O script confere o contraste de todos os pares permitidos e, no CI, reprova qualquer mudança de cor que quebre o contraste. |

## 12.3 Componentes

| Escolha | Por quê |
|---|---|
| **React + TypeScript** | É o que a maioria das empresas usa. Props tipadas transformam regras em código: `IconButton` não compila sem `aria-label`. |
| **React Aria nos complexos** (Tabs, Menu, Combobox, Table, Tooltip, Toast) | Teclado e leitor de tela nesses componentes têm dezenas de casos de borda, já testados pela Adobe em vários leitores. Não reescrever é a decisão sênior. |
| **Elementos nativos nos simples** (`<button>`, `<dialog>`, `<select>`, checkbox nativo) | O navegador já faz certo, funciona melhor no celular e não custa JavaScript. |
| **CSS Modules + `@layer`** | Estilo isolado por componente e zero custo em tempo de execução. As camadas `limia.reset → limia.tokens → limia.components → limia.theme` têm prefixo para não colidir com as de outras bibliotecas; o CSS da aplicação fica fora de camadas e vence sem `!important` ([ADR 0003](adr/0003-camadas-css.md)). |
| **stylelint 17 com regras próprias** | `limia/use-tokens` bloqueia cor, medida, duração e peso soltos; `limia/no-primitive-colors` bloqueia cores primitivas. Regras próprias explicam o porquê na mensagem e não dependem de plugins de terceiros. |
| **Fontes hospedadas no próprio site, com fallbacks ajustados** (Fraunces, Atkinson Hyperlegible Next e Mono) | Nenhuma chamada ao Google em tempo de execução (privacidade e velocidade). As fontes de fallback têm métricas ajustadas para o texto não pular quando a fonte real carrega. |

## 12.4 Qualidade

| Escolha | Por quê |
|---|---|
| **Storybook** | Todos os estados à vista e documentados; as histórias também são a base dos testes. |
| **Vitest + Testing Library** | Testes rápidos que verificam o que a pessoa vê e faz, não a implementação. |
| **Playwright + axe + regressão visual** | Teclado num navegador real, checagem automática de acessibilidade em cada história e comparação de capturas nos temas claro, escuro e num tema de teste. |
| **Teste manual com VoiceOver e NVDA, registrado por componente** | Ferramentas automáticas pegam só parte dos problemas de acessibilidade. O registro manual é o que permite afirmar mais na documentação. |

## 12.5 Camada de IA (Fase 5)

| Escolha | Por quê |
|---|---|
| **Manifesto dos componentes + JSON Schema da árvore de UI** | A IA não escreve JSX livre: produz uma árvore que só pode usar componentes, props e tokens que existem. |
| **Validador + renderizador** | Saída inválida é rejeitada com um motivo que o modelo consegue corrigir. É o que torna "IA restrita ao design system" verificável. |
| **Servidor MCP** | Qualquer assistente de IA (Claude, Cursor e outros) pergunta quais componentes existem e como usá-los, e recebe saída validada. |
| **Evals no CI** | Pelo menos 50 prompts avaliados por schema válido, uso só de tokens e violações do axe. Números, não só uma demonstração. |
| **Só nomes de tokens semânticos na saída** | A tela gerada respeita qualquer tema ativo, inclusive os personalizados. |

## 12.6 Decisões abertas (ADRs propostos)

| Decisão | Recomendação | Motivo |
|---|---|---|
| Site de documentação | **Astro** | Conteúdo quase todo estático, rápido, com ilhas de React para os exemplos vivos. |
| Portfólio | **Astro** ou Next.js | Astro se for majoritariamente conteúdo; Next.js se o playground e o portfólio dividirem a mesma aplicação. |
| Biblioteca de schema da camada de IA | **Zod** | Uma única definição gera o JSON Schema e os tipos TypeScript. |
| React Aria | Confirmar na Fase 3 | Já recomendado em [7.1](07-componentes.md#71-inventário-priorizado); alternativas e custos no [ADR 0004](adr/0004-react-aria.md). |

Os registros completos: [0005](adr/0005-site-de-documentacao.md) (site de documentação), [0006](adr/0006-portfolio.md) (portfólio), [0007](adr/0007-schema-da-ia.md) (schema da IA).

## 12.7 Ambiente

- **Node 22.18 ou mais novo** (o projeto usa 22, em `.nvmrc`): os scripts de build são TypeScript executado direto pelo Node, sem compilação.
- **pnpm** (versão fixada em `packageManager`; `corepack enable` instala).
- Versões exatas das dependências, sem `^`, para o build ser reproduzível.
