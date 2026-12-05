import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useSiteContent } from "@/hooks/useSiteContent";

const defaults = {
  tagline: "FAQ",
  headline: "Common questions, honest answers.",
  items: [
    { q: "I’m not technical. Can I still learn this?", a: "Yes. We start with familiar work, explain each step in plain language, and give you time to practice. You do not need coding or technical experience." },
    { q: "Is AI going to replace my professional judgment?", a: "AI can speed up drafts, summaries, comparisons, and other routine work. It cannot take responsibility for accuracy, context, relationships, or decisions. We teach you to use AI as an assistant while you remain the reviewer and decision-maker." },
    { q: "What information is safe to share with an AI tool?", a: "Our Golden Rule is simple: do not enter anything you would not send to an outside party unless your organization has approved that tool for the information. We practice removing sensitive details, checking account privacy settings, reviewing app connector permissions, and following workplace policy." },
    { q: "Can AI research a topic or review a document for me?", a: "Yes. Today's Deep Research agents, citation-backed answer engines like Perplexity, and source-grounded collections like NotebookLM can synthesize dozens of sources or long PDFs in minutes. Because AI can still misread context or cite outdated pages, we teach you to open primary sources and verify key facts, dates, quotes, and calculations yourself." },
    { q: "What are AI agents, and do I need them?", a: "Modern AI agents—such as OpenAI's Operator and Scheduled Tasks, Anthropic's Claude Cowork, Perplexity's Comet assistant, and Microsoft 365 Copilot agents—can work across approved files, browsers, and connected apps over multiple steps instead of answering one prompt at a time. They are great for gathering research or preparing drafts, while anything consequential (sending emails, updating records, or spending money) should pause for your explicit review and approval." },
    { q: "Which course should I choose: ChatGPT (OpenAI), Claude, Perplexity, Microsoft 365 Copilot, Google Gemini, or Apple Intelligence?", a: "Choose the platform that fits your workplace and daily devices. OpenAI's ChatGPT pairs Projects and Canvas with Deep Research, Custom GPTs, Scheduled Tasks, and Operator; Anthropic's Claude shines at natural writing, interactive Artifacts, Coordinator Projects, and Claude Cowork; Perplexity delivers citation-backed Deep Research, Spaces, Labs deliverables, and the Comet AI browser; Microsoft 365 Copilot brings @mention agents, Pages, Analyst, and Researcher directly inside Word, Excel, Outlook, and Teams; Google Gemini connects Gmail, Docs, Sheets, and Meet with Canvas, Gems, Deep Research, and NotebookLM; and Apple Intelligence brings private, on-device Writing Tools, Mail summaries, and Private Cloud Compute directly into Mac, iPhone, and iPad. Our core habits transfer smoothly across all of them." },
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
        <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-tight">{c.headline}</h2>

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
