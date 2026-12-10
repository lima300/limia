# 4. Símbolo e identidade da marca

> **Decisão de Otávio (2026-12-09):** o símbolo da LIMIA é a **Rodela lapidada**. Os arquivos em [`assets/simbolo/rodela/final/`](../assets/simbolo/rodela/final/) são gerados por `python3 scripts/simbolo.py` e servem como referência geométrica. A versão final deve ser redesenhada no Figma com correções ópticas.

![Rodela lapidada](../assets/simbolo/rodela/final/limia-rodela.svg)

## 4.1 Como chegamos aqui

| Rodada | O que foi explorado | O que aprendemos | Arquivos |
|---|---|---|---|
| 1 | **Corte em L**: disco cortado em L, casca envolvendo a polpa | Lia como letra e como planta arquitetônica, mas o primeiro esboço parecia gráfico de pizza; Otávio não se identificou com a forma | [`arquivo/corte-em-l/`](../assets/simbolo/arquivo/corte-em-l/) |
| 2 | Cinco conceitos: rodela lapidada, rodela de guarnição (com corte), traço fino, drink com rodela, arco | A rodela literal, com gomos em fatia e vãos finos, parece clipart de suco. A sofisticação depende da forma de cada gomo | [`arquivo/conceitos-rodela-e-drink/`](../assets/simbolo/arquivo/conceitos-rodela-e-drink/) |
| 3 | Refinamento da rodela: gomos em gota, 7, 8 ou 10 gomos, vãos estreitos ou abertos, casca grossa ou fina, disco | Com **vãos abertos e gomos em gota**, a rodela vira uma peça lapidada. Oito gomos equilibram simetria e legibilidade | [`rodela/variacoes/`](../assets/simbolo/rodela/variacoes/) |

## 4.2 O símbolo: Rodela lapidada

Uma rodela de lima vista em corte, com oito gomos em forma de gota, lapidados com cuidado, unidos em volta de um centro.

### O que ele diz

| Leitura | Ligação com a história |
|---|---|
| A rodela de lima | Lima, o sobrenome. A origem do nome sem precisar de explicação |
| Gomos em gota, lapidados | **Cuidar bem**: acabamento, atenção ao detalhe que a pessoa sente sem perceber |
| Oito gomos juntos em volta de um centro | **Crescer junto**: cada parte tem seu espaço, e o conjunto só existe unido |
| Simetria com eixo vertical | Arquitetura clássica, ordem, proporção |
| Oito direções, como numa rosa dos ventos | *Interpretação criativa:* viagens, perspectiva internacional |
| A rodela de guarnição de um bom drink | *Interpretação criativa:* gastronomia como sabor, hospitalidade, o brinde, uísque e cerveja |
| Casca verde profunda e polpa lima | Sobriedade e alto astral convivendo; a acidez que levanta o conjunto |

### Construção (grade de 120 × 120, raio R = 54)

| Elemento | Medida | Por quê |
|---|---|---|
| Casca (anel) | Espessura de 6% de R | Fina o bastante para ser elegante, firme o bastante para conter a forma |
| Faixa clara (o branco da lima) | 6% de R, na cor do fundo | Separa estrutura e polpa; dá respiro |
| Gomos | 8, em gota | Simetria clássica; legível a partir de 24px |
| Vão entre gomos | 9% de R, **largura constante** do centro à borda | A constância é o "acabamento"; vãos estreitos fazem a rodela parecer clipart |
| Lados dos gomos | Levemente abaulados (3,5% de R) | Calor orgânico sobre geometria exata |
| Cantos | Arredondados (4,5% de R) | Ecoam os cantos arredondados de ícones e componentes |
| Centro | Pequena estrela vazia formada pelas pontas dos gomos | O centro não é desenhado: surge do encontro das partes |
| Orientação | Um vão no eixo vertical, no topo | Eixo de simetria vertical, como numa fachada |

**Correções ópticas a fazer no Figma:** pontas das gotas um pouco mais grossas em tamanhos pequenos; vão superior levemente mais estreito, para compensar a ilusão de que vãos verticais parecem maiores; centro ajustado à mão.

## 4.3 Wordmark

**Proposta:** "limia" em **caixa-baixa**, desenhado sob medida a partir das proporções da Atkinson Hyperlegible Next.

- **Caixa-baixa** comunica proximidade e generosidade.
- **Os pingos dos dois "i"** têm o formato de um gomo em gota, ligando o nome ao símbolo. Só no wordmark, nunca em texto corrido.
- **Espaçamento** levemente aberto (+2%), com pesos ópticos ajustados à mão; o "m" é o ponto de maior atenção.
- Peso próximo do semibold (600): presença sem peso excessivo.

O wordmark **não é uma fonte instalada**: é um desenho vetorial fechado, entregue na Fase 1.

## 4.4 Versões e composições

| Versão | Composição | Uso |
|---|---|---|
| **Horizontal** (principal) | Rodela à esquerda, wordmark à direita. Diâmetro da rodela = 1,25 × altura das ascendentes do wordmark. Distância = 40% do diâmetro | Cabeçalhos de site, documentos, assinatura |
| **Vertical** | Rodela acima, wordmark centralizado abaixo. Distância = 25% do diâmetro | Capas, telas de abertura, formatos quadrados |
| **Reduzida** | Só a rodela (ou o selo) | Favicon, ícone de app, avatar, espaços com menos de 96px de largura |
| **Wordmark isolado** | Só "limia" | Contextos em que o símbolo já aparece por perto |

