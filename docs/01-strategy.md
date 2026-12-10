# 1. Brand strategy summary

> Status: **proposal to validate.** Everything here is a working hypothesis until it passes Phase 0 of the [implementation plan](09-implementation-plan.md).

## 1.1 Origin of the name (fact) and creative readings (interpretation)

**Fact:** LIMIA comes from the surname **Lima**, of Otávio Lima.

**Creative interpretations** (readings the brand can use, never presented as etymology):

| Reading | What it offers the brand | How to use it |
|---|---|---|
| *Lima*, the fruit (lime) | Visual origin of the symbol: casca and polpa, the cut, freshness | Symbol and palette (casca, polpa) |
| *Lima*, the finishing tool (file) | Refining, polishing, caring for detail | Supports the "take good care" part of the essence |
| The final letters *IA* (AI in Portuguese) | Link to frontend work with AI | May appear in copy, never as an explanation of the name |

**Homonyms to check before registering the brand** (Phase 0 dependency): the name *Limia* is also used in Galicia for the Lima river and for the A Limia region. *Lima* is also the capital of Peru. This does not prevent use, but it affects registration (INPI), domain, npm package and organic search.

## 1.2 Essence

**"Cuidar bem, crescer junto" (Take good care, grow together).**

*Cuidar bem* (taking good care) is the finish, the hospitality and the attention to detail that people don't notice but do feel. *Crescer junto* (growing together) is the ambition to build something with weight and impact without leaving anyone behind: whoever teaches grows with whoever learns.

Chosen by Otávio on 2026-12-09, replacing "Refinar para elevar" (Refine to elevate), which sounded too technical.

## 1.3 Purpose

Build digital products with a high-end finish and make the knowledge of how to build them accessible, lifting up the people around.

## 1.4 Positioning

> For people and teams who want well-built digital products, LIMIA is the design system and personal brand of a Brazilian frontend developer who combines technical rigor, cultural repertoire and generosity. Unlike generic systems, it treats finish, accessibility and teaching as one thing.

## 1.5 Promise

**"Bem-feito, para todo mundo" (Well made, for everyone).**

Perceived quality that comes from care, not from exclusivity.

## 1.6 Values

| Value | What it means in practice |
|---|---|
| **Finish** | No forgotten state, no "almost" alignment. Detail is a form of respect. |
| **Vitality** | Energy and optimism in the right doses. The interface responds fast and with intent. |
| **Execution** | Ideas become things that work in production, with deadlines and metrics. |
| **Repertoire** | Culture, travel and curiosity inform the choices, without turning into a collage. |
| **Rigor** | Decisions that are documented, tested and verifiable. |
| **Generosity** | Teach, explain the why, open the code, give credit. |
| **Roots and world** | Brazilian in origin, international in reach. |

## 1.7 Personality attributes: is / is not

| LIMIA is | But is not |
|---|---|
| Refined | Snobbish |
| Energetic | Loud |
| Ambitious | Arrogant |
| Curious | Scattered |
| Precise | Cold |
| Generous | Patronizing |
| Brazilian | Caricatured |
| Relaxed | Sloppy |

## 1.8 Desired perception

After using a LIMIA product or reading LIMIA content, a person should think:

- "This was made with great care." (finish)
- "I got it right away." (clarity, teaching)
- "It makes me want to use it." (energy, pleasure)
- "Whoever made this knows what they're doing." (competence)
- "This was made with me in mind too." (accessibility, closeness)

**How to measure** (Phase 0 and Phase 6): five-second test and adjective selection with 5 to 8 people from three groups (recruiters and tech leads, developers, people who are learning). Goal: at least 4 of the 5 target attributes come up spontaneously, and no attribute from the "is not" side.

## 1.9 The three layers of the system

| Layer | What it contains | How often it changes | Who decides |
|---|---|---|---|
| **Permanent identity** | Name, symbol, wordmark, signature colors (casca, polpa, lioz), type families, essence, values, voice | Almost never (years) | Brand owner |
| **Expressive language** | Editorial composition, photography, graphics (hatching, brise, arch), expressive motion, broad use of color on covers and heroes | Per campaign or context (months) | Creative direction, with rules |
| **Functional layer** | Semantic tokens, components, feedback colors, interface typography, densities, states | Evolves with versioning (weeks) | Design system, with tests |

**How they relate without harming usability:**

1. **Identity feeds the other two, but does not enter the functional layer raw.** The polpa color (lima-400) is identity; in the interface it becomes specific roles (focus in the dark theme, selection, progress, highlight), never success feedback.
2. **The expressive layer can be bold because the functional layer is stable.** A hero can have huge display type and a hatched background; the form right below uses the same components as always.
3. **Precedence rule:** when there is a conflict, the functional layer wins. Expression never reduces contrast, target size, legibility or predictability.
4. **Personality shows up in the functional layer through details**, not decoration: motion curves, radii, the text selection color, the focus ring, the tone of error messages.

