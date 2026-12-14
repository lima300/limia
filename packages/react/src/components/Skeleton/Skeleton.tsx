import type { CSSProperties, HTMLAttributes } from "react";
import { cx } from "../../internal/cx.ts";
import styles from "./Skeleton.module.css";

export interface SkeletonProps extends HTMLAttributes<HTMLSpanElement> {
  shape?: "text" | "rect" | "circle";
  /** Number of text lines. The last line is shorter. */
  lines?: number;
  width?: CSSProperties["width"];
  height?: CSSProperties["height"];
}

/**
 * Placeholder while content loads. It shows only after 300ms, so fast loads
 * don't flicker. Hidden from screen readers: mark the region aria-busy and
 * say what is loading with a status message.
 */
export function Skeleton({ shape = "text", lines = 1, width, height, className, style, ...props }: SkeletonProps) {
  const size: CSSProperties = { inlineSize: width, blockSize: height, ...style };
  if (shape === "text" && lines > 1) {
    return (
      <span {...props} aria-hidden="true" className={cx(styles.stack, className)} style={size}>
        {Array.from({ length: lines }, (_, index) => (
          <span key={index} className={styles.root} data-shape="text" />
        ))}
      </span>
    );
  }
  return <span {...props} aria-hidden="true" className={cx(styles.root, className)} data-shape={shape} style={size} />;
}
