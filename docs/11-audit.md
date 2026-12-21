# 11. Adherence audit

Each requirement in the story, where it was met and how strongly. Updated after the matrix review with Otávio (2026-12-09). **Strong** = concrete and verifiable decision. **Partial** = present, but depends on execution or validation. **Gap** = not resolved yet.

## 11.1 Story requirements

| Requirement | Where it was met | Strength |
|---|---|---|
| Brazilian | Warmth of the people in the tone of voice, architecture integrated with nature (free-form curve, vegetation and light in photography), economy of means (combinable components), lioz, PT-BR | Strong in concept; real Brazilian photography is still missing (gap 1) |
| Frontend with 7 years | Tokens in three levels, contrast verified by script, CI, ADRs, component specifications | Strong |
| Name from the surname Lima | Rodela lapidada (faceted lime wheel) symbol (chosen by Otávio), casca and polpa colors, segment-shaped dots on the "i" | Strong |
| Upbeat | Polpa at key moments, lime selection, completion celebration, light tone of voice | Strong |
| Sports | Consistency (consistent system, lesson progress by consistency), energy ("arrancada" curve, performance), balance (no anxiety-inducing patterns) | Strong: meaning confirmed by Otávio |
| Healthy lifestyle | Breathing room, comfortable density, rule against manipulative patterns | Strong: merged with the balance from sports |
| Traveling | Discovery (documentation to explore), well-made experiences (hospitality), stories (journeys), freedom (works on any screen, language and theme), wayfinding | Strong: four meanings confirmed |
| Cultures and languages | i18n, text 30% longer, bilingual docs, PT/EN toggle | Strong |
| Entrepreneurship | One primary action per screen, playground as a product, metrics | Strong |
| Video games | Control (response < 100ms, keyboard, ⌘K), coherent world (art direction guide), narrative (tracks as journeys), secret in the command palette | Strong: meaning confirmed; the art direction guide still needs to be written |
| Sophistication and good taste | Lean palette, restraint, proportion rules | Strong |
| Chic streetwear | Dark hero with polpa, large display, image cuts and, day to day, one expressive moment per screen and polpa in up to 10% | Strong: same weight as old money, by Otávio's decision |
| Old money | Casca, lioz, Fraunces in moderation, durability | Strong |
| Supercars | Performance budget, tabular numbers, exact curves | Strong (in engineering), subtle (in visuals) by choice |
| Airplanes | Validation checklist, "pouso" (landing) and "decolagem" (takeoff) curves, legible data | Strong |
| Fine dining | Flavor: polpa as the acidity that lifts the whole, moments of discovery, textures in photography, one protagonist per composition | Strong: meaning corrected by Otávio |
| Good hotels | Welcoming empty states, sensible defaults, contextual help | Strong |
| Classical European architecture | Grid, 2:3 and 3:4 proportions, arch, lioz stone | Strong |
| Contemporary Brazilian architecture | 5/7 asymmetry, generous radii, brise, elevation by tone | Strong |
| Whisky | Deep and warm dark theme, maturation, versioning | Strong: abstract translation confirmed by Otávio |
| Beer | Relaxed tone, community, open content | Strong: abstract translation confirmed by Otávio |
| Stories, experiences, connections | Editorial layouts, Timeline and Quote, photography with people, credits | Strong |
| Growing, relevance, weight, impact | Presence of the wordmark and the display type, casca as authority, metrics | Strong |
| Helping people | Errors that guide, components that solve problems | Strong |
| Teaching and sharing | Documentation with the why, "corte" (cross-section) illustration, open source, educational experience | Strong |
| Accessible learning | Atkinson Hyperlegible Next, WCAG 2.2 AA as the floor, open licenses | Strong |
| Lifting up the people around | Segments that only exist together, loader that lights up segment by segment, credits | Strong |
| Brazilian origin and international perspective | Lioz and Atlântico, PT-BR first and EN later, tokens in English | Strong |

## 11.2 Relationships the brief required resolving

| Relationship | Resolution | Section |
|---|---|---|
| Classical elegance × contemporary expression | Classical structure, contemporary gesture | [2.2](02-translation-matrix.md#22-resolved-tensions) |
| Perceived quality × access | Quality through finish, not exclusivity | [2.2](02-translation-matrix.md#22-resolved-tensions) |
| Ambition × collective growth | Ambition as the ability to build for others | [2.2](02-translation-matrix.md#22-resolved-tensions) |
| Precision × human warmth | Exact metrics on top of warm materials | [2.2](02-translation-matrix.md#22-resolved-tensions) |
| Sobriety × upbeat | Proportion: sober base, concentrated energy | [2.2](02-translation-matrix.md#22-resolved-tensions), [5.1](05-foundations.md#51-colors) |
| Personal × versatile | Three layers | [1.9](01-strategy.md#19-the-three-layers-of-the-system) |

## 11.3 Limits and quality criteria

| Criterion from the brief | Status |
|---|---|
| No generic luxury of black, gold and serif | Met: casca green, lioz and polpa; serif only in editorial titles |
| Brazilianness without tourist symbols or national colors | Met: lioz, modern architecture, language. Rule against polpa with saturated yellow and blue |
| Interests without a literal collection of objects | Met: explicit rule and one graphic per composition |
| Sophistication without elitism | Met: Lioz territory discarded for this reason; open licenses |
| Accessibility with personality | Met: lime halo on focus, lime selection, Atkinson as a brand choice |
| Legibility above expression | Met: precedence rule of the functional layer |
| Justified trends, system without unnecessary complexity | Partial: Fraunces needs to pass the test against Newsreader (not done at the 1.0 review) |
| No invented facts | Met: real origin in the surname; readings marked as interpretation; homonyms marked as "to check" |
| Hypotheses and dependencies identified | Met: F0 and "to validate" notes in each section |
| Conflicts explained with a solution | Met: section 2.2 and brand × feedback rules |

## 11.4 Gaps and next steps

The status of each gap at the 1.0 review is in [14](14-release-review.md#audit-gaps).

1. **Brazilianness depends on photography.** The concept got stronger with the review (warmth of the people, integrated nature, creativity), but the visual expression still depends on real photography: Brazilian places, people, vegetation and light chosen by Otávio. *Action:* curation session of own photos in F1.
2. **Art direction guide.** The reading of video games as a "coherent world" calls for a short guide that brings icons, illustration, photography, motion and text under the same rules. *Action:* F1, together with the symbol.
3. **"Boldness every day" needs testing.** Polpa in up to 10% and one expressive moment per screen raise the energy, but may become tiring in long use, especially in the playground. *Action:* test a product screen with and without the expressive moment in F4.
4. **The wordmark does not exist yet.** It is specified, not drawn. *Action:* F1.
5. **Closeness between casca and the success green.** The rules solve it on paper (hue, chroma, mandatory icon), but it needs testing with people with color vision deficiency. *Action:* color blindness simulation in F2 and user testing in F6.
6. **Nothing has been validated with people yet.** Contrasts were calculated, not tested in context. *Action:* F0 and F6.
7. **Brazilian type foundry.** A display face from a Brazilian foundry would reinforce the origin; today the fonts don't carry that story. *Action:* optional research after 1.0.
8. **Availability of the Atkinson Next and Mono fonts.** Confirm weights, italics and coverage at implementation time. *Action:* F2. *Resolved:* both ship in `@limia-ds/fonts` as variable fonts with italics, Latin and Latin Extended.
