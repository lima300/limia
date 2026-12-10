# 7. Componentes e comportamento

## 7.1 Inventário priorizado

**P0** = necessário para a primeira aplicação (portfólio) e para a camada de IA. **P1** = produto e educação. **P2** = quando houver demanda real.

| Grupo | Componente | Prioridade | Base de comportamento | Depende de |
|---|---|---|---|---|
| Layout | Stack, Grid, Box, Container | P0 | Próprio | Tokens de espaço |
| Ações | Button | P0 | Próprio (`<button>`) | Tokens, ícones |
| | Link | P0 | Próprio (`<a>`) | — |
| | IconButton | P0 | Próprio | Button, Tooltip |
| Formulários | TextField, Textarea | P0 | Próprio + `<label>` nativo | Field (rótulo, ajuda, erro) |
| | Checkbox, Radio, Switch | P0 | Nativos estilizados | Field |
| | Select | P0 | `<select>` nativo estilizado | Field |
| | Combobox | P1 | React Aria | Popover, Listbox |
| Navegação | Tabs | P0 | React Aria | — |
| | Breadcrumbs | P1 | Próprio (`<nav>` + `<ol>`) | Link |
| | Menu | P1 | React Aria | Popover |
| | Nav lateral / cabeçalho | P1 | Próprio | Link, Menu |
| | Command palette (⌘K) | P2 | React Aria (Combobox) | Dialog, Combobox |
| Conteúdo | Card | P0 | Próprio | — |
| | List | P1 | Próprio | — |
| | Table (ordenação) | P1 | React Aria | — |
| | Timeline, Quote | P1 | Próprio | — |
| | CodeBlock | P1 | Próprio | Tipografia mono |
| Indicadores | Badge | P0 | Próprio | — |
| | Progress | P1 | `<progress>` / `role="progressbar"` | — |
| Overlays | Tooltip | P0 | React Aria | — |
| | Popover | P1 | `popover` nativo ou React Aria | — |
| | Dialog | P0 | `<dialog>` nativo ou React Aria | — |
| | Drawer | P1 | Dialog | Dialog |
| Feedback | Alert (inline) | P0 | Próprio (`role="status"`/`"alert"`) | Ícones |
| | Toast | P1 | React Aria (Toast) | — |
| Estados | EmptyState | P0 | Próprio | Button |
| | Skeleton, Spinner | P0 | Próprio | Tokens de movimento |
| | ErrorState | P1 | Próprio | EmptyState |

**Por que React Aria nos complexos e nativo ou próprio nos simples:** comportamento de teclado e leitor de tela em Combobox, Menu, Tabs e Table tem dezenas de casos de borda. Reescrever isso não demonstra competência; escolher bem o que não reinventar, sim. Essa decisão vira um ADR na Fase 3.

## 7.2 Especificações essenciais

### Button

- **Anatomia:** contêiner · ícone à esquerda (opcional) · rótulo · ícone à direita (opcional) · indicador de carregamento.
- **Variantes:**
  - `primary`: ação principal. **No máximo uma por contexto** (o foco do empreendedor: uma decisão clara).
  - `secondary`: borda `color.border.control`, fundo de superfície.
  - `ghost`: sem borda; para barras de ferramentas.
  - `danger`: ações destrutivas, `danger-600` com texto branco (5,86:1).
  - `accent` (só camada expressiva): fundo polpa, texto casca-950. Para CTAs de herói em fundo escuro.
