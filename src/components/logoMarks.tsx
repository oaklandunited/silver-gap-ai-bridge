type MarkProps = { accentClassName: string };

const markClass = "h-[0.88em] w-auto shrink-0";

/** Two pillars and a copper span. The mark already on the site. */
export const BridgeMark = ({ accentClassName }: MarkProps) => (
  <svg viewBox="0 0 28 24" fill="none" aria-hidden="true" className={markClass}>
    <path
      d="M3 20V11M25 20V11M2 20H8M20 20H26"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path
      d="M5 13C8.5 5.5 19.5 5.5 23 13"
      className={accentClassName}
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * SG set in the site serif, with a copper dash in the space between the letters.
 * Real letters, so the initials still read at header size.
 */
export const MonogramMark = ({ accentClassName }: MarkProps) => (
  <svg viewBox="0 0 92 52" aria-hidden="true" className="h-[0.78em] w-auto shrink-0">
    <text
      x="0"
      y="44"
      fill="currentColor"
      fontFamily='"Schibsted Grotesk", system-ui, sans-serif'
      fontSize="50"
      fontWeight="700"
    >
      S
    </text>
    <text
      x="48"
      y="44"
      fill="currentColor"
      fontFamily='"Schibsted Grotesk", system-ui, sans-serif'
      fontSize="50"
      fontWeight="700"
    >
      G
    </text>
    <rect className={accentClassName} x="34" y="24" width="11" height="4" rx="2" fill="currentColor" />
  </svg>
);

/**
 * The Silver Gap mark: a semicircular arch of seven stones on one centre, locked
 * by an orange keystone that stands proud above and below the ring. Stones are
 * drawn in currentColor, heaviest at the base and lighter toward the keystone.
 */
const ARCH_STONES: { d: string; opacity: number }[] = [
  { d: "M11.33 43.61A42 42 0 0 0 8 60L26 60A24 24 0 0 1 27.9 50.63Z", opacity: 1 },
  { d: "M22.52 28.23A42 42 0 0 0 12.31 41.48L28.46 49.41A24 24 0 0 1 34.3 41.85Z", opacity: 0.74 },
  { d: "M39.35 19.37A42 42 0 0 0 24.34 26.75L35.34 41A24 24 0 0 1 43.92 36.78Z", opacity: 0.52 },
  { d: "M75.66 26.75A42 42 0 0 0 60.65 19.37L56.08 36.78A24 24 0 0 1 64.66 41Z", opacity: 0.52 },
  { d: "M87.69 41.48A42 42 0 0 0 77.48 28.23L65.7 41.85A24 24 0 0 1 71.54 49.41Z", opacity: 0.74 },
  { d: "M92 60A42 42 0 0 0 88.67 43.61L72.1 50.63A24 24 0 0 1 74 60Z", opacity: 1 },
];
const KEYSTONE = "M59.76 11.98A49 49 0 0 0 40.24 11.98L45.72 38.93A21.5 21.5 0 0 1 54.28 38.93Z";

export const KeystoneMark = ({ accentClassName }: MarkProps) => (
  <svg viewBox="6 9 88 52" aria-hidden="true" className="h-[0.95em] w-auto shrink-0">
    {ARCH_STONES.map((stone) => (
      <path key={stone.d} d={stone.d} fill="currentColor" fillOpacity={stone.opacity} />
    ))}
    <path className={accentClassName} d={KEYSTONE} fill="currentColor" />
  </svg>
);
