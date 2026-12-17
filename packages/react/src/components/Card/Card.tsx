import type { AnchorHTMLAttributes, ElementType, HTMLAttributes, ReactNode } from "react";
import { cx } from "../../internal/cx.ts";
import styles from "./Card.module.css";

export type HeadingLevel = 2 | 3 | 4 | 5 | 6;

export interface CardProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** static: border only. interactive: the whole card is one link (needs href). featured: expressive layer, media in an arch. */
  variant?: "static" | "interactive" | "featured";
  title: ReactNode;
  /** Match the page outline. */
  headingLevel?: HeadingLevel;
  eyebrow?: ReactNode;
  description?: ReactNode;
  meta?: ReactNode;
  /** Image or illustration at the top. Give images alt="" when the title already says it all. */
  media?: ReactNode;
  /** Secondary actions. They stay clickable above the card link. */
  actions?: ReactNode;
  /** The card's one main link. The title becomes the link; the whole card is clickable. */
  href?: string;
  /** Router link component for the title link. */
  linkAs?: ElementType;
  linkProps?: AnchorHTMLAttributes<HTMLAnchorElement>;
}

export function Card({
  variant = "static",
  title,
  headingLevel = 3,
  eyebrow,
  description,
  meta,
  media,
  actions,
  href,
  linkAs: LinkComponent = "a",
  linkProps,
  className,
  ...props
}: CardProps) {
  const Heading = `h${headingLevel}` as const;
  const linked = href !== undefined;
  return (
    <article {...props} className={cx(styles.root, linked && styles.linked, className)} data-variant={variant}>
      {media && <div className={styles.media}>{media}</div>}
      <div className={styles.body}>
        {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
        <Heading className={styles.title}>
          {linked ? (
            <LinkComponent {...linkProps} href={href} className={styles.link}>
              {title}
            </LinkComponent>
          ) : (
            title
          )}
        </Heading>
        {description && <div className={styles.description}>{description}</div>}
        {meta && <div className={styles.meta}>{meta}</div>}
        {actions && <div className={styles.actions}>{actions}</div>}
      </div>
    </article>
  );
}
