import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { ArrowLeft, CheckSquare, BookOpen, HelpCircle, Award } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Wordmark } from "@/components/Wordmark";
import { PageLoading } from "@/components/PageLoading";

interface Material {
  id: string;
  title: string;
  type: "checklist" | "study_guide" | "quiz";
  content: any;
  sort_order: number;
}

interface Progress {
  material_id: string;
  completed: boolean;
  answers: any;
  score: number | null;
}

const Workshop = () => {
  const { slug } = useParams();
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [workshop, setWorkshop] = useState<any>(null);
  const [materials, setMaterials] = useState<Material[]>([]);
  const [progress, setProgress] = useState<Record<string, Progress>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) navigate("/auth");
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (!user || !slug) return;
    const fetch = async () => {
      const { data: ws } = await supabase.from("workshops").select("*").eq("slug", slug).single();
      if (!ws) { navigate("/dashboard"); return; }
      setWorkshop(ws);

      const { data: mats } = await supabase
        .from("training_materials")
        .select("*")
        .eq("workshop_id", ws.id)
        .order("sort_order");
      if (mats) setMaterials(mats as any);

      const { data: prog } = await supabase
        .from("student_progress")
        .select("*")
        .eq("user_id", user.id);
      if (prog) {
        const map: Record<string, Progress> = {};
        prog.forEach((p: any) => { map[p.material_id] = p; });
        setProgress(map);
      }
      setLoading(false);
    };
    fetch();
  }, [user, slug, navigate]);

  const toggleChecklistItem = async (materialId: string, itemIndex: number, items: any[]) => {
    if (!user) return;
    const current = progress[materialId]?.answers?.checked || [];
    const updated = current.includes(itemIndex)
      ? current.filter((i: number) => i !== itemIndex)
      : [...current, itemIndex];
    const allDone = updated.length === items.length;

    const payload = {
      user_id: user.id,
      material_id: materialId,
      answers: { checked: updated },
      completed: allDone,
      completed_at: allDone ? new Date().toISOString() : null,
    };

    if (progress[materialId]) {
      await supabase.from("student_progress").update(payload).eq("user_id", user.id).eq("material_id", materialId);
    } else {
      await supabase.from("student_progress").insert(payload);
    }
    setProgress((p) => ({ ...p, [materialId]: { ...payload, score: null } }));
  };

  const submitQuiz = async (materialId: string, questions: any[], answers: Record<number, string>) => {
    if (!user) return;
    const payload = {
      user_id: user.id,
      material_id: materialId,
      answers,
      completed: true,
      completed_at: new Date().toISOString(),
    };

    const query = progress[materialId]
      ? supabase.from("student_progress").update(payload).eq("user_id", user.id).eq("material_id", materialId)
      : supabase.from("student_progress").insert(payload);
    const { data, error } = await query.select("material_id, completed, answers, score").single();
    if (error || !data) {
      toast({ title: "Could not save quiz", description: "Please try submitting again.", variant: "destructive" });
      return;
    }
    const savedScore = data.score ?? 0;
    setProgress((p) => ({ ...p, [materialId]: data as Progress }));
    toast({ title: `Quiz Complete!`, description: `You scored ${savedScore}% (${Math.round((savedScore / 100) * questions.length)}/${questions.length})` });
  };

  if (authLoading || loading) {
    return <PageLoading label="Loading workshop materials…" />;
  }

  const checklists = materials.filter((m) => m.type === "checklist");
  const guides = materials.filter((m) => m.type === "study_guide");
  const quizzes = materials.filter((m) => m.type === "quiz");

  const completedCount = Object.values(progress).filter((p) => p.completed).length;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto flex items-center justify-between h-16 px-6">
          <Link to="/" className="text-foreground">
            <Wordmark
              showMark
              className="font-serif text-xl font-bold tracking-tight"
              accentClassName="text-orange"
            />
          </Link>
        </div>
      </header>

      <main className="container mx-auto max-w-4xl px-6 py-12 space-y-8">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" asChild>
            <Link to="/dashboard"><ArrowLeft className="h-4 w-4 mr-1" /> Dashboard</Link>
          </Button>
        </div>

        <div>
          <h1 className="text-3xl font-bold font-serif text-foreground">{workshop?.title}</h1>
          <p className="text-muted-foreground mt-2">{workshop?.description}</p>
          <div className="flex items-center gap-4 mt-4">
            <span className="text-sm text-accent font-medium flex items-center gap-1">
              <Award className="h-4 w-4" /> {completedCount}/{materials.length} completed
            </span>
          </div>
        </div>

        <Tabs defaultValue="checklists" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="checklists" className="flex items-center gap-2">
              <CheckSquare className="h-4 w-4" /> Checklists
            </TabsTrigger>
            <TabsTrigger value="guides" className="flex items-center gap-2">
              <BookOpen className="h-4 w-4" /> Study Guides
            </TabsTrigger>
            <TabsTrigger value="quizzes" className="flex items-center gap-2">
              <HelpCircle className="h-4 w-4" /> Quizzes
            </TabsTrigger>
          </TabsList>

          <TabsContent value="checklists" className="space-y-6">
            {checklists.length === 0 && <p className="text-muted-foreground text-center py-8">No checklists available yet.</p>}
            {checklists.map((mat) => (
              <ChecklistCard key={mat.id} material={mat} progress={progress[mat.id]} onToggle={toggleChecklistItem} />
            ))}
          </TabsContent>

          <TabsContent value="guides" className="space-y-6">
            {guides.length === 0 && <p className="text-muted-foreground text-center py-8">No study guides available yet.</p>}
            {guides.map((mat) => (
              <StudyGuideCard key={mat.id} material={mat} />
            ))}
          </TabsContent>

          <TabsContent value="quizzes" className="space-y-6">
            {quizzes.length === 0 && <p className="text-muted-foreground text-center py-8">No quizzes available yet.</p>}
            {quizzes.map((mat) => (
              <QuizCard key={mat.id} material={mat} progress={progress[mat.id]} onSubmit={submitQuiz} />
            ))}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

