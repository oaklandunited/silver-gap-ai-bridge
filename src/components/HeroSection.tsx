import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";
import { useSiteContent } from "@/hooks/useSiteContent";
import { useSiteSettings } from "@/lib/siteSettings";
import { imageryDefaults, type Imagery } from "@/lib/imagery";
import { Wordmark } from "@/components/Wordmark";
import { useBranding } from "@/lib/branding";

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
  const { tagline: brandingTagline } = useBranding();
  const heroSrc = imagery.hero_image_url?.trim() || heroImage;
  const heroAlt = imagery.hero_alt?.trim() || imageryDefaults.hero_alt;
  const tagline = String(c.tagline ?? "").trim() || brandingTagline;
  const trustBadges = Array.isArray(c.trust_badges)
    ? c.trust_badges.map((b: unknown) => String(b ?? "").trim()).filter(Boolean)
    : defaults.trust_badges;

  return (
    <section className="relative min-h-[100dvh] flex items-end overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroSrc} alt={heroAlt} className="w-full h-full object-cover" loading="eager" />
        <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-foreground/70 via-foreground/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/55 to-foreground/20" />
      </div>

      <div className="relative container mx-auto px-6 pt-32 pb-16 md:pb-24">
        <div className="max-w-4xl space-y-5 md:space-y-6">
          <div className="space-y-3">
            <h1 className="text-primary-foreground">
              <Wordmark
                showMark
                className="font-serif text-[clamp(2.5rem,7vw,4.75rem)] font-bold tracking-[-0.03em] leading-[0.98]"
                accentClassName="text-orange-bright"
              />
            </h1>
            <p className="text-base md:text-lg text-primary-foreground/85 font-sans max-w-[42ch]">
              {tagline}
            </p>
          </div>

          <p className="text-[clamp(1.35rem,3.2vw,2rem)] font-serif font-bold leading-snug tracking-[-0.02em] text-primary-foreground/95 max-w-[28ch]">
            {c.headline}{" "}
            <span className="text-orange-bright">{c.highlight}</span>.
          </p>

          <p className="text-base md:text-lg text-primary-foreground/90 leading-relaxed max-w-[54ch] font-sans">
            {c.subheadline}
          </p>

          <div className="pt-1 flex flex-col sm:flex-row sm:items-center gap-4">
            <Button variant="accent" size="lg" asChild>
              <Link to="/#services">
                {c.cta_primary} <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            {trustBadges.length > 0 && (
              <p className="text-sm text-primary-foreground/75 font-sans sm:border-l sm:border-primary-foreground/25 sm:pl-6 max-w-[40ch]">
                {trustBadges.join(" · ")}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
