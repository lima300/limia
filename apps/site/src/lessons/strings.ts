// What every lesson page says around its own text, in both languages: the
// track, the progress bar and the previous and next links. Each lesson's
// title, description and quiz are in its own folder's strings.ts.

import type { Locale } from "../content/site";

export const trackStrings = {
  en: {
    topic: "Accessibility",
    progressLabel: "Track progress",
    progressText: (lesson: number, total: number) => `Lesson ${lesson} of ${total}`,
    complete: "Lesson complete. One more, at your own pace.",
    lessonNavLabel: "Lessons",
    allLessons: "All lessons",
    previous: (title: string) => `Previous: ${title}`,
    next: (title: string) => `Next: ${title}`,
    nextSoon: "coming soon",
  },
  pt: {
    topic: "Acessibilidade",
    progressLabel: "Progresso na trilha",
    progressText: (lesson: number, total: number) => `Aula ${lesson} de ${total}`,
    complete: "Aula concluída. Mais uma no seu ritmo.",
    lessonNavLabel: "Aulas",
    allLessons: "Todas as aulas",
    previous: (title: string) => `Anterior: ${title}`,
    next: (title: string) => `Próxima: ${title}`,
    nextSoon: "em breve",
  },
} as const;

/** A lesson's own page strings. */
export interface LessonStrings {
  metaTitle: string;
  metaDescription: string;
  /** The short name, for the breadcrumbs. */
  current: string;
  titleLead: string;
  titleRest: string;
  meta: string;
}

/** One multiple-choice question, with feedback for each outcome. */
export interface QuizStrings {
  legend: string;
  question: string;
  /** A wrong option can explain itself; otherwise `wrong` is shown. */
  options: readonly { value: string; label: string; explain?: string }[];
  answer: string;
  check: string;
  chooseFirst: string;
  rightTitle: string;
  right: string;
  wrongTitle: string;
  wrong: string;
}

export type LessonText = Record<Locale, LessonStrings>;
export type QuizText = Record<Locale, QuizStrings>;
