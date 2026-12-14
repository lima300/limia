import type { HTMLAttributes } from "react";
import { cx } from "../../internal/cx.ts";
import { useMessages } from "../../internal/messages.ts";
import type { Size } from "../../internal/tokens.ts";
import { VisuallyHidden } from "../VisuallyHidden/VisuallyHidden.tsx";
import styles from "./Spinner.module.css";

export interface SpinnerProps extends HTMLAttributes<HTMLSpanElement> {
  size?: Size;
  /** Status text for screen readers. Defaults to "Loading". */
  label?: string;
  /** Hides the spinner from assistive technology, when the context already says it is busy (as in Button). */
  decorative?: boolean;
}

/** Indicator for short waits. Pair it with status text. */
export function Spinner({ size = "md", label, decorative = false, className, ...props }: SpinnerProps) {
  const t = useMessages();
  const svg = (
    <svg className={styles.svg} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle className={styles.track} cx="12" cy="12" r="9" />
      <circle className={styles.arc} cx="12" cy="12" r="9" />
    </svg>
  );
  if (decorative) {
    return <span {...props} aria-hidden="true" className={cx(styles.root, styles[size], className)}>{svg}</span>;
  }
  return (
    <span {...props} role="status" className={cx(styles.root, styles[size], className)}>
      {svg}
      <VisuallyHidden>{label ?? t.loading}</VisuallyHidden>
    </span>
  );
}
