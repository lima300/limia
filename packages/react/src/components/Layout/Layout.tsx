import type { CSSProperties, ElementType, HTMLAttributes, ReactNode } from "react";
import { cx } from "../../internal/cx.ts";
import { type Space, space, vars } from "../../internal/tokens.ts";
import styles from "./Layout.module.css";

interface LayoutBaseProps extends HTMLAttributes<HTMLElement> {
  /** The element to render, such as "section", "ul" or "nav". */
  as?: ElementType;
  children?: ReactNode;
}

export interface BoxProps extends LayoutBaseProps {
  padding?: Space;
  paddingInline?: Space;
  paddingBlock?: Space;
  surface?: "page" | "default" | "raised" | "sunken" | "inverse";
  radius?: "none" | "sm" | "md" | "lg" | "xl";
  border?: boolean;
  elevation?: 1 | 2 | 3;
}

/** A block with token-based padding, surface, radius, border and elevation. */
export function Box({ as: As = "div", padding, paddingInline, paddingBlock, surface, radius, border = false, elevation, className, style, ...props }: BoxProps) {
  return (
    <As
      {...props}
      className={cx(styles.box, className)}
      data-surface={surface}
      data-border={border || undefined}
      style={vars(
        {
          "--_pi": paddingInline !== undefined ? space(paddingInline) : padding !== undefined ? space(padding) : undefined,
          "--_pb": paddingBlock !== undefined ? space(paddingBlock) : padding !== undefined ? space(padding) : undefined,
          "--_radius": radius ? `var(--lm-radius-${radius})` : undefined,
          "--_shadow": elevation ? `var(--lm-elevation-${elevation})` : undefined,
        },
        style,
      )}
    />
  );
}

export interface StackProps extends LayoutBaseProps {
  direction?: "column" | "row";
  gap?: Space;
  align?: CSSProperties["alignItems"];
  justify?: CSSProperties["justifyContent"];
  wrap?: boolean;
}

/** Lays children out in a column or row with a token gap. */
export function Stack({ as: As = "div", direction = "column", gap = 4, align, justify, wrap = false, className, style, ...props }: StackProps) {
  return (
    <As
      {...props}
      className={cx(styles.stack, className)}
      data-direction={direction}
      data-wrap={wrap || undefined}
      style={vars({ "--_gap": space(gap), "--_align": align, "--_justify": justify }, style)}
    />
  );
}

type Columns = number | { base?: number; sm?: number; md?: number; lg?: number; xl?: number };

export interface GridProps extends LayoutBaseProps {
  /** Number of columns, or one per breakpoint (sm 640, md 768, lg 1024, xl 1280). */
  columns?: Columns;
  /** Instead of columns: fit as many as possible, each at least this wide. */
  minItemWidth?: string;
  gap?: Space;
}

/** Grid of equal columns, responsive by breakpoint or by minimum item width. */
export function Grid({ as: As = "div", columns = 1, minItemWidth, gap = 4, className, style, ...props }: GridProps) {
  const cols = typeof columns === "number" ? { base: columns } : columns;
  return (
    <As
      {...props}
      className={cx(styles.grid, className)}
      data-auto={minItemWidth ? true : undefined}
      style={vars(
        {
          "--_gap": space(gap),
          "--_min": minItemWidth,
          "--_cols": cols.base,
          "--_cols-sm": cols.sm,
          "--_cols-md": cols.md,
          "--_cols-lg": cols.lg,
          "--_cols-xl": cols.xl,
        },
        style,
      )}
    />
  );
}

export interface ContainerProps extends LayoutBaseProps {
  /** prose 720px for reading, content 1120px, wide 1280px. */
  size?: "prose" | "content" | "wide";
}

/** Centers content at a maximum width, with side padding that grows on larger screens. */
export function Container({ as: As = "div", size = "content", className, ...props }: ContainerProps) {
  return <As {...props} className={cx(styles.container, className)} data-size={size} />;
}
