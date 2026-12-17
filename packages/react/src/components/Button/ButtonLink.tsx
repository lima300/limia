import type { AnchorHTMLAttributes, ReactNode, Ref } from "react";
import { cx } from "../../internal/cx.ts";
import type { Size } from "../../internal/tokens.ts";
import type { ButtonVariant } from "./Button.tsx";
import styles from "./Button.module.css";

export interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Where it goes. A ButtonLink navigates; to act on the current page, use Button. */
  href: string;
  variant?: ButtonVariant;
  size?: Size;
  iconStart?: ReactNode;
  iconEnd?: ReactNode;
  /** true: always full width. "mobile": full width below 640px, for main calls to action. */
  fullWidth?: boolean | "mobile";
  ref?: Ref<HTMLAnchorElement>;
}

/** A link that looks like a Button: calls to action that take the person to another page or section. */
export function ButtonLink({
  variant = "secondary",
  size = "md",
  iconStart,
  iconEnd,
  fullWidth = false,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <a
      {...props}
      data-variant={variant}
      data-size={size}
      className={cx(
        styles.root,
        styles.link,
        fullWidth === true && styles.full,
        fullWidth === "mobile" && styles.fullMobile,
        className,
      )}
    >
      {iconStart && <span className={styles.icon}>{iconStart}</span>}
      <span className={styles.label}>{children}</span>
      {iconEnd && <span className={styles.icon}>{iconEnd}</span>}
    </a>
  );
}
