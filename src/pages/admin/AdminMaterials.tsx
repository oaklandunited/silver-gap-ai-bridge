import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, Plus, Edit, Trash2, CheckSquare, BookOpen, HelpCircle } from "lucide-react";
import { z } from "zod";

interface Material {
  id: string;
  title: string;
  type: "checklist" | "study_guide" | "quiz";
  content: any;
  sort_order: number;
}

const typeIcons: Record<string, React.ElementType> = { checklist: CheckSquare, study_guide: BookOpen, quiz: HelpCircle };

const AdminMaterials = () => {
  const { workshopId } = useParams();
  const [workshop, setWorkshop] = useState<any>(null);
  const [materials, setMaterials] = useState<Material[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Material | null>(null);
  const [matType, setMatType] = useState<string>("checklist");
  const { toast } = useToast();

  const fetchData = async () => {
    if (!workshopId) return;
    const [{ data: ws }, { data: mats }] = await Promise.all([
      supabase.from("workshops").select("*").eq("id", workshopId).single(),
      supabase.from("training_materials").select("*").eq("workshop_id", workshopId).order("sort_order"),
    ]);
    if (ws) setWorkshop(ws);
    if (mats) setMaterials(mats as any);
    setLoading(false);
  };

  useEffect(() => { fetchData(); }, [workshopId]);

  const parseContent = (type: string, raw: string): any => {
    if (type === "checklist") {
      return { items: raw.split("\n").filter(Boolean) };
    }
    if (type === "study_guide") {
      const sections = raw.split("\n---\n").map((block) => {
        const lines = block.trim().split("\n");
        return { heading: lines[0]?.replace(/^#+\s*/, ""), body: lines.slice(1).join("\n").trim() };
      });
      return { sections };
    }
    if (type === "quiz") {
      try { return JSON.parse(raw); } catch { return { questions: [] }; }
    }
    return {};
  };

  const formatContent = (type: string, content: any): string => {
    if (type === "checklist") return (content?.items || []).join("\n");
    if (type === "study_guide") return (content?.sections || []).map((s: any) => `## ${s.heading}\n${s.body}`).join("\n---\n");
    if (type === "quiz") return JSON.stringify(content, null, 2);
    return "";
  };

  const quizSchema = z.object({
    questions: z.array(z.object({
      question: z.string().min(1),
      options: z.array(z.string()).min(2),
      correct: z.string().min(1),
    })).min(1),
  });

  const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const type = (editing?.type ?? matType) as Material["type"];
    const content = parseContent(type, form.get("content") as string);

    // Validate quiz JSON structure
    if (type === "quiz") {
      const result = quizSchema.safeParse(content);
      if (!result.success) {
        toast({ title: "Invalid quiz format", description: "Each question needs: question, options (2+), and correct answer.", variant: "destructive" });
        return;
      }
    }

    const title = (form.get("title") as string || "").trim();
    if (!title) {
      toast({ title: "Title is required", variant: "destructive" });
      return;
    }

    const payload = {
      title,
      type,
      content,
      sort_order: Number(form.get("sort_order") || 0),
      workshop_id: workshopId!,
    };

    if (editing) {
      await supabase.from("training_materials").update(payload).eq("id", editing.id);
      toast({ title: "Material updated" });
    } else {
      await supabase.from("training_materials").insert(payload);
      toast({ title: "Material created" });
    }
    setDialogOpen(false);
    setEditing(null);
    fetchData();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this material?")) return;
    await supabase.from("student_progress").delete().eq("material_id", id);
    await supabase.from("training_materials").delete().eq("id", id);
    toast({ title: "Material deleted" });
    fetchData();
  };

  if (loading) return <p className="text-muted-foreground">Loading...</p>;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" asChild>
          <Link to="/admin/workshops"><ArrowLeft className="h-4 w-4 mr-1" /> Workshops</Link>
        </Button>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-serif text-foreground">{workshop?.title} — Materials</h1>
          <p className="text-sm text-muted-foreground mt-1">{materials.length} materials</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={(o) => { setDialogOpen(o); if (!o) setEditing(null); }}>
          <DialogTrigger asChild>
            <Button variant="accent" size="sm" onClick={() => { setEditing(null); setMatType("checklist"); }}>
              <Plus className="h-4 w-4 mr-2" /> Add Material
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editing ? "Edit Material" : "New Material"}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="space-y-2">
                <Label>Title</Label>
                <Input name="title" required defaultValue={editing?.title ?? ""} />
              </div>
              {!editing && (
                <div className="space-y-2">
                  <Label>Type</Label>
                  <Select value={matType} onValueChange={setMatType}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="checklist">Checklist</SelectItem>
                      <SelectItem value="study_guide">Study Guide</SelectItem>
                      <SelectItem value="quiz">Quiz</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}
              <div className="space-y-2">
                <Label>Sort Order</Label>
                <Input name="sort_order" type="number" defaultValue={editing?.sort_order ?? 0} />
              </div>
              <div className="space-y-2">
                <Label>Content</Label>
                <p className="text-xs text-muted-foreground">
                  {(editing?.type ?? matType) === "checklist" && "One item per line"}
                  {(editing?.type ?? matType) === "study_guide" && "Use ## Heading then body text. Separate sections with ---"}
                  {(editing?.type ?? matType) === "quiz" && 'JSON: {"questions":[{"question":"...","options":["A","B"],"correct":"A"}]}'}
                </p>
                <Textarea
                  name="content"
                  rows={12}
                  className="font-mono text-sm"
                  defaultValue={editing ? formatContent(editing.type, editing.content) : ""}
                />
              </div>
              <Button type="submit" variant="accent" className="w-full">Save</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-3">
        {materials.map((mat) => {
          const Icon = typeIcons[mat.type] || BookOpen;
          return (
            <Card key={mat.id}>
              <CardHeader className="flex flex-row items-center justify-between py-3">
                <div className="flex items-center gap-3">
                  <Icon className="h-4 w-4 text-accent" />
                  <div>
                    <CardTitle className="text-sm">{mat.title}</CardTitle>
                    <p className="text-xs text-muted-foreground">{mat.type.replace("_", " ")} · order: {mat.sort_order}</p>
                  </div>
                </div>
                <div className="flex gap-1">
                  <Button variant="ghost" size="sm" onClick={() => { setEditing(mat); setDialogOpen(true); }}><Edit className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="sm" onClick={() => handleDelete(mat.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                </div>
              </CardHeader>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default AdminMaterials;
