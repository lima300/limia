import type { ReactNode } from "react";
import { cx } from "../../internal/cx.ts";
import { Button, type ButtonProps } from "../Button/Button.tsx";
import { Tooltip } from "../Tooltip/Tooltip.tsx";
import styles from "./IconButton.module.css";

export interface IconButtonProps extends Omit<ButtonProps, "children" | "iconStart" | "iconEnd" | "fullWidth" | "aria-label"> {
  /** Accessible name, also shown as a tooltip. Required: an icon alone has no name. */
  label: string;
  icon: ReactNode;
  /** Shows the label as a tooltip on hover and focus. */
  tooltip?: boolean;
  /** Starts with the tooltip open. For docs and tests. */
  defaultTooltipOpen?: boolean;
}

/** Square button with only an icon. */
export function IconButton({ label, icon, tooltip = true, defaultTooltipOpen = false, variant = "ghost", className, ...props }: IconButtonProps) {
  const button = (
    <Button {...props} variant={variant} aria-label={label} iconStart={icon} className={cx(styles.root, className)} />
  );
  return tooltip ? (
    <Tooltip content={label} describes={false} defaultOpen={defaultTooltipOpen}>
      {button}
    </Tooltip>
  ) : (
    button
  );
}
