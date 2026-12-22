import { CircleCheck, CircleX, Info, TriangleAlert, X } from "lucide-react";
import { type ReactNode, useId, useLayoutEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { useButton, useIsSSR, useToast, useToastRegion } from "react-aria";
import { type QueuedToast, ToastQueue, type ToastState, useToastQueue } from "react-stately";
import { useMessages } from "../../internal/messages.ts";
import type { AlertTone } from "../Alert/Alert.tsx";
import styles from "./Toast.module.css";

export interface ToastContent {
  /** What happened, short: "Lesson saved". */
  title: ReactNode;
  description?: ReactNode;
  /** Default success: a toast usually confirms an action. */
  tone?: AlertTone;
  /** One quick follow-up, such as "Undo". Never the only way to do something important. */
  action?: { label: string; onAction: () => void };
}

export interface ToastOptions {
  /** Time on screen in ms, paused while the pointer or focus is on the toasts. At least 6000. false: stays until closed. */
  timeout?: number | false;
  onClose?: () => void;
}

/** Shortest time a toast stays: enough to read it (docs/07). */
const MIN_TIMEOUT = 6000;

const queue = new ToastQueue<ToastContent>({ maxVisibleToasts: 3 });

/**
 * Shows a toast in the Toaster and returns its key. Pass a string for a
 * title alone: toast("Lesson saved").
 */
export function toast(content: ToastContent | string, options: ToastOptions = {}): string {
  const { timeout = MIN_TIMEOUT, onClose } = options;
  return queue.add(typeof content === "string" ? { title: content } : content, {
    ...(timeout !== false && { timeout: Math.max(MIN_TIMEOUT, timeout) }),
    ...(onClose && { onClose }),
  });
}

/** Closes a toast early, by the key toast() returned. */
toast.close = (key: string) => queue.close(key);

export interface ToasterProps {
  /** The region's name, announced when someone reaches it with F6. Default "Notifications". */
  "aria-label"?: string;
}

const ICONS: Record<AlertTone, ReactNode> = {
  info: <Info aria-hidden="true" strokeWidth={1.5} />,
  success: <CircleCheck aria-hidden="true" strokeWidth={1.5} />,
  warning: <TriangleAlert aria-hidden="true" strokeWidth={1.5} />,
  danger: <CircleX aria-hidden="true" strokeWidth={1.5} />,
};

// The Toasters on the page, in mount order. Only the first shows the toasts,
// so rendering it twice (or once per story on a docs page) doesn't duplicate them.
let toasters: string[] = [];
const listeners = new Set<() => void>();
const owners = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  set(next: string[]) {
    toasters = next;
    for (const listener of listeners) listener();
  },
};

/**
 * Where toasts appear: render it once, near the root of the app. Up to three
 * stack in the corner; more wait their turn. F6 moves focus to them and back.
 */
export function Toaster(props: ToasterProps) {
  const state = useToastQueue(queue);
  const isSSR = useIsSSR();
  const id = useId();
  useLayoutEffect(() => {
    owners.set([...toasters, id]);
    return () => owners.set(toasters.filter((other) => other !== id));
  }, [id]);
  const first = useSyncExternalStore(owners.subscribe, () => toasters[0], () => undefined);
  if (isSSR || first !== id || state.visibleToasts.length === 0) return null;
  return createPortal(<Region {...props} state={state} />, document.body);
}

function Region({ state, ...props }: ToasterProps & { state: ToastState<ToastContent> }) {
  const t = useMessages();
  const ref = useRef<HTMLDivElement>(null);
  const { regionProps } = useToastRegion({ "aria-label": props["aria-label"] ?? t.notifications }, state, ref);
  return (
    <div {...regionProps} ref={ref} className={styles.region}>
      {state.visibleToasts.map((item) => (
        <ToastView key={item.key} toast={item} state={state} />
      ))}
    </div>
  );
}

function ToastView({ toast: item, state }: { toast: QueuedToast<ToastContent>; state: ToastState<ToastContent> }) {
  const t = useMessages();
  const ref = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const { toastProps, contentProps, titleProps, descriptionProps, closeButtonProps } = useToast({ toast: item }, state, ref);
  const { buttonProps } = useButton({ ...closeButtonProps, "aria-label": t.close }, closeRef);
  const { title, description, tone = "success", action } = item.content;

  return (
    <div {...toastProps} ref={ref} className={styles.toast} data-tone={tone}>
      <span className={styles.icon}>{ICONS[tone]}</span>
      {/* Polite, not role="alert": a toast confirms, it doesn't interrupt (docs/07). */}
      <div {...contentProps} role="status" aria-live="polite" className={styles.content}>
        <div {...titleProps} className={styles.title}>
          {title}
        </div>
        {description && (
          <div {...descriptionProps} className={styles.description}>
            {description}
          </div>
        )}
      </div>
      {action && (
        <button
          type="button"
          className={styles.action}
          onClick={() => {
            action.onAction();
            state.close(item.key);
          }}
        >
          {action.label}
        </button>
      )}
      <button {...buttonProps} ref={closeRef} className={styles.close}>
        <X aria-hidden="true" strokeWidth={1.5} />
      </button>
    </div>
  );
}
