import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";
import { useSiteContent } from "@/hooks/useSiteContent";
import { useSiteSettings } from "@/lib/siteSettings";
import { imageryDefaults, type Imagery } from "@/lib/imagery";

const defaults = {
  tagline: "Practical AI Training for Experienced Professionals",
  headline: "Put your experience to work with",
  highlight: "practical AI",
  subheadline: "Master today's AI workspaces, deep research tools, and supervised agents—privacy-first training built for experienced professionals.",
  cta_primary: "Explore training",
  cta_secondary: "How It Works",
  trust_badges: ["No technical background needed", "Privacy and verification built in"],
};

const HeroSection = () => {
  const c = useSiteContent("hero", defaults);
  const imagery = useSiteSettings<Imagery>("imagery", imageryDefaults);
  const heroSrc = imagery.hero_image_url?.trim() || heroImage;
  const heroAlt = imagery.hero_alt?.trim() || imageryDefaults.hero_alt;

  return (
    <section className="relative min-h-[100dvh] flex items-end overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroSrc} alt={heroAlt} className="w-full h-full object-cover" loading="eager" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/55 to-foreground/25" />
      </div>

      <div className="relative container mx-auto px-6 pt-32 pb-16 md:pb-24">
        <div className="max-w-4xl space-y-6">
          <h1 className="text-[clamp(2.75rem,6.5vw,5.5rem)] font-bold leading-[0.98] tracking-[-0.03em] text-primary-foreground">
            {c.headline}{" "}
            <span className="text-accent">{c.highlight}</span>.
          </h1>
          <p className="text-base md:text-lg text-primary-foreground/85 leading-relaxed max-w-[54ch] font-sans">
            {c.subheadline}
          </p>
          <div className="pt-2">
            <Button variant="accent" size="lg" asChild>
              <a href="#services">
                {c.cta_primary} <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