## 4.5 Versões de cor e fundos

| Versão | Casca | Gomos | Fundo | Arquivo |
|---|---|---|---|---|
| **Principal** | `casca-800` #1C3A29 | `lime-400` #BDE33A | lioz-50, branco | [`limia-rodela.svg`](../assets/simbolo/rodela/final/limia-rodela.svg) |
| **Negativa** | `lioz-50` #FCFAF6 | `lime-400` | casca-950, casca-900, fotos escuras | [`limia-rodela-negativo.svg`](../assets/simbolo/rodela/final/limia-rodela-negativo.svg) |
| **Monocromática** | `currentColor` | `currentColor` | Qualquer; impressão em uma cor | [`limia-rodela-mono.svg`](../assets/simbolo/rodela/final/limia-rodela-mono.svg) |
| **Selo** | Disco `casca-800` | `lime-400` | Claros e escuros | [`limia-rodela-selo.svg`](../assets/simbolo/rodela/final/limia-rodela-selo.svg) |
| **Selo pequeno** (6 gomos) | Disco `casca-800` | `lime-400` | Claros e escuros; abaixo de 24px | [`limia-rodela-selo-pequeno.svg`](../assets/simbolo/rodela/final/limia-rodela-selo-pequeno.svg) |

**Por que existe o selo:** os gomos lima sobre fundo claro têm contraste baixo (1,48:1, calculado). Em tamanho grande, a casca e os vãos sustentam a leitura da forma. Em tamanho pequeno, em fundo claro, o disco verde-escuro garante o contraste. Logotipos não têm exigência formal de contraste no WCAG, mas a marca segue o princípio "clareza antes de impressionar".

## 4.6 Movimento do símbolo

| Movimento | Comportamento | Onde | Com movimento reduzido |
|---|---|---|---|
| **Carregador** | Os gomos acendem um a um, de casca para lima, até estarem todos juntos; ciclo de 1,6s com `ease-enter` ([`carregador.svg`](../assets/simbolo/rodela/final/carregador.svg)) | Esperas longas no playground, carregamento do portfólio | Rodela estática e um texto de status |
| **Entrada** | Os gomos aparecem em sequência, em 600ms | Primeira visita ao portfólio | Aparece de uma vez |
| **Descoberta** | A rodela gira 45° (um gomo) com `ease-emphasis` | Digitar "limia" na paleta de comandos | Não acontece |
| **Conclusão** | Os gomos acendem todos de uma vez | Fim de uma trilha de aulas | Rodela estática |

O carregador é o "crescer junto" em movimento: cada parte se acende até o conjunto estar completo. Ele substitui a ideia anterior da polpa se elevando, que pertencia ao Corte em L.

Regras: nunca em loop sem espera real; o carregador expõe `role="img"` com `aria-label="Carregando"`, e o estado da página é anunciado por uma região `role="status"`.

## 4.7 Favicon e ícone de aplicativo

- **Favicon:** usa o selo pequeno de 6 gomos ([`favicon.svg`](../assets/simbolo/rodela/final/favicon.svg)), com vãos de 13% de R. Oito vãos embolam em 16px; seis continuam nítidos.
- **Arquivos a gerar:** `favicon.svg`, `favicon.ico` (16 e 32), `apple-touch-icon.png` (180), `icon-192.png`, `icon-512.png` e `icon-maskable-512.png` (rodela dentro da zona segura de 80%).
- **Ícone de app:** fundo casca-800 com a versão negativa ocupando 58% do lado ([`icone-app.svg`](../assets/simbolo/rodela/final/icone-app.svg)). Os cantos ficam por conta da máscara do sistema operacional.

## 4.8 Área de proteção e tamanho mínimo

- **Área de proteção:** em volta de qualquer versão, espaço livre igual a **25% do diâmetro**.
- **Tamanhos mínimos digitais:**
  - Rodela de 8 gomos: 24px. Abaixo disso, selo pequeno de 6 gomos, até 16px.
  - Horizontal: 96px de largura.
  - Vertical: 64px de largura.
  - Wordmark isolado: 56px de largura.
- **Impressão:** rodela com no mínimo 8mm; horizontal com 25mm.

## 4.9 Usos inadequados

- Desenhar folhas, gotas d'água, fruta inteira ou copo junto ao símbolo. A rodela fica sozinha.
- Alterar o número de gomos (exceto no selo pequeno, que tem 6).
- Pintar gomos de cores diferentes: a rodela vira gráfico de pizza.
- Girar o símbolo fora do eixo vertical, espelhar ou distorcer.
- Estreitar ou fechar os vãos, ou engrossar a casca.
- Aplicar gradiente, sombra, brilho, contorno ou textura.
- Usar a versão principal pequena (menos de 48px) sobre fundo claro sem o selo.
- Colocar o símbolo sobre fotografia com contraste variado sem uma área calma.
- Recriar o wordmark digitando "limia" com uma fonte.
- Usar a rodela como ícone de dados ou de carregamento genérico fora da marca.
