# 5. Fundamentos visuais

> Valores iniciais concretos. A tabela completa de cores, com todos os degraus em HEX e OKLCH e os contrastes calculados, está em [`generated/cores-e-contraste.md`](generated/cores-e-contraste.md), gerada por `node scripts/palette.mjs`.

## 5.1 Cores

### Famílias

| Família | Token | Papel | Valor de referência | Por quê |
|---|---|---|---|---|
| **Casca** | `casca-*` | Estrutura, autoridade, ação principal no tema claro, fundo do tema escuro | `casca-800` #1C3A29 · `oklch(32% 0.048 158)` | Verde profundo de durabilidade (old money, carros de corrida, garrafas de vidro escuro) sem ser preto. Liga-se ao nome: a casca da lima |
| **Polpa** | `lime-*` | Energia, foco no tema escuro, seleção, progresso, conquista | `lime-400` #BDE33A · `oklch(86% 0.19 122)` | O alto astral da marca. Usada em doses pequenas, por isso marca presença |
| **Lioz** | `lioz-*` | Superfícies, textos secundários, bordas | `lioz-50` #FCFAF6 · `lioz-700` #585550 | Neutro de pedra quente: arquitetura clássica e a ponte Portugal-Brasil. Calor sem amarelar |
| **Atlântico** | `atlantico-*` | Secundária expressiva: ilustrações, gráficos, destaques editoriais | `atlantico-600` #2A5FAB | O oceano entre as duas margens: viagem, idiomas, perspectiva internacional. Não é o "azul de tecnologia": é profundo e aparece pouco |

**Por que não verde e amarelo?** Casca e polpa vêm do nome, não da bandeira. Para evitar a leitura nacionalista, a polpa nunca aparece com amarelo saturado e azul-royal ao mesmo tempo.

### Cores de feedback (separadas da marca)

| Papel | Família | Texto (claro / escuro) | Fundo suave (claro) | Sempre acompanhado de |
|---|---|---|---|---|
| Sucesso | `success-*` (matiz 165, verde-azulado) | `success-700` / `success-300` | `success-50` | Ícone de check + texto |
| Atenção | `warning-*` (matiz 75) | `warning-800` / `warning-300` | `warning-50` | Ícone de alerta + texto |
| Erro | `danger-*` (matiz 27) | `danger-700` / `danger-300` | `danger-50` | Ícone de erro + texto |
| Informação | `info-*` (matiz 238) | `info-700` / `info-300` | `info-50` | Ícone de informação + texto |

**Regras para evitar ambiguidade entre marca e feedback:**
1. A polpa (lima) **nunca** comunica sucesso, e a casca nunca comunica estado. São cores de marca.
2. O sucesso usa um verde-azulado (matiz 165) com croma mais alto que a casca (matiz 158, croma baixo), e **sempre** vem com ícone e texto.
3. Nenhum estado é comunicado só por cor (WCAG 1.4.1).

### Papéis semânticos por tema

| Papel | Tema claro | Tema escuro |
|---|---|---|
| Fundo da página | `lioz-50` #FCFAF6 | `casca-950` #07180F |
| Superfície (cards, campos) | `white` #FFFFFF | `casca-900` #0F271A |
| Superfície rebaixada | `lioz-100` #F6F3EE | `casca-950` |
| Superfície elevada (menus, diálogos) | `white` + sombra | `casca-800` #1C3A29 |
| Texto principal | `casca-950` #07180F | `lioz-50` |
| Texto secundário | `lioz-700` #585550 | `lioz-300` #D8D3CC |
| Texto discreto (legendas, placeholder) | `lioz-600` #75716B | `lioz-400` #BBB7AF |
| Borda sutil (divisores) | `lioz-200` #ECE7E0 | `casca-800` |
| Borda de controle (campos) | `lioz-500` #96928B | `casca-500` #538066 |
| Ação primária: fundo / texto | `casca-800` / `white` | `lime-400` / `casca-950` |
| Ação primária: hover | `casca-900` | `lime-300` |
| Link | `casca-700` + sublinhado `lime-600` | `lime-300` + sublinhado `lime-400` |
| Anel de foco | `casca-950` 2px + halo `lime-300` | `lime-400` 2px |
| Seleção de texto | fundo `lime-200`, texto `casca-950` | fundo `lime-400`, texto `casca-950` |
| Destaque (marca-texto, novidade) | fundo `lime-200` | fundo `lime-400` com texto `casca-950` |
| Progresso | trilho `lioz-200`, preenchimento `casca-800` com ponta `lime-400` | trilho `casca-800`, preenchimento `lime-400` |

