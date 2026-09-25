import { useSiteContent } from "@/hooks/useSiteContent";

const defaults = {
  headline: 'AI is changing the work. Your **judgment and experience** still lead it.',
  body: "Most AI training focuses on features instead of the work in front of you. We slow down, use plain language, and practice on useful tasks — with privacy checks, source verification, and human review at every step.",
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
      <div className="container mx-auto max-w-4xl text-center space-y-8">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          {renderHighlighted(c.headline)}
        </h2>
        <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto font-sans">
          {c.body}
        </p>

        <div className="grid md:grid-cols-3 gap-8 pt-8">
          {stats.map((item: any) => (
            <div key={item.label} className="space-y-2">
              <p className="text-4xl font-bold font-serif text-accent">{item.stat}</p>
              <p className="text-sm text-muted-foreground font-sans">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
