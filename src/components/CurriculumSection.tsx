import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { trainingCourses } from "@/data/trainingCourses";
import { Button } from "@/components/ui/button";

const CurriculumSection = () => (
  <section id="curriculum" className="section-padding bg-warm">
    <div className="container mx-auto max-w-5xl space-y-10">
      <div className="space-y-3">
        <h2 className="text-3xl md:text-4xl font-bold max-w-[30ch] leading-tight">Curriculum: one course for each major platform.</h2>
        <p className="text-muted-foreground max-w-[68ch]">Current, hands-on courses covering OpenAI (ChatGPT), Anthropic (Claude), Perplexity, Microsoft 365 Copilot, Google Gemini, and Apple Intelligence—from foundational prompting to Deep Research, workspaces, and supervised agents.</p>
      </div>
      <div className="border-b border-border pb-8 space-y-4">
        <h3 className="text-2xl font-bold">Find your starting point.</h3>
        <p className="text-muted-foreground">Check your practical AI skills, or build a clear prompt. Both are free—no sign-in required.</p>
        <div className="flex flex-wrap gap-3">
          <Button variant="accent" asChild className="text-base h-auto min-h-12 whitespace-normal"><Link to="/ai-skills-check">Take the AI Skills Check<ArrowRight aria-hidden="true" /></Link></Button>
          <Button variant="outline" asChild className="text-base h-auto min-h-12 whitespace-normal"><Link to="/prompt-builder">Open Prompt Builder<ArrowRight aria-hidden="true" /></Link></Button>
        </div>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {trainingCourses.map((c) => (
          <Link key={c.slug} to={`/training/${c.slug}`} className="group rounded-lg border border-border bg-card p-6 flex flex-col gap-3 hover:border-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <span className="text-xs font-semibold uppercase tracking-wider text-accent">{c.provider}</span>
            <h3 className="text-xl font-bold">{c.name}</h3>
            <p className="text-muted-foreground flex-1">{c.summary}</p>
            <p className="text-sm text-muted-foreground">{c.lessons.length} lessons · videos, slides & lesson plans</p>
            <span className="inline-flex items-center font-semibold text-accent">View training <ArrowRight className="h-4 w-4 ml-1 transition-transform group-hover:translate-x-1" /></span>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

export default CurriculumSection;
