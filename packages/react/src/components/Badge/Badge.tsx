import { CircleCheck, CircleX, Info, TriangleAlert } from "lucide-react";
import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../internal/cx.ts";
import styles from "./Badge.module.css";

export type BadgeTone = "neutral" | "brand" | "success" | "warning" | "danger" | "info";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** Status tones get an icon, so status never relies on color. brand never means success. */
  tone?: BadgeTone;
  size?: "sm" | "md";
  /** Replaces the tone's icon. false removes it (only for neutral and brand). */
  icon?: ReactNode | false;
}

const ICONS: Partial<Record<BadgeTone, ReactNode>> = {
  success: <CircleCheck aria-hidden="true" strokeWidth={1.5} />,
  warning: <TriangleAlert aria-hidden="true" strokeWidth={1.5} />,
  danger: <CircleX aria-hidden="true" strokeWidth={1.5} />,
  info: <Info aria-hidden="true" strokeWidth={1.5} />,
};

export function Badge({ tone = "neutral", size = "md", icon, className, children, ...props }: BadgeProps) {
  const shown = icon === false ? null : (icon ?? ICONS[tone]);
  return (
    <span {...props} className={cx(styles.root, className)} data-tone={tone} data-size={size}>
      {shown && <span className={styles.icon}>{shown}</span>}
      {children}
    </span>
  );
}
