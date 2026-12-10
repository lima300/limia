# 0003. Camadas CSS com prefixo `limia.`

**Status:** aceito · **Data:** 2026-12-10

## Contexto

A ordem planejada era `reset → tokens → components → theme → app`. Nomes genéricos colidem com os de outras bibliotecas: o Tailwind 4, por exemplo, declara `@layer theme, base, components, utilities`. Camadas com o mesmo nome se fundem.

## Decisão

```css
@layer limia.reset, limia.tokens, limia.components, limia.theme;
```

O CSS da aplicação fica **fora de camadas**. Pela regra do CSS, estilo sem camada vence qualquer camada, então a aplicação sobrescreve a LIMIA sem `!important` e sem brigar com especificidade. Temas personalizados entram em `limia.theme` e vencem os tokens padrão mesmo com seletores de mesma especificidade.

## Consequências

O stylelint da LIMIA proíbe `!important`. Quem usa a LIMIA com outra biblioteca que também usa camadas não tem conflito de nomes.
