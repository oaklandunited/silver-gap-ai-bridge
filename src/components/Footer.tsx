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
    { label: "Services", href: "/#services" },
    { label: "AI Starter Kit", href: "/ai-starter-kit" },
    { label: "FAQ", href: "/#faq" },
    { label: "Contact", href: "/#contact" },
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
          <div className="space-y-2 text-center md:text-left">
            <Wordmark
              showMark
              className="font-serif text-2xl font-bold tracking-[-0.025em] text-primary-foreground"
              accentClassName="text-orange-bright"
            />
            <p className="text-sm text-primary-foreground/75 font-sans">{tagline}</p>
            <p className="text-sm text-primary-foreground/80 font-sans">
              <a href={`mailto:${email}`} className="hover:text-orange-bright transition-colors">{email}</a>
              <span className="mx-2 text-primary-foreground/40">·</span>
              <a href={phoneHref} className="hover:text-orange-bright transition-colors">{phone}</a>
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6">
            {links.map((link: { label: string; href: string }) => {
              const raw = String(link.href ?? "").trim();
              const target = raw.startsWith("#") ? `/${raw}` : raw;
              const isExternal = /^(https?:\/\/|mailto:|tel:)/i.test(target);
              const cls = "inline-flex items-center min-h-11 text-sm text-primary-foreground/75 hover:text-primary-foreground transition-colors font-sans";
              return isExternal ? (
                <a key={link.label} href={target} className={cls}>
                  {link.label}
                </a>
              ) : (
                <Link key={link.label} to={target || "/"} className={cls}>
                  {link.label}
                </Link>
              );
            })}
            <Link
              to="/privacy"
              className="inline-flex items-center min-h-11 text-sm text-primary-foreground/75 hover:text-primary-foreground transition-colors font-sans"
            >
              Privacy Policy
            </Link>
            <Button
              variant="link"
              type="button"
              onClick={openCookieSettings}
              className="min-h-11 text-sm text-primary-foreground/75 hover:text-primary-foreground transition-colors font-sans"
            >
              Cookie settings
            </Button>
          </div>
        </div>

        <nav aria-label="Social links" className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <span className="mr-2 text-base text-primary-foreground/85">Connect with us</span>
          {socialLinks.map(({ label, url, Icon }) => (
            <Button key={label} variant="ghost" asChild className="text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
              <a href={url} target="_blank" rel="noopener noreferrer"><Icon className="mr-2 h-5 w-5" aria-hidden="true" />{label}<span className="sr-only"> (opens in a new tab)</span></a>
            </Button>
          ))}
        </nav>

        <div className="mt-8 pt-6 border-t border-primary-foreground/15 text-center">
          <p className="text-xs text-primary-foreground/65 font-sans">
            © {new Date().getFullYear()} {siteName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
