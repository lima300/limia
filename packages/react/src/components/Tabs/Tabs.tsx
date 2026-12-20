import { Children, type CSSProperties, isValidElement, type ReactNode, useLayoutEffect, useRef, useState } from "react";
import { type AriaTabListProps, type AriaTabPanelProps, mergeProps, useFocusRing, useTab, useTabList, useTabPanel } from "react-aria";
import { Item, type Node, type TabListState, useTabListState } from "react-stately";
import { cx } from "../../internal/cx.ts";
import { type DataAttributes, dataAttributes } from "../../internal/data-attributes.ts";
import styles from "./Tabs.module.css";

export interface TabsProps<T> extends AriaTabListProps<T>, DataAttributes {
  className?: string;
}

/**
 * ARIA tabs pattern from React Aria: arrow keys move between tabs, Home and End
 * go to the ends, and tabs activate on focus. Tabs that don't fit scroll
 * sideways with a fade that shows there are more.
 *
 * <Tabs aria-label="Lesson"><TabItem key="lesson" title="Lesson">…</TabItem></Tabs>
 */
export function Tabs<T extends object>({ className, ...props }: TabsProps<T>) {
  // React Stately picks the first tab in an effect, after mounting. Picking it
  // here too means the server renders a selected tab and its panel.
  const firstKey = props.selectedKey == null && props.defaultSelectedKey == null ? firstEnabledKey(props.children, props.disabledKeys) : undefined;
  const state = useTabListState(firstKey === undefined ? props : { ...props, defaultSelectedKey: firstKey });
  const listRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { tabListProps } = useTabList(props, state, listRef);
  const [indicator, setIndicator] = useState<{ x: number; w: number } | null>(null);
  const [overflow, setOverflow] = useState({ start: false, end: false });

  useLayoutEffect(() => {
    const list = listRef.current;
    const scroller = scrollRef.current;
    if (!list || !scroller) return;
    const measure = () => {
      const selected = list.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]');
      setIndicator(selected ? { x: selected.offsetLeft, w: selected.offsetWidth } : null);
      const max = scroller.scrollWidth - scroller.clientWidth;
      const left = Math.abs(scroller.scrollLeft);
      setOverflow({ start: left > 1, end: left < max - 1 });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    scroller.addEventListener("scroll", measure, { passive: true });
    return () => {
      observer.disconnect();
      scroller.removeEventListener("scroll", measure);
    };
  }, [state.selectedKey]);

  const style = indicator ? ({ "--_x": `${indicator.x}px`, "--_w": `${indicator.w}px` } as CSSProperties) : undefined;

  return (
    <div {...dataAttributes(props)} className={cx(styles.root, className)}>
      <div
        ref={scrollRef}
        className={styles.scroller}
        data-overflow-start={overflow.start || undefined}
        data-overflow-end={overflow.end || undefined}
      >
        <div {...tabListProps} ref={listRef} className={styles.list} style={style}>
          {[...state.collection].map((item) => (
            <Tab key={item.key} item={item} state={state} />
          ))}
          {indicator && <span className={styles.indicator} aria-hidden="true" />}
        </div>
      </div>
      <TabPanel key={state.selectedItem?.key} state={state} />
    </div>
  );
}

function Tab<T>({ item, state }: { item: Node<T>; state: TabListState<T> }) {
  const ref = useRef<HTMLDivElement>(null);
  const { tabProps, isSelected, isDisabled } = useTab({ key: item.key }, state, ref);
  const { focusProps, isFocusVisible } = useFocusRing();
  return (
    <div
      {...mergeProps(tabProps, focusProps)}
      ref={ref}
      className={styles.tab}
      data-selected={isSelected || undefined}
      data-disabled={isDisabled || undefined}
      data-focus-visible={isFocusVisible || undefined}
    >
      {item.rendered}
    </div>
  );
}

function TabPanel<T>({ state, ...props }: AriaTabPanelProps & { state: TabListState<T> }) {
  const ref = useRef<HTMLDivElement>(null);
  const { tabPanelProps } = useTabPanel(props, state, ref);
  return (
    <div {...tabPanelProps} ref={ref} className={styles.panel}>
      {state.selectedItem?.props.children}
    </div>
  );
}

/** One tab and its panel. `title` is the tab label; children are the panel. */
export const TabItem = Item;

/** The key of the first static TabItem that isn't disabled. */
function firstEnabledKey(children: unknown, disabledKeys: Iterable<unknown> | undefined): string | undefined {
  if (typeof children === "function") return undefined;
  const disabled = new Set(disabledKeys ?? []);
  let found: string | undefined;
  Children.forEach(children as ReactNode, (child) => {
    if (found === undefined && isValidElement(child) && child.key != null && !disabled.has(child.key)) found = child.key;
  });
  return found;
}
