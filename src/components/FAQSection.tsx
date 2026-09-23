import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useSiteContent } from "@/hooks/useSiteContent";

const defaults = {
  tagline: "FAQ",
  headline: "Common questions, honest answers.",
  items: [
    { q: "I'm not technical — can I still learn this?", a: "Absolutely. Our training is specifically designed for people who don't consider themselves 'tech people.' You don't need any technical background — just the willingness to learn." },
    { q: "Will AI take my job?", a: "The real risk isn't AI replacing you — it's someone who knows how to use AI replacing you. Our training ensures you're the one with the advantage." },
    { q: "Is my data safe when using AI tools?", a: "Privacy is a core part of every training. We teach you exactly what's safe to share with AI and what isn't, so you can use these tools confidently and responsibly." },
    { q: "How is this different from watching YouTube tutorials?", a: "Our training is live, personalized, and paced for experienced professionals. We work with your actual tasks — not generic demos. Plus, you get direct support and accountability." },
    { q: "I tried ChatGPT and it gave me useless answers.", a: "That's the most common experience — and the reason we exist. The difference is knowing how to prompt effectively. Our 3-step formula transforms AI from frustrating to genuinely useful." },
    { q: "What if I'm not satisfied?", a: "We offer a full refund after session one. If our training isn't right for you, you pay nothing. No questions asked." },
  ],
};

const FAQSection = () => {
  const c = useSiteContent("faq", defaults);
  const items = Array.isArray(c.items) ? c.items : defaults.items;

  return (
    <section id="faq" className="section-padding">
      <div className="container mx-auto max-w-3xl space-y-12">
        <div className="text-center space-y-4">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent font-sans">{c.tagline}</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">{c.headline}</h2>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-3">
          {items.map((faq: any, i: number) => (
            <AccordionItem key={i} value={`faq-${i}`} className="border border-border rounded-lg px-6 bg-card">
              <AccordionTrigger className="text-left text-base font-semibold font-sans text-foreground hover:no-underline">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground font-sans leading-relaxed text-[0.95rem] pb-4">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQSection;