**Tema escuro com tratamento próprio:** não é a inversão do claro. O fundo é verde-casca profundo, não preto, o que dá calor e profundidade (a "maturação" do uísque). A polpa assume a ação primária e o foco, porque no escuro ela tem contraste alto (12,4:1 com casca-950) e vira a protagonista. As sombras perdem força e a elevação passa a ser feita por superfícies mais claras.

### Proporções de uso

| Contexto | Lioz e superfícies | Casca | Atlântico e feedback | Polpa |
|---|---|---|---|---|
| Interface funcional (tema claro) | ~70% | ~18% | ~4% | **≤10%** |
| Interface funcional (tema escuro) | — (casca é o fundo) | ~80% | ~5% | ~15% |
| Camada expressiva (capas, heróis) | livre | livre | ≤10% | até 30% |

### Um momento expressivo por tela

Streetwear e old money têm o mesmo peso na LIMIA. Por isso, toda tela funcional tem **um, e só um,** momento expressivo, escolhido entre:

- título da página em Fraunces (`display-md`);
- faixa ou card de resumo em casca escura dentro de uma página clara;
- destaque em polpa (bloco de novidade, métrica principal, chamada de ação no tema escuro).

O momento expressivo nunca é um controle de formulário, uma mensagem de erro ou um elemento de navegação.

### Contraste: proposto × verificado

- **Verificado por cálculo** (fórmula do WCAG 2.x, ver [tabela gerada](generated/cores-e-contraste.md)): todos os 35 pares semânticos de uso permitido passam no mínimo exigido. Exemplos: texto principal 17,57:1; texto secundário 7,12:1; texto discreto 4,65:1 sobre a página; borda de campo 3,10:1; texto sobre polpa 12,40:1.
- **Ainda não verificado:** renderização em telas reais (OLED, telas de baixo brilho), modo de alto contraste do Windows (`forced-colors`), percepção por pessoas com deficiência de visão de cores, e o novo método APCA. Por isso **não declaramos conformidade**.
- **Proibido por cálculo:** polpa como texto ou ícone sobre fundo claro (1,48:1). Para texto verde no claro, use `lime-700` (4,68:1) apenas em tamanhos grandes ou, melhor, `casca-700`.

## 5.2 Tipografia

### Famílias

| Papel | Família | Fallback | Licença | Por quê |
|---|---|---|---|---|
| **Expressão da marca** (títulos editoriais, heróis, citações) | **Fraunces** (variável: `opsz`, `wght`, `SOFT`, `WONK`) | "Iowan Old Style", Georgia, serif | SIL OFL | Serifa com eixo de tamanho óptico: clássica nos tamanhos grandes (proporção, elegância) e com o eixo `SOFT` que arredonda as serifas, trazendo calor. Usar `SOFT 50`, `WONK 0` |
| **Interface e leitura** | **Atkinson Hyperlegible Next** (variável) | system-ui, -apple-system, "Segoe UI", Roboto, sans-serif | SIL OFL | Criada pelo Braille Institute para leitores com baixa visão. É a escolha que materializa "tornar o aprendizado acessível". Herdada da direção Maré |
| **Código** | **Atkinson Hyperlegible Mono** | ui-monospace, "SF Mono", Menlo, Consolas, monospace | SIL OFL | Mesma lógica de diferenciação de caracteres (0/O, 1/l/I), coerente com a sans |

**A validar:** (1) Fraunces contra Newsreader, para medir se a primeira soa como tendência; (2) disponibilidade e cobertura de itálicos e pesos da família Next e da Mono no Google Fonts na hora de implementar; (3) se vale licenciar uma display de fundição brasileira no futuro, para reforçar a origem (pesquisar fundições independentes brasileiras).

