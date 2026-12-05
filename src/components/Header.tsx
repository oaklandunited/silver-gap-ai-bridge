import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Wordmark } from "@/components/Wordmark";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Services", href: "/#services" },
  { label: "Curriculum", href: "/#curriculum" },
  { label: "Free tools", href: "/ai-skills-check" },
  { label: "AI Starter Kit", href: "/ai-starter-kit" },
  { label: "FAQ", href: "/#faq" },
];

const Header = ({ solid = false }: { solid?: boolean }) => {
  const { user } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const overHero = !solid && !scrolled && !mobileOpen;
  const linkClass = overHero
    ? "text-primary-foreground/90 hover:text-primary-foreground"
    : "text-muted-foreground hover:text-foreground";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,box-shadow] duration-200 ease-out ${
        overHero
          ? "bg-transparent border-b border-transparent"
          : "bg-background/95 backdrop-blur-md border-b border-border shadow-sm"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between gap-6 h-20 px-6">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className={`shrink-0 transition-colors duration-200 ${
            overHero
              ? "text-primary-foreground drop-shadow-[0_1px_10px_rgba(0,0,0,0.45)]"
              : "text-foreground"
          }`}
        >
          <Wordmark
            showMark
            className="font-serif text-[1.6rem] sm:text-[1.85rem] font-bold tracking-[-0.03em] leading-none"
            accentClassName={overHero ? "text-orange-bright" : "text-orange"}
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-5 whitespace-nowrap">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              to={l.href}
              className={`text-sm font-medium transition-colors duration-200 ${linkClass}`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            to={user ? "/dashboard" : "/auth"}
            className={`text-sm font-medium transition-colors duration-200 ${linkClass}`}
          >
            {user ? "Portal" : "Sign in"}
          </Link>
          {overHero ? (
            <Link
              to="/#contact"
              className={`text-sm font-medium transition-colors duration-200 ${linkClass}`}
            >
              Get started
            </Link>
          ) : (
            <Button variant="accent" size="sm" asChild>
              <Link to="/#contact">Get started</Link>
            </Button>
          )}
        </nav>

        <Button
          variant="ghost" size="icon"
          className={`lg:hidden transition-colors duration-200 ${overHero ? "text-primary-foreground" : "text-foreground"}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </Button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-background border-b border-border px-6 pb-6 space-y-4 max-h-[calc(100dvh-5rem)] overflow-y-auto">
          {navLinks.map((l) => (
            <Link key={l.href} to={l.href} onClick={() => setMobileOpen(false)} className="block text-base font-medium text-muted-foreground hover:text-foreground py-1">
              {l.label}
            </Link>
          ))}
          <Link to={user ? "/dashboard" : "/auth"} onClick={() => setMobileOpen(false)} className="block text-base font-medium text-muted-foreground hover:text-foreground py-1">
            {user ? "Portal" : "Sign in"}
          </Link>
          <Button variant="accent" className="w-full min-h-12" asChild>
            <Link to="/#contact" onClick={() => setMobileOpen(false)}>Get started</Link>
          </Button>
        </div>
      )}
    </header>
  );
};

export default Header;
