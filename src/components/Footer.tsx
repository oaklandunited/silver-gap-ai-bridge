import { Link } from "react-router-dom";
import { useSiteContent } from "@/hooks/useSiteContent";
import { useBranding } from "@/lib/branding";
import { Wordmark } from "@/components/Wordmark";
import { openCookieSettings } from "@/components/CookieConsentBanner";
import { Facebook, Instagram, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";

const defaults = {
  facebook_url: "https://www.facebook.com/1587081837814461",
  instagram_url: "https://www.instagram.com/thesilvergap/",
  linkedin_url: "https://www.linkedin.com/in/greggmaynard/",
  links: [
    { label: "Services", href: "#services" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ],
};

const Footer = () => {
  const c = useSiteContent("footer", defaults);
  const { siteName, tagline, email, phone, phoneHref } = useBranding();
  const links = Array.isArray(c.links) ? c.links : defaults.links;
  const socialLinks = [
    { label: "Facebook", url: c.facebook_url, Icon: Facebook, host: "facebook.com" },
    { label: "Instagram", url: c.instagram_url, Icon: Instagram, host: "instagram.com" },
    { label: "LinkedIn", url: c.linkedin_url, Icon: Linkedin, host: "linkedin.com" },
  ].filter(({ url, host }) => {
    try { const parsed = new URL(url); return parsed.protocol === "https:" && (parsed.hostname === host || parsed.hostname.endsWith(`.${host}`)); }
    catch { return false; }
  });

  return (
    <footer className="bg-foreground px-6 py-12">
      <div className="container mx-auto max-w-5xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <Wordmark className="font-serif text-lg font-bold text-primary-foreground" />
            <p className="text-sm text-primary-foreground/50 font-sans">{tagline}</p>
            <p className="text-sm text-primary-foreground/60 font-sans">
              <a href={`mailto:${email}`} className="hover:text-accent transition-colors">{email}</a>
              <span className="mx-2 text-primary-foreground/30">·</span>
              <a href={phoneHref} className="hover:text-accent transition-colors">{phone}</a>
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
            <Button
              variant="link"
              type="button"
              onClick={openCookieSettings}
              className="text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors font-sans"
            >
              Cookie settings
            </Button>
          </div>
        </div>

        <nav aria-label="Social links" className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <span className="mr-2 text-base text-primary-foreground/80">Connect with us</span>
          {socialLinks.map(({ label, url, Icon }) => (
            <Button key={label} variant="ghost" asChild className="text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
              <a href={url} target="_blank" rel="noopener noreferrer"><Icon className="mr-2 h-5 w-5" aria-hidden="true" />{label}<span className="sr-only"> (opens in a new tab)</span></a>
            </Button>
          ))}
        </nav>

        <div className="mt-8 pt-6 border-t border-primary-foreground/10 text-center">
          <p className="text-xs text-primary-foreground/40 font-sans">
            © {new Date().getFullYear()} {siteName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
