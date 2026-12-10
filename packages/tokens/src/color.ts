// Conversões OKLCH ↔ sRGB e contraste WCAG 2.x.
// Sem dependências: roda no Node (build) e no navegador (construtor de temas).

export interface Oklch {
  /** Luminosidade de 0 a 1. */
  l: number;
  /** Croma (0 = cinza). */
  c: number;
  /** Matiz em graus. */
  h: number;
}

type Rgb = [number, number, number];

function oklchToLinear({ l, c, h }: Oklch): Rgb {
  const a = c * Math.cos((h * Math.PI) / 180);
  const b = c * Math.sin((h * Math.PI) / 180);
  const l_ = l + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = l - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = l - 0.0894841775 * a - 1.291485548 * b;
  const L = l_ ** 3, M = m_ ** 3, S = s_ ** 3;
  return [
    4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S,
    -1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S,
    -0.0041960863 * L - 0.7034186147 * M + 1.707614701 * S,
  ];
}

const inGamut = (rgb: Rgb) => rgb.every((v) => v >= -1e-4 && v <= 1 + 1e-4);

const encode = (v: number) => {
  const x = Math.min(1, Math.max(0, v));
  return x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055;
};

const decode = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);

/**
 * Converte OKLCH em HEX. Se a cor não cabe no sRGB, reduz o croma
 * (mantendo luminosidade e matiz) até caber.
 */
export function oklchToHex(color: Oklch): { hex: string; c: number } {
  let c = color.c;
  if (!inGamut(oklchToLinear(color))) {
    let lo = 0, hi = color.c;
    for (let i = 0; i < 30; i++) {
      c = (lo + hi) / 2;
      if (inGamut(oklchToLinear({ ...color, c }))) lo = c;
      else hi = c;
    }
    c = lo;
  }
  const rgb = oklchToLinear({ ...color, c }).map(encode);
  const hex = "#" + rgb.map((v) => Math.round(v * 255).toString(16).padStart(2, "0")).join("").toUpperCase();
  return { hex, c };
}

export function hexToOklch(hex: string): Oklch {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m || !m[1]) throw new Error(`Cor inválida: "${hex}". Use #RRGGBB ou oklch(L% C H).`);
  const n = m[1];
  const [r, g, b] = [0, 2, 4].map((i) => decode(parseInt(n.slice(i, i + 2), 16) / 255)) as Rgb;
  const l_ = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m_ = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s_ = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_;
  const A = 1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_;
  const B = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_;
  const c = Math.sqrt(A * A + B * B);
  let h = (Math.atan2(B, A) * 180) / Math.PI;
  if (h < 0) h += 360;
  return { l: L, c, h: c < 1e-4 ? 0 : h };
}

/** Aceita "#RRGGBB" ou "oklch(L% C H)" (L também pode vir de 0 a 1). */
export function parseColor(input: string): Oklch {
  const s = input.trim();
  const m = /^oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+)\s*\)$/i.exec(s);
  if (m) {
    const l = Number(m[1]) / (m[2] ? 100 : 1);
    return { l, c: Number(m[3]), h: Number(m[4]) };
  }
  return hexToOklch(s);
}

export function formatOklch({ l, c, h }: Oklch): string {
  return `oklch(${(l * 100).toFixed(1)}% ${c.toFixed(3)} ${Math.round(h * 10) / 10})`;
}

/** Luminância relativa (WCAG 2.x). */
export function luminance(hex: string): number {
  const n = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => decode(parseInt(n.slice(i, i + 2), 16) / 255)) as Rgb;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Razão de contraste WCAG 2.x entre duas cores HEX. */
export function contrast(a: string, b: string): number {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p) as [number, number];
  return (x + 0.05) / (y + 0.05);
}
