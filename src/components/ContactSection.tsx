import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useSiteContent } from "@/hooks/useSiteContent";
import { FunctionsHttpError } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

const defaults = {
  tagline: "Get Started",
  headline: "Ready to bridge the gap?",
  body: "Book a free 15-minute consultation. We'll discuss your goals and recommend the right training path, with no pressure and no jargon.",
  email: "info@thesilvergap.com",
  phone: "(561) 916-5554",
  phone_text: "Call or text (561) 916-5554. We answer within 24 hours.",
};

const ContactSection = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const submissionId = useRef(crypto.randomUUID());
  const c = useSiteContent("contact", defaults);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = {
      firstName: String(formData.get("firstName") ?? "").trim(),
      lastName: String(formData.get("lastName") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
      website: String(formData.get("website") ?? "").trim(),
      submissionId: submissionId.current,
    };

    setLoading(true);
    const { data, error } = await supabase.functions.invoke("send-contact-email", {
      body: payload,
    });
    setLoading(false);

    if (error) {
      const details = error instanceof FunctionsHttpError ? await error.context.text() : error.message;
      console.error("send-contact-email failed:", details);
      toast({
        title: "Could not send message",
        description: "Please try again or email info@thesilvergap.com directly.",
        variant: "destructive",
      });
      return;
    }

    toast({ title: "Message received!", description: data?.sent ? "Your message is saved and The Silver Gap has been emailed." : "Your message is saved for The Silver Gap to review." });
    submissionId.current = crypto.randomUUID();
    form.reset();
  };

  return (
    <section id="contact" className="section-padding bg-slate-dark">
      <div className="container mx-auto max-w-5xl">
        <div className="grid lg:grid-cols-2 gap-16">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground leading-tight">{c.headline}</h2>
              <p className="text-primary-foreground/75 font-sans leading-relaxed text-base max-w-[52ch]">{c.body}</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 text-primary-foreground/80">
                <Mail className="h-5 w-5 text-accent" />
                <a href={`mailto:${c.email}`} className="font-sans hover:text-accent transition-colors">{c.email}</a>
              </div>
              <div className="flex items-center gap-3 text-primary-foreground/80">
                <Phone className="h-5 w-5 text-accent" />
                <a href={`tel:+1${String((c as any).phone || "(561) 916-5554").replace(/\D/g, "")}`} className="font-sans hover:text-accent transition-colors">
                  {(c as any).phone || "(561) 916-5554"}
                </a>
              </div>
              <p className="text-sm text-primary-foreground/60 font-sans pl-8">{c.phone_text}</p>
            </div>

            <div className="bg-sidebar-accent rounded-lg p-6 space-y-3">
              <p className="font-bold text-primary-foreground font-serif">Free Resource</p>
              <p className="text-sm text-primary-foreground/75 font-sans">Explore our AI Starter Kit with 10 safe first use-cases, 5 privacy do's and don'ts, and our 3-step prompt formula.</p>
              <a href="/ai-starter-kit" className="inline-flex items-center text-sm font-medium text-accent hover:underline underline-offset-4">
                Open AI Starter Kit <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 bg-card rounded-lg p-8 border border-border">
            <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" />
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-card-foreground font-sans">First Name</label>
                <Input name="firstName" required placeholder="Jane" maxLength={100} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-card-foreground font-sans">Last Name</label>
                <Input name="lastName" required placeholder="Doe" maxLength={100} />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-card-foreground font-sans">Email</label>
              <Input name="email" required type="email" placeholder="jane@company.com" maxLength={255} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-card-foreground font-sans">What are you looking for?</label>
              <Textarea name="message" required placeholder="Tell us about your goals..." maxLength={1000} rows={4} />
            </div>
            <Button type="submit" variant="accent" className="w-full" disabled={loading}>
              {loading ? "Sending..." : "Send Message"}
            </Button>
            <p className="text-xs text-muted-foreground text-center font-sans">We'll respond within 24 hours. No spam, ever.</p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
