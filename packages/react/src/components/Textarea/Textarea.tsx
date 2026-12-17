import { type ChangeEvent, type Ref, type TextareaHTMLAttributes, useState } from "react";
import { cx } from "../../internal/cx.ts";
import { useMessages } from "../../internal/messages.ts";
import { VisuallyHidden } from "../VisuallyHidden/VisuallyHidden.tsx";
import { type FieldBaseProps, FieldShell, fieldStyles, useFieldIds } from "../Field/Field.tsx";
import styles from "./Textarea.module.css";

export interface TextareaProps extends FieldBaseProps, TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Shows a character counter. Needs maxLength. */
  showCount?: boolean;
  ref?: Ref<HTMLTextAreaElement>;
}

/** Multi-line text input. Grows with its content where the browser supports it. */
export function Textarea({ label, description, error, optional, showCount = false, id, className, disabled, readOnly, maxLength, rows = 3, onChange, ...props }: TextareaProps) {
  const t = useMessages();
  const counted = showCount && maxLength !== undefined;
  const ids = useFieldIds(id, { description, error });
  const [ownLength, setOwnLength] = useState(String(props.defaultValue ?? "").length);
  const length = props.value !== undefined ? String(props.value).length : ownLength;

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
            <VisuallyHidden aria-live="polite">{length >= maxLength * 0.9 ? t.characterCount(length, maxLength) : ""}</VisuallyHidden>
          </>
        )
      }
    >
      <div
        className={cx(fieldStyles.control, styles.control)}
        data-invalid={ids.invalid || undefined}
        data-disabled={disabled || undefined}
        data-readonly={readOnly || undefined}
      >
        <textarea
          {...props}
          id={ids.inputId}
          rows={rows}
          className={cx(fieldStyles.input, styles.input)}
          disabled={disabled}
          readOnly={readOnly}
          maxLength={maxLength}
          aria-invalid={ids.invalid || undefined}
          aria-describedby={ids.describedBy}
          onChange={(event: ChangeEvent<HTMLTextAreaElement>) => {
            setOwnLength(event.target.value.length);
            onChange?.(event);
          }}
        />
      </div>
    </FieldShell>
  );
}
