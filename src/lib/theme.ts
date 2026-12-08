/**
 * Runtime theming: turns the owner's saved choices into CSS custom properties
 * and a font stylesheet, so the whole site follows them.
 */

export type ThemeSettings = {
  accent: string;
  dark: string;
  warm: string;
  serif_font: string;
  sans_font: string;
};

/** The site face. Headlines and body share it. */
export const SITE_FONT = "Schibsted Grotesk";

const PREVIOUS_HEADLINE_FONT = "Source Serif 4";
const PREVIOUS_BODY_FONT = "DM Sans";

export const SERIF_FONTS = [
  SITE_FONT,
  "Source Serif 4",
  "Lora",
  "Fraunces",
  "Spectral",
  "Bitter",
  "Libre Baskerville",
];

export const SANS_FONTS = [
  SITE_FONT,
  "DM Sans",
  "Manrope",
  "Work Sans",
  "Karla",
  "Libre Franklin",
];

const FALLBACK: ThemeSettings = {
  accent: "#ff5000",
  dark: "#171d26",
  warm: "#faf7f5",
  serif_font: SITE_FONT,
  sans_font: SITE_FONT,
};

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

/** "#f47825" -> { h, s, l } with s and l as 0-100 numbers */
export function hexToHsl(hex: string): { h: number; s: number; l: number } {
  const clean = hex.replace("#", "").trim();
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean.padEnd(6, "0").slice(0, 6);
  const r = parseInt(full.slice(0, 2), 16) / 255;
  const g = parseInt(full.slice(2, 4), 16) / 255;
  const b = parseInt(full.slice(4, 6), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
    else if (max === g) h = ((b - r) / d + 2) / 6;
    else h = ((r - g) / d + 4) / 6;
  }
  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

/** "#f47825" -> "24 90% 55%" — the format the stylesheet expects */
export function hexToCssHsl(hex: string): string {
  const { h, s, l } = hexToHsl(hex);
  return `${h} ${s}% ${l}%`;
}

/** "24 90% 55%" -> "#f47825" */
export function cssHslToHex(triplet: string): string | null {
  const parts = triplet.trim().split(/\s+/);
  if (parts.length < 3) return null;
  const h = parseFloat(parts[0]) / 360;
  const s = parseFloat(parts[1]) / 100;
  const l = parseFloat(parts[2]) / 100;
  if ([h, s, l].some((n) => Number.isNaN(n))) return null;

  const hue2rgb = (p: number, q: number, t: number) => {
    let tt = t;
    if (tt < 0) tt += 1;
    if (tt > 1) tt -= 1;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };

  let r: number;
  let g: number;
  let b: number;
  if (s === 0) {
    r = g = b = l;
  } else {
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1 / 3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1 / 3);
  }
  const toHex = (n: number) =>
    Math.round(clamp(n, 0, 1) * 255)
      .toString(16)
      .padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

/** A darker / lighter variant of a colour, used for hover and tinted backgrounds. */
function shiftLightness(hex: string, delta: number): string {
  const { h, s, l } = hexToHsl(hex);
  const next = clamp(l + delta, 4, 96);
  const s2 = s / 100;
  const l2 = next / 100;
  const c = (1 - Math.abs(2 * l2 - 1)) * s2;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l2 - c / 2;
  let r = 0;
  let g = 0;
  let b = 0;
  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  const toHex = (n: number) =>
    Math.round(clamp(n + m, 0, 1) * 255)
      .toString(16)
      .padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

/** WCAG contrast ratio between two hex colours. */
function contrastRatio(a: string, b: string): number {
  const lum = (hex: string) => {
    const clean = hex.replace("#", "").trim();
    const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean.padEnd(6, "0").slice(0, 6);
    const ch = [0, 2, 4].map((i) => {
      const v = parseInt(full.slice(i, i + 2), 16) / 255;
      return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
  };
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const setVar = (name: string, value: string) =>
  document.documentElement.style.setProperty(name, value);

/** Reads the theme currently in effect on the page. */
export function readCurrentTheme(): ThemeSettings {
  const style = getComputedStyle(document.documentElement);
  const hexFrom = (name: string, fallback: string) => {
    const raw = (style.getPropertyValue(name) || "").trim();
    return (raw && cssHslToHex(raw)) || fallback;
  };
  return {
    accent: hexFrom("--accent", FALLBACK.accent),
    dark: hexFrom("--slate-dark", FALLBACK.dark),
    warm: hexFrom("--warm-bg", FALLBACK.warm),
    serif_font: FALLBACK.serif_font,
    sans_font: FALLBACK.sans_font,
  };
}

function ensureFontStylesheet(serif: string, sans: string) {
  const families = Array.from(new Set([serif, sans])).filter(Boolean);
  const href =
    "https://fonts.googleapis.com/css2?" +
    families
      .map((f) => `family=${encodeURIComponent(f).replace(/%20/g, "+")}:wght@400;500;600;700`)
      .join("&") +
    "&display=swap";

  let link = document.getElementById("sg-theme-fonts") as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement("link");
    link.id = "sg-theme-fonts";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }
  if (link.getAttribute("href") !== href) link.setAttribute("href", href);

  let tag = document.getElementById("sg-theme-font-rules") as HTMLStyleElement | null;
  if (!tag) {
    tag = document.createElement("style");
    tag.id = "sg-theme-font-rules";
    document.head.appendChild(tag);
  }
  tag.textContent = `
    body { font-family: "${sans}", system-ui, sans-serif; }
    .font-sans { font-family: "${sans}", system-ui, sans-serif; }
    .font-serif, h1, h2, h3, h4, h5, h6 { font-family: "${serif}", system-ui, sans-serif; }
  `;
}

/** Applies saved theme choices to the live page. */
export function applyTheme(theme: Partial<ThemeSettings> | null | undefined) {
  if (!theme) return;

  if (theme.accent) {
    const accent = hexToCssHsl(theme.accent);
    // On dark bands, keep the accent as it is when it already reads (4.5:1 against
    // the dark band); otherwise lift it in steps until it does.
    const band = theme.dark || FALLBACK.dark;
    let brightHex = theme.accent;
    for (let step = 0; step < 12 && contrastRatio(brightHex, band) < 4.5; step++) {
      brightHex = shiftLightness(brightHex, 4);
    }
    const bright = hexToCssHsl(brightHex);
    setVar("--accent", accent);
    setVar("--ring", accent);
    setVar("--orange-primary", accent);
    setVar("--orange-hover", hexToCssHsl(shiftLightness(theme.accent, -6)));
    setVar("--orange-light", hexToCssHsl(shiftLightness(theme.accent, 45)));
    setVar("--orange-on-dark", bright);
    setVar("--orange-text", hexToCssHsl(shiftLightness(theme.accent, -11)));
    setVar("--sidebar-primary", bright);
    setVar("--sidebar-ring", bright);
  }

  if (theme.dark) {
    const dark = hexToCssHsl(theme.dark);
    setVar("--slate-dark", dark);
    setVar("--sidebar-background", dark);
  }

  if (theme.warm) {
    setVar("--warm-bg", hexToCssHsl(theme.warm));
  }

  if (theme.serif_font || theme.sans_font) {
    const headline =
      !theme.serif_font || theme.serif_font === PREVIOUS_HEADLINE_FONT
        ? FALLBACK.serif_font
        : theme.serif_font;
    const body =
      !theme.sans_font || theme.sans_font === PREVIOUS_BODY_FONT
        ? FALLBACK.sans_font
        : theme.sans_font;
    ensureFontStylesheet(headline, body);
  }
}

/** Clears every applied choice so the stylesheet defaults come back. */
export function resetAppliedTheme() {
  const vars = [
    "--accent",
    "--ring",
    "--orange-primary",
    "--orange-hover",
    "--orange-light",
    "--orange-on-dark",
    "--orange-text",
    "--sidebar-primary",
    "--sidebar-ring",
    "--slate-dark",
    "--sidebar-background",
    "--warm-bg",
  ];
  vars.forEach((v) => document.documentElement.style.removeProperty(v));
  document.getElementById("sg-theme-font-rules")?.remove();
  document.getElementById("sg-theme-fonts")?.remove();
}

export const themeFallbacks = FALLBACK;