### Escala tipográfica

Base 16px. Razão de 1,25 na interface; títulos editoriais fluidos com `clamp()`, do tamanho mínimo em 400px ao máximo em 1280px de largura (gerado pelo build dos tokens).

| Token | Família | Tamanho | Entrelinha | Espaçamento | Peso | Uso |
|---|---|---|---|---|---|---|
| `display-xl` | Fraunces | `clamp(3rem, 1.8636rem + 4.5455vw, 5.5rem)` (48→88px) | 1.02 | -0.02em | 400 | Herói do portfólio |
| `display-lg` | Fraunces | `clamp(2.5rem, 1.8182rem + 2.7273vw, 4rem)` (40→64px) | 1.05 | -0.015em | 400 | Capas de seção, estudos de caso |
| `display-md` | Fraunces | `clamp(2rem, 1.5455rem + 1.8182vw, 3rem)` (32→48px) | 1.1 | -0.01em | 500 | Títulos de aula, citações |
| `heading-xl` | Atkinson | 2rem (32px) | 1.2 | -0.01em | 700 | Título de página em produto |
| `heading-lg` | Atkinson | 1.5rem (24px) | 1.25 | -0.005em | 700 | Seções |
| `heading-md` | Atkinson | 1.25rem (20px) | 1.3 | 0 | 700 | Cards, diálogos |
| `heading-sm` | Atkinson | 1.125rem (18px) | 1.4 | 0 | 700 | Grupos |
| `body-lg` | Atkinson | 1.125rem (18px) | 1.65 | 0 | 400 | Leitura longa (aulas, artigos) |
| `body-md` | Atkinson | 1rem (16px) | 1.6 | 0 | 400 | Texto padrão de interface |
| `body-sm` | Atkinson | 0.875rem (14px) | 1.5 | 0.005em | 400 | Texto de apoio, tabelas compactas |
| `label-md` | Atkinson | 0.875rem (14px) | 1.25 | 0.01em | 600 | Rótulos, botões |
| `caption` | Atkinson | 0.75rem (12px) | 1.4 | 0.02em | 400 | Legendas, metadados. Mínimo absoluto |
| `overline` | Atkinson | 0.75rem (12px) | 1.3 | 0.08em | 700, caixa-alta | Sobretítulos. Testar acentos em caixa-alta (Á, Ê, Ç) |
| `code` | Atkinson Mono | 0.9em do contexto | 1.6 | 0 | 400 | Código inline e em bloco |

**Regras:**
- Largura de leitura: 60 a 72 caracteres; padrão `max-width: 66ch` em textos longos.
- Fraunces só em tamanhos a partir de 32px e nunca em rótulos, botões ou tabelas. No produto, pode aparecer no título da página como o momento expressivo da tela.
- No máximo dois pesos por família em uma mesma tela.
- Dados numéricos com `font-variant-numeric: tabular-nums` (precisão dos instrumentos).
- Nada abaixo de 12px. Texto escala com o zoom do navegador (tamanhos em `rem`).

### Português do Brasil e carregamento

- Subconjuntos **latin + latin-ext** em WOFF2, hospedados no próprio domínio (sem depender de terceiros, melhor privacidade e cache).
- `font-display: swap` com fallback ajustado por `size-adjust`, `ascent-override` e `descent-override` para reduzir o deslocamento de layout (CLS).
- Pré-carregar só a Atkinson regular (`<link rel="preload">`); Fraunces carrega sob demanda nas páginas que a usam.
- Testar com frases reais: "Ação, coração, pêssego, über, Ångström, 1º, R$ 1.234,56".
- Orçamento: até 120 KB de fontes na primeira visita.

## 5.3 Layout e dimensões

### Unidade base e espaçamento

Unidade base: **4px**. O ritmo regular dos intervalos é a tradução do treino esportivo: cadência previsível.

