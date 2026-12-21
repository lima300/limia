import type { UiNode } from "@limia-ds/ai";
import { type CSSProperties, type KeyboardEvent, useMemo, useRef, useState } from "react";

interface Row {
  node: UiNode;
  level: number;
  parent: string | null;
  /** Position among its siblings, from 1, and how many there are. */
  position: number;
  siblings: number;
  hasChildren: boolean;
}

const childrenOf = (node: UiNode) => [...node.children, ...Object.values(node.slots).flat()];

/**
 * The screen's components as an ARIA tree. Arrows move and select (the
 * preview outlines the selection), Right and Left open, close and go to the
 * parent, Home and End go to the ends. One row is in the tab order.
 */
export function Tree({ root, selected, onSelect }: { root: UiNode; selected: string | null; onSelect: (id: string) => void }) {
  const [collapsed, setCollapsed] = useState<Set<string>>(() => new Set());
  const list = useRef<HTMLUListElement>(null);

  const rows = useMemo(() => {
    const out: Row[] = [];
    const walk = (node: UiNode, level: number, parent: string | null, position: number, siblings: number) => {
      const kids = childrenOf(node);
      out.push({ node, level, parent, position, siblings, hasChildren: kids.length > 0 });
      if (!collapsed.has(node.id)) kids.forEach((kid, i) => walk(kid, level + 1, node.id, i + 1, kids.length));
    };
    walk(root, 1, null, 1, 1);
    return out;
  }, [root, collapsed]);

  // The row in the tab order: the selection while it is visible, otherwise the first row.
  const current = rows.find((row) => row.node.id === selected) ?? rows[0];

  const select = (id: string) => {
    onSelect(id);
    list.current?.querySelector<HTMLElement>(`[data-id="${CSS.escape(id)}"]`)?.focus();
  };

  const toggle = (id: string, open: boolean) =>
    setCollapsed((set) => {
      const next = new Set(set);
      if (open) next.delete(id);
      else next.add(id);
      return next;
    });

  const onKeyDown = (event: KeyboardEvent, row: Row, index: number) => {
    const open = row.hasChildren && !collapsed.has(row.node.id);
    const go = (target: Row | undefined) => target && select(target.node.id);
    switch (event.key) {
      case "ArrowDown":
        go(rows[index + 1]);
        break;
      case "ArrowUp":
        go(rows[index - 1]);
        break;
      case "Home":
        go(rows[0]);
        break;
      case "End":
        go(rows.at(-1));
        break;
      case "ArrowRight":
        if (row.hasChildren && !open) toggle(row.node.id, true);
        else if (open) go(rows[index + 1]);
        break;
      case "ArrowLeft":
        if (open) toggle(row.node.id, false);
        else if (row.parent) select(row.parent);
        break;
      case "Enter":
      case " ":
        onSelect(row.node.id);
        break;
      default:
        return;
    }
    event.preventDefault();
  };

  return (
    <ul ref={list} role="tree" aria-label="Components on the screen" className="tree">
      {rows.map((row, index) => (
        <li
          key={row.node.id}
          data-id={row.node.id}
          role="treeitem"
          aria-level={row.level}
          aria-posinset={row.position}
          aria-setsize={row.siblings}
          aria-expanded={row.hasChildren ? !collapsed.has(row.node.id) : undefined}
          aria-selected={row.node.id === selected}
          tabIndex={row === current ? 0 : -1}
          className="tree__item"
          style={{ "--level": row.level - 1 } as CSSProperties}
          onClick={() => select(row.node.id)}
          onKeyDown={(event) => onKeyDown(event, row, index)}
        >
          <span
            className="tree__toggle"
            aria-hidden="true"
            onClick={(event) => {
              if (!row.hasChildren) return;
              event.stopPropagation();
              toggle(row.node.id, collapsed.has(row.node.id));
            }}
          >
            {row.hasChildren ? (collapsed.has(row.node.id) ? "▸" : "▾") : ""}
          </span>
          <span className="tree__component">{row.node.component}</span>
          <span className="tree__id">{row.node.text ?? row.node.id}</span>
        </li>
      ))}
    </ul>
  );
}

/** The ids from the root to the node, or [] when it is not on the screen. */
export function pathTo(root: UiNode, id: string): string[] {
  if (root.id === id) return [id];
  for (const child of childrenOf(root)) {
    const path = pathTo(child, id);
    if (path.length) return [root.id, ...path];
  }
  return [];
}
