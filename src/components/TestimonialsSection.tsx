import { FileCheck2, ShieldCheck, Workflow } from "lucide-react";
import { useSiteContent } from "@/hooks/useSiteContent";

const defaults = {
  tagline: "What You’ll Practice",
  headline: "Useful skills for today’s AI-assisted workplace.",
  items: [
    { title: "Draft and analyze", description: "Create first drafts, summarize long documents, compare information, and turn notes into clear next steps." },
    { title: "Check and protect", description: "Verify claims and sources, remove sensitive details, and follow your organization’s AI policy." },
    { title: "Build repeatable workflows", description: "Create reliable instructions for recurring tasks while keeping a person responsible for review and approval." },
  ],
};

const icons = [FileCheck2, ShieldCheck, Workflow];

const TestimonialsSection = () => {
  const c = useSiteContent("testimonials", defaults);
  const items = Array.isArray(c.items) ? c.items : defaults.items;

  return (
    <section id="testimonials" className="section-padding bg-warm">
      <div className="container mx-auto max-w-5xl space-y-12">
        <div className="text-center space-y-4">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent font-sans">{c.tagline}</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">{c.headline}</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {items.map((item: any, i: number) => {
            const Icon = icons[i] || FileCheck2;
            const title = item.title || item.name;
            const description = item.description || item.quote;
            return (
              <div key={title} className="bg-card rounded-lg p-8 space-y-5 border border-border shadow-sm">
                <Icon className="h-8 w-8 text-accent" />
                <h3 className="font-bold text-xl text-foreground font-serif">{title}</h3>
                <p className="text-muted-foreground leading-relaxed font-sans">{description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
