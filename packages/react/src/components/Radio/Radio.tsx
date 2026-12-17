import { type ChangeEvent, createContext, type InputHTMLAttributes, type ReactNode, type Ref, useContext, useId, useState } from "react";
import { cx } from "../../internal/cx.ts";
import { type DataAttributes, dataAttributes } from "../../internal/data-attributes.ts";
import { FieldDescription, FieldError, FieldLabel, useFieldIds } from "../Field/Field.tsx";
import styles from "./Radio.module.css";

interface RadioGroupContext {
  name: string;
  value: string | undefined;
  onChange: (value: string) => void;
  disabled: boolean;
  required: boolean;
  invalid: boolean;
}

const RadioContext = createContext<RadioGroupContext | null>(null);

export interface RadioGroupProps extends DataAttributes {
  /** Becomes the fieldset's legend. */
  label: ReactNode;
  description?: ReactNode;
  error?: ReactNode;
  optional?: boolean;
  name?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  required?: boolean;
  orientation?: "vertical" | "horizontal";
  className?: string;
  children: ReactNode;
}

/** A group of radios in a fieldset with a legend. Arrow keys move between options (native behavior). */
export function RadioGroup({
  label,
  description,
  error,
  optional,
  name,
  value,
  defaultValue,
  onChange,
  disabled = false,
  required = false,
  orientation = "vertical",
  className,
  children,
  ...rest
}: RadioGroupProps) {
  const auto = useId();
  const ids = useFieldIds(undefined, { description, error });
  const [own, setOwn] = useState(defaultValue);
  const current = value ?? own;
  const context: RadioGroupContext = {
    name: name ?? `lm-radio-${auto}`,
    value: current,
    onChange: (next) => {
      setOwn(next);
      onChange?.(next);
    },
    disabled,
    required,
    invalid: Boolean(error),
  };
  return (
    <fieldset
      {...dataAttributes(rest)}
      className={cx(styles.group, className)}
      aria-describedby={ids.describedBy}
      aria-invalid={ids.invalid || undefined}
      disabled={disabled}
    >
      <FieldLabel as="legend" optional={optional}>{label}</FieldLabel>
      <FieldDescription id={ids.descriptionId}>{description}</FieldDescription>
      <div className={styles.options} data-orientation={orientation} role="presentation">
        <RadioContext value={context}>{children}</RadioContext>
      </div>
      <FieldError id={ids.errorId}>{error}</FieldError>
    </fieldset>
  );
}

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "name" | "value" | "checked" | "defaultChecked" | "size"> {
  value: string;
  children: ReactNode;
  description?: ReactNode;
  ref?: Ref<HTMLInputElement>;
}

export function Radio({ value, children, description, id, className, disabled, onChange, ...props }: RadioProps) {
  const group = useContext(RadioContext);
  if (!group) throw new Error("Radio must be inside a RadioGroup.");
  const ids = useFieldIds(id, { description });
  return (
    <div className={cx(styles.item, className)}>
      <label className={styles.row} htmlFor={ids.inputId}>
        <input
          {...props}
          id={ids.inputId}
          type="radio"
          className={styles.input}
          name={group.name}
          value={value}
          checked={group.value === value}
          required={group.required}
          disabled={disabled || group.disabled}
          aria-describedby={ids.describedBy}
          onChange={(event: ChangeEvent<HTMLInputElement>) => {
            if (event.target.checked) group.onChange(value);
            onChange?.(event);
          }}
        />
        <span className={styles.label}>{children}</span>
      </label>
      {description && <div className={styles.meta}><FieldDescription id={ids.descriptionId}>{description}</FieldDescription></div>}
    </div>
  );
}
