// Lesson 3's page strings and quiz, in both languages. The track, progress
// and navigation strings are shared, in ../strings.ts. The ratios quoted in the
// lesson come from docs/generated/colors-and-contrast.md.

import type { Locale } from "../../content/site";
import type { LessonText, QuizText } from "../strings";

export const paths: Record<Locale, string> = {
  en: "/learn/contrast-and-color/",
  pt: "/pt/learn/contrast-and-color/",
};

export const strings: LessonText = {
  en: {
    metaTitle: "Contrast and color · LIMIA",
    metaDescription:
      "Lesson 3 of the accessibility track: how to read a contrast ratio, the WCAG minimums for text and controls, and why color must never be the only signal.",
    current: "Contrast and color",
    titleLead: "Contrast",
    titleRest: "and color",
    meta: "11 min · beginner",
  },
  pt: {
    metaTitle: "Contraste e cor · LIMIA",
    metaDescription:
      "Aula 3 da trilha de acessibilidade: como ler uma razão de contraste, os mínimos da WCAG para texto e controles, e por que a cor nunca pode ser o único sinal.",
    current: "Contraste e cor",
    titleLead: "Contraste",
    titleRest: "e cor",
    meta: "11 min · iniciante",
  },
};

export const quiz: QuizText = {
  en: {
    legend: "Quick quiz",
    question: "A form marks a wrong field with a red border. The red has 4.6:1 contrast with the page. What is missing?",
    options: [
      {
        value: "nothing",
        label: "Nothing: 4.6:1 is enough",
        explain:
          "The border is easy to see, but someone who can't tell red from gray still can't tell which field is wrong. Contrast and color are two separate checks. Try again.",
      },
      { value: "signal", label: "A second signal: an icon and a message next to the field" },
      {
        value: "more",
        label: "More contrast: borders need 7:1",
        explain:
          "Borders and other parts of controls need 3:1, so 4.6:1 already passes. What fails is that color alone marks the error. Try again.",
      },
    ],
    answer: "signal",
    check: "Check answer",
    chooseFirst: "Choose an answer first.",
    rightTitle: "Right.",
    right:
      "Contrast makes the border visible; only a second signal says what it means to everyone. An icon and a message, tied to the field with aria-describedby, reach people who don't see red and people who use a screen reader.",
    wrongTitle: "Almost.",
    wrong: "The red border passes contrast, but it is the only thing marking the error. Try again.",
  },
  pt: {
    legend: "Quiz rápido",
    question: "Um formulário marca o campo errado com uma borda vermelha. O vermelho tem contraste de 4,6:1 com a página. O que falta?",
    options: [
      {
        value: "nothing",
        label: "Nada: 4,6:1 é suficiente",
        explain:
          "A borda é fácil de ver, mas quem não distingue vermelho de cinza continua sem saber qual campo está errado. Contraste e cor são duas verificações diferentes. Tente de novo.",
      },
      { value: "signal", label: "Um segundo sinal: um ícone e uma mensagem junto do campo" },
      {
        value: "more",
        label: "Mais contraste: bordas precisam de 7:1",
        explain:
          "Bordas e outras partes de controles precisam de 3:1, então 4,6:1 já passa. O que falha é a cor ser a única marca do erro. Tente de novo.",
      },
    ],
    answer: "signal",
    check: "Conferir resposta",
    chooseFirst: "Escolha uma resposta primeiro.",
    rightTitle: "Isso.",
    right:
      "O contraste deixa a borda visível; só um segundo sinal diz a todo mundo o que ela significa. Um ícone e uma mensagem, ligados ao campo com aria-describedby, chegam a quem não vê o vermelho e a quem usa leitor de tela.",
    wrongTitle: "Quase.",
    wrong: "A borda vermelha passa no contraste, mas é a única coisa que marca o erro. Tente de novo.",
  },
};
