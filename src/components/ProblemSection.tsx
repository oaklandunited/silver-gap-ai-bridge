import { useSiteContent } from "@/hooks/useSiteContent";

const defaults = {
  headline: 'AI is changing the work. Your **judgment and experience** still lead it.',
  body: "Most AI training focuses on features instead of the work in front of you. We slow down, use plain language, and practice on real tasks with privacy checks, source verification, and human review at every step.",
  stats: [
    { stat: "Draft", label: "emails, reports, presentations, and first versions faster" },
    { stat: "Review", label: "documents and research while checking sources and details" },
    { stat: "Repeat", label: "useful workflows with clear human approval points" },
  ],
};

const renderHighlighted = (text: string) => {
  const parts = text.split(/\*\*(.*?)\*\*/g);
  return parts.map((part, i) =>
    i % 2 === 1 ? <span key={i} className="text-orange">{part}</span> : part
  );
};

const ProblemSection = () => {
  const c = useSiteContent("problem", defaults);
  const stats = Array.isArray(c.stats) ? c.stats : defaults.stats;

  return (
    <section className="section-padding bg-warm">
      <div className="container mx-auto max-w-5xl space-y-12">
        <div className="max-w-[62ch] space-y-5">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-tight">
          {renderHighlighted(c.headline)}
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed font-sans">
          {c.body}
          </p>
        </div>

        <div className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border border-t border-border pt-8">
          {stats.map((item: any) => (
            <div key={item.label} className="py-6 md:py-0 md:px-8 first:md:pl-0 last:md:pr-0 space-y-2">
              <p className="text-3xl font-bold font-serif text-accent">{item.stat}</p>
              <p className="text-base text-muted-foreground font-sans leading-relaxed">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
