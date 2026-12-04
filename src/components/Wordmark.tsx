import { useBranding } from "@/lib/branding";

/**
 * Geometric bridge emblem: two grounded pillars connected by an accent arc.
 */
const BridgeMark = ({ accentClassName }: { accentClassName: string }) => (
  <svg
    viewBox="0 0 28 24"
    fill="none"
    aria-hidden="true"
    className="h-[0.92em] w-auto shrink-0"
  >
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
 * The site name, with its accent word highlighted.
 * Reads the owner's branding settings, so it follows the owner area.
 */
export const Wordmark = ({
  className = "",
  accentClassName = "text-accent",
  showMark = false,
}: {
  className?: string;
  accentClassName?: string;
  showMark?: boolean;
}) => {
  const { siteName, accentWord } = useBranding();
  const index = accentWord ? siteName.indexOf(accentWord) : -1;

  const text =
    index === -1 ? (
      siteName
    ) : (
      <>
        {siteName.slice(0, index)}
        <span className={accentClassName}>{accentWord}</span>
        {siteName.slice(index + accentWord.length)}
      </>
    );

  if (!showMark) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap ${className}`}>
      <BridgeMark accentClassName={accentClassName} />
      <span>{text}</span>
    </span>
  );
};

export default Wordmark;
