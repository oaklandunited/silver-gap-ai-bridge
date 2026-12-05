import { useSiteContent } from "@/hooks/useSiteContent";

const defaults = {
  tagline: "What You’ll Practice",
  headline: "Modern AI skills for today’s connected workplace.",
  items: [
    { title: "Workspaces, Canvas & Artifacts", description: "Move beyond one-off chats using isolated Projects, Perplexity Spaces, source-grounded Notebooks, and side-by-side editing in Canvas and Artifacts." },
    { title: "Deep Research & citation audits", description: "Run multi-step research reports across OpenAI, Claude, Perplexity, Copilot, and Gemini—then check primary sources, dates, and calculations by hand." },
    { title: "App connectors & supervised agents", description: "Connect approved work tools safely, delegate multi-step tasks with Operator, Cowork, or Copilot agents, and keep human approval on every consequential step." },
  ],
};

/** Skill outcomes section (CMS key remains `testimonials` for existing content). */
const TestimonialsSection = () => {
  const c = useSiteContent("testimonials", defaults);
  const items = Array.isArray(c.items) ? c.items : defaults.items;
  const headline = String(c.headline ?? "").trim() || defaults.headline;

  return (
    <section id="skills" className="section-padding bg-warm" aria-labelledby="skills-heading">
      <div className="container mx-auto max-w-5xl space-y-10">
        <h2 id="skills-heading" className="text-3xl md:text-4xl font-bold text-foreground max-w-[30ch] leading-tight">
          {headline}
        </h2>

        <div className="divide-y divide-border border-t border-b border-border">
          {items.map((item: { title?: string; name?: string; description?: string; quote?: string }) => {
            const title = item.title || item.name;
            const description = item.description || item.quote;
            if (!title) return null;
            return (
              <div key={title} className="grid md:grid-cols-12 gap-4 py-8 items-baseline">
                <h3 className="md:col-span-4 font-bold text-base text-foreground font-serif">{title}</h3>
                <p className="md:col-span-8 text-base text-muted-foreground leading-relaxed font-sans max-w-[60ch]">{description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
