import { renderScreen, type UiScreen } from "@limia/ai";
import { LimiaProvider } from "@limia/react";
import type { Mode, Theme } from "@limia/tokens";
import { useEffect, useRef } from "react";
import { createRoot, type Root } from "react-dom/client";

const FRAME = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Preview</title>
<style>body { margin: 0; padding: var(--lm-space-6); min-block-size: 100vh; box-sizing: border-box; background: var(--lm-color-bg-page); }</style>
</head><body><div id="screen"></div></body></html>`;

interface Props {
  screen: UiScreen | null;
  mode: Mode;
  /** A theme from the theme builder, or null for LIMIA's. */
  theme: Theme | null;
}

/**
 * The generated screen in its own document. An iframe keeps the screen's
 * headings, landmarks and theme apart from the playground around it, as they
 * would be in a real product.
 */
export function Preview({ screen, mode, theme }: Props) {
  const frame = useRef<HTMLIFrameElement>(null);
  const root = useRef<Root | null>(null);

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
    root.current?.render(<LimiaProvider>{screen ? renderScreen(screen) : null}</LimiaProvider>);
  }, [screen, name]);

  // Without a screen the frame is empty and covered, so it leaves the tab order.
  return (
    <iframe
      ref={frame}
      className="preview__frame"
      title={screen ? `Preview: ${screen.title}` : "Preview"}
      {...(screen ? {} : { tabIndex: -1, "aria-hidden": true, inert: true })}
    />
  );
}