## 1.10 Design principles

Each principle comes with a verifiable rule.

1. **Finish is respect.**
   Rule: every component documents all its states (rest, hover, focus, active, disabled, loading, error). Measurements always in multiples of 4px; optical exceptions documented.
2. **Classical structure, contemporary gesture.**
   Rule: the grid and the hierarchy are orderly and predictable; expression (asymmetry, intense color, display type) happens inside that order, never breaking navigation.
3. **Energy in the right dose, boldness every day.**
   Rule: in the functional layer, polpa covers at most 10% of the screen area, like the acidity that lifts a dish. It marks moments (focus, selection, active navigation, progress, achievement); it does not fill backgrounds. And every everyday screen has **one expressive moment** (a title in Fraunces, a dark casca band or a lime highlight), because streetwear and old money carry the same weight in the brand.
4. **Clarity before impressing.**
   Rule: no effect may lower contrast below the WCAG 2.2 AA minimum, or hide information behind hover.
5. **Teach on every screen.**
   Rule: error messages say what happened and how to fix it; the documentation explains the why of each decision, not just the how.
6. **Bring people along.**
   Rule: components are accessible by default, with no extra configuration; fonts and code use open licenses.
7. **Brazilian roots, global conversation.**
   Rule: Brazilian Portuguese is a first-class language (accents, text 30% longer than English, date and currency formats); code and tokens in English for international collaboration.

## 1.11 Tone of voice

**In one sentence:** speaks like an experienced, good-humored colleague who wants you to get it right.

| Attribute | Do | Avoid |
|---|---|---|
| Close | Direct "você" (you), short sentences | Bureaucratic formality, "prezado usuário" (dear user) |
| Confident | Clear statements | "Talvez" (maybe), "pode ser que" (it may be that), too many caveats |
| Clear | Common words, verb first | Unexplained jargon |
| Upbeat | Occasional lightness, celebrating real achievements | Jokes in serious errors, exclamation marks everywhere |
| Generous | Explains the why, offers the next step | Blaming the person, "simplesmente" (simply), "é fácil" (it's easy) |

### Examples

**Titles**
- Portfolio: "Interfaces bem-feitas, para todo mundo" (Well-made interfaces, for everyone)
- Product: "Descreva a tela. A LIMIA monta com os componentes certos." (Describe the screen. LIMIA builds it with the right components.)
- Education: "Foco visível: por que ele importa e como fazer bem" (Visible focus: why it matters and how to do it well)

**Instructions**
- "Escolha um nome com pelo menos 3 letras." (Choose a name with at least 3 letters.)
- "Arraste o arquivo para cá ou procure no seu computador." (Drag the file here or browse your computer.)
- "Use as setas para navegar entre as abas." (Use the arrow keys to move between tabs.)

**Errors** (what happened + what to do)
- "Esse e-mail parece incompleto. Confira se tem @ e domínio, como nome@empresa.com." (This email looks incomplete. Check that it has @ and a domain, like nome@empresa.com.)
- "Não conseguimos salvar agora. Sua edição continua aqui; tente de novo em alguns segundos." (We couldn't save right now. Your edit is still here; try again in a few seconds.)
- "A tela gerada usou um componente que não existe no sistema. Pedimos uma nova versão automaticamente." (The generated screen used a component that doesn't exist in the system. We requested a new version automatically.)

**Success**
- "Salvo." (Saved.)
- "Aula concluída. Mais uma no seu ritmo." (Lesson complete. One more at your own pace.)
- "Tela pronta e sem problemas de acessibilidade encontrados." (Screen ready, no accessibility issues found.) (only when it's true)

**Empty states**
- "Seu primeiro projeto começa aqui." (Your first project starts here.) + button "Criar projeto" (Create project)
- "Nenhum resultado para 'botao'. Tente 'botão' ou veja todos os componentes." (No results for 'botao'. Try 'botão' or see all components.)

## 1.12 Application hypotheses (to validate)

| Application | Hypothesis | How to validate |
|---|---|---|
| Professional portfolio | It is the first showcase; it must show identity and competence in seconds | Five-second test with recruiters and tech leads |
| Company website | May come up if LIMIA becomes a studio or product | Validate when there is a commercial offer; do not build before |
| Educational content | Teaching is part of the purpose; requires comfortable long-form reading | Reading and comprehension test with beginners |
| Own digital products | The AI playground is the first product; requires density and states | Task test with developers |
