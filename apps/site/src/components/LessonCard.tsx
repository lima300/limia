import { Badge, Card, type HeadingLevel } from "@limia-ds/react";
import type { LessonSummary } from "../content/lessons";

interface LessonCardProps {
  lesson: LessonSummary;
  labels: { lesson: string; available: string; soon: string; minutes: string };
  /** The card title's level: one below the section heading. */
  headingLevel?: HeadingLevel;
}

/** A lesson in the track: a link when it exists, a plain card while it is coming. */
export function LessonCard({ lesson, labels, headingLevel = 3 }: LessonCardProps) {
  const eyebrow = `${labels.lesson} ${lesson.number}`;
  if (!lesson.href) {
    return <Card headingLevel={headingLevel} eyebrow={eyebrow} title={lesson.title} description={lesson.summary} meta={<Badge>{labels.soon}</Badge>} />;
  }
  return (
    <Card
      variant="interactive"
      headingLevel={headingLevel}
      href={lesson.href}
      eyebrow={eyebrow}
      title={lesson.title}
      description={lesson.summary}
      meta={
        <>
          <Badge tone="brand">{labels.available}</Badge>
          {lesson.minutes && <span>{lesson.minutes} {labels.minutes}</span>}
        </>
      }
    />
  );
}
