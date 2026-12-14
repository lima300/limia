import { CircleCheck, CircleX, Info, TriangleAlert } from "lucide-react";
import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../internal/cx.ts";
import styles from "./Alert.module.css";

export type AlertTone = "info" | "success" | "warning" | "danger";

export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  tone?: AlertTone;
  title?: ReactNode;
  /** Optional action, such as a link or a small button. */
  action?: ReactNode;
  /**
   * Interrupts screen readers (role="alert"). Only for errors that need
   * attention now; everything else is announced politely (role="status").
   */
  urgent?: boolean;
}

const ICONS: Record<AlertTone, ReactNode> = {
  info: <Info aria-hidden="true" strokeWidth={1.5} />,
  success: <CircleCheck aria-hidden="true" strokeWidth={1.5} />,
  warning: <TriangleAlert aria-hidden="true" strokeWidth={1.5} />,
  danger: <CircleX aria-hidden="true" strokeWidth={1.5} />,
};

/** Inline message: icon, title, text and an optional action. */
export function Alert({ tone = "info", title, action, urgent = false, className, children, ...props }: AlertProps) {
  return (
    <div {...props} role={urgent ? "alert" : "status"} className={cx(styles.root, className)} data-tone={tone}>
      <span className={styles.icon}>{ICONS[tone]}</span>
      <div className={styles.body}>
        {title && <p className={styles.title}>{title}</p>}
        {children && <div className={styles.text}>{children}</div>}
        {action && <div className={styles.action}>{action}</div>}
      </div>
    </div>
  );
}
