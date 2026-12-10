# 0005. Astro para o site de documentação

**Status:** proposto (decisão final no início da Fase 4) · **Data:** 2026-12-10

## Recomendação

**Astro**, com MDX e ilhas de React para os exemplos interativos.

## Por quê

A documentação é quase toda conteúdo estático. O Astro entrega HTML sem JavaScript por padrão e carrega React só onde há exemplo vivo, o que ajuda a cumprir LCP < 2,0s e INP < 200ms.

## Alternativas

- **Storybook como site:** ótimo para estados, fraco para texto longo e guias.
- **Next.js:** capaz, mas carrega mais JavaScript para um site de conteúdo.
- **Docusaurus:** pronto, mas com visual e estrutura próprios difíceis de levar para a identidade da LIMIA.
