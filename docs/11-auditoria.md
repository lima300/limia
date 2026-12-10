# 11. Auditoria de aderência

Cada requisito da história, onde foi atendido e com que força. Atualizada depois da revisão da matriz com Otávio (2026-12-09). **Forte** = decisão concreta e verificável. **Parcial** = presente, mas depende de execução ou validação. **Lacuna** = ainda não resolvido.

## 11.1 Requisitos da história

| Requisito | Onde foi atendido | Força |
|---|---|---|
| Brasileiro | Calor das pessoas no tom de voz, arquitetura integrada à natureza (curva livre, vegetação e luz na fotografia), economia de meios (componentes combináveis), lioz, PT-BR | Forte no conceito; a fotografia brasileira real ainda falta (lacuna 1) |
| Frontend com 7 anos | Tokens em três níveis, contraste verificado por script, CI, ADRs, especificações de componentes | Forte |
| Nome do sobrenome Lima | Símbolo Rodela lapidada (escolhido por Otávio), cores casca e polpa, pingos do "i" em forma de gomo | Forte |
| Alto astral | Polpa em momentos-chave, seleção lima, celebração de conclusão, tom de voz leve | Forte |
| Esportes | Constância (sistema consistente, progresso das aulas por constância), energia (curva "arrancada", performance), equilíbrio (sem padrões que geram ansiedade) | Forte: significado confirmado por Otávio |
| Lifestyle saudável | Respiro, densidade confortável, regra contra padrões manipulativos | Forte: unido ao equilíbrio do esporte |
| Viajar | Descoberta (documentação para explorar), experiências bem-feitas (hospitalidade), histórias (jornadas), liberdade (funciona em qualquer tela, idioma e tema), wayfinding | Forte: quatro sentidos confirmados |
| Culturas e idiomas | i18n, textos 30% maiores, docs bilíngues, alternância PT/EN | Forte |
| Empreender | Uma ação primária por tela, playground como produto, métricas | Forte |
| Videogames | Controle (resposta < 100ms, teclado, ⌘K), mundo coerente (guia de direção de arte), narrativa (trilhas como jornadas), segredo na paleta de comandos | Forte: significado confirmado; o guia de direção de arte ainda precisa ser escrito |
| Sofisticação e bom gosto | Paleta enxuta, contenção, regras de proporção | Forte |
| Streetwear chique | Herói escuro com polpa, display grande, cortes de imagem e, no dia a dia, um momento expressivo por tela e polpa em até 10% | Forte: peso igual ao old money, por decisão de Otávio |
| Old money | Casca, lioz, Fraunces com moderação, durabilidade | Forte |
| Supercarros | Orçamento de performance, números tabulares, curvas exatas | Forte (na engenharia), sutil (no visual) por escolha |
| Aviões | Checklist de validação, curvas "pouso" e "decolagem", dados legíveis | Forte |
| Alta gastronomia | Sabor: a polpa como acidez que levanta o conjunto, momentos de descoberta, texturas na fotografia, um protagonista por composição | Forte: significado corrigido por Otávio |
| Bons hotéis | Estados vazios acolhedores, padrões sensatos, ajuda contextual | Forte |
| Arquitetura clássica europeia | Grid, proporções 2:3 e 3:4, arco, pedra lioz | Forte |
| Arquitetura contemporânea brasileira | Assimetria 5/7, raios generosos, brise, elevação por tom | Forte |
| Uísque | Tema escuro profundo e quente, maturação, versionamento | Forte: tradução abstrata confirmada por Otávio |
| Cerveja | Tom descontraído, comunidade, conteúdo aberto | Forte: tradução abstrata confirmada por Otávio |
| Histórias, experiências, conexões | Layouts editoriais, Timeline e Quote, fotografia com pessoas, créditos | Forte |
| Crescer, relevância, peso, impacto | Presença do wordmark e da display, casca como autoridade, métricas | Forte |
| Ajudar as pessoas | Erros que orientam, componentes que resolvem | Forte |
| Ensinar e compartilhar | Documentação com o porquê, ilustração "corte", código aberto, experiência educacional | Forte |
| Aprendizado acessível | Atkinson Hyperlegible Next, WCAG 2.2 AA como piso, licenças abertas | Forte |
| Elevar quem está junto | Gomos que só existem juntos, carregador que acende gomo por gomo, créditos | Forte |
| Origem brasileira e perspectiva internacional | Lioz e Atlântico, PT-BR primeiro e EN depois, tokens em inglês | Forte |