const ChecklistCard = ({ material, progress, onToggle }: { material: Material; progress?: Progress; onToggle: (id: string, idx: number, items: any[]) => void }) => {
  const items = material.content?.items || [];
  const checked = progress?.answers?.checked || [];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <CheckSquare className="h-5 w-5 text-accent" /> {material.title}
          {progress?.completed && <span className="text-sm text-accent font-normal ml-auto">✓ Complete</span>}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {items.map((item: string, i: number) => (
          <label key={i} className="flex items-start gap-3 cursor-pointer group">
            <Checkbox checked={checked.includes(i)} onCheckedChange={() => onToggle(material.id, i, items)} className="mt-0.5" />
            <span className={`text-sm leading-relaxed ${checked.includes(i) ? "line-through text-muted-foreground" : "text-foreground"}`}>{item}</span>
          </label>
        ))}
      </CardContent>
    </Card>
  );
};

const StudyGuideCard = ({ material }: { material: Material }) => {
  const sections = material.content?.sections || [];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-accent" /> {material.title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {sections.map((section: any, i: number) => (
          <div key={i} className="space-y-2">
            <h4 className="font-semibold font-serif text-foreground">{section.heading}</h4>
            <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">{section.body}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};

const QuizCard = ({ material, progress, onSubmit }: { material: Material; progress?: Progress; onSubmit: (id: string, questions: any[], answers: Record<number, string>) => void }) => {
  const questions = material.content?.questions || [];
  const [answers, setAnswers] = useState<Record<number, string>>({});

  if (progress?.completed) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-accent" /> {material.title}
            <span className="text-sm font-normal ml-auto text-accent">Score: {progress.score}%</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-sm">You've completed this quiz.</p>
          <Button variant="outline" size="sm" className="mt-4" onClick={() => onSubmit(material.id, questions, answers)}>
            Retake Quiz
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <HelpCircle className="h-5 w-5 text-accent" /> {material.title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {questions.map((q: any, qi: number) => (
          <div key={qi} className="space-y-3">
            <p className="font-medium text-foreground text-sm">{qi + 1}. {q.question}</p>
            <div className="space-y-2 pl-4">
              {q.options.map((opt: string, oi: number) => (
                <label key={oi} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name={`q-${material.id}-${qi}`}
                    checked={answers[qi] === opt}
                    onChange={() => setAnswers((a) => ({ ...a, [qi]: opt }))}
                    className="accent-accent"
                  />
                  <span className="text-sm text-foreground">{opt}</span>
                </label>
              ))}
            </div>
          </div>
        ))}
        <Button
          variant="accent"
          size="sm"
          disabled={Object.keys(answers).length < questions.length}
          onClick={() => onSubmit(material.id, questions, answers)}
        >
          Submit Quiz
        </Button>
      </CardContent>
    </Card>
  );
};

export default Workshop;
