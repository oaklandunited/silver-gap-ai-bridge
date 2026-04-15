import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen, CheckSquare, HelpCircle, Eye } from "lucide-react";
import CourseDetailDialog from "./CourseDetailDialog";

interface Workshop {
  id: string;
  title: string;
  slug: string;
  description: string | null;
}

const platformLogos: Record<string, { gradient: string; label: string }> = {
  "chatgpt-mastery": { gradient: "from-[hsl(var(--accent))] to-[hsl(var(--accent)/0.7)]", label: "ChatGPT" },
  "microsoft-copilot": { gradient: "from-[hsl(217,89%,51%)] to-[hsl(197,71%,53%)]", label: "Copilot" },
  "google-gemini": { gradient: "from-[hsl(217,89%,51%)] to-[hsl(142,71%,45%)]", label: "Gemini" },
};

const CurriculumSection = () => {
  const [workshops, setWorkshops] = useState<Workshop[]>([]);
  const [materialCounts, setMaterialCounts] = useState<Record<string, Record<string, number>>>({});
  const [selectedWorkshop, setSelectedWorkshop] = useState<Workshop | null>(null);

  useEffect(() => {
    const fetch = async () => {
      const { data: ws } = await supabase
        .from("workshops")
        .select("id, title, slug, description")
        .eq("is_active", true)
        .in("slug", ["chatgpt-mastery", "microsoft-copilot", "google-gemini"])
        .order("title");

      if (ws) {
        setWorkshops(ws);
        const { data: mats } = await supabase
          .from("training_materials")
          .select("workshop_id, type")
          .in("workshop_id", ws.map((w) => w.id));

        if (mats) {
          const counts: Record<string, Record<string, number>> = {};
          mats.forEach((m: any) => {
            if (!counts[m.workshop_id]) counts[m.workshop_id] = {};
            counts[m.workshop_id][m.type] = (counts[m.workshop_id][m.type] || 0) + 1;
          });
          setMaterialCounts(counts);
        }
      }
    };
    fetch();
  }, []);

  if (workshops.length === 0) return null;

  return (
    <>
      <section id="curriculum" className="section-padding bg-secondary/30">
        <div className="container mx-auto max-w-6xl space-y-12">
          <div className="text-center space-y-4">
            <p className="text-sm font-semibold uppercase tracking-widest text-accent font-sans">
              Platform Curriculum
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Hands-on training for the tools you'll actually use.
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-sans">
              Each platform course includes step-by-step setup guides, detailed study materials, and
              knowledge-check quizzes — all built around real work scenarios.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {workshops.map((ws) => {
              const meta = platformLogos[ws.slug] || { gradient: "from-accent to-accent/70", label: ws.title };
              const counts = materialCounts[ws.id] || {};
              return (
                <Card key={ws.id} className="overflow-hidden border-border hover:shadow-lg transition-shadow flex flex-col">
                  <div className={`h-2 bg-gradient-to-r ${meta.gradient}`} />
                  <CardContent className="p-6 space-y-4 flex-1 flex flex-col">
                    <h3 className="text-xl font-bold font-serif text-card-foreground">{ws.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed flex-1">{ws.description}</p>

                    <div className="flex items-center gap-4 text-xs text-muted-foreground pt-2 border-t border-border">
                      {(counts.checklist || 0) > 0 && (
                        <span className="flex items-center gap-1">
                          <CheckSquare className="h-3.5 w-3.5 text-accent" />
                          {counts.checklist} checklist{counts.checklist > 1 ? "s" : ""}
                        </span>
                      )}
                      {(counts.study_guide || 0) > 0 && (
                        <span className="flex items-center gap-1">
                          <BookOpen className="h-3.5 w-3.5 text-accent" />
                          {counts.study_guide} guide{counts.study_guide > 1 ? "s" : ""}
                        </span>
                      )}
                      {(counts.quiz || 0) > 0 && (
                        <span className="flex items-center gap-1">
                          <HelpCircle className="h-3.5 w-3.5 text-accent" />
                          {counts.quiz} quiz{counts.quiz > 1 ? "zes" : ""}
                        </span>
                      )}
                    </div>

                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full mt-2"
                      onClick={() => setSelectedWorkshop(ws)}
                    >
                      <Eye className="h-4 w-4 mr-2" /> View Full Curriculum
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="text-center">
            <Button variant="accent" size="lg" asChild>
              <a href="#contact">
                Enroll Now <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {selectedWorkshop && (
        <CourseDetailDialog
          open={!!selectedWorkshop}
          onOpenChange={(open) => { if (!open) setSelectedWorkshop(null); }}
          workshopId={selectedWorkshop.id}
          workshopTitle={selectedWorkshop.title}
          workshopDescription={selectedWorkshop.description}
          gradient={(platformLogos[selectedWorkshop.slug] || { gradient: "from-accent to-accent/70" }).gradient}
        />
      )}
    </>
  );
};

export default CurriculumSection;
