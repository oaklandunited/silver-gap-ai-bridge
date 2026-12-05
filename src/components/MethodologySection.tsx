import { useSiteContent } from "@/hooks/useSiteContent";

const defaults = {
  tagline: "Our Approach",
  headline: "A practical method built around your judgment.",
  steps: [
    { title: "Choose", description: "Start with one useful, low-risk task and the AI tool your organization approves." },
    { title: "Practice", description: "Work step by step with real examples: clear instructions, useful context, and the right output format." },
    { title: "Verify", description: "Check facts, sources, calculations, tone, and sensitive details before anything is used or shared." },
    { title: "Repeat", description: "Turn what works into a documented process with clear points for human review and approval." },
  ],
};

const MethodologySection = () => {
  const c = useSiteContent("methodology", defaults);
  const steps = Array.isArray(c.steps) ? c.steps : defaults.steps;

  return (
    <section id="methodology" className="section-padding bg-slate-dark">
      <div className="container mx-auto max-w-5xl space-y-12">
        <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground max-w-[30ch] leading-tight">{c.headline}</h2>

        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-primary-foreground/15 pt-10">
          {steps.map((step: any, i: number) => {
            return (
              <li key={step.title} className="space-y-3">
                <p className="text-sm font-semibold text-orange-bright font-sans">Step {i + 1}</p>
                <h3 className="text-base font-bold text-primary-foreground font-serif">{step.title}</h3>
                <p className="text-base text-primary-foreground/80 font-sans leading-relaxed">{step.description}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default MethodologySection;
