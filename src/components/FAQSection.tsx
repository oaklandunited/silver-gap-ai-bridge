import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useSiteContent } from "@/hooks/useSiteContent";

const defaults = {
  tagline: "FAQ",
  headline: "Common questions, honest answers.",
  items: [
    { q: "I’m not technical. Can I still learn this?", a: "Yes. We start with familiar work, explain each step in plain language, and give you time to practice. You do not need coding or technical experience." },
    { q: "Is AI going to replace my professional judgment?", a: "AI can speed up drafts, summaries, comparisons, and other routine work. It cannot take responsibility for accuracy, context, relationships, or decisions. We teach you to use AI as an assistant while you remain the reviewer and decision-maker." },
    { q: "What information is safe to share with an AI tool?", a: "Our Golden Rule is simple: do not enter anything you would not send to an outside party unless your organization has approved that tool for the information. We practice removing names and sensitive details, checking account settings, and following workplace policy." },
    { q: "Can AI research a topic or review a document for me?", a: "Yes, and these are useful starting points. AI can summarize, compare, and organize information quickly, but it can also miss context or invent details. Ask for sources, then verify important facts, quotations, calculations, and citations yourself." },
    { q: "What are AI agents, and do I need them?", a: "An AI agent can carry out several connected steps instead of answering one question. That can help with repeatable work, but consequential actions should pause for your review and approval. We begin with simpler tasks and add automation only when it is useful and safe." },
    { q: "Which course should I choose: ChatGPT, Microsoft Copilot, or Google Gemini?", a: "Choose the platform that fits your workplace. ChatGPT is a flexible general assistant; Microsoft Copilot works alongside Microsoft 365; and Gemini works alongside Google Workspace. We focus on durable skills that transfer between them." },
    { q: "Why not just watch online tutorials?", a: "Tutorials show features. Our live training applies those features to your actual work, gives you guided practice, and helps you decide what to check, what not to share, and where human approval belongs." },
    { q: "I tried AI and the answer was not useful. What changes?", a: "Clear context, a specific task, and a requested format usually improve the first draft. We also teach you to refine the answer, provide better source material, and recognize when the tool is not appropriate for the job." },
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
