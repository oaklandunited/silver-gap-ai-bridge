import { useBranding } from "@/lib/branding";

/**
 * The site name, with its accent word highlighted.
 * Reads the owner's branding settings, so it follows the owner area.
 */
export const Wordmark = ({
  className = "",
  accentClassName = "text-accent",
}: {
  className?: string;
  accentClassName?: string;
}) => {
  const { siteName, accentWord } = useBranding();
  const index = accentWord ? siteName.indexOf(accentWord) : -1;

  if (index === -1) {
    return <span className={className}>{siteName}</span>;
  }

  return (
    <span className={className}>
      {siteName.slice(0, index)}
      <span className={accentClassName}>{accentWord}</span>
      {siteName.slice(index + accentWord.length)}
    </span>
  );
};

export default Wordmark;
