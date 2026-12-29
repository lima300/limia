# 8. Demo applications

Three applications show the system in its three registers: expressive (portfolio), dense functional (product) and reading (education). The wireframes are structural; the final design happens in Figma.

## 8.1 Personal introduction page

> **Replaced (2026-12-14):** `apps/site` is now the LIMIA product site, a landing page for the open-source design system, not a personal page ([ADR 0008](adr/0008-product-site.md)). This section is kept as the original plan.

**Goal:** within five seconds, a recruiter or tech lead understands who Otávio is, what he builds and why he is different.

```
┌──────────────────────────────────────────────────────────────┐
│ [symbol] limia            Projects  Teaching  About [Contact] │  light header, lioz-50
├──────────────────────────────────────────────────────────────┤
│ ███████████████████████  HERO (dark theme, casca-950)  █████ │
│                                                              │
│   Well-made interfaces,              ╭──────────╮            │  display-xl Fraunces, lioz-50
│   for everyone.                      │ portrait │  ← arch    │  "everyone" with polpa underline
│                                      │  in arch │    mask    │
│   Frontend engineer · 7 years ·      ╰──────────╯            │  body-lg, lioz-300
│   design systems, AI and accessibility                       │
│   [See projects]  [Download résumé]   ← accent (polpa) + secondary
│   ////////////////// background hatching, low contrast ///// │
├──────────────────────────────────────────────────────────────┤
│  FEATURED PROJECTS (5/7)                                     │
│  ┌─────────────┐  ┌──────────────────────────────┐           │
│  │ text 5 col  │  │ image 7 col (3:2)            │           │  one protagonist per block
│  │ problem     │  │                              │           │
│  │ decisions   │  └──────────────────────────────┘           │
│  │ metrics     │   metrics in tabular-nums                   │
│  └─────────────┘                                             │
│  (next project flips to 7/5)                                 │
├──────────────────────────────────────────────────────────────┤
│  TEACHING  ║║║║║ brise as a divider                          │
│  lesson and article cards · "Learn together" in display-md   │
├──────────────────────────────────────────────────────────────┤
│  ABOUT: Timeline with real milestones                        │
│  detail photography: travel, sport, table, architecture      │
├──────────────────────────────────────────────────────────────┤
│  CONTACT · short form · casca-800 footer with symbol         │
└──────────────────────────────────────────────────────────────┘
```

**Where each layer appears:**
- **Identity:** wheel in the header (the segments appear in sequence on the first visit), wordmark, palette.
- **Expressive:** dark hero with large display type, arch mask, hatching, brise as a divider, alternating 5/7 layout.
- **Functional:** navigation, buttons, lesson cards, contact form, which are the same components as the product.

**How the story appears without being literal:**
- Travel, sports, gastronomy and architecture come in through the **detail photography** of the About section and the **rhythm** of the page, not as icons.
- Ambition and impact: real metrics for each project, in tabular numbers.
- Generosity: the Teaching section has the same visual weight as the projects.

**Mobile:** hero with 48px display type, portrait above the text; projects stack with the image first; full-width CTAs.

## 8.2 Product interface: LIMIA Playground

