import { useBranding } from "@/lib/branding";
import { useLogoChoice, type LogoMark } from "@/lib/logoChoice";
import { BridgeMark, KeystoneMark, MonogramMark } from "@/components/logoMarks";

function splitAccent(siteName: string, accentWord: string) {
  const index = accentWord ? siteName.indexOf(accentWord) : -1;
  if (index === -1) return { before: siteName, accent: "", after: "" };
  return {
    before: siteName.slice(0, index),
    accent: siteName.slice(index, index + accentWord.length),
    after: siteName.slice(index + accentWord.length),
  };
}

function NameText({
  siteName,
  accentWord,
  accentClassName,
}: {
  siteName: string;
  accentWord: string;
  accentClassName: string;
}) {
  const { before, accent, after } = splitAccent(siteName, accentWord);
  if (!accent) return <>{siteName}</>;
  return (
    <>
      {before}
      <span className={accentClassName}>{accent}</span>
      {after}
    </>
  );
}

/**
 * Wordmark whose silver rule covers "The Silver" and stops where the copper
 * word begins. The unfinished line is the gap.
 */
function MeasuredName({
  siteName,
  accentWord,
  accentClassName,
}: {
  siteName: string;
  accentWord: string;
  accentClassName: string;
}) {
  const { before, accent, after } = splitAccent(siteName, accentWord);
  if (!accent) return <>{siteName}</>;

  return (
    <span className="inline-flex items-baseline leading-none">
      <span className="relative">
        <span
          aria-hidden="true"
          className="absolute bottom-full left-0 mb-[0.18em] h-[0.06em] w-full rounded-full bg-silver"
        />
        {before.trim()}
      </span>
      <span aria-hidden="true" className="inline-block w-[0.32em]" />
      <span className={`${accentClassName} tracking-[0.08em] -mr-[0.08em]`}>{accent}</span>
      {after}
    </span>
  );
}

const marks = {
  bridge: BridgeMark,
  monogram: MonogramMark,
  keystone: KeystoneMark,
} as const;

/**
 * The site name, with its accent word highlighted.
 * In local review, the header mark follows the logo switcher.
 */
export const Wordmark = ({
  className = "",
  accentClassName = "text-accent",
  showMark = false,
  mark,
}: {
  className?: string;
  accentClassName?: string;
  showMark?: boolean;
  mark?: LogoMark;
}) => {
  const { siteName, accentWord } = useBranding();
  const { mark: chosen } = useLogoChoice();
  const active = mark ?? chosen;
  const name = (
    <NameText siteName={siteName} accentWord={accentWord} accentClassName={accentClassName} />
  );

  if (!showMark) {
    return <span className={className}>{name}</span>;
  }

  if (active === "measured") {
    return (
      <span className={`inline-flex items-center whitespace-nowrap ${className}`}>
        <MeasuredName siteName={siteName} accentWord={accentWord} accentClassName={accentClassName} />
      </span>
    );
  }

  const Mark = marks[active];
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap ${className}`}>
      <Mark accentClassName={accentClassName} />
      <span>{name}</span>
    </span>
  );
};

export default Wordmark;
