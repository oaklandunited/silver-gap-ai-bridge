import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { BookOpen, CheckSquare, HelpCircle, ArrowRight } from "lucide-react";

interface Material {
  id: string;
  title: string;
  type: string;
  sort_order: number;
  content: any;
}

interface CourseDetailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  workshopId: string;
  workshopTitle: string;
  workshopDescription: string | null;
  gradient: string;
}

const typeIcon: Record<string, typeof BookOpen> = {
  checklist: CheckSquare,
  study_guide: BookOpen,
  quiz: HelpCircle,
};

const typeLabel: Record<string, string> = {
  checklist: "Checklist",
  study_guide: "Study Guide",
  quiz: "Quiz",
};

const typeBadgeVariant: Record<string, "default" | "secondary" | "outline"> = {
  checklist: "secondary",
  study_guide: "default",
  quiz: "outline",
};

const CourseDetailDialog = ({ open, onOpenChange, workshopId, workshopTitle, workshopDescription, gradient }: CourseDetailDialogProps) => {
  const [materials, setMaterials] = useState<Material[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open || !workshopId) return;
    setLoading(true);
    supabase
      .from("training_materials")
      .select("id, title, type, sort_order, content")
      .eq("workshop_id", workshopId)
      .order("sort_order")
      .then(({ data }) => {
        setMaterials(data || []);
        setLoading(false);
      });
  }, [open, workshopId]);

  const renderChecklist = (content: any) => {
    const items = content?.items || [];
    return (
      <ol className="space-y-2 list-decimal list-inside text-sm text-muted-foreground">
        {items.map((item: string, i: number) => (
          <li key={i} className="leading-relaxed">{item}</li>
        ))}
      </ol>
    );
  };

  const renderStudyGuide = (content: any) => {
    const sections = content?.sections || [];
    return (
      <div className="space-y-4">
        {sections.map((section: any, i: number) => (
          <div key={i}>
            <h5 className="font-semibold text-sm text-foreground mb-1">{section.heading}</h5>
            <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">{section.body?.substring(0, 200)}{section.body?.length > 200 ? "…" : ""}</p>
          </div>
        ))}
      </div>
    );
  };

  const renderQuiz = (content: any) => {
    const questions = content?.questions || [];
    return (
      <div className="space-y-2">
        <p className="text-sm text-muted-foreground">{questions.length} question{questions.length !== 1 ? "s" : ""} covering key concepts from this course.</p>
        <ul className="space-y-1">
          {questions.slice(0, 5).map((q: any, i: number) => (
            <li key={i} className="text-sm text-muted-foreground flex gap-2">
              <span className="text-accent font-medium">{i + 1}.</span>
              <span>{q.question}</span>
            </li>
          ))}
          {questions.length > 5 && (
            <li className="text-sm text-accent font-medium">+ {questions.length - 5} more questions</li>
          )}
        </ul>
      </div>
    );
  };

  const renderContent = (mat: Material) => {
    if (mat.type === "checklist") return renderChecklist(mat.content);
    if (mat.type === "study_guide") return renderStudyGuide(mat.content);
    if (mat.type === "quiz") return renderQuiz(mat.content);
    return null;
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
        <div className={`h-2 -mx-6 -mt-6 rounded-t-lg bg-gradient-to-r ${gradient}`} />
        <DialogHeader className="mt-4">
          <DialogTitle className="text-2xl font-serif text-foreground">{workshopTitle}</DialogTitle>
          {workshopDescription && (
            <p className="text-muted-foreground text-sm leading-relaxed mt-2">{workshopDescription}</p>
          )}
        </DialogHeader>

        <div className="flex gap-3 mt-2">
          {materials.filter(m => m.type === "checklist").length > 0 && (
            <Badge variant="secondary" className="gap-1"><CheckSquare className="h-3 w-3" /> {materials.filter(m => m.type === "checklist").length} Checklist{materials.filter(m => m.type === "checklist").length > 1 ? "s" : ""}</Badge>
          )}
          {materials.filter(m => m.type === "study_guide").length > 0 && (
            <Badge variant="default" className="gap-1"><BookOpen className="h-3 w-3" /> {materials.filter(m => m.type === "study_guide").length} Guide{materials.filter(m => m.type === "study_guide").length > 1 ? "s" : ""}</Badge>
          )}
          {materials.filter(m => m.type === "quiz").length > 0 && (
            <Badge variant="outline" className="gap-1"><HelpCircle className="h-3 w-3" /> {materials.filter(m => m.type === "quiz").length} Quiz</Badge>
          )}
        </div>

        {loading ? (
          <p className="text-muted-foreground text-sm py-8 text-center">Loading curriculum…</p>
        ) : (
          <Accordion type="single" collapsible className="w-full mt-4 space-y-2">
            {materials.map((mat) => {
              const Icon = typeIcon[mat.type] || BookOpen;
              return (
                <AccordionItem key={mat.id} value={mat.id} className="border border-border rounded-lg px-4 bg-card">
                  <AccordionTrigger className="text-left hover:no-underline gap-3">
                    <div className="flex items-center gap-3">
                      <Icon className="h-4 w-4 text-accent shrink-0" />
                      <span className="text-sm font-semibold text-foreground">{mat.title}</span>
                      <Badge variant={typeBadgeVariant[mat.type] || "secondary"} className="text-[0.65rem] ml-auto">
                        {typeLabel[mat.type] || mat.type}
                      </Badge>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pt-2 pb-4">
                    {renderContent(mat)}
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        )}

        <div className="mt-6 text-center">
          <Button variant="accent" size="lg" asChild>
            <a href="#contact">
              Enroll in This Course <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CourseDetailDialog;
