# Figma: estado do arquivo de componentes

Arquivo: [LIMIA Design System](https://www.figma.com/design/mbnRFaG4gaR5YxeTZhm9B2) (file key `mbnRFaG4gaR5YxeTZhm9B2`)
Atualizado em: 2026-12-09

## Limites do plano Starter (descobertos na construção)

- **1 modo por coleção de variáveis.** Por isso existem duas coleções de cor com os mesmos nomes: `Color` (Light) e `Color (Dark)`. No plano Professional, juntar as duas em uma coleção com modos Light/Dark.
- **3 páginas por arquivo.** Páginas: `Fundamentos`, `Componentes`, `Revisão — Light e Dark`. Os grupos de componentes viram Sections dentro de `Componentes`.
- **Cota de chamadas do servidor MCP do Figma.** A construção parou quando a cota acabou (ver "Pendente").

## Pronto

**Variáveis**
- `Primitives` (89, escondidas): paleta OKLCH de `docs/generated/palette.json`, code syntax `var(--lm-color-*)`
- `Color` (58, Light) e `Color (Dark)` (58): semânticas com alias para as primitivas; escopos definidos
- `Spacing` (15, base 4px) e `Radius` (6)

**Estilos:** 18 de texto (display em Fraunces, heading/body/label/caption/overline em Atkinson Hyperlegible Next, code em Atkinson Hyperlegible Mono) e 3 de efeito (`elevation/1-3`, sombras com tom de casca).

**Página Componentes**
| Section | Componentes (variantes) |
|---|---|
| Base — Ícones e Spinner | 32 ícones Lucide (traço 1,5px) · Spinner (3) |
| Ações | Button (40: 5 variantes × 6 estados em md + sm/lg) · IconButton (18) · Link (6) |
| Formulários | TextField (10) · Textarea (5) · Select (5) · Combobox (2) · Checkbox (12) · Radio (8) · Switch (8) |

Decisões de construção:
- Foco = anel de 2px casca-950 afastado 2px + halo de polpa, desenhado como retângulos (`focus-ring`, `focus-halo`), porque as sombras com variável não renderizaram.
- Propriedades de componente: rótulo (TEXT), ícones (BOOLEAN + INSTANCE_SWAP).

## Parte 2 em HTML

A cota do MCP acabou. Por decisão do usuário, os componentes restantes estão em [design/prototipos/componentes.html](prototipos/componentes.html), em claro e escuro, com os mesmos tokens. Para levar ao Figma, use o plugin html.to.design: pela extensão do Chrome com a página aberta, ou servindo a pasta (`python3 -m http.server 4173 --directory design/prototipos`) e importando a URL.

Na página: marca (rodela + assinatura), Tabs, Breadcrumbs, Menu, cabeçalho (desktop/celular), SideNav, Command palette, Card (static/interactive/featured), Badge, List, Table, Timeline, Quote, CodeBlock, Progress, Tooltip, Popover, Dialog (padrão e destrutivo), Drawer, Toast, Alert, EmptyState, ErrorState, Skeleton, Spinner, fundamentos (paleta, tipografia, espaço, raios, elevação, primitivas de layout) e uma tela de aula composta nos dois temas.

## Achados da validação

- **Contraste da borda de controle no escuro:** `border/control` (casca-500) dá 2,76:1 sobre `surface/raised` (casca-800), abaixo dos 3:1 de WCAG 1.4.11 (aparece em checkbox dentro de Drawer/Dialog). Sobre casca-900 dá 3,51:1. Proposta: trocar para casca-400 no escuro (4,28:1 sobre casca-800, 5,45:1 sobre casca-900) e adicionar o par ao `scripts/palette.mjs`.
- Foco das variantes Focus de Checkbox/Radio/Switch no Figma: o halo encosta no rótulo; aumentar o espaço.

## Pendente no Figma (se voltar a ter cota ou plano Professional)

- Juntar `Color` e `Color (Dark)` em uma coleção com dois modos
- Importar a parte 2 do HTML e substituir por componentes nativos com variáveis

## Diferenças a levar para o Figma (Fase 2)

O código passou a ser a fonte da verdade (`packages/tokens`). Na próxima sincronização:

- **Papéis novos:** `color/selection/fg` e `color/highlight/fg` (casca-950 nos dois modos). Sem eles, o texto selecionado no escuro ficava claro sobre lima-400 (1,42:1); o modo estrito do build pegou o erro. Também `color/shadow/color` (casca-950 no claro, preto no escuro), que dá o tom das sombras.
- **`color/focus/halo` no escuro:** casca-700 (como no protótipo HTML), não casca-900, que some sobre a superfície.
- **`color/overlay/scrim`:** casca-950 a 50% no claro e preto a 60% no escuro (a transparência agora faz parte do token).
- **Tipografia fluida:** os `clamp()` de `display-xl/lg/md` foram recalculados para ir de 400px a 1280px ([05-fundamentos](../docs/05-fundamentos.md)).
- **Pendente de antes:** `border/control` no escuro (casca-500 sobre casca-800 = 2,76:1). Continua fora dos pares conferidos, como combinado.
