import { useState } from "react";
import { Menu, X, LogIn } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "How It Works", href: "#methodology" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "AI Starter Kit", href: "/ai-starter-kit" },
];

const Header = () => {
  const { user } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="container mx-auto flex items-center justify-between h-16 px-6">
        <a href="#" className="font-serif text-xl font-bold tracking-tight text-foreground">
          The Silver <span className="text-orange">Gap</span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              {l.label}
            </a>
          ))}
          <Button variant="accent" size="sm" asChild>
            <a href="#contact">Get Started</a>
          </Button>
          <Button variant="outline" size="sm" asChild>
            <a href={user ? "/dashboard" : "/auth"} className="flex items-center gap-1.5">
              <LogIn className="h-3.5 w-3.5" />
              {user ? "Dashboard" : "Log In"}
            </a>
          </Button>
        </nav>

        <button className="md:hidden text-foreground" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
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
          <Button variant="accent" className="w-full" asChild>
            <a href="#contact" onClick={() => setMobileOpen(false)}>Get Started</a>
          </Button>
          <Button variant="outline" className="w-full" asChild>
            <a href={user ? "/dashboard" : "/auth"} onClick={() => setMobileOpen(false)} className="flex items-center justify-center gap-1.5">
              <LogIn className="h-3.5 w-3.5" />
              {user ? "Dashboard" : "Log In"}
            </a>
          </Button>
        </div>
      )}
    </header>
  );
};

export default Header;
