import { type InputHTMLAttributes, type ReactNode, type Ref, useEffect, useRef } from "react";
import { cx } from "../../internal/cx.ts";
import { mergeRefs } from "../../internal/refs.ts";
import { FieldDescription, FieldError, useFieldIds } from "../Field/Field.tsx";
import styles from "./Checkbox.module.css";

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  /** The label. The whole label is clickable. */
  children: ReactNode;
  description?: ReactNode;
  error?: ReactNode;
  /** Mixed state, for a checkbox that controls a group. */
  indeterminate?: boolean;
  ref?: Ref<HTMLInputElement>;
}

/** Native checkbox with the LIMIA look. The check draws itself in 140ms. */
export function Checkbox({ children, description, error, indeterminate = false, id, className, ref, ...props }: CheckboxProps) {
  const ids = useFieldIds(id, { description, error });
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = indeterminate;
  }, [indeterminate]);

  return (
    <div className={cx(styles.root, className)}>
      <label className={styles.row} htmlFor={ids.inputId}>
        <span className={styles.box}>
          <input
            {...props}
            ref={mergeRefs(ref, inputRef)}
            id={ids.inputId}
            type="checkbox"
            className={styles.input}
            aria-invalid={ids.invalid || undefined}
            aria-describedby={ids.describedBy}
          />
          <svg className={styles.mark} viewBox="0 0 20 20" aria-hidden="true" focusable="false">
            <path className={styles.check} pathLength="1" d="M5 10.5l3.2 3.2L15 7" />
            <path className={styles.dash} d="M5.5 10h9" />
          </svg>
        </span>
        <span className={styles.label}>{children}</span>
      </label>
      {(description || error) && (
        <div className={styles.meta}>
          <FieldDescription id={ids.descriptionId}>{description}</FieldDescription>
          <FieldError id={ids.errorId}>{error}</FieldError>
        </div>
      )}
    </div>
  );
}