## 11.2 Relações que o pedido exigiu resolver

| Relação | Resolução | Seção |
|---|---|---|
| Elegância clássica × expressão contemporânea | Estrutura clássica, gesto contemporâneo | [2.2](02-matriz-de-traducao.md#22-tensões-resolvidas) |
| Qualidade percebida × acesso | Qualidade pelo acabamento, não pela exclusividade | [2.2](02-matriz-de-traducao.md#22-tensões-resolvidas) |
| Ambição × crescimento coletivo | Ambição como capacidade de construir para outros | [2.2](02-matriz-de-traducao.md#22-tensões-resolvidas) |
| Precisão × calor humano | Métricas exatas sobre materiais quentes | [2.2](02-matriz-de-traducao.md#22-tensões-resolvidas) |
| Sobriedade × alto astral | Proporção: base sóbria, energia concentrada | [2.2](02-matriz-de-traducao.md#22-tensões-resolvidas), [5.1](05-fundamentos.md#51-cores) |
| Autoral × versátil | Três camadas | [1.9](01-estrategia.md#19-as-três-camadas-do-sistema) |

## 11.3 Limites e critérios de qualidade

| Critério do pedido | Situação |
|---|---|
| Sem luxo genérico de preto, dourado e serifa | Atendido: verde-casca, lioz e polpa; serifa só em títulos editoriais |
| Brasilidade sem símbolos turísticos ou cores nacionais | Atendido: lioz, arquitetura moderna, idioma. Regra contra polpa com amarelo e azul saturados |
| Interesses sem coleção literal de objetos | Atendido: regra explícita e um grafismo por composição |
| Sofisticação sem elitismo | Atendido: território Lioz descartado por esse motivo; licenças abertas |
| Acessibilidade com personalidade | Atendido: halo lima no foco, seleção lima, Atkinson como escolha de marca |
| Legibilidade acima da expressão | Atendido: regra de precedência da camada funcional |
| Tendências justificadas, sistema sem complexidade desnecessária | Parcial: Fraunces precisa passar no teste contra Newsreader |
| Sem fatos inventados | Atendido: origem real no sobrenome; leituras marcadas como interpretação; homônimos marcados como "a verificar" |
| Hipóteses e dependências identificadas | Atendido: F0 e notas "a validar" em cada seção |
| Conflitos explicados com solução | Atendido: seção 2.2 e regras de marca × feedback |

## 11.4 Lacunas e próximos passos

1. **Brasilidade depende da fotografia.** O conceito ficou mais forte com a revisão (calor das pessoas, natureza integrada, criatividade), mas a expressão visual ainda depende de fotografia real: lugares, pessoas, vegetação e luz brasileiras escolhidos por Otávio. *Ação:* sessão de curadoria de fotos próprias na F1.
2. **Guia de direção de arte.** A leitura de videogames como "mundo coerente" pede um guia curto que una ícones, ilustração, fotografia, movimento e texto sob as mesmas regras. *Ação:* F1, junto com o símbolo.
3. **"Ousadia todo dia" precisa de teste.** Polpa em até 10% e um momento expressivo por tela aumentam a energia, mas podem cansar em uso longo, sobretudo no playground. *Ação:* testar uma tela de produto com e sem o momento expressivo na F4.
4. **Wordmark ainda não existe.** Está especificado, não desenhado. *Ação:* F1.
5. **Proximidade entre casca e o verde de sucesso.** As regras resolvem no papel (matiz, croma, ícone obrigatório), mas precisa de teste com pessoas com deficiência de visão de cores. *Ação:* simulação de daltonismo na F2 e teste com usuários na F6.
6. **Nada foi validado com pessoas ainda.** Contrastes foram calculados, não testados em contexto. *Ação:* F0 e F6.
7. **Fundição brasileira.** Uma display de fundição brasileira reforçaria a origem; hoje as fontes não carregam essa história. *Ação:* pesquisa opcional depois da 1.0.
8. **Disponibilidade das fontes Atkinson Next e Mono.** Confirmar pesos, itálicos e cobertura no momento da implementação. *Ação:* F2.