- **Tamanhos:** `sm` 32px, `md` 40px, `lg` 48px (ver [5.4](05-fundamentos.md#54-densidade-e-dimensões-de-componentes)).
- **Estados:** repouso · hover (fundo um degrau mais escuro; claro no tema escuro) · foco (anel de foco) · pressionado (`scale(0.98)`) · desabilitado · carregando (spinner substitui o ícone, rótulo mantido, `aria-busy="true"`, largura não muda).
- **Responsivo:** em telas menores que 640px, CTAs principais de formulário ocupam a largura total.
- **Acessibilidade:** `<button>` nativo; `type` explícito; desabilitado com `aria-disabled` quando precisa continuar focável para explicar o motivo; rótulo com verbo ("Salvar alterações", não "OK").

### Link

- **Anatomia:** texto · sublinhado · ícone de link externo (quando sai do site).
- **Visual:** cor do texto `casca-700` no claro e `lime-300` no escuro. Sublinhado de 1px na cor polpa (`lime-600` / `lime-400`), afastado 3px (`text-underline-offset`). No hover, o sublinhado engrossa para 2px. **O sublinhado é a assinatura**: um traço de polpa sob o texto.
- **Acessibilidade:** links em texto corrido sempre sublinhados (não dependem de cor); texto descreve o destino; links externos anunciam "abre em nova aba" quando for o caso.

### IconButton

- Mesmos tamanhos e variantes do Button, quadrado.
- `aria-label` obrigatório (a tipagem do componente exige); Tooltip com o mesmo texto ao focar ou passar o mouse.
- Área clicável mínima de 24px; 44px em toque.

### TextField (e Field)

- **Anatomia:** rótulo · indicador de obrigatório ou opcional · campo · ícone ou prefixo (opcional) · texto de ajuda · mensagem de erro · contador (opcional).
- **Variantes:** texto, e-mail, senha (com botão de mostrar), busca, número.
- **Tamanhos:** `sm` 32px, `md` 40px, `lg` 48px.
- **Estados:** repouso (borda `lioz-500`) · hover (borda `lioz-600`) · foco (anel de foco + borda `casca-950`) · preenchido · inválido (borda `danger-600` + ícone + mensagem) · desabilitado · somente leitura.
- **Responsivo:** rótulo sempre acima do campo (evita truncar textos longos em PT-BR).
- **Acessibilidade:** `<label for>` sempre visível (placeholder nunca substitui rótulo); ajuda e erro ligados por `aria-describedby`; `aria-invalid="true"` no erro; erros anunciados ao enviar, com foco no primeiro campo inválido; `autocomplete` correto (WCAG 1.3.5); marcar os opcionais em vez dos obrigatórios quando a maioria for obrigatória.

### Checkbox, Radio e Switch

- **Base:** inputs nativos com aparência própria (`appearance: none`), preservando o comportamento nativo.
- **Checkbox:** 20px, `radius-sm`; marcado = fundo casca-800 (escuro: polpa) com check desenhado em 140ms; estado indeterminado.
- **Radio:** 20px circular; sempre em grupo com `<fieldset>` e `<legend>`.
- **Switch:** 36 × 20px; `role="switch"`, `aria-checked`; rótulo descreve o que liga ("Notificações por e-mail"), não o estado. Para mudanças com efeito imediato; em formulários com botão de enviar, use Checkbox.
- **Acessibilidade:** o rótulo inteiro é clicável; área total de no mínimo 24px de altura.

### Select

- `<select>` nativo estilizado no P0 (melhor experiência no celular e com leitores de tela). Opções longas ou com busca usam Combobox (P1).

### Tabs

- **Anatomia:** lista de abas · aba (rótulo, ícone opcional, contador opcional) · indicador · painel.
- **Visual:** indicador de 2px abaixo da aba ativa, deslizando em 220ms; casca-800 no claro, polpa no escuro.
- **Acessibilidade:** padrão ARIA de abas (React Aria): setas movem entre abas, Home e End vão às pontas, ativação automática quando o conteúdo carrega rápido; `aria-controls` e `aria-labelledby` ligando aba e painel.
- **Responsivo:** abas que não cabem rolam horizontalmente com indicação visual de que há mais; não quebram em duas linhas.

### Card

- **Anatomia:** mídia (opcional) · sobretítulo · título · descrição · metadados · ações.
- **Variantes:** `static` (só borda), `interactive` (o card todo é um link: título com `<a>` e pseudo-elemento cobrindo o card, sem aninhar elementos interativos), `featured` (camada expressiva, imagem com máscara em arco).
- **Estados (interactive):** hover com `elevation-1` e título sublinhado; foco com anel de foco no card inteiro.
- **Acessibilidade:** título como heading no nível correto da página; só um link principal por card.

### Alert e Toast

- **Alert (inline):** ícone + título + texto + ação opcional. Variantes `info`, `success`, `warning`, `danger` com fundo `*-50` e texto `*-700` ou `*-800`. `role="status"` para informações, `role="alert"` só para erros que exigem atenção imediata.
- **Toast:** confirmação de ações ("Salvo"). Fica pelo menos 6 segundos e pausa com hover e foco; nunca carrega a única via para uma ação importante; região `aria-live="polite"`; empilha no máximo 3.

### Dialog e Drawer

- **Base:** `<dialog>` com `showModal()` (top layer nativo, foco preso, `Esc` fecha) ou React Aria.
- **Anatomia:** título · conteúdo · ações (primária à direita no desktop, empilhadas no celular com a primária no topo).
- **Visual:** `radius-xl`, `elevation-3`, fundo do overlay `casca-950` a 50%.
- **Acessibilidade:** foco vai para o primeiro elemento útil (ou o título, em diálogos longos); volta ao elemento que abriu ao fechar; `aria-labelledby` no título; diálogo destrutivo foca no botão "Cancelar".
- **Drawer:** mesmo comportamento, entrando pela lateral (desktop) ou por baixo (celular).

### Tooltip

- Texto curto e complementar; nunca contém informação essencial ou elementos interativos.
- Abre com hover após 500ms e com foco imediatamente; fecha com `Esc`; pode ser alcançado com o ponteiro sem sumir (WCAG 1.4.13).

### EmptyState, carregamento e erro

- **EmptyState:** ilustração em estilo "corte" (opcional) · título-convite · uma frase · uma ação. Hospitalidade de hotel: dizer onde a pessoa está e o que pode fazer.
- **Skeleton:** blocos em `lioz-100` (escuro: `casca-800`) com pulso de opacidade; respeita movimento reduzido; aparece só após 300ms de espera (evita piscar).
- **Spinner:** para ações curtas em botões; acompanhado de texto de status para leitores de tela (`role="status"`).
- **ErrorState:** o que aconteceu, o que a pessoa pode fazer, e um botão de tentar de novo. Nunca mostra mensagem técnica crua.

## 7.3 A personalidade no uso diário

A marca não vive só no herói da página inicial. Nos componentes de todo dia, ela aparece assim:

| Detalhe | Onde | Traço de personalidade |
|---|---|---|
| Sublinhado de polpa nos links | Todo texto com link | Energia discreta, assinatura |
| Seleção de texto em lima-200 | Qualquer texto selecionado | Alto astral em um gesto cotidiano |
| Halo lima no anel de foco | Navegação por teclado | Acessibilidade com identidade (a pessoa que usa teclado também vê a marca) |
| Check que se desenha em 140ms | Checkbox | Precisão e resposta imediata (videogame) |
| Curva "pouso" nas entradas | Menus, toasts, diálogos | Suavidade da aviação |
| Tema escuro verde-casca | Toda a interface | Profundidade e calor |
| Textos de erro que ensinam | Formulários | Generosidade, ensino |
| Estados vazios com convite | Listas, buscas | Hospitalidade |
| Números tabulares | Tabelas e métricas | Precisão de instrumento |
| Cantos de 8px que ecoam os gomos arredondados do símbolo | Botões e campos | Coerência com a identidade |
| Um momento expressivo por tela | Título em Fraunces, faixa de casca ou destaque lima | Streetwear e old money com o mesmo peso |
| Segredo na paleta de comandos | Digitar "limia" gira a rodela um gomo | Mundos de videogame: recompensa para quem explora |
