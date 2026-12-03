import { Link } from "react-router-dom";
import { useSiteContent } from "@/hooks/useSiteContent";
import { openCookieSettings } from "@/components/CookieConsentBanner";

const defaults = {
  tagline: "Practical, privacy-first AI training for experienced professionals.",
  links: [
    { label: "Services", href: "#services" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ],
};

const Footer = () => {
  const c = useSiteContent("footer", defaults);
  const contact = useSiteContent("contact", { email: "info@thesilvergap.com", phone: "(561) 916-5554" });
  const links = Array.isArray(c.links) ? c.links : defaults.links;
  const phoneDigits = String(contact.phone).replace(/\D/g, "");

  return (
    <footer className="bg-foreground px-6 py-12">
      <div className="container mx-auto max-w-5xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <p className="font-serif text-lg font-bold text-primary-foreground">
              The Silver <span className="text-accent">Gap</span>
            </p>
            <p className="text-sm text-primary-foreground/50 font-sans">{c.tagline}</p>
            <p className="text-sm text-primary-foreground/60 font-sans">
              <a href={`mailto:${contact.email}`} className="hover:text-accent transition-colors">{contact.email}</a>
              <span className="mx-2 text-primary-foreground/30">·</span>
              <a href={`tel:+1${phoneDigits}`} className="hover:text-accent transition-colors">{contact.phone}</a>
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6">
            {links.map((link: any) => (
              <a key={link.label} href={link.href} className="text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors font-sans">
                {link.label}
              </a>
            ))}
            <Link to="/privacy" className="text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors font-sans">
              Privacy Policy
            </Link>
            <button
              type="button"
              onClick={openCookieSettings}
              className="text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors font-sans"
            >
              Cookie settings
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-primary-foreground/10 text-center">
          <p className="text-xs text-primary-foreground/40 font-sans">
            © {new Date().getFullYear()} The Silver Gap. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
