import { CircleAlert } from "lucide-react";
import { type ReactNode, useId } from "react";
import { cx } from "../../internal/cx.ts";
import { useMessages } from "../../internal/messages.ts";
import styles from "./Field.module.css";

/** Props every labelled field shares: label, help text, error and the optional marker. */
export interface FieldBaseProps {
  /** Always visible. A placeholder never replaces it. */
  label: ReactNode;
  /** Help text, linked with aria-describedby. */
  description?: ReactNode | undefined;
  /** Error message. When set, the field is invalid (aria-invalid) and the message is linked. */
  error?: ReactNode | undefined;
  /** Shows "(optional)". When most fields are required, mark the optional ones instead. */
  optional?: boolean | undefined;
}

export interface FieldIds {
  inputId: string;
  descriptionId: string | undefined;
  errorId: string | undefined;
  describedBy: string | undefined;
  invalid: boolean;
}

export function useFieldIds(id: string | undefined, { description, error }: Pick<FieldBaseProps, "description" | "error">, extra?: string): FieldIds {
  const auto = useId();
  const inputId = id ?? `lm-${auto}`;
  const descriptionId = description ? `${inputId}-description` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy = [errorId, descriptionId, extra].filter(Boolean).join(" ") || undefined;
  return { inputId, descriptionId, errorId, describedBy, invalid: Boolean(error) };
}

export function FieldLabel({ children, optional, htmlFor, id, as: As = "label" }: { children: ReactNode; optional?: boolean | undefined; htmlFor?: string; id?: string; as?: "label" | "legend" | "span" }) {
  const t = useMessages();
  return (
    <As className={styles.label} {...(As === "label" ? { htmlFor } : {})} id={id}>
      {children}
      {optional && <>{" "}<span className={styles.optional}>{t.optional}</span></>}
    </As>
  );
}

export function FieldDescription({ id, children }: { id: string | undefined; children: ReactNode }) {
  return children ? <p id={id} className={styles.description}>{children}</p> : null;
}

export function FieldError({ id, children }: { id: string | undefined; children: ReactNode }) {
  return children ? (
    <p id={id} className={styles.error}>
      <CircleAlert className={styles.errorIcon} aria-hidden="true" strokeWidth={1.5} />
      <span>{children}</span>
    </p>
  ) : null;
}

/** Layout for one labelled control: label above, then the control, then help and error. */
export function FieldShell({
  ids,
  label,
  description,
  error,
  optional,
  className,
  children,
  footer,
}: FieldBaseProps & { ids: FieldIds; className?: string | undefined; children: ReactNode; footer?: ReactNode }) {
  return (
    <div className={cx(styles.root, className)}>
      <FieldLabel htmlFor={ids.inputId} optional={optional}>{label}</FieldLabel>
      {children}
      {(description || footer) && (
        <div className={styles.meta}>
          <FieldDescription id={ids.descriptionId}>{description}</FieldDescription>
          {footer}
        </div>
      )}
      <FieldError id={ids.errorId}>{error}</FieldError>
    </div>
  );
}

export { styles as fieldStyles };
