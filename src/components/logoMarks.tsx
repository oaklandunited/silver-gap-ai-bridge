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

/** A split keystone. The copper shim stops short of the top and bottom edges. */
export const KeystoneMark = ({ accentClassName }: MarkProps) => (
  <svg viewBox="0 0 36 32" fill="none" aria-hidden="true" className={markClass}>
    <path fill="currentColor" d="M2 3.5H14.6V28.5H6.4L2 3.5Z" />
    <path fill="currentColor" d="M21.4 3.5H34L29.6 28.5H21.4V3.5Z" />
    <path className={accentClassName} fill="currentColor" d="M16.15 10.2H19.85V21.8H16.15V10.2Z" />
  </svg>
);
