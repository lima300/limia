import raw from "../../../assets/symbol/rodela/final/limia-rodela.svg?raw";

// The symbol, inline so it follows the theme, as on the site: the peel uses
// brand-peel and the segments brand-polpa.
const svg = raw
  .replace("<svg ", '<svg width="24" height="24" aria-hidden="true" focusable="false" ')
  .replaceAll("#1C3A29", "var(--lm-color-brand-peel)")
  .replaceAll("#BDE33A", "var(--lm-color-brand-polpa)");

/** The wheel in the top bar. Each turn is one segment, 45°, with ease-emphasis. Decorative: "LIMIA" next to it names it. */
export function Wheel({ turns }: { turns: number }) {
  return <span className="topbar__wheel" style={{ rotate: `${turns * 45}deg` }} dangerouslySetInnerHTML={{ __html: svg }} />;
}
