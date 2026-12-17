import type { HTMLAttributes, Ref } from "react";
import { cx } from "../../internal/cx.ts";
import styles from "./Heading.module.css";

export type HeadingSize = "display-xl" | "display-lg" | "display-md" | "xl" | "lg" | "md" | "sm";

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  /** The heading's place in the page outline (h1 to h6). Follow the outline: never skip a level to get a size. */
  level: 1 | 2 | 3 | 4 | 5 | 6;
  /**
   * How big it looks, independent of the level. Defaults to xl for level 1,
   * lg for 2, md for 3 and sm below. Display sizes use Fraunces, for the
   * screen's one expressive moment.
   */
  size?: HeadingSize;
  ref?: Ref<HTMLHeadingElement>;
}

const DEFAULT_SIZE: Record<HeadingProps["level"], HeadingSize> = { 1: "xl", 2: "lg", 3: "md", 4: "sm", 5: "sm", 6: "sm" };

/** A section heading. The level gives the structure, the size gives the look. */
export function Heading({ level, size, className, ...props }: HeadingProps) {
  const Tag = `h${level}` as const;
  return <Tag {...props} className={cx(styles.root, className)} data-size={size ?? DEFAULT_SIZE[level]} />;
}
