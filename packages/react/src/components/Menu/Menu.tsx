import { Check } from "lucide-react";
import { type ReactElement, type ReactNode, type Ref, useRef } from "react";
import { type AriaMenuOptions, type AriaMenuProps, mergeProps, useMenu, useMenuItem, useMenuSection, useMenuTrigger, useSeparator } from "react-aria";
import { Item, type ItemProps, type Key, type Node, Section, type SectionProps, type Selection, type TreeState, useMenuTriggerState, useTreeState } from "react-stately";
import { cx } from "../../internal/cx.ts";
import { defined } from "../../internal/defined.ts";
import { PopoverSurface, Trigger } from "../Popover/Popover.tsx";
import styles from "./Menu.module.css";

export interface MenuProps<T> {
  /** One button that opens the menu. It must accept a ref, as Button and IconButton do. */
  trigger: ReactElement<{ ref?: Ref<HTMLElement> }>;
  /** MenuItem and MenuSection elements, or a function of each entry in `items`. */
  children: AriaMenuProps<T>["children"];
  items?: Iterable<T>;
  /** Runs with the item's key when an item is chosen. The menu closes first. */
  onAction?: (key: Key) => void;
  disabledKeys?: Iterable<Key>;
  /** "single" or "multiple" turns the items into options that stay checked, with a check mark. */
  selectionMode?: "none" | "single" | "multiple";
  selectedKeys?: Iterable<Key>;
  defaultSelectedKeys?: Iterable<Key>;
  onSelectionChange?: (keys: Set<Key>) => void;
  placement?: "bottom start" | "bottom end" | "top start" | "top end";
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
}

export interface MenuItemProps<T> extends ItemProps<T> {
  icon?: ReactNode;
  /** A second line under the label. */
  description?: ReactNode;
  /** A shortcut that does the same, shown on the right: "⌘D". Display only. */
  shortcut?: string;
  /** danger: for destructive actions, such as deleting. Confirm them in a Dialog. */
  tone?: "default" | "danger";
}

/** One action. `key` identifies it in `onAction`; children are its label. */
export const MenuItem = Item as <T>(props: MenuItemProps<T>) => ReactElement;

/** A group of items under a title, with a line before it. */
export const MenuSection = Section as <T>(props: SectionProps<T>) => ReactElement;

/**
 * A list of actions behind a button: arrow keys move, Enter or Space runs,
 * typing jumps to an item, and Esc closes and returns focus. The ARIA menu
 * pattern from React Aria.
 */
export function Menu<T extends object>({
  trigger,
  placement = "bottom start",
  open,
  defaultOpen,
  onOpenChange,
  onAction,
  onSelectionChange,
  className,
  ...props
}: MenuProps<T>) {
  const state = useMenuTriggerState(defined({ isOpen: open, defaultOpen, onOpenChange }));
  const triggerRef = useRef<HTMLElement>(null);
  const { menuTriggerProps, menuProps } = useMenuTrigger<T>({}, state, triggerRef);
  // One argument each, whatever React Aria passes along.
  const handlers = defined({
    onAction: onAction && ((key: Key) => onAction(key)),
    onSelectionChange: onSelectionChange && ((keys: Selection) => onSelectionChange(new Set(keys === "all" ? [] : keys))),
  });

  return (
    <>
      <Trigger element={trigger} props={menuTriggerProps} triggerRef={triggerRef} />
      <PopoverSurface state={state} triggerRef={triggerRef} placement={placement} className={className}>
        <MenuList {...mergeProps(menuProps, props, handlers)} autoFocus={state.focusStrategy ?? true} onClose={state.close} />
      </PopoverSurface>
    </>
  );
}

function MenuList<T extends object>(props: AriaMenuOptions<T>) {
  const state = useTreeState({ ...props, selectionMode: props.selectionMode ?? "none" });
  const ref = useRef<HTMLDivElement>(null);
  const { menuProps } = useMenu(props, state, ref);
  return (
    <div {...menuProps} ref={ref} className={styles.list}>
      {[...state.collection].map((node) =>
        node.type === "section" ? <MenuSectionView key={node.key} section={node} state={state} /> : <MenuItemView key={node.key} item={node} state={state} />,
      )}
    </div>
  );
}

function MenuSectionView<T>({ section, state }: { section: Node<T>; state: TreeState<T> }) {
  const { itemProps, headingProps, groupProps } = useMenuSection(defined({ heading: section.rendered, "aria-label": section["aria-label"] }));
  const { separatorProps } = useSeparator({ elementType: "div" });
  const isFirst = section.key === state.collection.getFirstKey();
  return (
    <>
      {!isFirst && <div {...separatorProps} className={styles.separator} />}
      <div {...itemProps}>
        {section.rendered && (
          <div {...headingProps} className={styles.heading}>
            {section.rendered}
          </div>
        )}
        <div {...groupProps}>
          {[...section.childNodes].map((node) => (
            <MenuItemView key={node.key} item={node} state={state} />
          ))}
        </div>
      </div>
    </>
  );
}

function MenuItemView<T>({ item, state }: { item: Node<T>; state: TreeState<T> }) {
  const ref = useRef<HTMLDivElement>(null);
  const { menuItemProps, labelProps, descriptionProps, keyboardShortcutProps, isFocused, isSelected, isDisabled } = useMenuItem({ key: item.key }, state, ref);
  const { icon, description, shortcut, tone } = item.props as MenuItemProps<T>;
  const selectable = state.selectionManager.selectionMode !== "none";
  return (
    <div
      {...menuItemProps}
      // Named by its content, where the description and shortcut are aria-hidden:
      // the name is the label alone, and the rest is read as the description.
      aria-labelledby={undefined}
      ref={ref}
      className={cx(styles.item)}
      data-focused={isFocused || undefined}
      data-disabled={isDisabled || undefined}
      data-tone={tone === "danger" ? "danger" : undefined}
    >
      {selectable && <span className={styles.check}>{isSelected && <Check aria-hidden="true" strokeWidth={1.5} />}</span>}
      {icon && (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      )}
      <span className={styles.text}>
        <span {...labelProps} className={styles.label}>
          {item.rendered}
        </span>
        {description && (
          <span {...descriptionProps} aria-hidden="true" className={styles.description}>
            {description}
          </span>
        )}
      </span>
      {shortcut && (
        <kbd {...keyboardShortcutProps} aria-hidden="true" className={styles.shortcut}>
          {shortcut}
        </kbd>
      )}
    </div>
  );
}
