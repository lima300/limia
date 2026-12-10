# 8. Aplicações demonstrativas

Três aplicações mostram o sistema nos três registros: expressivo (portfólio), funcional denso (produto) e de leitura (educação). Os wireframes são estruturais; o desenho final acontece no Figma.

## 8.1 Página de apresentação pessoal

**Objetivo:** em cinco segundos, um recrutador ou líder técnico entende quem é Otávio, o que constrói e por que é diferente.

```
┌──────────────────────────────────────────────────────────────┐
│ [símbolo] limia            Projetos  Ensino  Sobre  [Contato] │  cabeçalho claro, lioz-50
├──────────────────────────────────────────────────────────────┤
│ ███████████████████████  HERÓI (tema escuro, casca-950)  ███ │
│                                                              │
│   Interfaces bem-feitas,             ╭──────────╮            │  display-xl Fraunces, lioz-50
│   para todo mundo.                   │  retrato │  ← máscara │  "todo mundo" com sublinhado polpa
│                                      │  em arco │    em arco │
│   Frontend engineer · 7 anos ·       ╰──────────╯            │  body-lg, lioz-300
│   design systems, IA e acessibilidade                        │
│   [Ver projetos]  [Baixar currículo]   ← accent (polpa) + secondary
│   ////////////////// hachura de fundo, contraste baixo ///// │
├──────────────────────────────────────────────────────────────┤
│  PROJETOS EM DESTAQUE (5/7)                                  │
│  ┌─────────────┐  ┌──────────────────────────────┐           │
│  │ texto 5 col │  │ imagem 7 col (3:2)           │           │  um protagonista por bloco
│  │ problema    │  │                              │           │
│  │ decisões    │  └──────────────────────────────┘           │
│  │ métricas    │   métricas em tabular-nums                  │
│  └─────────────┘                                             │
│  (próximo projeto inverte para 7/5)                          │
├──────────────────────────────────────────────────────────────┤
│  ENSINO  ║║║║║ brise como divisor                            │
│  cards de aulas e artigos · "Aprender junto" em display-md   │
├──────────────────────────────────────────────────────────────┤
│  SOBRE: linha do tempo (Timeline) com marcos reais           │
│  fotografia de detalhes: viagem, esporte, mesa, arquitetura  │
├──────────────────────────────────────────────────────────────┤
│  CONTATO · formulário curto · rodapé casca-800 com símbolo   │
└──────────────────────────────────────────────────────────────┘
```

**Onde cada camada aparece:**
- **Identidade:** rodela no cabeçalho (os gomos aparecem em sequência na primeira visita), wordmark, paleta.
- **Expressiva:** herói escuro com display grande, máscara em arco, hachura, brise como divisor, layout 5/7 alternado.
- **Funcional:** navegação, botões, cards de aula, formulário de contato, que são os mesmos componentes do produto.

**Como a história aparece sem literalidade:**
- Viagens, esportes, gastronomia e arquitetura entram na **fotografia de detalhes** da seção Sobre e no **ritmo** da página, não como ícones.
- Ambição e impacto: métricas reais de cada projeto, em números tabulares.
- Generosidade: seção Ensino com o mesmo peso visual dos projetos.

**Celular:** herói com display de 48px, retrato acima do texto; projetos empilham com imagem primeiro; CTAs em largura total.

## 8.2 Interface de produto: LIMIA Playground

