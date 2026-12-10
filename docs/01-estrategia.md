# 1. Síntese estratégica da marca

> Status: **proposta a validar.** Tudo aqui é hipótese de trabalho até passar pela Fase 0 do [plano de implementação](09-plano-de-implementacao.md).

## 1.1 Origem do nome (fato) e leituras criativas (interpretação)

**Fato:** LIMIA nasce do sobrenome **Lima**, de Otávio Lima.

**Interpretações criativas** (leituras que a marca pode usar, nunca apresentadas como etimologia):

| Leitura | O que oferece à marca | Como usar |
|---|---|---|
| *Lima*, a fruta | Origem visual do símbolo: casca e polpa, corte, frescor | Símbolo e paleta (casca, polpa) |
| *Lima*, a ferramenta que dá acabamento | Refinar, lapidar, cuidar do detalhe | Apoia o "cuidar bem" da essência |
| As letras finais *IA* | Conexão com o trabalho de frontend com IA | Pode aparecer em textos, nunca como explicação do nome |

**Homônimos a verificar antes de registrar a marca** (dependência da Fase 0): o nome *Limia* também é usado na Galiza para o rio Lima e para a região de A Limia. *Lima* é ainda a capital do Peru. Isso não impede o uso, mas afeta registro (INPI), domínio, pacote no npm e busca orgânica.

## 1.2 Essência

**Cuidar bem, crescer junto.**

*Cuidar bem* é o acabamento, a hospitalidade e a atenção ao detalhe que a pessoa nem percebe, mas sente. *Crescer junto* é a ambição de construir algo com peso e impacto sem deixar ninguém para trás: quem ensina cresce com quem aprende.

Escolhida por Otávio em 2026-12-09, no lugar de "Refinar para elevar", que soava técnica demais.

## 1.3 Propósito

Construir produtos digitais com acabamento de alto padrão e tornar o conhecimento sobre como construí-los acessível, elevando quem está junto.

## 1.4 Posicionamento

> Para pessoas e equipes que querem produtos digitais bem construídos, a LIMIA é o design system e a marca autoral de um desenvolvedor frontend brasileiro que une rigor técnico, repertório cultural e generosidade. Diferente de sistemas genéricos, ela trata acabamento, acessibilidade e ensino como uma coisa só.

## 1.5 Promessa

**Bem-feito, para todo mundo.**

Qualidade percebida que vem do cuidado, não da exclusividade.

## 1.6 Valores

| Valor | O que significa na prática |
|---|---|
| **Acabamento** | Nenhum estado esquecido, nenhum alinhamento "quase". O detalhe é forma de respeito. |
| **Vitalidade** | Energia e otimismo em doses certas. A interface responde rápido e com intenção. |
| **Execução** | Ideias viram coisas que funcionam em produção, com prazo e métrica. |
| **Repertório** | Cultura, viagem e curiosidade informam as escolhas, sem virar colagem. |
| **Rigor** | Decisões documentadas, testadas e verificáveis. |
| **Generosidade** | Ensinar, explicar o porquê, abrir o código, dar crédito. |
| **Raiz e mundo** | Brasileiro na origem, internacional no alcance. |

## 1.7 Atributos de personalidade: é / não é

| A LIMIA é | Mas não é |
|---|---|
| Refinada | Esnobe |
| Energética | Barulhenta |
| Ambiciosa | Arrogante |
| Curiosa | Dispersa |
| Precisa | Fria |
| Generosa | Paternalista |
| Brasileira | Caricata |
| Descontraída | Desleixada |

## 1.8 Percepção desejada

Depois de usar um produto ou ler um conteúdo da LIMIA, a pessoa deveria pensar:

- "Isso foi feito com muito cuidado." (acabamento)
- "Entendi de primeira." (clareza, ensino)
- "Dá vontade de usar." (energia, prazer)
- "Quem fez isso sabe o que está fazendo." (competência)
- "Isso foi feito pensando em mim também." (acessibilidade, proximidade)

**Como medir** (Fase 0 e Fase 6): teste de cinco segundos e escolha de adjetivos com 5 a 8 pessoas de três grupos (recrutadores e líderes técnicos, desenvolvedores, pessoas aprendendo). Meta: pelo menos 4 dos 5 atributos-alvo aparecerem espontaneamente, e nenhum atributo do lado "não é".

## 1.9 As três camadas do sistema

| Camada | O que contém | Muda com que frequência | Quem decide |
|---|---|---|---|
| **Identidade permanente** | Nome, símbolo, wordmark, cores-assinatura (casca, polpa, lioz), famílias tipográficas, essência, valores, voz | Quase nunca (anos) | Dono da marca |
| **Linguagem expressiva** | Composição editorial, fotografia, grafismos (hachura, brise, arco), movimento expressivo, uso amplo de cor em capas e heróis | Por campanha ou contexto (meses) | Direção criativa, com regras |
| **Camada funcional** | Tokens semânticos, componentes, cores de feedback, tipografia de interface, densidades, estados | Evolui com versionamento (semanas) | Design system, com testes |

