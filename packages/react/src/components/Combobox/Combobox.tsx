import { Check, ChevronDown } from "lucide-react";
import { type ReactElement, type ReactNode, type RefObject, useRef } from "react";
import { type AriaComboBoxProps, type AriaListBoxOptions, useButton, useComboBox, useFilter, useListBox, useOption } from "react-aria";
import { type ComboBoxState, Item, type ItemProps, type Node, useComboBoxState } from "react-stately";
import { cx } from "../../internal/cx.ts";
import { type DataAttributes, dataAttributes } from "../../internal/data-attributes.ts";
import { useMessages } from "../../internal/messages.ts";
import type { Size } from "../../internal/tokens.ts";
import { type FieldBaseProps, FieldError, FieldLabel, fieldStyles } from "../Field/Field.tsx";
import { PopoverSurface } from "../Popover/Popover.tsx";
import styles from "./Combobox.module.css";

type AriaProps<T> = Omit<
  AriaComboBoxProps<T>,
  "label" | "description" | "errorMessage" | "isInvalid" | "validationState" | "isDisabled" | "isReadOnly" | "selectionMode" | "value" | "defaultValue" | "onChange"
>;

export interface ComboboxProps<T> extends FieldBaseProps, AriaProps<T>, DataAttributes {
  size?: Size;
  disabled?: boolean;
  readOnly?: boolean;
  /** Shown in the list when nothing matches. Default: No options match "…". */
  emptyMessage?: (inputValue: string) => ReactNode;
  className?: string;
}

export interface ComboboxItemProps<T> extends ItemProps<T> {
  /** A second line under the label. */
  description?: ReactNode;
}

/** One option. `key` is its value in `onSelectionChange`; children are its label. Set `textValue` when the label isn't plain text. */
export const ComboboxItem = Item as <T>(props: ComboboxItemProps<T>) => ReactElement;

/**
 * A text field with a list of options that narrows as you type. Accents and
 * case don't matter ("sao" finds "São Paulo"). The ARIA combobox pattern from
 * React Aria: arrows move through the list, Enter picks, Esc closes.
 */
export function Combobox<T extends object>({
  label,
  description,
  error,
  optional,
  size = "md",
  disabled = false,
  readOnly = false,
  emptyMessage,
  className,
  ...props
}: ComboboxProps<T>) {
  const t = useMessages();
  const { contains } = useFilter({ sensitivity: "base" });
  const options = {
    ...props,
    label,
    description,
    errorMessage: error,
    isInvalid: Boolean(error),
    isDisabled: disabled,
    isReadOnly: readOnly,
  };
  const state = useComboBoxState({ ...options, defaultFilter: contains, allowsEmptyCollection: true });
  const inputRef = useRef<HTMLInputElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listBoxRef = useRef<HTMLDivElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const controlRef = useRef<HTMLDivElement>(null);
  const { labelProps, inputProps, listBoxProps, buttonProps, descriptionProps, errorMessageProps } = useComboBox(
    { ...options, inputRef, buttonRef, listBoxRef, popoverRef },
    state,
  );
  const { buttonProps: chevronProps } = useButton(buttonProps, buttonRef);

  return (
    <div {...dataAttributes(props)} className={cx(fieldStyles.root, className)}>
      <FieldLabel htmlFor={(labelProps as { htmlFor?: string }).htmlFor ?? ""} id={labelProps.id as string} optional={optional}>
        {label}
      </FieldLabel>
      <div
        ref={controlRef}
        className={cx(fieldStyles.control, styles.control)}
        data-size={size}
        data-invalid={error ? true : undefined}
        data-disabled={disabled || undefined}
        data-readonly={readOnly || undefined}
      >
        <input {...inputProps} ref={inputRef} className={fieldStyles.input} />
        <button {...chevronProps} ref={buttonRef} className={styles.button}>
          <ChevronDown aria-hidden="true" strokeWidth={1.5} />
        </button>
      </div>
      {description && (
        <div className={fieldStyles.meta}>
          <p {...descriptionProps} className={fieldStyles.description}>
            {description}
          </p>
        </div>
      )}
      <FieldError id={errorMessageProps.id as string | undefined}>{error}</FieldError>
      <PopoverSurface state={state} triggerRef={controlRef} popoverRef={popoverRef} placement="bottom start" isNonModal matchWidth>
        <ListBox {...listBoxProps} listBoxRef={listBoxRef} state={state} empty={(emptyMessage ?? t.noOptions)(state.inputValue.trim())} />
      </PopoverSurface>
    </div>
  );
}

interface ListBoxProps<T> extends AriaListBoxOptions<T> {
  listBoxRef: RefObject<HTMLDivElement | null>;
  state: ComboBoxState<T>;
  empty: ReactNode;
}

function ListBox<T>({ listBoxRef, state, empty, ...props }: ListBoxProps<T>) {
  const { listBoxProps } = useListBox(props, state, listBoxRef);
  return (
    <div {...listBoxProps} ref={listBoxRef} className={styles.list}>
      {[...state.collection].map((item) => (
        <Option key={item.key} item={item} state={state} />
      ))}
      {state.collection.size === 0 && <div className={styles.empty}>{empty}</div>}
    </div>
  );
}

function Option<T>({ item, state }: { item: Node<T>; state: ComboBoxState<T> }) {
  const ref = useRef<HTMLDivElement>(null);
  const { optionProps, labelProps, descriptionProps, isSelected, isFocused, isDisabled } = useOption({ key: item.key }, state, ref);
  const { description } = item.props as ComboboxItemProps<T>;
  return (
    <div
      {...optionProps}
      // Named by its content, where the description is aria-hidden: the name is
      // the label alone, and the description is read after it.
      aria-labelledby={undefined}
      ref={ref}
      className={styles.option}
      data-focused={isFocused || undefined}
      data-selected={isSelected || undefined}
      data-disabled={isDisabled || undefined}
    >
      <span className={styles.text}>
        <span {...labelProps}>{item.rendered}</span>
        {description && (
          <span {...descriptionProps} aria-hidden="true" className={styles.description}>
            {description}
          </span>
        )}
      </span>
      <span className={styles.check}>{isSelected && <Check aria-hidden="true" strokeWidth={1.5} />}</span>
    </div>
  );
}
