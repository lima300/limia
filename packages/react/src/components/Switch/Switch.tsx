import type { InputHTMLAttributes, ReactNode, Ref } from "react";
import { cx } from "../../internal/cx.ts";
import { FieldDescription, useFieldIds } from "../Field/Field.tsx";
import styles from "./Switch.module.css";

export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size" | "role"> {
  /** Says what it turns on ("Email notifications"), not the state. */
  children: ReactNode;
  description?: ReactNode;
  ref?: Ref<HTMLInputElement>;
}

/**
 * For settings that apply at once. In forms with a submit button, use
 * Checkbox. A native checkbox with role="switch", so state comes from checked.
 */
export function Switch({ children, description, id, className, ...props }: SwitchProps) {
  const ids = useFieldIds(id, { description });
  return (
    <div className={cx(styles.root, className)}>
      <label className={styles.row} htmlFor={ids.inputId}>
        <span className={styles.label}>{children}</span>
        <span className={styles.track}>
          <input {...props} id={ids.inputId} type="checkbox" role="switch" className={styles.input} aria-describedby={ids.describedBy} />
          <span className={styles.thumb} aria-hidden="true" />
        </span>
      </label>
      <FieldDescription id={ids.descriptionId}>{description}</FieldDescription>
    </div>
  );
}