**Como se relacionam sem prejudicar a usabilidade:**

1. **A identidade alimenta as duas outras, mas não entra crua na funcional.** A cor polpa (lima-400) é identidade; na interface ela vira papéis específicos (foco no tema escuro, seleção, progresso, destaque), nunca feedback de sucesso.
2. **A expressiva pode ser ousada porque a funcional é estável.** Um herói pode ter tipografia display enorme e hachura de fundo; o formulário logo abaixo usa os mesmos componentes de sempre.
3. **Regra de precedência:** quando houver conflito, a funcional vence. Expressão nunca reduz contraste, tamanho de alvo, legibilidade ou previsibilidade.
4. **A personalidade aparece na funcional por meio de detalhes**, não de decoração: curvas de movimento, raios, a cor da seleção de texto, o anel de foco, o tom dos textos de erro.

## 1.10 Princípios de design

Cada princípio vem com uma regra verificável.

1. **Acabamento é respeito.**
   Regra: todo componente documenta todos os estados (repouso, hover, foco, ativo, desabilitado, carregando, erro). Medidas sempre em múltiplos de 4px; exceções ópticas documentadas.
2. **Estrutura clássica, gesto contemporâneo.**
   Regra: o grid e a hierarquia são ordenados e previsíveis; a expressão (assimetria, cor intensa, tipografia display) acontece dentro dessa ordem, nunca quebrando a navegação.
3. **Energia na dose certa, ousadia todo dia.**
   Regra: na camada funcional, a cor polpa ocupa no máximo 10% da área da tela, como a acidez que levanta um prato. Ela marca momentos (foco, seleção, navegação ativa, progresso, conquista), não preenche fundos. E toda tela do dia a dia tem **um momento expressivo** (título em Fraunces, faixa de casca escura ou destaque lima), porque streetwear e old money têm o mesmo peso na marca.
4. **Clareza antes de impressionar.**
   Regra: nenhum efeito pode baixar o contraste abaixo do mínimo do WCAG 2.2 AA, nem esconder informação atrás de hover.
5. **Ensinar em cada tela.**
   Regra: mensagens de erro dizem o que aconteceu e como resolver; a documentação explica o porquê de cada decisão, não só o como.
6. **Levar junto.**
   Regra: componentes são acessíveis por padrão, sem configuração extra; fontes e código usam licenças abertas.
7. **Raiz brasileira, conversa global.**
   Regra: português do Brasil é idioma de primeira classe (acentos, textos 30% mais longos que o inglês, formatos de data e moeda); código e tokens em inglês para colaboração internacional.

## 1.11 Tom de voz

**Em uma frase:** fala como um colega experiente e bem-humorado que quer que você acerte.

| Atributo | Faça | Evite |
|---|---|---|
| Próximo | "Você" direto, frases curtas | Formalidade burocrática, "prezado usuário" |
| Confiante | Afirmações claras | "Talvez", "pode ser que", excesso de ressalva |
| Claro | Palavra comum, verbo no início | Jargão sem explicação |
| Alto astral | Leveza pontual, celebração de conquistas reais | Piada em erro grave, exclamação em tudo |
| Generoso | Explica o porquê, oferece o próximo passo | Culpar a pessoa, "simplesmente", "é fácil" |

### Exemplos

**Títulos**
- Portfólio: "Interfaces bem-feitas, para todo mundo"
- Produto: "Descreva a tela. A LIMIA monta com os componentes certos."
- Educação: "Foco visível: por que ele importa e como fazer bem"

**Instruções**
- "Escolha um nome com pelo menos 3 letras."
- "Arraste o arquivo para cá ou procure no seu computador."
- "Use as setas para navegar entre as abas."

**Erros** (o que aconteceu + o que fazer)
- "Esse e-mail parece incompleto. Confira se tem @ e domínio, como nome@empresa.com."
- "Não conseguimos salvar agora. Sua edição continua aqui; tente de novo em alguns segundos."
- "A tela gerada usou um componente que não existe no sistema. Pedimos uma nova versão automaticamente."

**Sucesso**
- "Salvo."
- "Aula concluída. Mais uma no seu ritmo."
- "Tela pronta e sem problemas de acessibilidade encontrados." (só quando for verdade)

**Estados vazios**
- "Seu primeiro projeto começa aqui." + botão "Criar projeto"
- "Nenhum resultado para 'botao'. Tente 'botão' ou veja todos os componentes."

## 1.12 Hipóteses de aplicação (a validar)

| Aplicação | Hipótese | Como validar |
|---|---|---|
| Portfólio profissional | É a primeira vitrine; precisa mostrar identidade e competência em segundos | Teste de cinco segundos com recrutadores e líderes técnicos |
| Site institucional | Pode surgir se a LIMIA virar estúdio ou produto | Validar quando houver oferta comercial; não construir antes |
| Conteúdos educacionais | Ensinar é parte do propósito; exige leitura longa confortável | Teste de leitura e compreensão com pessoas iniciantes |
| Produtos digitais próprios | O playground de IA é o primeiro produto; exige densidade e estados | Teste de tarefa com desenvolvedores |
