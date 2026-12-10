# 0006. Portfólio em Astro, separado do Playground

**Status:** proposto (decisão final no início da Fase 4) · **Data:** 2026-12-10

## Recomendação

**Astro** para o portfólio e uma aplicação React (Vite) separada para o Playground.

## Por quê

O portfólio é conteúdo com poucos trechos interativos; o Playground é uma aplicação com estado, streaming e chamadas a um modelo. Separar mantém o portfólio leve. Se o Playground precisar de rotas de servidor (por exemplo, para guardar a chave da API do modelo fora do navegador), a alternativa é **Next.js para os dois**.

## A confirmar na Fase 4

Onde roda a chamada ao modelo da Fase 5, porque é ela que decide se precisamos de servidor.
