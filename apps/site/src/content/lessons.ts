// The accessibility track. Only lesson 1 is written; the others are listed as
// coming soon so the track reads as a journey, not a single page.

import type { Locale } from "./site";

export interface LessonSummary {
  number: number;
  title: string;
  summary: string;
  minutes?: number;
  /** null until the lesson exists. */
  href: string | null;
}

export const TRACK_LENGTH = 8;

export const lessons: Record<Locale, LessonSummary[]> = {
  en: [
    {
      number: 1,
      title: "Visible focus: why it matters and how to do it well",
      summary: "The keyboard user's cursor, and the three rules that keep it visible on any background.",
      minutes: 12,
      href: "/learn/visible-focus/",
    },
    {
      number: 2,
      title: "Semantics before ARIA",
      summary: "Native elements do most of the work. When ARIA helps, and when it gets in the way.",
      href: null,
    },
    {
      number: 3,
      title: "Contrast and color",
      summary: "Reading the numbers, and designing so color is never the only signal.",
      href: null,
    },
  ],
  pt: [
    {
      number: 1,
      title: "Foco visível: por que importa e como fazer bem",
      summary: "O cursor de quem usa teclado, e as três regras que o mantêm visível em qualquer fundo.",
      minutes: 12,
      href: "/pt/learn/visible-focus/",
    },
    {
      number: 2,
      title: "Semântica antes de ARIA",
      summary: "Elementos nativos fazem a maior parte do trabalho. Quando ARIA ajuda, e quando atrapalha.",
      href: null,
    },
    {
      number: 3,
      title: "Contraste e cor",
      summary: "Como ler os números, e projetar para que a cor nunca seja o único sinal.",
      href: null,
    },
  ],
};
