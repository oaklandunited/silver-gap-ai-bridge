import { Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useBranding } from "@/lib/branding";

interface ContactCTAProps {
  title?: string;
  body?: string;
  dark?: boolean;
}

const ContactCTA = ({
  title = "Talk through your training needs",
  body = "Tell us what you want to accomplish. We’ll help you choose a practical next step.",
  dark = false,
}: ContactCTAProps) => {
  const { email, phone, phoneHref } = useBranding();

  return (
    <section className={dark ? "bg-slate-dark" : "bg-warm"} aria-label="Contact The Silver Gap">
      <div className="container mx-auto max-w-5xl px-6 py-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="max-w-2xl space-y-2">
          <h2 className={`text-2xl font-bold ${dark ? "text-primary-foreground" : "text-foreground"}`}>{title}</h2>
          <p className={dark ? "text-primary-foreground/70" : "text-muted-foreground"}>{body}</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
          <Button variant="accent" size="lg" asChild>
            <a href={`mailto:${email}`}><Mail className="mr-2 h-5 w-5" /> Email Us</a>
          </Button>
          <Button variant={dark ? "heroOutline" : "outline"} size="lg" asChild>
            <a href={phoneHref}><Phone className="mr-2 h-5 w-5" /> {phone}</a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ContactCTA;
