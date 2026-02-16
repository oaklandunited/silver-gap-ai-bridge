import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { Plus, BookOpen, Edit, Trash2 } from "lucide-react";

interface Workshop {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  is_active: boolean;
  price_cents: number | null;
}

const AdminWorkshops = () => {
  const [workshops, setWorkshops] = useState<Workshop[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Workshop | null>(null);
  const { toast } = useToast();

  const fetchWorkshops = async () => {
    const { data } = await supabase.from("workshops").select("*").order("created_at");
    if (data) setWorkshops(data);
    setLoading(false);
  };

  useEffect(() => { fetchWorkshops(); }, []);

  const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const payload = {
      title: form.get("title") as string,
      slug: (form.get("slug") as string).toLowerCase().replace(/[^a-z0-9-]/g, "-"),
      description: form.get("description") as string || null,
      is_active: form.get("is_active") === "on",
      price_cents: form.get("price_cents") ? Number(form.get("price_cents")) : null,
    };

    if (editing) {
      await supabase.from("workshops").update(payload).eq("id", editing.id);
      toast({ title: "Workshop updated" });
    } else {
      await supabase.from("workshops").insert(payload);
      toast({ title: "Workshop created" });
    }
    setDialogOpen(false);
    setEditing(null);
    fetchWorkshops();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this workshop and all its materials?")) return;
    await supabase.from("training_materials").delete().eq("workshop_id", id);
    await supabase.from("enrollments").delete().eq("workshop_id", id);
    await supabase.from("workshops").delete().eq("id", id);
    toast({ title: "Workshop deleted" });
    fetchWorkshops();
  };

  const openEdit = (w: Workshop) => { setEditing(w); setDialogOpen(true); };
  const openNew = () => { setEditing(null); setDialogOpen(true); };

  if (loading) return <p className="text-muted-foreground">Loading...</p>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold font-serif text-foreground">Workshops</h1>
        <Dialog open={dialogOpen} onOpenChange={(o) => { setDialogOpen(o); if (!o) setEditing(null); }}>
          <DialogTrigger asChild>
            <Button variant="accent" size="sm" onClick={openNew}>
              <Plus className="h-4 w-4 mr-2" /> New Workshop
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editing ? "Edit Workshop" : "New Workshop"}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="space-y-2">
                <Label>Title</Label>
                <Input name="title" required defaultValue={editing?.title ?? ""} />
              </div>
              <div className="space-y-2">
                <Label>Slug</Label>
                <Input name="slug" required defaultValue={editing?.slug ?? ""} placeholder="ai-starter-kit" />
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea name="description" defaultValue={editing?.description ?? ""} />
              </div>
              <div className="space-y-2">
                <Label>Price (cents)</Label>
                <Input name="price_cents" type="number" defaultValue={editing?.price_cents ?? ""} placeholder="19700" />
              </div>
              <div className="flex items-center gap-3">
                <Switch name="is_active" defaultChecked={editing?.is_active ?? true} />
                <Label>Active</Label>
              </div>
              <Button type="submit" variant="accent" className="w-full">Save</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4">
        {workshops.map((w) => (
          <Card key={w.id}>
            <CardHeader className="flex flex-row items-center justify-between py-4">
              <div className="flex items-center gap-3">
                <BookOpen className="h-5 w-5 text-accent" />
                <div>
                  <CardTitle className="text-base">{w.title}</CardTitle>
                  <p className="text-sm text-muted-foreground">/{w.slug} · {w.is_active ? "Active" : "Inactive"} · {w.price_cents ? `$${(w.price_cents / 100).toFixed(0)}` : "Free"}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" asChild>
                  <Link to={`/admin/workshops/${w.id}/materials`}>Materials</Link>
                </Button>
                <Button variant="ghost" size="sm" onClick={() => openEdit(w)}><Edit className="h-4 w-4" /></Button>
                <Button variant="ghost" size="sm" onClick={() => handleDelete(w.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default AdminWorkshops;
