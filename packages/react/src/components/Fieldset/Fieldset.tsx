import type { FieldsetHTMLAttributes, ReactNode } from "react";
import { cx } from "../../internal/cx.ts";
import { FieldDescription, FieldError, FieldLabel, useFieldIds } from "../Field/Field.tsx";
import styles from "./Fieldset.module.css";

export interface FieldsetProps extends Omit<FieldsetHTMLAttributes<HTMLFieldSetElement>, "children"> {
  legend: ReactNode;
  description?: ReactNode;
  error?: ReactNode;
  optional?: boolean;
  children: ReactNode;
}

/** Groups related controls, such as a set of checkboxes, under one legend. */
export function Fieldset({ legend, description, error, optional, className, children, ...props }: FieldsetProps) {
  const ids = useFieldIds(undefined, { description, error });
  return (
    <fieldset {...props} className={cx(styles.root, className)} aria-describedby={ids.describedBy}>
      <FieldLabel as="legend" optional={optional}>{legend}</FieldLabel>
      <FieldDescription id={ids.descriptionId}>{description}</FieldDescription>
      <div className={styles.body}>{children}</div>
      <FieldError id={ids.errorId}>{error}</FieldError>
    </fieldset>
  );
}
