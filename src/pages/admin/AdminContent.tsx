import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { Edit, Save, FileText, Plus, Trash2 } from "lucide-react";
import { z } from "zod";

interface SiteContent {
  id: string;
  section_key: string;
  title: string | null;
  content: any;
}

// Field definitions per section
const sectionSchemas: Record<string, { label: string; fields: { key: string; label: string; type: "text" | "textarea" | "list" }[] }> = {
  hero: {
    label: "Hero Section",
    fields: [
      { key: "tagline", label: "Tagline", type: "text" },
      { key: "headline", label: "Headline", type: "text" },
      { key: "highlight", label: "Highlighted word", type: "text" },
      { key: "subheadline", label: "Subheadline", type: "textarea" },
      { key: "cta_primary", label: "Primary CTA text", type: "text" },
      { key: "cta_secondary", label: "Secondary CTA text", type: "text" },
      { key: "trust_badges", label: "Trust badges (one per line)", type: "list" },
    ],
  },
  problem: {
    label: "Problem Section",
    fields: [
      { key: "headline", label: "Headline (use ** for highlights)", type: "textarea" },
      { key: "body", label: "Body text", type: "textarea" },
      { key: "stats", label: 'Stats JSON: [{"stat":"72%","label":"..."}]', type: "textarea" },
    ],
  },
  services: {
    label: "Services Section",
    fields: [
      { key: "tagline", label: "Tagline", type: "text" },
      { key: "headline", label: "Headline", type: "text" },
      { key: "subheadline", label: "Subheadline", type: "text" },
      { key: "individual_services", label: "Individual Services JSON", type: "textarea" },
      { key: "company_services", label: "Company Services JSON", type: "textarea" },
    ],
  },
  methodology: {
    label: "Methodology Section",
    fields: [
      { key: "tagline", label: "Tagline", type: "text" },
      { key: "headline", label: "Headline", type: "text" },
      { key: "steps", label: 'Steps JSON: [{"title":"...","description":"..."}]', type: "textarea" },
    ],
  },
  testimonials: {
    label: "Testimonials Section",
    fields: [
      { key: "tagline", label: "Tagline", type: "text" },
      { key: "headline", label: "Headline", type: "text" },
      { key: "items", label: 'Testimonials JSON: [{"quote":"...","name":"...","role":"..."}]', type: "textarea" },
    ],
  },
  faq: {
    label: "FAQ Section",
    fields: [
      { key: "tagline", label: "Tagline", type: "text" },
      { key: "headline", label: "Headline", type: "text" },
      { key: "items", label: 'FAQ JSON: [{"q":"...","a":"..."}]', type: "textarea" },
    ],
  },
  contact: {
    label: "Contact Section",
    fields: [
      { key: "tagline", label: "Tagline", type: "text" },
      { key: "headline", label: "Headline", type: "text" },
      { key: "body", label: "Body text", type: "textarea" },
      { key: "email", label: "Contact email", type: "text" },
      { key: "phone_text", label: "Phone/call text", type: "text" },
    ],
  },
  footer: {
    label: "Footer",
    fields: [
      { key: "tagline", label: "Tagline", type: "text" },
      { key: "links", label: 'Nav links JSON: [{"label":"...","href":"..."}]', type: "textarea" },
    ],
  },
};

const allSections = Object.keys(sectionSchemas);

