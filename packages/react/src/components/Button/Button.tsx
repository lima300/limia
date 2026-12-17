import type { ButtonHTMLAttributes, MouseEvent, ReactNode, Ref } from "react";
import { cx } from "../../internal/cx.ts";
import type { Size } from "../../internal/tokens.ts";
import { Spinner } from "../Spinner/Spinner.tsx";
import styles from "./Button.module.css";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger" | "accent";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** primary: the main action, at most one per context. accent: expressive layer only (hero CTAs on dark backgrounds). */
  variant?: ButtonVariant;
  size?: Size;
  iconStart?: ReactNode;
  iconEnd?: ReactNode;
  /** Shows a spinner, keeps the label and the width, and ignores clicks. */
  loading?: boolean;
  /** Keeps a disabled button focusable (aria-disabled), so it can explain why it is disabled. */
  focusableWhenDisabled?: boolean;
  /** true: always full width. "mobile": full width below 640px, for main form actions. */
  fullWidth?: boolean | "mobile";
  ref?: Ref<HTMLButtonElement>;
}

export function Button({
  variant = "secondary",
  size = "md",
  iconStart,
  iconEnd,
  loading = false,
  focusableWhenDisabled = false,
  fullWidth = false,
  disabled,
  type = "button",
  className,
  children,
  onClick,
  ...props
}: ButtonProps) {
  const softDisabled = loading || (disabled === true && focusableWhenDisabled);
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (softDisabled) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };
  const hasLabel = children !== undefined && children !== null && children !== false && children !== "";
  const spinner =<Spinner decorative size={size === "lg" ? "md" : "sm"} />;

  return (
    <button
      {...props}
      type={type}
      disabled={disabled === true && !focusableWhenDisabled}
      aria-disabled={softDisabled || undefined}
      aria-busy={loading || undefined}
      data-variant={variant}
      data-size={size}
      data-loading={loading || undefined}
      className={cx(
        styles.root,
        fullWidth === true && styles.full,
        fullWidth === "mobile" && styles.fullMobile,
        disabled === true && styles.disabled,
        className,
      )}
      onClick={handleClick}
    >
      {loading && iconStart ? spinner : iconStart && <span className={styles.icon}>{iconStart}</span>}
      {/* No empty label: its gap would push an icon-only button's icon off center. */}
      {hasLabel && <span className={styles.label}>{children}</span>}
      {iconEnd && <span className={styles.icon}>{iconEnd}</span>}
      {loading && !iconStart && <span className={styles.overlay}>{spinner}</span>}
    </button>
  );
}
