# 10. Checklist de validação

Use em cada componente, página ou entrega. Marque só o que foi **verificado**, não o que foi planejado.

## Visual e de marca

- [ ] A tela tem um protagonista claro (uma ação primária, um título dominante).
- [ ] A polpa ocupa no máximo 10% da área em telas funcionais do tema claro.
- [ ] A tela funcional tem um, e só um, momento expressivo.
- [ ] A polpa não aparece como texto ou ícone sobre fundo claro.
- [ ] A polpa não comunica sucesso nem estado.
- [ ] No máximo um grafismo (hachura, brise, arco) por composição.
- [ ] Nenhum interesse pessoal aparece como objeto literal (carro, avião, controle, copo, fruta).
- [ ] Fraunces só a partir de 32px; no máximo dois pesos por família na tela.
- [ ] Medidas em múltiplos de 4px; exceções ópticas documentadas.
- [ ] Tema escuro conferido à parte (não é só a inversão do claro).
- [ ] Símbolo com área de proteção e tamanho mínimo respeitados.
- [ ] O texto segue o tom de voz: verbo no início, sem "por favor", sem "simplesmente", sem exclamação em mensagem de sistema.

## Funcional

- [ ] Todos os estados existem: repouso, hover, foco, ativo, desabilitado, carregando, erro, vazio.
- [ ] Textos 30% mais longos não quebram o layout (teste com pseudolocalização).
- [ ] Datas, números e moeda formatados com `Intl` no idioma da página.
- [ ] Funciona de 320px a 1920px de largura sem rolagem horizontal (WCAG 1.4.10).
- [ ] Funciona com zoom de 200% e com espaçamento de texto aumentado (WCAG 1.4.4 e 1.4.12).
- [ ] Componentes consomem só tokens semânticos ou de componente (stylelint passa).
- [ ] Sem tema configurado, tudo aparece no tema LIMIA (claro e escuro).
- [ ] Componentes conferidos num tema personalizado de teste, sem nenhuma cor fixa aparecendo.
- [ ] Temas gerados por `createTheme` passam na checagem de contraste; cores de status, anel de foco e alvos mínimos não mudam com o tema.
- [ ] Testes unitários, de interação e de regressão visual passam no CI.
- [ ] Orçamento: JS do componente dentro do limite do `size-limit`; fontes até 120 KB na primeira visita.
- [ ] Páginas: LCP < 2,0s, INP < 200ms, CLS < 0,1 (medido, não estimado).

## Acessibilidade (meta: WCAG 2.2 AA)

**Automático (necessário, não suficiente):**
- [ ] axe sem violações em Playwright, nos temas claro e escuro.
- [ ] `scripts/palette.mjs` sem falhas nos pares semânticos.

**Manual:**
- [ ] Toda a interação funciona só com teclado, em ordem lógica, sem armadilhas de foco (2.1.1, 2.1.2, 2.4.3).
- [ ] Foco sempre visível e não escondido por cabeçalhos fixos (2.4.7, 2.4.11).
- [ ] Alvos de pelo menos 24 × 24px (2.5.8); 44px em toque.
- [ ] Nada é comunicado só por cor (1.4.1).
- [ ] Contraste conferido no contexto real, inclusive sobre imagens (1.4.3, 1.4.11).
- [ ] Rótulos visíveis e associados; erros descritos em texto e ligados ao campo (3.3.1, 3.3.2).
- [ ] Nomes acessíveis contêm o texto visível (2.5.3).
- [ ] Conteúdo que aparece com hover ou foco pode ser dispensado, alcançado e persiste (1.4.13).
- [ ] Movimento respeita `prefers-reduced-motion`; nada se move por mais de 5s sem pausa (2.2.2).
- [ ] Estrutura de headings, landmarks e `lang` corretos.
- [ ] Testado com VoiceOver (macOS e iOS) e NVDA (Windows); resultado registrado.
- [ ] Testado em `forced-colors: active` (alto contraste do Windows).
- [ ] Imagens com texto alternativo adequado; decorativas com `alt=""`.

**Declaração:** só escreva "conforme WCAG 2.2 AA" depois de todos os itens acima verificados por pessoa, e de preferência com teste junto a usuários com deficiência. Antes disso, escreva "meta: WCAG 2.2 AA; verificação em andamento".
