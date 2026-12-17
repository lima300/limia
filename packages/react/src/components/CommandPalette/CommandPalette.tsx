import { CornerDownLeft, Search } from "lucide-react";
import { type KeyboardEvent, type MouseEvent, type ReactNode, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useFilter } from "react-aria";
import { cx } from "../../internal/cx.ts";
import { useMessages } from "../../internal/messages.ts";
import styles from "./CommandPalette.module.css";

export interface Command {
  /** Unique among the commands. */
  id: string;
  /** What the command does, starting with a verb: "Open the settings". */
  label: string;
  /** Commands with the same group are listed together under its name, in the order they first appear. */
  group?: string;
  /** Other words that should find it ("dark" for "Switch theme"). */
  keywords?: string[];
  /** A shortcut that also runs it, shown on the right: "⌘↵". Display only. */
  shortcut?: string;
  icon?: ReactNode;
  disabled?: boolean;
  /** Runs after the palette closes and focus is back where it was, so the command may move it. */
  onSelect: () => void;
}

export interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  commands: Command[];
  /** The dialog's accessible name. Default "Commands". */
  label?: string;
  placeholder?: string;
  /** Shown when nothing matches. Default: No commands match "…". */
  emptyMessage?: (query: string) => ReactNode;
  /** Every change to the search text, for analytics or small surprises. */
  onQueryChange?: (query: string) => void;
  /** ⌘ (or Ctrl) plus this key opens and closes the palette from anywhere. false turns it off. Default "k". */
  hotkey?: string | false;
  className?: string;
}

interface Group {
  name: string | undefined;
  commands: Command[];
}

/**
 * A searchable list of every action, opened with ⌘K. A modal <dialog> with
 * the ARIA combobox pattern inside: focus stays in the search field and the
 * arrows move the active option (aria-activedescendant).
 */