The first product is the AI playground from the [original project](../README.md#contexto): describe a screen and generate it using only LIMIA components.

```
┌──────────────────────────────────────────────────────────────────┐
│ [symbol] Playground   Project: Clinic ▾           ⌘K  [theme] (OL) │ top bar, compact
├────────────┬───────────────────────────────────┬─────────────────┤
│ HISTORY    │  PREVIEW                          │ INSPECTOR       │
│            │  ┌─────────────────────────────┐  │                 │
│ • Login    │  │                             │  │ Component:      │
│ • Schedule←│  │   generated screen, rendered│  │ Button          │
│ • Profile  │  │   live during the stream    │  │ variant: primary│
│            │  │                             │  │ size: md        │
│            │  │   [selected element         │  │                 │
│            │  │    with lime outline]       │  │ VALIDATION      │
│            │  └─────────────────────────────┘  │ ✓ Schema        │
│            │  ┌─────────────────────────────┐  │ ✓ Tokens        │
│            │  │ Describe the screen…    [↵] │  │ ⚠ 1 a11y warning│
│            │  └─────────────────────────────┘  │ [Export JSX]    │
└────────────┴───────────────────────────────────┴─────────────────┘
```

**Decisions:**
- **Compact density** (`data-density="compact"`): 32px controls, `body-sm` in the side panels.
- **Expressive moment:** the project name at the top of the preview in Fraunces; the rest of the interface stays functional.
- **Dark theme as the playground default** (creation tools are used for long periods); polpa as the primary action ("Gerar" / "Generate") and as the outline of the selected element in the preview.
- **Validation uses only feedback colors**, always with an icon and text ("✓ Schema válido" / "Valid schema", "⚠ 1 aviso de acessibilidade" / "1 accessibility warning"). Polpa never indicates success.
- **Accessible streaming:** an `aria-live="polite"` region announces milestones ("Gerando cabeçalho" / "Generating header", "Tela pronta, 2 avisos" / "Screen ready, 2 warnings"), not each token received.
- **Keyboard first:** ⌘K opens commands; `Esc` cancels generation; arrows navigate the component tree in the inspector.
- **Personality:** the "landing" curve when the preview appears; the wheel loader lights up the segments during long generations; error text that explains ("O modelo usou um componente que não existe. Pedimos uma nova versão." / "The model used a component that does not exist. We asked for a new version.").

- **Theme builder:** a panel with the `createTheme` seeds ([6.8](06-tokens.md#68-custom-themes)). When a seed changes, the preview and all components update instantly, with the contrast report alongside. The AI generates screens using only semantic token names, so the generated screen respects the chosen theme. The theme can be exported as CSS or JSON.

**Mobile:** the playground is a desktop tool; on mobile it shows the history and the preview in tabs, without the inspector.

## 8.3 Educational experience

**Goal:** comfortable long-form reading, active learning and a sense of progress, for people at any level.

```
┌──────────────────────────────────────────────────────────────┐
│ Tracks › Accessibility › Visible focus           PT | EN     │  breadcrumbs + language
│ ▓▓▓▓▓▓▓▓▓▓▓▓░░░░░░░░  Lesson 3 of 8                          │  progress: casca + polpa tip
├──────────────────────────────────────────────────────────────┤
│        Visible focus: why it matters                         │  display-md Fraunces
│        and how to do it well                                 │
│        12 min · beginner                                     │  caption
│                                                              │
│   Text in body-lg, 66ch column …                             │  prose container (720px)
│                                                              │
│   ┌ "corte" illustration: the Tab path through the page ┐    │  1.5px stroke, polpa on focus
│   └─────────────────────────────────────────────────────┘    │
│                                                              │
│   ┌ IN PRACTICE ────────────────────────────────────┐        │  Alert info, with icon
│   │ :focus-visible { outline: 2px solid … }          │        │  CodeBlock in Atkinson Mono
│   └──────────────────────────────────────────────────┘       │
│                                                              │
│   ┌ QUICK QUIZ ─────────────────────────────────────┐        │
│   │ ( ) option A   ( ) option B   ( ) option C       │        │  Radio in fieldset
│   │ [Check answer]                                   │        │
│   │ ✓ Right. The ring needs 3:1 against the bg.      │        │  feedback with icon and explanation
│   └──────────────────────────────────────────────────┘       │
│                                                              │
│   [← Previous lesson]                 [Next lesson →]        │
└──────────────────────────────────────────────────────────────┘
```

**Decisions:**
- **Reading:** `body-lg` (18px), line height 1.65, 66-character column, Atkinson Hyperlegible Next.
- **Progress as training, without being childish:** the consistency of sport. A bar with a polpa tip; when the lesson is complete, the bar fills with `ease-emphasis` and "Aula concluída. Mais uma no seu ritmo." ("Lesson complete. One more, at your own pace.") appears. No trophies, competitive points, punishing streaks or confetti.
- **The track as a journey:** each track opens with a question and ends with something built, like the narrative of a good game. The tracks, lesson by lesson, are in the [learning plan](15-learning-plan.md).
- **Feedback that teaches:** the right answer explains why; so does the wrong one, without a scolding tone ("Quase. O contorno sozinho pode sumir em fundos escuros; por isso..." / "Almost. The outline alone can disappear on dark backgrounds; that is why...").
- **Languages:** PT/EN toggle at the top (correct `lang` on each page), consistent with the interest in cultures and languages.
- **Accessibility:** correct heading structure; illustrations with text descriptions; videos with captions and transcripts; quick quiz operable by keyboard alone.

**Mobile:** single column with 20px margins; lesson navigation fixed at the bottom.
