# 0007. Zod para o schema da camada de IA

**Status:** proposto (decisão final no início da Fase 5) · **Data:** 2026-12-10

## Recomendação

**Zod** para descrever a árvore de UI que a IA pode gerar.

## Por quê

Uma única definição gera o JSON Schema (para o modelo e para o servidor MCP) e os tipos TypeScript (para o renderizador). As mensagens de erro da validação são legíveis o bastante para devolver ao modelo e pedir uma correção.

## Alternativas

- **JSON Schema escrito à mão + Ajv:** padrão aberto, mas os tipos TypeScript ficam em outro lugar e divergem.
- **Valibot:** menor, mas com menos suporte a conversão para JSON Schema.
- **TypeBox:** gera JSON Schema direto; API menos familiar.