| Token | Valor | Uso típico |
|---|---|---|
| `space-0` | 0 | — |
| `space-0-5` | 2px | Ajustes ópticos |
| `space-1` | 4px | Ícone e texto colados, gaps mínimos |
| `space-2` | 8px | Gap entre ícone e rótulo, entre chips |
| `space-3` | 12px | Padding interno de controles compactos |
| `space-4` | 16px | Padding de controles, gap de formulário |
| `space-5` | 20px | Margem lateral no celular |
| `space-6` | 24px | Padding de cards, gutter |
| `space-8` | 32px | Entre grupos |
| `space-10` | 40px | — |
| `space-12` | 48px | Entre seções no celular |
| `space-16` | 64px | Entre seções no tablet |
| `space-20` | 80px | — |
| `space-24` | 96px | Entre seções no desktop |
| `space-32` | 128px | Respiro de heróis |

### Breakpoints, grid e containers

| Faixa | Largura | Colunas | Margem | Gutter |
|---|---|---|---|---|
| Base (celular) | < 640px | 4 | 20px | 16px |
| `sm` | ≥ 640px | 8 | 32px | 24px |
| `md` | ≥ 768px | 8 | 40px | 24px |
| `lg` | ≥ 1024px | 12 | 48px | 24px |
| `xl` | ≥ 1280px | 12 | 64px | 32px |
| `2xl` | ≥ 1536px | 12 | auto (container centrado) | 32px |

| Container | Largura máxima | Uso |
|---|---|---|
| `prose` | 720px | Leitura longa |
| `content` | 1120px | Páginas de conteúdo |
| `wide` | 1280px | Produto, galerias |
| `full` | 100% | Heróis, app shell |

**Prefira container queries** (`@container`) para componentes; breakpoints de viewport ficam para o layout da página.

### Proporção, alinhamento e espaço em branco

- **Proporções clássicas** para imagens: 2:3 (retrato), 3:2 (paisagem), 3:4, 4:5 (social), 16:9 (vídeo).
- **Gesto contemporâneo:** composições editoriais assimétricas em 5/7 ou 4/8 colunas, com o texto na menor e a imagem na maior (ou o inverso).
- **Um protagonista por composição** (empratamento): cada seção tem um elemento dominante; o resto é apoio.
- Alinhamento à esquerda como padrão (melhor leitura em PT-BR); centralizado apenas em heróis curtos e estados vazios.
- Ritmo vertical: espaços entre seções em múltiplos de 16; dentro de componentes, múltiplos de 4.

## 5.4 Densidade e dimensões de componentes

| Tamanho | Altura | Padding horizontal | Fonte | Uso |
|---|---|---|---|---|
| `sm` | 32px | 12px | `label-md` (14px) | Tabelas, barras de ferramentas, densidade compacta |
| `md` (padrão) | 40px | 16px | `label-md` | Formulários e ações gerais |
| `lg` | 48px | 20px | 16px, peso 600 | CTAs de página, celular |

- **Densidade confortável** é o padrão; **compacta** (atributo `data-density="compact"`) reduz alturas em um degrau para tabelas e painéis do produto.
- **Alvos de toque:** mínimo de 24 × 24px (WCAG 2.5.8 AA). Em `@media (pointer: coarse)`, controles `sm` ganham área de toque de 44px via pseudo-elemento, sem mudar o visual.

## 5.5 Formas, bordas e profundidade

### Raios

| Token | Valor | Uso | Por quê |
|---|---|---|---|
| `radius-none` | 0 | Tabelas, divisores, imagens de borda a borda | Estrutura, ortogonalidade da arquitetura |
| `radius-sm` | 4px | Checkbox, badges, tooltips | Precisão em peças pequenas |
| `radius-md` | 8px | Botões, campos, menus | Equilíbrio entre precisão e calor; ecoa os cantos arredondados dos gomos do símbolo |
| `radius-lg` | 12px | Cards, popovers | Superfícies acolhedoras |
| `radius-xl` | 20px | Diálogos, drawers, imagens de destaque | Curva generosa da arquitetura brasileira |
| `radius-arch` | `999px 999px 0 0` | **Só na camada expressiva:** moldura de imagens em arco | Arco clássico europeu encontrando a curva moderna |
| `radius-full` | 9999px | Avatares, switch, pílulas | — |

### Bordas e divisores

