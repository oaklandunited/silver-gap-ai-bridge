import { Quote } from "lucide-react";
import { useSiteContent } from "@/hooks/useSiteContent";

const defaults = {
  tagline: "Testimonials",
  headline: "Real results from real professionals.",
  items: [
    { quote: "I was terrified of AI. Gregg made it feel approachable and practical. Now I use it every single day — it's saved me hours each week.", name: "Margaret T.", role: "Senior Project Manager", age: "58" },
    { quote: "Our team went from 'AI will take our jobs' to 'how did we work without this?' The workshop was the best investment we made all year.", name: "David R.", role: "Director of Operations" },
    { quote: "The step-by-step approach made all the difference. I'm not just using AI — I'm now teaching my colleagues how to use it.", name: "Susan L.", role: "HR Director", age: "52" },
  ],
};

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
          {items.map((t: any) => (
            <div key={t.name} className="bg-card rounded-lg p-8 space-y-6 border border-border shadow-sm">
              <Quote className="h-8 w-8 text-accent opacity-60" />
              <p className="text-foreground leading-relaxed font-sans text-[0.95rem] italic">"{t.quote}"</p>
              <div>
                <p className="font-bold text-foreground font-serif">{t.name}</p>
                <p className="text-sm text-muted-foreground font-sans">
                  {t.role}{t.age ? `, ${t.age}` : ""}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
