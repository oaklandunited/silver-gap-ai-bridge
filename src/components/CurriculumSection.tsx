import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { trainingCourses } from "@/data/trainingCourses";
import { Button } from "@/components/ui/button";

const CurriculumSection = () => (
  <section id="curriculum" className="section-padding bg-warm">
    <div className="container mx-auto max-w-6xl grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
      <div className="lg:col-span-5 space-y-6">
        <h2 className="text-3xl md:text-4xl font-bold leading-tight">
          Curriculum: one course for each major platform.
        </h2>
        <p className="text-base text-muted-foreground font-sans leading-relaxed">
          Start with the tool your workplace uses, or try our free self-guided check and prompt builder first.
        </p>

        <div className="rounded-lg border border-border bg-card p-6 space-y-4">
          <h3 className="text-xl font-bold">Find your starting point.</h3>
          <p className="text-base text-muted-foreground font-sans leading-relaxed">
            Check your practical AI skills, or build a clear prompt. Both are free—no sign-in required.
          </p>
          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 pt-1">
            <Button variant="accent" asChild className="text-base h-auto min-h-12 whitespace-normal justify-between">
              <Link to="/ai-skills-check">
                Take the AI Skills Check
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button variant="outline" asChild className="text-base h-auto min-h-12 whitespace-normal justify-between">
              <Link to="/prompt-builder">
                Open Prompt Builder
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="lg:col-span-7 divide-y divide-border border-t border-b border-border">
        {trainingCourses.map((c) => (
          <Link
            key={c.slug}
            to={`/training/${c.slug}`}
            className="group block py-7 first:pt-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
          >
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <h3 className="text-2xl font-bold font-serif text-foreground group-hover:text-accent transition-colors">
                {c.name}
              </h3>
              <span className="text-sm text-muted-foreground font-sans shrink-0">
                {c.lessons.length} lessons · videos, slides &amp; lesson plans
              </span>
            </div>
            <p className="mt-2 text-base text-muted-foreground font-sans leading-relaxed max-w-[58ch]">
              {c.summary}
            </p>
            <span className="mt-3 inline-flex items-center text-sm font-semibold text-accent">
              View training{" "}
              <ArrowRight className="h-4 w-4 ml-1.5 transition-transform duration-150 group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

export default CurriculumSection;
