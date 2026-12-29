import { Badge, Card, type HeadingLevel } from "@limia-ds/react";
import type { TrackSummary } from "../content/lessons";

interface TrackCardProps {
  track: TrackSummary;
  eyebrow: string;
  labels: { builds: string; badge: string };
  headingLevel?: HeadingLevel;
}

const lower = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

/** A planned track: its question and what you build by the end. Not a link yet. */
export function TrackCard({ track, eyebrow, labels, headingLevel = 3 }: TrackCardProps) {
  return (
    <Card
      headingLevel={headingLevel}
      eyebrow={eyebrow}
      title={track.title}
      description={`${track.question} ${labels.builds} ${lower(track.builds)}`}
      meta={<Badge>{labels.badge}</Badge>}
    />
  );
}
