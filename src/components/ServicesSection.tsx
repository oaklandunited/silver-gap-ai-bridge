import { User, Users, Building2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSiteContent } from "@/hooks/useSiteContent";

const iconMap: Record<string, React.ElementType> = { User, Users, Building2 };

const defaultIndividual = [
  { name: "AI Work Starter", price: "$197", description: "90-minute 1:1 private session tailored to your role and industry. Includes 3–5 custom AI workflows, recording, notes, and 1 week follow-up.", icon: "User" },
  { name: "4-Week Small Group Cohort", price: "$497", description: "4 weekly live sessions, max 8 participants. Hands-on exercises with your real work, peer community, certificate, and lifetime access to materials.", icon: "Users", featured: true },
  { name: "Custom Coaching", price: "Custom", description: "Flexible schedule, tailored curriculum, ongoing 1:1 support, and progress tracking designed around your goals.", icon: "User" },
];

const defaultCompany = [
  { name: "Team Workshop", price: "$2,497", description: "Half-day interactive workshop for up to 20 participants. Customized to your team's workflows with AI policy overview and 30-day follow-up.", icon: "Building2" },
  { name: "Workflow Design", price: "Custom", description: "Process audit, AI opportunity mapping, custom workflow design, team training, documentation, and quarterly optimization.", icon: "Building2" },
  { name: "AI Enablement Program", price: "Custom", description: "Executive alignment, department-specific tracks, internal champion program, AI policy development, and 90-day dedicated support.", icon: "Building2", featured: true },
];

const defaults = {
  tagline: "Services",
  headline: "Training designed for how you actually learn.",
  subheadline: "No jargon. No condescension. Just practical AI skills built around your real work.",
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

        <div className="text-center">
          <Button variant="accent" size="lg" asChild>
            <a href="#contact">Book a Free Consultation <ArrowRight className="ml-2 h-5 w-5" /></a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