export function CommandPalette({
  open,
  onOpenChange,
  commands,
  label,
  placeholder,
  emptyMessage,
  onQueryChange,
  hotkey = "k",
  className,
}: CommandPaletteProps) {
  const t = useMessages();
  const name = label ?? t.commands;
  const ref = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const returnTo = useRef<HTMLElement | null>(null);
  const pending = useRef<Command | null>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<string | null>(null);
  const { contains } = useFilter({ sensitivity: "base" });
  const id = useId();

  // ⌘K or Ctrl+K, from anywhere on the page.
  useEffect(() => {
    if (hotkey === false) return;
    const onKey = (event: globalThis.KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && !event.altKey && !event.shiftKey && event.key.toLowerCase() === hotkey.toLowerCase()) {
        event.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [hotkey, open, onOpenChange]);

  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      returnTo.current = document.activeElement as HTMLElement | null;
      setQuery("");
      setActive(null);
      dialog.showModal();
      input.current?.focus();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const matches = useMemo(() => {
    const text = query.trim();
    if (!text) return commands;
    return commands.filter((c) => [c.label, c.group ?? "", ...(c.keywords ?? [])].some((word) => contains(word, text)));
  }, [commands, query, contains]);

  const groups = useMemo(() => {
    const out: Group[] = [];
    for (const command of matches) {
      const group = out.find((g) => g.name === command.group);
      if (group) group.commands.push(command);
      else out.push({ name: command.group, commands: [command] });
    }
    return out;
  }, [matches]);

  // The order on screen, which is the order the arrows follow.
  const enabled = useMemo(() => groups.flatMap((g) => g.commands).filter((c) => !c.disabled), [groups]);

  // The active option: the one the arrows or the pointer chose, while it is
  // still listed; otherwise the first result, so a new search starts at the top.
  const current = enabled.find((c) => c.id === active) ?? enabled[0];

  // By position, so any command id works, spaces included.
  const optionId = (command: Command) => `${id}-option-${matches.indexOf(command)}`;

  const currentId = current?.id;
  useLayoutEffect(() => {
    if (!currentId) return;
    const el = list.current?.querySelector<HTMLElement>(`[data-command="${CSS.escape(currentId)}"]`);
    el?.scrollIntoView?.({ block: "nearest" });
  }, [currentId]);

  const run = (command: Command) => {
    if (command.disabled) return;
    pending.current = command;
    onOpenChange(false);
  };

  const move = (step: number) => {
    if (!enabled.length) return;
    const index = current ? enabled.indexOf(current) : -1;
    const next = (index + step + enabled.length) % enabled.length;
    setActive(enabled[next]?.id ?? null);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") move(1);
    else if (event.key === "ArrowUp") move(-1);
    else if (event.key === "PageDown") move(5);
    else if (event.key === "PageUp") move(-5);
    else if (event.key === "Enter") {
      if (current) run(current);
    } else return;
    event.preventDefault();
  };

  const onBackdrop = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) onOpenChange(false);
  };

  const listId = `${id}-list`;

  return (
    <dialog
      ref={ref}
      aria-modal="true"
      aria-label={name}
      className={cx(styles.root, className)}
      onCancel={(event) => {
        event.preventDefault();
        onOpenChange(false);
      }}
      onClose={() => {
        returnTo.current?.focus?.();
        returnTo.current = null;
        const command = pending.current;
        pending.current = null;
        command?.onSelect();
      }}
      onClick={onBackdrop}
    >
      <div className={styles.search}>
        <Search className={styles.searchIcon} aria-hidden="true" strokeWidth={1.5} />
        <input
          ref={input}
          className={styles.input}
          type="text"
          role="combobox"
          aria-label={name}
          aria-expanded="true"
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={current ? optionId(current) : undefined}
          placeholder={placeholder ?? t.searchCommands}
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          value={query}
          onChange={(event) => {
            setQuery(event.currentTarget.value);
            setActive(null);
            onQueryChange?.(event.currentTarget.value);
          }}
          onKeyDown={onKeyDown}
        />
      </div>

      <div ref={list} id={listId} role="listbox" aria-label={name} className={styles.list}>
        {groups.map((group, g) => {
          const groupId = `${id}-group-${g}`;
          const options = group.commands.map((command) => (
            <div
              key={command.id}
              id={optionId(command)}
              role="option"
              aria-selected={command === current}
              aria-disabled={command.disabled || undefined}
              data-command={command.id}
              className={styles.option}
              onPointerMove={() => {
                if (!command.disabled && command !== current) setActive(command.id);
              }}
              onClick={() => run(command)}
            >
              {command.icon && (
                <span className={styles.icon} aria-hidden="true">
                  {command.icon}
                </span>
              )}
              <span className={styles.label}>{command.label}</span>
              {command.shortcut && (
                <kbd className={styles.shortcut} aria-hidden="true">
                  {command.shortcut}
                </kbd>
              )}
            </div>
          ));
          return group.name ? (
            <div key={group.name} role="group" aria-labelledby={groupId} className={styles.group}>
              <div id={groupId} role="presentation" className={styles.groupLabel}>
                {group.name}
              </div>
              {options}
            </div>
          ) : (
            <div key={`ungrouped-${g}`} role="presentation" className={styles.group}>
              {options}
            </div>
          );
        })}
      </div>
      {matches.length === 0 && <p className={styles.empty}>{emptyMessage ? emptyMessage(query.trim()) : t.noCommands(query.trim())}</p>}

      <div className={styles.footer} aria-hidden="true">
        <span>
          <kbd>↑</kbd>
          <kbd>↓</kbd> {t.commandHints.move}
        </span>
        <span>
          <kbd>
            <CornerDownLeft strokeWidth={1.5} />
          </kbd>{" "}
          {t.commandHints.run}
        </span>
        <span>
          <kbd>esc</kbd> {t.commandHints.close}
        </span>
      </div>
      {/* The number of results, announced politely as the search changes. */}
      <div role="status" className={styles.status}>
        {open && query.trim() ? t.commandCount(matches.length) : ""}
      </div>
    </dialog>
  );
}