O primeiro produto é o playground de IA do [projeto original](../README.md#contexto): descrever uma tela e gerá-la só com componentes LIMIA.

```
┌──────────────────────────────────────────────────────────────────┐
│ [símbolo] Playground   Projeto: Clínica ▾          ⌘K  [tema] (OL) │ barra superior, compacta
├────────────┬───────────────────────────────────┬─────────────────┤
│ HISTÓRICO  │  PRÉVIA                           │ INSPETOR        │
│            │  ┌─────────────────────────────┐  │                 │
│ • Login    │  │                             │  │ Componente:     │
│ • Agenda ← │  │   tela gerada, renderizada  │  │ Button          │
│ • Perfil   │  │   ao vivo durante o stream  │  │ variant: primary│
│            │  │                             │  │ size: md        │
│            │  │   [elemento selecionado     │  │                 │
│            │  │    com contorno lima]       │  │ VALIDAÇÃO       │
│            │  └─────────────────────────────┘  │ ✓ Schema        │
│            │  ┌─────────────────────────────┐  │ ✓ Tokens        │
│            │  │ Descreva a tela…        [↵] │  │ ⚠ 1 aviso a11y  │
│            │  └─────────────────────────────┘  │ [Exportar JSX]  │
└────────────┴───────────────────────────────────┴─────────────────┘
```

**Decisões:**
- **Densidade compacta** (`data-density="compact"`): controles de 32px, `body-sm` nas laterais.
- **Momento expressivo:** o nome do projeto no topo da prévia em Fraunces; o resto da interface segue funcional.
- **Tema escuro como padrão** do playground (ferramentas de criação são usadas por longos períodos); polpa como ação primária ("Gerar") e como contorno do elemento selecionado na prévia.
- **Validação usa só cores de feedback**, sempre com ícone e texto ("✓ Schema válido", "⚠ 1 aviso de acessibilidade"). A polpa nunca indica sucesso.
- **Streaming acessível:** uma região `aria-live="polite"` anuncia marcos ("Gerando cabeçalho", "Tela pronta, 2 avisos"), não cada token recebido.
- **Teclado primeiro:** ⌘K abre comandos; `Esc` cancela a geração; setas navegam a árvore de componentes no inspetor.
- **Personalidade:** a curva "pouso" quando a prévia aparece; o carregador da rodela acende os gomos durante gerações longas; textos de erro que explicam ("O modelo usou um componente que não existe. Pedimos uma nova versão.").

- **Construtor de temas:** um painel com as sementes de `createTheme` ([6.8](06-tokens.md#68-temas-personalizados)). Ao mudar uma semente, a prévia e todos os componentes atualizam na hora, com o relatório de contraste ao lado. A IA gera telas só com nomes de tokens semânticos, então a tela gerada respeita o tema escolhido. O tema pode ser exportado como CSS ou JSON.

**Celular:** o playground é uma ferramenta de desktop; no celular mostra o histórico e a prévia em abas, sem o inspetor.

## 8.3 Experiência educacional

**Objetivo:** leitura longa confortável, aprendizado ativo e sensação de progresso, para pessoas de qualquer nível.

```
┌──────────────────────────────────────────────────────────────┐
│ Trilhas › Acessibilidade › Foco visível          PT | EN     │  breadcrumbs + idioma
│ ▓▓▓▓▓▓▓▓▓▓▓▓░░░░░░░░  Aula 3 de 8                            │  progresso: casca + ponta polpa
├──────────────────────────────────────────────────────────────┤
│        Foco visível: por que ele importa                     │  display-md Fraunces
│        e como fazer bem                                      │
│        12 min · iniciante                                    │  caption
│                                                              │
│   Texto em body-lg, coluna de 66ch …                         │  container prose (720px)
│                                                              │
│   ┌ ilustração "corte": o caminho do Tab pela página ┐       │  traço 1,5px, polpa no foco
│   └──────────────────────────────────────────────────┘       │
│                                                              │
│   ┌ NA PRÁTICA ─────────────────────────────────────┐        │  Alert info, com ícone
│   │ :focus-visible { outline: 2px solid … }          │        │  CodeBlock em Atkinson Mono
│   └──────────────────────────────────────────────────┘       │
│                                                              │
│   ┌ TESTE RÁPIDO ───────────────────────────────────┐        │
│   │ ( ) opção A   ( ) opção B   ( ) opção C          │        │  Radio em fieldset
│   │ [Conferir resposta]                              │        │
│   │ ✓ Isso. O anel precisa de 3:1 contra o fundo.    │        │  feedback com ícone e explicação
│   └──────────────────────────────────────────────────┘       │
│                                                              │
│   [← Aula anterior]                  [Próxima aula →]        │
└──────────────────────────────────────────────────────────────┘
```

**Decisões:**
- **Leitura:** `body-lg` (18px), entrelinha 1,65, coluna de 66 caracteres, Atkinson Hyperlegible Next.
- **Progresso como treino, sem infantilizar:** a constância do esporte. Barra com ponta polpa; ao concluir a aula, a barra completa com `ease-emphasis` e aparece "Aula concluída. Mais uma no seu ritmo." Sem troféus, pontos competitivos, sequências punitivas ou confete.
- **A trilha como jornada:** cada trilha abre com uma pergunta e termina com algo construído, como a narrativa de um bom jogo.
- **Feedback que ensina:** a resposta certa explica o porquê; a errada também, sem tom de reprovação ("Quase. O contorno sozinho pode sumir em fundos escuros; por isso...").
- **Idiomas:** alternância PT/EN no topo (`lang` correto em cada página), coerente com o interesse por culturas e idiomas.
- **Acessibilidade:** estrutura de headings correta; ilustrações com descrição textual; vídeos com legenda e transcrição; teste rápido operável só por teclado.

**Celular:** coluna única com margens de 20px; navegação entre aulas fixa no rodapé.
