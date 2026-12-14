import { Children, cloneElement, type ReactElement, type ReactNode, type Ref, useRef } from "react";
import { createPortal } from "react-dom";
import { type AriaTooltipProps, mergeProps, useIsSSR, useOverlayPosition, useTooltip, useTooltipTrigger } from "react-aria";
import { useTooltipTriggerState } from "react-stately";
import { mergeRefs } from "../../internal/refs.ts";
import styles from "./Tooltip.module.css";

export interface TooltipProps {
  /** Short, complementary text. Never essential information and never interactive content. */
  content: ReactNode;
  /** One focusable element that accepts a ref. */
  children: ReactElement<{ ref?: Ref<HTMLElement> }>;
  placement?: "top" | "bottom" | "start" | "end";
  /** Hover delay in ms. Focus opens it right away. */
  delay?: number;
  /** Links the text to the trigger with aria-describedby. Turn off when it repeats the trigger's label. */
  describes?: boolean;
  isDisabled?: boolean;
  /** Starts open. For docs and tests. */
  defaultOpen?: boolean;
}

/**
 * Opens on hover after 500ms and on focus at once, closes with Esc, and stays
 * open while the pointer is over it (WCAG 1.4.13). Built on React Aria.
 */
export function Tooltip({ content, children, placement = "top", delay = 500, describes = true, isDisabled = false, defaultOpen = false }: TooltipProps) {
  // On the server, and during hydration, there is no document to portal into:
  // an open tooltip appears right after the component mounts.
  const isSSR = useIsSSR();
  const state = useTooltipTriggerState({ delay, closeDelay: 300, isDisabled, defaultOpen });
  const triggerRef = useRef<HTMLElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const { triggerProps, tooltipProps } = useTooltipTrigger({ delay, isDisabled }, state, triggerRef);
  const { tooltipProps: ownProps } = useTooltip(tooltipProps as AriaTooltipProps, state);
  const { overlayProps, placement: actual } = useOverlayPosition({
    targetRef: triggerRef,
    overlayRef,
    placement,
    offset: 8,
    isOpen: state.isOpen,
  });

  if (!describes) delete (triggerProps as Record<string, unknown>)["aria-describedby"];
  const child = Children.only(children);
  const trigger = cloneElement(child, {
    ...mergeProps(child.props, triggerProps),
    ref: mergeRefs(child.props.ref, triggerRef),
  });

  return (
    <>
      {trigger}
      {state.isOpen &&
        !isSSR &&
        createPortal(
          <div
            {...mergeProps(ownProps, overlayProps)}
            ref={overlayRef}
            className={styles.root}
            data-placement={actual ?? placement}
          >
            {content}
          </div>,
          document.body,
        )}
    </>
  );
}
