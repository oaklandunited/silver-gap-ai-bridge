import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useSiteContent } from "@/hooks/useSiteContent";

const defaults = {
  tagline: "FAQ",
  headline: "Common questions, honest answers.",
  items: [
    // General
    { q: "I'm not technical — can I still learn this?", a: "Absolutely. Our training is specifically designed for people who don't consider themselves 'tech people.' You don't need any technical background — just the willingness to learn." },
    { q: "Will AI take my job?", a: "The real risk isn't AI replacing you — it's someone who knows how to use AI replacing you. Our training ensures you're the one with the advantage." },
    { q: "Is my data safe when using AI tools?", a: "Privacy is a core part of every training. We teach you exactly what's safe to share with AI and what isn't, so you can use these tools confidently and responsibly." },
    { q: "How is this different from watching YouTube tutorials?", a: "Our training is live, personalized, and paced for experienced professionals. We work with your actual tasks — not generic demos. Plus, you get direct support and accountability." },
    { q: "I tried ChatGPT and it gave me useless answers.", a: "That's the most common experience — and the reason we exist. The difference is knowing how to prompt effectively. Our 3-step Context-Task-Format formula transforms AI from frustrating to genuinely useful." },
    { q: "What if I'm not satisfied?", a: "We offer a full refund after session one. If our training isn't right for you, you pay nothing. No questions asked." },
    // Platform-specific
    { q: "What's the difference between ChatGPT, Copilot, and Gemini?", a: "ChatGPT (by OpenAI) excels at writing, brainstorming, and document analysis. Microsoft Copilot is built into Word, Excel, Outlook, and Teams — ideal if your office runs on Microsoft 365. Google Gemini integrates with Gmail, Docs, Sheets, and Slides — perfect for Google Workspace users. We help you pick the right tool for your workflow, or master all three." },
    { q: "Do I need to take all three platform courses?", a: "No. Each platform course is self-contained. We recommend starting with the platform your workplace already uses. Many students start with one and add others later as their confidence grows." },
    { q: "What does the ChatGPT Mastery course cover?", a: "You'll go from account setup to advanced workflows: prompt engineering with our Context-Task-Format framework, document analysis (PDFs, spreadsheets), image generation with DALL·E, building custom GPTs, and creating repeatable AI-powered processes for your daily work. Includes checklists, study guides, and a 10-question mastery quiz." },
    { q: "What will I learn in Microsoft Copilot for Work?", a: "Everything you need to use Copilot inside the Microsoft apps you already know: drafting and rewriting in Word, formula generation and data analysis in Excel, email summarization and smart replies in Outlook, and meeting summaries with action items in Teams. Includes step-by-step setup guides, detailed study materials, and a knowledge-check quiz." },
    { q: "What does the Google Gemini Essentials course include?", a: "We cover Gemini across the full Google Workspace suite: smart compose and email management in Gmail, document drafting in Docs, formula help and data insights in Sheets, and presentation creation in Slides. You'll learn to use Gemini as a research and brainstorming partner for everyday tasks. Includes checklists, guides, and a quiz." },
    { q: "How long does each course take to complete?", a: "Each platform course is designed to be completed in 4–6 hours of focused learning, spread over 1–2 weeks at your own pace. The checklists and study guides are yours to keep as ongoing reference materials." },
    { q: "Can my company enroll multiple employees?", a: "Absolutely. We offer team pricing and can customize the training to your industry and specific workflows. Contact us directly to discuss group enrollments and corporate training packages." },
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
