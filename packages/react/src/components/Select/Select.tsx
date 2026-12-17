import { ChevronDown } from "lucide-react";
import type { Ref, SelectHTMLAttributes } from "react";
import { cx } from "../../internal/cx.ts";
import type { Size } from "../../internal/tokens.ts";
import { type FieldBaseProps, FieldShell, fieldStyles, useFieldIds } from "../Field/Field.tsx";
import styles from "./Select.module.css";

export interface SelectProps extends FieldBaseProps, Omit<SelectHTMLAttributes<HTMLSelectElement>, "size"> {
  size?: Size;
  ref?: Ref<HTMLSelectElement>;
}

/** Styled native select: the best experience on phones and with screen readers. For long lists with search, use Combobox (P1). */
export function Select({ label, description, error, optional, size = "md", id, className, disabled, children, ...props }: SelectProps) {
  const ids = useFieldIds(id, { description, error });
  return (
    <FieldShell ids={ids} label={label} description={description} error={error} optional={optional} className={className}>
      <div className={cx(fieldStyles.control, styles.control)} data-size={size} data-invalid={ids.invalid || undefined} data-disabled={disabled || undefined}>
        <select
          {...props}
          id={ids.inputId}
          className={cx(fieldStyles.input, styles.select)}
          disabled={disabled}
          aria-invalid={ids.invalid || undefined}
          aria-describedby={ids.describedBy}
        >
          {children}
        </select>
        <ChevronDown className={styles.chevron} aria-hidden="true" strokeWidth={1.5} />
      </div>
    </FieldShell>
  );
}
