import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../internal/cx.ts";
import type { HeadingLevel } from "../Card/Card.tsx";
import styles from "./EmptyState.module.css";

export interface EmptyStateProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** An inviting title: say where the person is and what they can do. */
  title: ReactNode;
  headingLevel?: HeadingLevel;
  description?: ReactNode;
  /** One action, usually a primary Button. */
  action?: ReactNode;
  /** Optional "corte"-style illustration. Decorative: give it aria-hidden. */
  illustration?: ReactNode;
}

export function EmptyState({ title, headingLevel = 2, description, action, illustration, className, ...props }: EmptyStateProps) {
  const Heading = `h${headingLevel}` as const;
  return (
    <section {...props} className={cx(styles.root, className)}>
      {illustration && <div className={styles.illustration}>{illustration}</div>}
      <Heading className={styles.title}>{title}</Heading>
      {description && <p className={styles.description}>{description}</p>}
      {action && <div className={styles.action}>{action}</div>}
    </section>
  );
}
