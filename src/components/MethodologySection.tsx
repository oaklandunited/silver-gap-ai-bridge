import { ClipboardCheck, GraduationCap, Briefcase, BarChart3 } from "lucide-react";
import { useSiteContent } from "@/hooks/useSiteContent";

const icons = [ClipboardCheck, GraduationCap, Briefcase, BarChart3];

const defaults = {
  tagline: "Our Approach",
  headline: "A proven method — built for experienced professionals.",
  steps: [
    { title: "Assess", description: "We understand your current skills, concerns, and where AI can make the biggest impact in your specific work." },
    { title: "Train", description: "Hands-on, step-by-step learning designed for how you learn best. Real tools, real tasks — no jargon." },
    { title: "Apply", description: "Practice with your own work. Build AI into your daily workflows with guided support." },
    { title: "Measure", description: "Track time saved, quality gained, and confidence built. Quantify the ROI." },
  ],
};

const MethodologySection = () => {
  const c = useSiteContent("methodology", defaults);
  const steps = Array.isArray(c.steps) ? c.steps : defaults.steps;

  return (
    <section id="methodology" className="section-padding bg-slate-dark">
      <div className="container mx-auto max-w-5xl space-y-12">
        <div className="text-center space-y-4">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent font-sans">{c.tagline}</p>
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground">{c.headline}</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step: any, i: number) => {
            const Icon = icons[i] || icons[0];
            return (
              <div key={step.title} className="text-center space-y-4">
                <div className="mx-auto flex items-center justify-center w-16 h-16 rounded-full bg-accent text-accent-foreground text-xl font-bold">
                  <Icon className="h-7 w-7" />
                </div>
                <p className="text-xs font-bold uppercase tracking-widest text-accent font-sans">Step {i + 1}</p>
                <h3 className="text-xl font-bold text-primary-foreground font-serif">{step.title}</h3>
                <p className="text-sm text-primary-foreground/70 font-sans leading-relaxed">{step.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MethodologySection;
