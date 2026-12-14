// The lesson page's own strings, outside the body text, in both languages.
// The header, footer and breadcrumbs come from src/content/site.ts.

import type { Locale } from "../../content/site";

export const paths: Record<Locale, string> = {
  en: "/learn/visible-focus/",
  pt: "/pt/learn/visible-focus/",
};

export const strings = {
  en: {
    metaTitle: "Visible focus: why it matters and how to do it well · LIMIA",
    metaDescription:
      "Lesson 1 of the accessibility track: who relies on the focus indicator, why it disappears, and three rules to keep it visible on any background.",
    topic: "Accessibility",
    current: "Visible focus",
    progressLabel: "Track progress",
    progressText: (lesson: number, total: number) => `Lesson ${lesson} of ${total}`,
    complete: "Lesson complete. One more, at your own pace.",
    titleLead: "Visible focus:",
    titleRest: "why it matters and how to do it well",
    meta: "12 min · beginner",
    lessonNavLabel: "Lessons",
    previous: "All lessons",
    next: "Next: Semantics before ARIA",
    nextSoon: "coming soon",
  },
  pt: {
    metaTitle: "Foco visível: por que importa e como fazer bem · LIMIA",
    metaDescription:
      "Aula 1 da trilha de acessibilidade: quem depende do indicador de foco, por que ele some e três regras para mantê-lo visível em qualquer fundo.",
    topic: "Acessibilidade",
    current: "Foco visível",
    progressLabel: "Progresso na trilha",
    progressText: (lesson: number, total: number) => `Aula ${lesson} de ${total}`,
    complete: "Aula concluída. Mais uma no seu ritmo.",
    titleLead: "Foco visível:",
    titleRest: "por que importa e como fazer bem",
    meta: "12 min · iniciante",
    lessonNavLabel: "Aulas",
    previous: "Todas as aulas",
    next: "Próxima: Semântica antes de ARIA",
    nextSoon: "em breve",
  },
} as const;

export const quiz = {
  en: {
    legend: "Quick quiz",
    question: "A focus ring sits around a dark green button on a white page. What must it contrast with, at 3:1 or more?",
    options: [
      { value: "text", label: "Only the button's text" },
      { value: "adjacent", label: "The colors next to it: the button and the page around it" },
      { value: "none", label: "Nothing: any visible ring is enough" },
    ],
    answer: "adjacent",
    check: "Check answer",
    chooseFirst: "Choose an answer first.",
    rightTitle: "Right.",
    right:
      "The ring needs 3:1 against the colors next to it, so it stands out from both the button and the page. A two-tone ring (an outline plus a halo) makes that easy on any background.",
    wrongTitle: "Almost.",
    wrong:
      "A ring can disappear against a background of a similar color. That is why it needs 3:1 against the colors next to it: the button and the page around it. Try again.",
  },
  pt: {
    legend: "Quiz rápido",
    question: "Um anel de foco contorna um botão verde-escuro numa página branca. Com o que ele precisa ter contraste de 3:1 ou mais?",
    options: [
      { value: "text", label: "Só com o texto do botão" },
      { value: "adjacent", label: "Com as cores ao lado dele: o botão e a página em volta" },
      { value: "none", label: "Com nada: qualquer anel visível basta" },
    ],
    answer: "adjacent",
    check: "Conferir resposta",
    chooseFirst: "Escolha uma resposta primeiro.",
    rightTitle: "Isso.",
    right:
      "O anel precisa de 3:1 contra as cores ao lado dele, para se destacar tanto do botão quanto da página. Um anel de dois tons (contorno mais halo) resolve isso em qualquer fundo.",
    wrongTitle: "Quase.",
    wrong:
      "O contorno pode sumir num fundo de cor parecida. Por isso ele precisa de 3:1 contra as cores ao lado dele: o botão e a página em volta. Tente de novo.",
  },
} as const;

export type QuizStrings = (typeof quiz)[Locale];
