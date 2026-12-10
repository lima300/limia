# 0004. React Aria nos componentes complexos

**Status:** proposto (decisão final no início da Fase 3) · **Data:** 2026-12-10

## Contexto

Tabs, Menu, Combobox, Table, Tooltip e Toast têm comportamento de teclado e de leitor de tela com muitos casos de borda.

## Recomendação

Usar os hooks do **React Aria** nesses componentes e elementos nativos (`<button>`, `<dialog>`, `<select>`, checkbox) nos simples. O estilo continua 100% LIMIA (CSS Modules e tokens).

## Alternativas

- **Radix UI:** boa API, menos cobertura de casos de leitor de tela e de internacionalização.
- **Ariakit:** leve e bem feito; comunidade menor.
- **Escrever do zero:** mais controle, muito mais risco, e nada a provar com isso.

## A confirmar na Fase 3

Peso no bundle de cada componente (limite do `size-limit`) e compatibilidade com a versão do React adotada.