- `border-width-1` (1px): padrão para cards, campos e divisores.
- `border-width-2` (2px): estado selecionado, item ativo, foco.
- Divisores em `lioz-200` (claro) ou `casca-800` (escuro); usar com moderação, preferindo espaço em branco para separar.
- Bordas de campos usam `lioz-500` (3,10:1, passa no 1.4.11).

### Foco

```css
:focus-visible {
  outline: 2px solid var(--lm-color-focus-ring);   /* casca-950 no claro, lima-400 no escuro */
  outline-offset: 2px;
  box-shadow: 0 0 0 6px var(--lm-color-focus-halo); /* halo lima no claro; decorativo */
}
```

O anel sólido garante o contraste (18,3:1 no claro, 10,7:1 no escuro). O halo lima é a assinatura da marca e não carrega a função de contraste.

### Elevação e sombras

As sombras usam o tom da casca, não preto puro, para manter o calor.

| Nível | Token | Valor (tema claro) | Uso |
|---|---|---|---|
| 0 | `elevation-0` | sem sombra, borda 1px | Cards em repouso, a maior parte da interface |
| 1 | `elevation-1` | `0 1px 2px rgb(7 24 15 / 0.06), 0 1px 3px rgb(7 24 15 / 0.08)` | Cards clicáveis em hover, barras fixas |
| 2 | `elevation-2` | `0 4px 12px rgb(7 24 15 / 0.10), 0 2px 4px rgb(7 24 15 / 0.06)` | Menus, popovers, tooltips |
| 3 | `elevation-3` | `0 16px 40px rgb(7 24 15 / 0.16), 0 4px 12px rgb(7 24 15 / 0.08)` | Diálogos, drawers |

**Tema escuro:** sombras com opacidade dobrada e, principalmente, superfícies mais claras a cada nível (`casca-900` → `casca-800` → `casca-700`) com borda de 1px em `rgb(252 250 246 / 0.08)`. É a lógica de luz e sombra do concreto: profundidade por tom, não por efeito.

### Camadas (z-index)

| Token | Valor |
|---|---|
| `layer-base` | 0 |
| `layer-sticky` | 100 |
| `layer-dropdown` | 200 |
| `layer-overlay` | 300 |
| `layer-modal` | 400 |
| `layer-toast` | 500 |
| `layer-tooltip` | 600 |

Prefira o top layer nativo (`<dialog>`, `popover`) quando possível; os tokens servem para o que não usa top layer.

## 5.6 Iconografia, imagens e grafismos

### Ícones

- **Biblioteca base:** Lucide (licença ISC, pacote React, traço ajustável). Ícones próprios desenhados na mesma grade.
- **Grade:** 24 × 24 com área viva de 20 × 20.
- **Traço:** 1,5px em 20 e 24px; 1,75px em 16px (para não sumir). Terminações e junções **arredondadas**, ecoando os gomos arredondados do símbolo e trazendo calor à precisão.
- **Tamanhos:** 16 (inline em texto `sm`), 20 (padrão em controles), 24 (navegação, destaque).
- **Alinhamento óptico:** gap de 8px entre ícone e rótulo; ícones com peso visual à esquerda ou à direita (setas, play) recebem ajuste de 1px.
- **Cor:** sempre `currentColor`.
- **Acessibilidade:** ícones decorativos com `aria-hidden="true"`; botão só com ícone exige `aria-label` e tooltip.

### Fotografia

- **Pessoas reais em situação real:** construindo, ensinando, conversando. Sem banco de imagens genérico.
- **Viagem e cultura por detalhes, não cartões-postais:** texturas de pedra, concreto, luz atravessando um brise, a mesa de um restaurante, uma escada bem desenhada.
- **Luz natural**, realces levemente quentes, sombras puxando para o verde profundo.
- **Enquadramento** com espaço negativo, em proporções 2:3 e 3:2; máscara em arco na camada expressiva.
- **Esporte** aparece como movimento e gesto (uma mão, um passo, um corpo em equilíbrio), não como equipamento.

### Ilustração

- **Estilo "corte":** desenhos de linha como cortes técnicos, com traço de 1,5px (o mesmo dos ícones), hachura para preencher volumes, paleta restrita a casca e lioz com a polpa marcando o ponto de atenção.
- **Função didática:** ilustrações servem para explicar (como funciona um token, o caminho do foco pelo teclado), não para decorar.

