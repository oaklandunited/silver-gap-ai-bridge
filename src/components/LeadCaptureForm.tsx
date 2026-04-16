import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Download, Loader2, Mail } from "lucide-react";
import { z } from "zod";

const leadSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
});

interface LeadCaptureFormProps {
  pdfUrl: string;
  pdfFilename?: string;
  source?: string;
}

const LeadCaptureForm = ({ pdfUrl, pdfFilename = "AI_Starter_Kit_The_Silver_Gap.pdf", source = "ai_starter_kit" }: LeadCaptureFormProps) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const result = leadSchema.safeParse({ name, email });
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((i) => {
        const key = String(i.path[0]);
        fieldErrors[key] = i.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setSubmitting(true);
    const { error } = await supabase.from("leads").upsert(
      { name: result.data.name, email: result.data.email, source },
      { onConflict: "email,source" }
    );

    if (error) {
      toast({ title: "Something went wrong", description: "Please try again.", variant: "destructive" });
      setSubmitting(false);
      return;
    }

    setSubmitted(true);
    setSubmitting(false);

    // Trigger download
    const a = document.createElement("a");
    a.href = pdfUrl;
    a.download = pdfFilename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    toast({ title: "Your AI Starter Kit is downloading!" });
  };

  if (submitted) {
    return (
      <div className="text-center space-y-4 p-8 rounded-xl bg-card border border-border">
        <div className="w-14 h-14 mx-auto rounded-full bg-accent/10 flex items-center justify-center">
          <Download className="h-7 w-7 text-accent" />
        </div>
        <h3 className="text-xl font-bold font-serif text-foreground">Your download has started!</h3>
        <p className="text-muted-foreground text-sm">
          Didn't get the file?{" "}
          <a href={pdfUrl} download={pdfFilename} className="text-accent underline hover:no-underline">
            Click here to download again
          </a>
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 p-8 rounded-xl bg-card border border-border">
      <div className="text-center space-y-2 mb-2">
        <div className="w-14 h-14 mx-auto rounded-full bg-accent/10 flex items-center justify-center">
          <Mail className="h-7 w-7 text-accent" />
        </div>
        <h3 className="text-xl font-bold font-serif text-foreground">Get Your Free AI Starter Kit</h3>
        <p className="text-sm text-muted-foreground">Enter your name and email to download the PDF instantly.</p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="lead-name">Full Name</Label>
        <Input
          id="lead-name"
          placeholder="Jane Smith"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={100}
          aria-invalid={!!errors.name}
        />
        {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="lead-email">Email Address</Label>
        <Input
          id="lead-email"
          type="email"
          placeholder="jane@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          maxLength={255}
          aria-invalid={!!errors.email}
        />
        {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
      </div>

      <Button type="submit" variant="accent" className="w-full" size="lg" disabled={submitting}>
        {submitting ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Download className="h-4 w-4 mr-2" />}
        Download Free PDF
      </Button>

      <p className="text-xs text-muted-foreground text-center">
        We respect your privacy. No spam, ever.
      </p>
    </form>
  );
};

export default LeadCaptureForm;
