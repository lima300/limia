# 0001. Monorepo com pnpm, Turborepo e Changesets

**Status:** aceito · **Data:** 2026-12-10

## Contexto

A LIMIA tem pacotes que dependem uns dos outros (tokens → componentes → aplicações) e precisa publicar versões com histórico claro.

## Decisão

- **pnpm workspaces** para os pacotes (`packages/*`) e aplicações (`apps/*`). O pnpm é estrito: um pacote que usa algo que não declarou falha na hora.
- **Turborepo** para rodar build, testes e typecheck na ordem certa, com cache.
- **Changesets** para versões e changelog.
- **Node 22.18 ou mais novo:** os scripts de build são TypeScript executado direto pelo Node (remoção de tipos), sem etapa de compilação. Por isso o `tsconfig` usa `erasableSyntaxOnly` (sem `enum` nem `namespace`).

## Alternativas

- **Nx:** mais recursos, mais configuração. Sobra para o tamanho do projeto.
- **npm ou Yarn workspaces:** funcionam, mas não acusam dependências não declaradas.
- **Repositórios separados:** cada mudança nos tokens viraria uma publicação antes de chegar aos componentes.

## Consequências

Quem contribui precisa do pnpm (`corepack enable`). Um changeset por mudança publicada.
