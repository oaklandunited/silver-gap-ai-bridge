import { BridgeMark, KeystoneMark, MonogramMark } from "@/components/logoMarks";
import { useLogoChoice, type LogoMark } from "@/lib/logoChoice";

const options: { id: LogoMark; label: string; note: string }[] = [
  { id: "measured", label: "Measured gap", note: "Wordmark. The silver line stops where Gap begins." },
  { id: "monogram", label: "SG monogram", note: "Initials for the favicon and social avatar." },
  { id: "keystone", label: "Keystone", note: "The brand mark: an arch locked by an orange keystone." },
  { id: "bridge", label: "Previous bridge", note: "The mark used before the Keystone." },
];

const preview = {
  measured: null,
  monogram: MonogramMark,
  keystone: KeystoneMark,
  bridge: BridgeMark,
} as const;

/** Local-only control. Production uses the Keystone and hides this dock. */
export function LogoReviewDock() {
  const { mark, setMark } = useLogoChoice();
  if (!import.meta.env.DEV) return null;

  return (
    <div className="fixed bottom-24 left-1/2 z-[80] w-[min(42rem,calc(100%-1.5rem))] -translate-x-1/2 print:hidden">
      <div className="rounded-2xl border border-border bg-background/95 p-3 shadow-lg backdrop-blur-md">
        <p className="px-1 pb-2 font-sans text-xs font-medium text-muted-foreground">
          Logo directions. Click one to see it in the header, hero, and footer.
        </p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {options.map((option) => {
            const selected = mark === option.id;
            const Preview = preview[option.id];
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={selected}
                title={option.note}
                onClick={() => setMark(option.id)}
                className={`flex min-h-16 flex-col items-start justify-center gap-1 rounded-xl border px-3 py-2 text-left transition-colors ${
                  selected
                    ? "border-orange bg-orange-light text-foreground"
                    : "border-border bg-background text-muted-foreground hover:text-foreground"
                }`}
              >
                {Preview ? (
                  <span className="text-xl leading-none text-foreground">
                    <Preview accentClassName="text-orange" />
                  </span>
                ) : (
                  <span aria-hidden="true" className="mt-1 block h-[3px] w-10 rounded-full bg-silver" />
                )}
                <span className="font-sans text-sm font-semibold leading-tight">{option.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
