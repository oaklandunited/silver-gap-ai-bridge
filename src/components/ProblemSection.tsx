import { useSiteContent } from "@/hooks/useSiteContent";

const defaults = {
  headline: 'The people with the **most to gain** from AI are the **least supported** in learning it.',
  body: "Most AI training moves too fast, uses too much jargon, and assumes you grew up with technology. But decades of professional judgment, relationships, and domain knowledge are exactly what make AI most powerful — when you know how to use it.",
  stats: [
    { stat: "72%", label: "of professionals 45+ feel anxious about AI at work" },
    { stat: "3×", label: "productivity gains when AI is paired with deep expertise" },
    { stat: "89%", label: "of our graduates use AI daily within 30 days" },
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
