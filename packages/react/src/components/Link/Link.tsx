import { ExternalLink } from "lucide-react";
import type { AnchorHTMLAttributes, ElementType, Ref } from "react";
import { cx } from "../../internal/cx.ts";
import { useMessages } from "../../internal/messages.ts";
import { VisuallyHidden } from "../VisuallyHidden/VisuallyHidden.tsx";
import styles from "./Link.module.css";

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Opens in a new tab, shows an icon and tells screen readers. */
  external?: boolean;
  /** Renders a router link (for example Next.js Link) with the LIMIA look. */
  as?: ElementType;
  ref?: Ref<HTMLAnchorElement>;
}

/** Text link. The polpa underline is the brand signature, and it never depends on color alone. */
export function Link({ external = false, as: Component = "a", className, children, ...props }: LinkProps) {
  const t = useMessages();
  const externalProps = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <Component {...externalProps} {...props} className={cx(styles.root, className)}>
      {children}
      {external && (
        <>
          <ExternalLink className={styles.icon} aria-hidden="true" strokeWidth={1.5} />
          <VisuallyHidden> {t.opensInNewTab}</VisuallyHidden>
        </>
      )}
    </Component>
  );
}