const AdminContent = () => {
  const [content, setContent] = useState<Record<string, SiteContent>>({});
  const [loading, setLoading] = useState(true);
  const [editingKey, setEditingKey] = useState<string | null>(null);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const { toast } = useToast();

  const fetchContent = async () => {
    const { data } = await supabase.from("site_content").select("*");
    if (data) {
      const map: Record<string, SiteContent> = {};
      data.forEach((d: any) => { map[d.section_key] = d; });
      setContent(map);
    }
    setLoading(false);
  };

  useEffect(() => { fetchContent(); }, []);

  const openEditor = (key: string) => {
    const existing = content[key]?.content || {};
    const schema = sectionSchemas[key];
    const fd: Record<string, string> = {};
    schema.fields.forEach((f) => {
      const val = existing[f.key];
      if (f.type === "list" && Array.isArray(val)) fd[f.key] = val.join("\n");
      else if (typeof val === "object") fd[f.key] = JSON.stringify(val, null, 2);
      else fd[f.key] = val ?? "";
    });
    setFormData(fd);
    setEditingKey(key);
  };

  const jsonArraySchemas: Record<string, z.ZodType> = {
    stats: z.array(z.object({ stat: z.string().min(1), label: z.string().min(1) })),
    items: z.array(z.object({}).passthrough()).min(1),
    individual_services: z.array(z.object({}).passthrough()),
    company_services: z.array(z.object({}).passthrough()),
    steps: z.array(z.object({ title: z.string().min(1), description: z.string().min(1) })),
    links: z.array(z.object({ label: z.string().min(1), href: z.string().min(1) })),
  };

  const handleSave = async () => {
    if (!editingKey) return;
    const schema = sectionSchemas[editingKey];
    const contentObj: Record<string, any> = {};
    for (const f of schema.fields) {
      const raw = formData[f.key] || "";
      if (f.type === "list") {
        contentObj[f.key] = raw.split("\n").filter(Boolean);
      } else if (f.type === "textarea" && raw.trim().startsWith("[")) {
        let parsed: any;
        try { parsed = JSON.parse(raw); } catch {
          toast({ title: `Invalid JSON in "${f.label}"`, description: "Please check the JSON syntax.", variant: "destructive" });
          return;
        }
        const validator = jsonArraySchemas[f.key];
        if (validator) {
          const result = validator.safeParse(parsed);
          if (!result.success) {
            toast({ title: `Invalid data shape in "${f.label}"`, description: result.error.issues.map(i => i.message).join(", "), variant: "destructive" });
            return;
          }
        }
        contentObj[f.key] = parsed;
      } else {
        contentObj[f.key] = raw;
      }
    }

    const payload = { section_key: editingKey, title: schema.label, content: contentObj };

    if (content[editingKey]) {
      await supabase.from("site_content").update({ content: contentObj }).eq("section_key", editingKey);
    } else {
      await supabase.from("site_content").insert(payload);
    }
    toast({ title: `${schema.label} saved` });
    setEditingKey(null);
    fetchContent();
  };

  if (loading) return <p className="text-muted-foreground">Loading...</p>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-serif text-foreground">Site Content</h1>
        <p className="text-sm text-muted-foreground mt-1">Edit the landing page content. Changes take effect immediately.</p>
      </div>

      <div className="grid gap-4">
        {allSections.map((key) => {
          const schema = sectionSchemas[key];
          const hasContent = !!content[key];
          return (
            <Card key={key} className={!hasContent ? "border-dashed" : ""}>
              <CardHeader className="flex flex-row items-center justify-between py-4">
                <div className="flex items-center gap-3">
                  <FileText className="h-4 w-4 text-accent" />
                  <div>
                    <CardTitle className="text-base">{schema.label}</CardTitle>
                    <p className="text-xs text-muted-foreground">
                      {hasContent ? "Customized" : "Using defaults — click Edit to customize"}
                    </p>
                  </div>
                </div>
                <Button variant="outline" size="sm" onClick={() => openEditor(key)}>
                  <Edit className="h-4 w-4 mr-2" /> Edit
                </Button>
              </CardHeader>
            </Card>
          );
        })}
      </div>

      <Dialog open={!!editingKey} onOpenChange={(o) => { if (!o) setEditingKey(null); }}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit {editingKey && sectionSchemas[editingKey]?.label}</DialogTitle>
          </DialogHeader>
          {editingKey && (
            <div className="space-y-4">
              {sectionSchemas[editingKey].fields.map((field) => (
                <div key={field.key} className="space-y-2">
                  <Label>{field.label}</Label>
                  {field.type === "textarea" || field.type === "list" ? (
                    <Textarea
                      value={formData[field.key] || ""}
                      onChange={(e) => setFormData((fd) => ({ ...fd, [field.key]: e.target.value }))}
                      rows={field.type === "list" ? 4 : 6}
                      className="font-mono text-sm"
                    />
                  ) : (
                    <Input
                      value={formData[field.key] || ""}
                      onChange={(e) => setFormData((fd) => ({ ...fd, [field.key]: e.target.value }))}
                    />
                  )}
                </div>
              ))}
              <Button variant="accent" className="w-full" onClick={handleSave}>
                <Save className="h-4 w-4 mr-2" /> Save Changes
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminContent;
