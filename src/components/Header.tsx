import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Wordmark } from "@/components/Wordmark";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Curriculum", href: "/#curriculum" },
  { label: "How it works", href: "#methodology" },
  { label: "What you'll practice", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "AI Starter Kit", href: "/ai-starter-kit" },
];

const Header = () => {
  const { user } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const overHero = !scrolled && !mobileOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,box-shadow] duration-200 ease-out ${
        overHero
          ? "bg-transparent border-b border-transparent"
          : "bg-background/95 backdrop-blur-md border-b border-border shadow-sm"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between h-16 px-6">
        <a
          href="#"
          className={`transition-colors duration-200 ${
            overHero ? "text-primary-foreground" : "text-foreground"
          }`}
        >
          <Wordmark className="font-serif text-2xl font-bold tracking-tight" accentClassName="text-orange" />
        </a>

        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`text-sm font-medium transition-colors duration-200 ${
                overHero
                  ? "text-primary-foreground/85 hover:text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {l.label}
            </a>
          ))}
          <a
            href={user ? "/dashboard" : "/auth"}
            className={`text-sm font-medium transition-colors duration-200 ${
              overHero
                ? "text-primary-foreground/85 hover:text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {user ? "Portal" : "Sign in"}
          </a>
          <Button variant="accent" size="sm" asChild>
            <a href="#contact">Get started</a>
          </Button>
        </nav>

        <button
          className={`md:hidden transition-colors duration-200 ${overHero ? "text-primary-foreground" : "text-foreground"}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-background border-b border-border px-6 pb-6 space-y-4">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setMobileOpen(false)} className="block text-base font-medium text-muted-foreground hover:text-foreground">
              {l.label}
            </a>
          ))}
          <a href={user ? "/dashboard" : "/auth"} onClick={() => setMobileOpen(false)} className="block text-base font-medium text-muted-foreground hover:text-foreground">
            {user ? "Portal" : "Sign in"}
          </a>
          <Button variant="accent" className="w-full" asChild>
            <a href="#contact" onClick={() => setMobileOpen(false)}>Get started</a>
          </Button>
        </div>
      )}
    </header>
  );
};

export default Header;
