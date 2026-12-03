import { User, Users, Building2, ArrowRight, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSiteContent } from "@/hooks/useSiteContent";

const iconMap: Record<string, React.ElementType> = { User, Users, Building2 };

const defaultIndividual = [
  { name: "AI Work Starter", price: "$197", description: "A 90-minute private session focused on one real task. Build 3–5 reusable workflows, learn what to verify, and leave with a recording, notes, and one week of follow-up.", icon: "User" },
  { name: "4-Week Small Group Cohort", price: "$497", description: "Four weekly live sessions for up to eight participants. Practice drafting, document review, research, and repeatable workflows using your real work.", icon: "Users", featured: true },
  { name: "Custom Coaching", price: "Custom", description: "Individual support for your tools, responsibilities, and pace — including privacy decisions, source checking, and supervised task automation.", icon: "User" },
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

const ServiceCard = ({ name, price, description, icon, featured }: any) => {
  const Icon = iconMap[icon] || User;
  return (
    <div className={`rounded-lg p-8 space-y-4 transition-all border ${featured ? "border-accent bg-card shadow-lg scale-[1.02]" : "border-border bg-card hover:shadow-md"}`}>
      <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg ${featured ? "bg-accent text-accent-foreground" : "bg-secondary text-secondary-foreground"}`}>
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="text-xl font-bold font-serif text-card-foreground">{name}</h3>
      <p className="text-2xl font-bold font-serif text-accent">{price}</p>
      <p className="text-muted-foreground font-sans leading-relaxed text-[0.95rem]">{description}</p>
    </div>
  );
};

const ServicesSection = () => {
  const c = useSiteContent("services", defaults);
  const individual = Array.isArray(c.individual_services) ? c.individual_services : defaultIndividual;
  const company = Array.isArray(c.company_services) ? c.company_services : defaultCompany;

  return (
    <section id="services" className="section-padding">
      <div className="container mx-auto max-w-6xl space-y-16">
        <div className="text-center space-y-4">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent font-sans">{c.tagline}</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">{c.headline}</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-sans">{c.subheadline}</p>
        </div>

        <div className="space-y-6">
          <h3 className="text-xl font-bold text-foreground font-serif">For Individuals</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {individual.map((s: any) => <ServiceCard key={s.name} {...s} />)}
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-xl font-bold text-foreground font-serif">For Companies</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {company.map((s: any) => <ServiceCard key={s.name} {...s} />)}
          </div>
        </div>

        <div className="text-center space-y-4">
          <p className="text-lg font-semibold text-foreground">Questions about fit, pricing, or team training?</p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Button variant="accent" size="lg" asChild>
              <a href="mailto:info@thesilvergap.com"><Mail className="mr-2 h-5 w-5" /> Email Us</a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="tel:+15619165554"><Phone className="mr-2 h-5 w-5" /> (561) 916-5554</a>
            </Button>
            <Button variant="ghost" size="lg" asChild>
              <a href="#contact">Send a Message <ArrowRight className="ml-2 h-5 w-5" /></a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
