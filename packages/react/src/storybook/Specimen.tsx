// Storybook only: the stage and cards every story is shown in. Not exported
// from the package. The convention is in docs/13-storybook-stories.md.
import type { CSSProperties, ReactNode } from "react";
import styles from "./Specimen.module.css";

export interface SpecimenOptions {
  /** Card width. Default 24rem. Use a wider card for components that need room (cards, tabs, grids). */
  width?: string;
  /** Stretch the component to the card's width (fields, alerts) instead of centering it at its own size. */
  fill?: boolean;
}

export interface SpecimenProps extends SpecimenOptions {
  /** Names the variant or prop value shown. Required when a story shows more than one card. */
  title?: ReactNode;
  /** One short line on when to use it. */
  description?: ReactNode;
  children: ReactNode;
}

/** One card, with the component centered inside it. */
export function Specimen({ title, description, width, fill, children }: SpecimenProps) {
  const style = width ? ({ "--specimen-width": width } as CSSProperties) : undefined;
  return (
    <figure className={styles.card} style={style}>
      {title && (
        <figcaption className={styles.caption}>
          <span className={styles.title}>{title}</span>
          {description && <span className={styles.description}>{description}</span>}
        </figcaption>
      )}
      <div className={styles.content} data-fill={fill || undefined}>
        {children}
      </div>
    </figure>
  );
}

export interface SpecimensProps {
  /** Width of each card in the grid. Default 17rem. */
  min?: string;
  /** Widest the whole grid gets. Default 60rem. */
  max?: string;
  children: ReactNode;
}

/** A grid of Specimen cards: one card per variant. */
export function Specimens({ min, max, children }: SpecimensProps) {
  const style = { ...(min && { "--specimen-min": min }), ...(max && { "--specimen-max": max }) } as CSSProperties;
  return (
    <div className={styles.grid} style={style}>
      {children}
    </div>
  );
}

/** The background every story sits on; centers its content. Used by the preview decorator. */
export function Stage({ view, children }: { view: string; children: ReactNode }) {
  return (
    <div className={styles.stage} data-view={view}>
      {children}
    </div>
  );
}
