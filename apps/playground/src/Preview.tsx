import { NODE_ATTRIBUTE, renderScreen, type UiScreen } from "@limia-ds/ai";
import { LimiaProvider } from "@limia-ds/react";
import type { Mode, Theme } from "@limia-ds/tokens";
import { useEffect, useRef, useState } from "react";
import { createRoot, type Root } from "react-dom/client";

const FRAME = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Preview</title>
<style>body { margin: 0; padding: var(--lm-space-6); min-block-size: 100vh; box-sizing: border-box; background: var(--lm-color-bg-page); }</style>
</head><body><div id="screen"></div></body></html>`;

interface Props {
  screen: UiScreen | null;
  mode: Mode;
  /** A theme from the theme builder, or null for LIMIA's. */
  theme: Theme | null;
  /** The selected node and its ancestors, from the root; the deepest one on screen gets the outline. */
  selectedPath: string[];
  /** What the outline's tag says: the selected component's name. */
  selectedLabel: string | null;
}

interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
  /** The node the outline is on: the selection, or its nearest ancestor on screen. */
  id: string;
}

/**
 * The element a node became. Fields carry the id on their input, so the
 * outline goes around the whole field: the nearest ancestor with its label.
 * A node with no box (an option, a tab panel that is not open) gives way to
 * its nearest ancestor that has one.
 */
function elementFor(doc: Document, path: string[]): { el: Element; id: string } | null {
  for (let i = path.length - 1; i >= 0; i--) {
    const id = path[i] as string;
    let el = doc.querySelector(`[${NODE_ATTRIBUTE}="${CSS.escape(id)}"]`);
    if (el?.matches("input, select, textarea")) el = el.closest(":has(> label)") ?? el;
    if (el && el.getClientRects().length > 0 && el.tagName !== "OPTION") return { el, id };
  }
  return null;
}

/**
 * The generated screen in its own document. An iframe keeps the screen's
 * headings, landmarks and theme apart from the playground around it, as they
 * would be in a real product.
 */
export function Preview({ screen, mode, theme, selectedPath, selectedLabel }: Props) {
  const frame = useRef<HTMLIFrameElement>(null);
  const root = useRef<Root | null>(null);
  const [box, setBox] = useState<Box | null>(null);

  useEffect(() => {
    const doc = frame.current?.contentDocument;
    if (!doc) return;
    doc.open();
    doc.write(FRAME);
    doc.close();
    // The same styles as the playground: tokens, fonts and components.
    for (const node of document.querySelectorAll('link[rel="stylesheet"], style')) doc.head.append(node.cloneNode(true));
    const container = doc.getElementById("screen");
    if (!container) return;
    const created = createRoot(container);
    root.current = created;
    return () => {
      root.current = null;
      // Unmounting while React renders the parent warns, so it waits a tick.
      queueMicrotask(() => created.unmount());
    };
  }, []);

  // A custom theme is its createTheme CSS in the frame's head, and its name on
  // the root: the same two steps a product takes to use it.
  const css = theme?.toCSS() ?? "";
  useEffect(() => {
    const doc = frame.current?.contentDocument;
    if (!doc) return;
    let style = doc.getElementById("custom-theme");
    if (!style) {
      style = doc.createElement("style");
      style.id = "custom-theme";
      doc.head.append(style);
    }
    style.textContent = css;
  }, [css]);

  const name = theme ? (mode === "dark" ? `${theme.name}-dark` : theme.name) : mode;
  useEffect(() => {
    const doc = frame.current?.contentDocument;
    if (doc) doc.documentElement.dataset["theme"] = name;
    root.current?.render(<LimiaProvider>{screen ? renderScreen(screen, { annotate: true }) : null}</LimiaProvider>);
  }, [screen, name]);

  // The outline follows the element through scrolling, resizing and theme
  // changes: one measurement per frame while something is selected.
  const key = selectedPath.join("/");
  useEffect(() => {
    const doc = frame.current?.contentDocument;
    if (!doc || !key) {
      setBox(null);
      return;
    }
    const path = key.split("/");
    // Bring the selection into view once, when it changes.
    const first = elementFor(doc, path);
    first?.el.scrollIntoView({ block: "nearest", inline: "nearest" });
    let raf = 0;
    const measure = () => {
      const found = elementFor(doc, path);
      if (!found) setBox(null);
      else {
        const r = found.el.getBoundingClientRect();
        setBox((old) =>
          old && old.id === found.id && old.x === r.x && old.y === r.y && old.width === r.width && old.height === r.height
            ? old
            : { x: r.x, y: r.y, width: r.width, height: r.height, id: found.id },
        );
      }
      raf = requestAnimationFrame(measure);
    };
    // After the screen renders: React commits the frame's root in this same tick.
    raf = requestAnimationFrame(measure);
    return () => cancelAnimationFrame(raf);
  }, [key, screen]);

  const exact = box && box.id === selectedPath.at(-1);

  // Without a screen the frame is empty and covered, so it leaves the tab order.
  return (
    <>
    <iframe
      ref={frame}
      className="preview__frame"
      title={screen ? `Preview: ${screen.title}` : "Preview"}
      {...(screen ? {} : { tabIndex: -1, "aria-hidden": true, inert: true })}
    />
    {/* Drawn over the frame, not inside it, so the generated screen stays as the model made it. Visual only: the tree says what is selected. */}
    {screen && box && (
      <div className="preview__overlay" aria-hidden="true">
        <div
          className="preview__outline"
          data-exact={exact || undefined}
          style={{ translate: `${box.x}px ${box.y}px`, inlineSize: `${box.width}px`, blockSize: `${box.height}px` }}
        >
          {selectedLabel && <span className="preview__tag" data-below={box.y < 24 || undefined}>{exact ? selectedLabel : `${selectedLabel} is inside this`}</span>}
        </div>
      </div>
    )}
    </>
  );
}
