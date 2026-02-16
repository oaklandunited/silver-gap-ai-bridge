import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";

const HeroSection = () => (
  <section className="relative min-h-[90vh] flex items-center overflow-hidden pt-16">
    {/* Background image */}
    <div className="absolute inset-0">
      <img src={heroImage} alt="Experienced professional using AI tools confidently" className="w-full h-full object-cover" loading="eager" />
      <div className="absolute inset-0 bg-gradient-to-r from-foreground/85 via-foreground/70 to-foreground/30" />
    </div>

    <div className="relative container mx-auto px-6 py-20 lg:py-28">
      <div className="max-w-2xl space-y-8">
        <p className="text-sm font-sans font-semibold uppercase tracking-widest text-accent">
          AI Training for Experienced Professionals
        </p>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] text-primary-foreground">
          Bridge the silver gap — turn experience into{" "}
          <span className="text-accent">leverage</span> with AI.
        </h1>
        <p className="text-lg md:text-xl text-primary-foreground/80 leading-relaxed max-w-xl font-sans">
          You have decades of expertise. We'll show you how AI amplifies it — step by step, jargon-free, and built around your real work.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Button variant="accent" size="lg" asChild>
            <a href="#services">
              Explore Training <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </Button>
          <Button variant="heroOutline" size="lg" asChild>
            <a href="#methodology">How It Works</a>
          </Button>
        </div>
        <p className="text-sm text-primary-foreground/60 font-sans">
          ✓ No technical background needed &nbsp; ✓ 100% satisfaction guarantee
        </p>
      </div>
    </div>
  </section>
);

export default HeroSection;
