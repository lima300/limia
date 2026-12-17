import { Eye, EyeOff } from "lucide-react";
import { type ChangeEvent, type InputHTMLAttributes, type ReactNode, type Ref, useState } from "react";
import { cx } from "../../internal/cx.ts";
import { useMessages } from "../../internal/messages.ts";
import type { Size } from "../../internal/tokens.ts";
import { VisuallyHidden } from "../VisuallyHidden/VisuallyHidden.tsx";
import { type FieldBaseProps, FieldShell, fieldStyles, useFieldIds } from "../Field/Field.tsx";
import styles from "./TextField.module.css";

export interface TextFieldProps extends FieldBaseProps, Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "type"> {
  type?: "text" | "email" | "password" | "search" | "number" | "tel" | "url";
  size?: Size;
  /** Icon or prefix inside the field, before the text. */
  iconStart?: ReactNode;
  /** Shows a character counter. Needs maxLength. */
  showCount?: boolean;
  ref?: Ref<HTMLInputElement>;
}

/** Single-line text input with label, help text and error. Set autoComplete for personal data (WCAG 1.3.5). */
export function TextField({
  label,
  description,
  error,
  optional,
  type = "text",
  size = "md",
  iconStart,
  showCount = false,
  id,
  className,
  disabled,
  readOnly,
  maxLength,
  onChange,
  ...props
}: TextFieldProps) {
  const t = useMessages();
  const counted = showCount && maxLength !== undefined;
  const ids = useFieldIds(id, { description, error });
  const [reveal, setReveal] = useState(false);
  const [ownLength, setOwnLength] = useState(String(props.defaultValue ?? "").length);
  const length = props.value !== undefined ? String(props.value).length : ownLength;
  const nearLimit = counted && length >= maxLength * 0.9;

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setOwnLength(event.target.value.length);
    onChange?.(event);
  };

  return (
    <FieldShell
      ids={ids}
      label={label}
      description={description}
      error={error}
      optional={optional}
      className={className}
      footer={
        counted && (
          <>
            <span className={fieldStyles.counter} aria-hidden="true" data-over={length > maxLength || undefined}>
              {length}/{maxLength}
            </span>
            <VisuallyHidden aria-live="polite">{nearLimit ? t.characterCount(length, maxLength) : ""}</VisuallyHidden>
          </>
        )
      }
    >
      <div
        className={fieldStyles.control}
        data-size={size}
        data-invalid={ids.invalid || undefined}
        data-disabled={disabled || undefined}
        data-readonly={readOnly || undefined}
      >
        {iconStart && <span className={fieldStyles.adornment}>{iconStart}</span>}
        <input
          {...props}
          id={ids.inputId}
          type={type === "password" && reveal ? "text" : type}
          className={cx(fieldStyles.input, styles.input)}
          disabled={disabled}
          readOnly={readOnly}
          maxLength={maxLength}
          aria-invalid={ids.invalid || undefined}
          aria-describedby={ids.describedBy}
          onChange={handleChange}
        />
        {type === "password" && (
          <button
            type="button"
            className={styles.reveal}
            aria-pressed={reveal}
            aria-controls={ids.inputId}
            disabled={disabled}
            onClick={() => setReveal((value) => !value)}
          >
            {reveal ? <EyeOff aria-hidden="true" strokeWidth={1.5} /> : <Eye aria-hidden="true" strokeWidth={1.5} />}
            <VisuallyHidden>{t.showPassword}</VisuallyHidden>
          </button>
        )}
      </div>
    </FieldShell>
  );
}
