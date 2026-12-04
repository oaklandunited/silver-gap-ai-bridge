import { Wordmark } from "@/components/Wordmark";

/** Calm branded loading state for portal / auth-gated pages. */
export const PageLoading = ({ label = "Loading…" }: { label?: string }) => (
  <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-background px-6">
    <Wordmark
      showMark
      className="font-serif text-2xl font-bold tracking-[-0.03em] text-foreground"
      accentClassName="text-orange"
    />
    <div className="w-full max-w-xs space-y-3" role="status" aria-live="polite">
      <div className="h-2 rounded-full bg-muted overflow-hidden">
        <div className="h-full w-1/3 rounded-full bg-accent/70 animate-pulse" />
      </div>
      <p className="text-center text-sm text-muted-foreground font-sans">{label}</p>
    </div>
  </div>
);

export default PageLoading;
