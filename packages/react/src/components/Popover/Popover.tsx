import {
  Children,
  cloneElement,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
  type Ref,
  type RefObject,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import {
  type AriaButtonProps,
  DismissButton,
  mergeProps,
  Overlay,
  type Placement,
  useButton,
  useDialog,
  useIsSSR,
  useOverlayTrigger,
  usePopover,
} from "react-aria";
import { type OverlayTriggerState, useOverlayTriggerState } from "react-stately";
import { cx } from "../../internal/cx.ts";
import { defined } from "../../internal/defined.ts";
import { mergeRefs } from "../../internal/refs.ts";
import styles from "./Popover.module.css";

export type PopoverPlacement = "top" | "bottom" | "start" | "end" | "top start" | "top end" | "bottom start" | "bottom end";

export interface PopoverProps {
  /** One button that opens and closes the popover. It must accept a ref, as Button does. */
  trigger: ReactElement<{ ref?: Ref<HTMLElement> }>;
  /** Shown at the top and used as the popover's accessible name. Without it, set aria-label. */
  title?: ReactNode;
  "aria-label"?: string;
  children: ReactNode;
  placement?: PopoverPlacement;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
}

/**
 * Extra content next to the button that opens it: details, a short form, a
 * filter. A dialog in React Aria's popover: focus moves in, Esc or a click
 * outside closes it, and focus goes back to the button.
 */
export function Popover({ trigger, title, "aria-label": ariaLabel, children, placement = "bottom", open, defaultOpen, onOpenChange, className }: PopoverProps) {
  const state = useOverlayTriggerState(defined({ isOpen: open, defaultOpen, onOpenChange }));
  const triggerRef = useRef<HTMLElement>(null);
  const { triggerProps, overlayProps } = useOverlayTrigger({ type: "dialog" }, state, triggerRef);

  return (
    <>
      <Trigger element={trigger} props={triggerProps} triggerRef={triggerRef} />
      <PopoverSurface state={state} triggerRef={triggerRef} placement={placement} className={className}>
        <PopoverDialog {...overlayProps} title={title} aria-label={ariaLabel}>
          {children}
        </PopoverDialog>
      </PopoverSurface>
    </>
  );
}

function PopoverDialog({ title, children, ...props }: { id?: string; title?: ReactNode; "aria-label"?: string | undefined; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { dialogProps, titleProps } = useDialog(defined(props), ref);
  return (
    <div {...dialogProps} ref={ref} className={styles.dialog}>
      {title && (
        <p {...titleProps} className={styles.title}>
          {title}
        </p>
      )}
      {children}
    </div>
  );
}

/**
 * Puts React Aria's press handling, and the ARIA attributes a trigger needs,
 * on the element the app passed in. Shared by Popover and Menu.
 */
export function Trigger({
  element,
  props,
  triggerRef,
}: {
  element: ReactElement<{ ref?: Ref<HTMLElement> }>;
  props: AriaButtonProps;
  triggerRef: RefObject<HTMLElement | null>;
}) {
  const { buttonProps } = useButton(props, triggerRef);
  const child = Children.only(element);
  return cloneElement(child, { ...mergeProps(child.props, buttonProps), ref: mergeRefs(child.props.ref, triggerRef) });
}

export interface PopoverSurfaceProps {
  state: OverlayTriggerState;
  triggerRef: RefObject<Element | null>;
  popoverRef?: RefObject<HTMLDivElement | null>;
  placement?: PopoverPlacement;
  /** Leaves the page usable while open: for a combobox, whose focus stays in the field. */
  isNonModal?: boolean;
  /** At least as wide as the trigger, like a list under a field. */
  matchWidth?: boolean;
  className?: string | undefined;
  children: ReactNode;
}

/** The floating box Popover, Menu and Combobox share: position, dismissal, motion. Not exported from the package. */
export function PopoverSurface({ state, triggerRef, popoverRef, placement = "bottom", isNonModal = false, matchWidth = false, className, children }: PopoverSurfaceProps) {
  // On the server, and during hydration, there is no document to portal into.
  const isSSR = useIsSSR();
  if (!state.isOpen || isSSR) return null;
  return (
    <Overlay>
      <SurfaceBox {...defined({ popoverRef, className })} state={state} triggerRef={triggerRef} placement={placement} isNonModal={isNonModal} matchWidth={matchWidth}>
        {children}
      </SurfaceBox>
    </Overlay>
  );
}

function SurfaceBox({ state, triggerRef, popoverRef, placement = "bottom", isNonModal = false, matchWidth, className, children }: PopoverSurfaceProps) {
  const ownRef = useRef<HTMLDivElement>(null);
  const ref = popoverRef ?? ownRef;
  const { popoverProps, underlayProps, placement: actual } = usePopover(
    { triggerRef, popoverRef: ref, placement: placement as Placement, offset: 8, containerPadding: 16, isNonModal },
    state,
  );
  const [width, setWidth] = useState<number | null>(null);
  useLayoutEffect(() => {
    if (matchWidth && triggerRef.current) setWidth(triggerRef.current.getBoundingClientRect().width);
  }, [matchWidth, triggerRef]);
  const style = { ...popoverProps.style, ...(width ? { "--_trigger-width": `${width}px` } : {}) } as CSSProperties;

  return (
    <>
      {!isNonModal && <div {...underlayProps} className={styles.underlay} />}
      <div {...popoverProps} ref={ref} style={style} className={cx(styles.root, className)} data-placement={actual ?? undefined}>
        {!isNonModal && <DismissButton onDismiss={state.close} />}
        {children}
        <DismissButton onDismiss={state.close} />
      </div>
    </>
  );
}
