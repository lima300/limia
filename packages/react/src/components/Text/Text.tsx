import type { HTMLAttributes, Ref } from "react";
import { cx } from "../../internal/cx.ts";
import styles from "./Text.module.css";

export interface TextProps extends HTMLAttributes<HTMLElement> {
  /** lg for long reading, md for interface text (the default), sm for supporting text, caption for metadata. */
  size?: "lg" | "md" | "sm" | "caption";
  /** secondary for supporting text. Both pass WCAG AA on every surface. */
  tone?: "primary" | "secondary";
  /** p for paragraphs (the default), span inside other text, div to wrap other blocks. */
  as?: "p" | "span" | "div";
  /** Limits the line to about 66 characters, for long reading. */
  measure?: boolean;
  ref?: Ref<HTMLElement>;
}

/** Body text on the LIMIA type scale. */
export function Text({ size = "md", tone = "primary", as: Tag = "p", measure = false, className, ...props }: TextProps) {
  return (
    <Tag
      {...(props as HTMLAttributes<HTMLElement>)}
      className={cx(styles.root, className)}
      data-size={size}
      data-tone={tone}
      data-measure={measure || undefined}
    />
  );
}
