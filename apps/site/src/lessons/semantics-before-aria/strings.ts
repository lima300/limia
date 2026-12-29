// Lesson 2's page strings and quiz, in both languages. The track, progress
// and navigation strings are shared, in ../strings.ts.

import type { Locale } from "../../content/site";
import type { LessonText, QuizText } from "../strings";

export const paths: Record<Locale, string> = {
  en: "/learn/semantics-before-aria/",
  pt: "/pt/learn/semantics-before-aria/",
};

export const strings: LessonText = {
  en: {
    metaTitle: "Semantics before ARIA · LIMIA",
    metaDescription:
      "Lesson 2 of the accessibility track: what native HTML elements give you for free, when ARIA helps, and the common ways it breaks a page.",
    current: "Semantics before ARIA",
    titleLead: "Semantics",
    titleRest: "before ARIA",
    meta: "12 min · beginner",
  },
  pt: {
    metaTitle: "Semântica antes de ARIA · LIMIA",
    metaDescription:
      "Aula 2 da trilha de acessibilidade: o que os elementos nativos do HTML dão de graça, quando ARIA ajuda e os jeitos mais comuns de ela quebrar uma página.",
    current: "Semântica antes de ARIA",
    titleLead: "Semântica",
    titleRest: "antes de ARIA",
    meta: "12 min · iniciante",
  },
};

export const quiz: QuizText = {
  en: {
    legend: "Quick quiz",
    question: "A lesson card is a div that opens the lesson when someone clicks it. What is the best fix?",
    options: [
      {
        value: "role",
        label: "Add role=\"button\" to the div",
        explain:
          "A role only changes what a screen reader announces. Tab still skips the div and Enter still does nothing. And opening a lesson is going somewhere, which is a link's job. Try again.",
      },
      { value: "link", label: "Make the card's title a link to the lesson" },
      {
        value: "label",
        label: "Add aria-label=\"Open lesson\" to the div",
        explain:
          "A name doesn't make the div reachable: Tab still skips it. ARIA also doesn't allow naming a plain div, so many screen readers ignore that label. Try again.",
      },
    ],
    answer: "link",
    check: "Check answer",
    chooseFirst: "Choose an answer first.",
    rightTitle: "Right.",
    right:
      "A real link brings focus, Enter, the word \"link\" in a screen reader, the address on hover and opening in a new tab. To keep the whole card clickable, stretch the link's clickable area over the card with CSS. That is how LIMIA's Card does it.",
    wrongTitle: "Almost.",
    wrong:
      "Opening a lesson is going somewhere, and a native link already does everything that needs: focus, Enter and the right role. Try again.",
  },
  pt: {
    legend: "Quiz rápido",
    question: "O card de uma aula é uma div que abre a aula quando alguém clica nela. Qual é a melhor correção?",
    options: [
      {
        value: "role",
        label: "Colocar role=\"button\" na div",
        explain:
          "Um role só muda o que o leitor de tela anuncia. O Tab continua pulando a div e o Enter continua sem fazer nada. E abrir uma aula é ir para outro lugar, trabalho de link. Tente de novo.",
      },
      { value: "link", label: "Transformar o título do card num link para a aula" },
      {
        value: "label",
        label: "Colocar aria-label=\"Abrir aula\" na div",
        explain:
          "Um nome não torna a div alcançável: o Tab continua pulando. E ARIA não permite dar nome a uma div comum, então muitos leitores de tela ignoram esse rótulo. Tente de novo.",
      },
    ],
    answer: "link",
    check: "Conferir resposta",
    chooseFirst: "Escolha uma resposta primeiro.",
    rightTitle: "Isso.",
    right:
      "Um link de verdade traz foco, Enter, a palavra \"link\" no leitor de tela, o endereço ao passar o mouse e a opção de abrir em nova aba. Para o card inteiro continuar clicável, estique a área clicável do link sobre o card com CSS. É assim que o Card da LIMIA faz.",
    wrongTitle: "Quase.",
    wrong:
      "Abrir uma aula é ir para outro lugar, e um link nativo já faz tudo o que isso pede: foco, Enter e o role certo. Tente de novo.",
  },
};
