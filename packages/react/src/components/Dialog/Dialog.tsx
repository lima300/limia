import { X } from "lucide-react";
import { type MouseEvent, type ReactNode, type RefObject, useId, useLayoutEffect, useRef } from "react";
import { cx } from "../../internal/cx.ts";
import { useMessages } from "../../internal/messages.ts";
import styles from "./Dialog.module.css";

export interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  /** Buttons. Put the primary action last: it sits on the right on desktop and on top on phones. */
  actions?: ReactNode;
  /** alertdialog: for confirmations that need an answer, such as deleting. */
  role?: "dialog" | "alertdialog";
  size?: "sm" | "md" | "lg";
  /** Closes when the backdrop is clicked. Off for alert dialogs by default. */
  dismissable?: boolean;
  hideCloseButton?: boolean;
  /**
   * Element to focus on open. Default: the first focusable element. In a
   * destructive dialog, point this at "Cancel".
   */
  initialFocusRef?: RefObject<HTMLElement | null>;
  className?: string;
}

/**
 * Modal dialog on the native <dialog> element: top layer, focus kept inside,
 * Esc closes, and focus returns to what opened it.
 */
export function Dialog({
  open,
  onOpenChange,
  title,
  description,
  children,
  actions,
  role = "dialog",
  size = "md",
  dismissable = role === "dialog",
  hideCloseButton = false,
  initialFocusRef,
  className,
}: DialogProps) {
  const t = useMessages();
  const ref = useRef<HTMLDialogElement>(null);
  const returnTo = useRef<HTMLElement | null>(null);
  const titleId = useId();
  const descriptionId = useId();

  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      returnTo.current = document.activeElement as HTMLElement | null;
      dialog.showModal();
      initialFocusRef?.current?.focus();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open, initialFocusRef]);

  const onBackdrop = (event: MouseEvent<HTMLDialogElement>) => {
    if (dismissable && event.target === event.currentTarget) onOpenChange(false);
  };

  return (
    <dialog
      ref={ref}
      role={role === "alertdialog" ? "alertdialog" : undefined}
      aria-modal="true"
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      className={cx(styles.root, className)}
      data-size={size}
      onCancel={(event) => {
        event.preventDefault();
        onOpenChange(false);
      }}
      onClose={() => {
        returnTo.current?.focus?.();
        returnTo.current = null;
      }}
      onClick={onBackdrop}
    >
      <div className={styles.surface}>
        <h2 id={titleId} className={styles.title}>{title}</h2>
        {description && <p id={descriptionId} className={styles.description}>{description}</p>}
        {children && <div className={styles.body}>{children}</div>}
        {actions && <div className={styles.actions}>{actions}</div>}
        {!hideCloseButton && (
          <button type="button" className={styles.close} aria-label={t.close} onClick={() => onOpenChange(false)}>
            <X aria-hidden="true" strokeWidth={1.5} />
          </button>
        )}
      </div>
    </dialog>
  );
}
