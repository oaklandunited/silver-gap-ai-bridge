import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useSiteContent } from "@/hooks/useSiteContent";
import { useBranding } from "@/lib/branding";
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
  const { hash } = useLocation();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const submissionId = useRef(crypto.randomUUID());
  const sectionRef = useRef<HTMLElement>(null);
  const c = useSiteContent("contact", defaults);
  const branding = useBranding();

  const contactEmail = String(c.email ?? "").trim() || branding.email;
  const contactPhone = String((c as any).phone ?? "").trim() || branding.phone;
  const contactPhoneHref = `tel:+1${contactPhone.replace(/\D/g, "")}`;

  useEffect(() => {
    const applyServiceName = (name: string) => {
      if (!name) return;
      setMessage((prev) =>
        prev.trim() ? prev : `I'd like to learn more about ${name}.`
      );
    };

    try {
      const pending = sessionStorage.getItem("sg:select-service");
      if (pending) {
        applyServiceName(pending);
        sessionStorage.removeItem("sg:select-service");
      }
    } catch {
      // ignore storage failures
    }

    const onSelectService = (event: Event) => {
      applyServiceName((event as CustomEvent<string>).detail);
    };
    window.addEventListener("sg:select-service", onSelectService);
    return () => window.removeEventListener("sg:select-service", onSelectService);
  }, []);

  // React Router client navigations to /#contact do not always scroll; do it explicitly.
  useEffect(() => {
    if (hash !== "#contact") return;
    const id = window.setTimeout(() => {
      sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 0);
    return () => window.clearTimeout(id);
  }, [hash]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = {
      firstName: String(formData.get("firstName") ?? "").trim(),
      lastName: String(formData.get("lastName") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      message: message.trim(),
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
        description: `Please try again or email ${contactEmail} directly.`,
        variant: "destructive",
      });
      return;
    }

    toast({ title: "Message received!", description: data?.sent ? "Your message is saved and The Silver Gap has been emailed." : "Your message is saved for The Silver Gap to review." });
    submissionId.current = crypto.randomUUID();
    setMessage("");
    form.reset();
  };

  return (
    <section ref={sectionRef} id="contact" className="section-padding bg-slate-dark">
      <div className="container mx-auto max-w-5xl">
        <div className="grid lg:grid-cols-2 gap-16">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground leading-tight">{c.headline}</h2>
              <p className="text-primary-foreground/80 font-sans leading-relaxed text-base max-w-[52ch]">{c.body}</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 text-primary-foreground/85">
                <Mail className="h-5 w-5 text-orange-bright" aria-hidden="true" />
                <a href={`mailto:${contactEmail}`} className="font-sans hover:text-orange-bright transition-colors py-1">{contactEmail}</a>
              </div>
              <div className="flex items-center gap-3 text-primary-foreground/85">
                <Phone className="h-5 w-5 text-orange-bright" aria-hidden="true" />
                <a href={contactPhoneHref} className="font-sans hover:text-orange-bright transition-colors py-1">
                  {contactPhone}
                </a>
              </div>
              <p className="text-sm text-primary-foreground/70 font-sans pl-8">{c.phone_text}</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 bg-card rounded-lg p-8 border border-border">
            <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" />
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="contact-first-name" className="text-sm font-medium text-card-foreground font-sans">First Name</label>
                <Input id="contact-first-name" name="firstName" required placeholder="Jane" maxLength={100} />
              </div>
              <div className="space-y-2">
                <label htmlFor="contact-last-name" className="text-sm font-medium text-card-foreground font-sans">Last Name</label>
                <Input id="contact-last-name" name="lastName" required placeholder="Doe" maxLength={100} />
              </div>
            </div>
            <div className="space-y-2">
              <label htmlFor="contact-email" className="text-sm font-medium text-card-foreground font-sans">Email</label>
              <Input id="contact-email" name="email" required type="email" placeholder="jane@company.com" maxLength={255} />
            </div>
            <div className="space-y-2">
              <label htmlFor="contact-message" className="text-sm font-medium text-card-foreground font-sans">What are you looking for?</label>
              <Textarea
                id="contact-message"
                name="message"
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about your goals..."
                maxLength={1000}
                rows={4}
              />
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