### Grafismos

| Grafismo | Origem | Construção | Onde usar | Onde não usar |
|---|---|---|---|---|
| **Hachura** | Hachura de corte arquitetônico, dentes da lima-ferramenta, linhas de velocidade | Linhas a 45°, 1px, espaçamento de 6px, contraste baixo | Fundos de heróis, capas, áreas vazias de ilustração | Atrás de texto corrido; em componentes funcionais |
| **Brise** | Brise-soleil da arquitetura moderna brasileira | Linhas verticais em ritmo regular (múltiplos de 8px) | Divisores de seção na camada expressiva, cabeçalhos de capítulos | Interfaces densas |
| **Arco** | Arcos clássicos europeus | Máscara `radius-arch` em imagens | Retratos e imagens de destaque | Avatares pequenos, miniaturas |
| **Grade radial** | O próprio símbolo | Divisão de uma área em 8 setores a partir de um centro, como os gomos; serve de grade invisível para composições | Composições de capa, slides, ilustrações didáticas | Fundo de páginas inteiras; nunca desenhada como gráfico |

**Para não virar colagem temática:** em uma mesma composição, use **no máximo um grafismo**. Nenhum interesse pessoal aparece como objeto literal (carro, avião, controle, copo, fruta).

## 5.7 Movimento

Movimento com personalidade de **atleta e piloto**: arrancada decisiva, pouso suave, nunca hesitante.

### Durações

| Token | Valor | Uso |
|---|---|---|
| `duration-instant` | 80ms | Mudança de cor em hover, pressão |
| `duration-fast` | 140ms | Checkbox, switch, tooltip |
| `duration-base` | 220ms | Popover, menu, acordeão, indicador de aba |
| `duration-slow` | 320ms | Diálogo, drawer, toast |
| `duration-expressive` | 600ms | Símbolo, heróis, celebração |

Saídas duram cerca de 70% da entrada correspondente.

### Curvas

| Token | Valor | Nome | Uso |
|---|---|---|---|
| `ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | Precisão | Mudanças de estado dentro da tela |
| `ease-enter` | `cubic-bezier(0.05, 0.7, 0.1, 1)` | Pouso | Elementos entrando: rápido no início, assentando suave |
| `ease-exit` | `cubic-bezier(0.3, 0, 0.8, 0.15)` | Decolagem | Elementos saindo: aceleram e somem |
| `ease-emphasis` | `cubic-bezier(0.34, 1.4, 0.64, 1)` | Arrancada | Só em conquistas: leve passagem do ponto e retorno |

### Microinterações

| Componente | Comportamento |
|---|---|
| Botão | Pressão com `scale(0.98)` em 80ms; resposta visual em menos de 100ms |
| Checkbox | O traço do check se desenha em 140ms (`stroke-dashoffset`) |
| Switch | O botão desliza em 140ms com `ease-standard` |
| Abas | O indicador desliza para a aba nova em 220ms |
| Toast | Entra subindo 8px com fade em 320ms (`ease-enter`); sai em 220ms |
| Carregamento | Pulso de opacidade em vez de shimmer (shimmer pisca e cansa) |
| Conclusão de aula | Barra de progresso completa com `ease-emphasis`; os gomos do símbolo acendem todos de uma vez |
| Descoberta | Pequenas recompensas para quem explora, como o sabor surpresa de um prato: digitar "limia" na paleta de comandos anima o símbolo; o sublinhado de polpa dos links cresce da esquerda para a direita no hover. Nunca escondem função |

### Movimento reduzido

Com `prefers-reduced-motion: reduce`:
- Nenhum deslocamento ou escala; transições viram fades de até 120ms.
- Sem parallax, sem pulso contínuo, sem animação do símbolo.
- Nada se move sozinho por mais de 5 segundos sem controle de pausa (WCAG 2.2.2), com ou sem a preferência.

```css
@media (prefers-reduced-motion: reduce) {
  :root {
    --lm-duration-fast: 0ms;
    --lm-duration-base: 120ms;
    --lm-duration-slow: 120ms;
    --lm-motion-distance: 0px;
  }
}
```
