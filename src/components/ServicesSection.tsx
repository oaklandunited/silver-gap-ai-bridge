import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSiteContent } from "@/hooks/useSiteContent";
import { useBranding } from "@/lib/branding";

const defaultIndividual = [
  { name: "AI Work Starter", price: "$197", description: "A 90-minute private session focused on one real task. Build 3 to 5 reusable workflows, learn what to verify, and leave with a recording, notes, and one week of follow-up.", icon: "User" },
  { name: "4-Week Small Group Cohort", price: "$497", description: "Four weekly live sessions for up to eight participants. Practice drafting, document review, research, and repeatable workflows using your real work.", icon: "Users", featured: true },
  { name: "Custom Coaching", price: "Custom", description: "Individual support for your tools, responsibilities, and pace, including privacy decisions, source checking, and supervised task automation.", icon: "User" },
];

const defaultCompany = [
  { name: "Team Workshop", price: "$2,497", description: "A half-day workshop for up to 20 people, tailored to approved tools and team workflows. Includes privacy guidance and a 30-day follow-up.", icon: "Building2" },
  { name: "Workflow Design", price: "Custom", description: "Identify useful, repeatable tasks; define where people review and approve; then document and teach a safe working process.", icon: "Building2" },
  { name: "AI Enablement Program", price: "Custom", description: "Role-specific training, internal champions, practical usage guidelines, and 90 days of support for responsible adoption.", icon: "Building2", featured: true },
];

const defaults = {
  tagline: "Services",
  headline: "Training built around the work you already do.",
  subheadline: "Learn what to ask, what to check, what not to share, and when your judgment must take over.",
  individual_services: defaultIndividual,
  company_services: defaultCompany,
};

const ServiceCard = ({ name, price, description, featured }: any) => {
  const handleSelect = () => {
    window.dispatchEvent(new CustomEvent("sg:select-service", { detail: name }));
  };

  return (
    <div
      className={`rounded-lg p-8 flex flex-col gap-4 transition-[border-color,box-shadow] duration-200 ease-out border ${
        featured ? "border-accent bg-card shadow-md" : "border-border bg-card hover:border-foreground/25"
      }`}
    >
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="text-base font-bold font-serif text-card-foreground">{name}</h3>
        <p className="text-base font-bold font-sans tabular-nums text-accent shrink-0">{price}</p>
      </div>
      <p className="text-base text-muted-foreground font-sans leading-relaxed flex-1">{description}</p>
      <div className="pt-2">
        <Link
          to="/#contact"
          onClick={handleSelect}
          className="inline-flex items-center text-sm font-semibold text-accent hover:underline underline-offset-4 group"
        >
          Ask about this option
          <ArrowRight className="ml-1.5 h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
};

const ServicesSection = () => {
  const c = useSiteContent("services", defaults);
  const { email, phone, phoneHref } = useBranding();
  const [audience, setAudience] = useState<"individual" | "company">("individual");
  const individual = Array.isArray(c.individual_services) ? c.individual_services : defaultIndividual;
  const company = Array.isArray(c.company_services) ? c.company_services : defaultCompany;
  const activeList = audience === "individual" ? individual : company;

  return (
    <section id="services" className="section-padding">
      <div className="container mx-auto max-w-6xl space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-[58ch] space-y-3">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-tight">{c.headline}</h2>
            <p className="text-base text-muted-foreground font-sans leading-relaxed">{c.subheadline}</p>
          </div>

          <div
            role="tablist"
            aria-label="Training audience"
            className="inline-flex rounded-lg bg-secondary p-1 self-start md:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={audience === "individual"}
              onClick={() => setAudience("individual")}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-[background-color,color] duration-150 ${
                audience === "individual"
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              For individuals
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={audience === "company"}
              onClick={() => setAudience("company")}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-[background-color,color] duration-150 ${
                audience === "company"
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              For companies
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {activeList.map((s: any) => <ServiceCard key={s.name} {...s} />)}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-border pt-8">
          <div className="space-y-1">
            <p className="text-base font-semibold text-foreground">Questions about fit, pricing, or team training?</p>
            <p className="text-sm text-muted-foreground font-sans">
              Email{" "}
              <a href={`mailto:${email}`} className="text-foreground underline underline-offset-4 hover:text-accent transition-colors">
                {email}
              </a>{" "}
              or call{" "}
              <a href={phoneHref} className="text-foreground underline underline-offset-4 hover:text-accent transition-colors">
                {phone}
              </a>
              .
            </p>
          </div>
          <Button variant="accent" size="lg" asChild>
            <Link to="/#contact">Book a consultation <ArrowRight className="ml-2 h-5 w-5" /></Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
