import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { openCookieSettings } from "@/components/CookieConsentBanner";
import { Wordmark } from "@/components/Wordmark";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-warm">
      <header className="border-b border-border/60 bg-background/80">
        <div className="container mx-auto flex items-center h-16 px-6">
          <Link to="/" className="text-foreground">
            <Wordmark
              showMark
              className="font-serif text-xl font-bold tracking-tight"
              accentClassName="text-orange"
            />
          </Link>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-6 py-16 text-center space-y-6">
        <p className="text-sm font-semibold text-accent font-sans tracking-wide">Page not found</p>
        <h1 className="text-4xl md:text-5xl font-bold font-serif text-foreground max-w-[18ch] leading-tight">
          We couldn’t find that page.
        </h1>
        <p className="text-lg text-muted-foreground font-sans max-w-[42ch]">
          The link may be outdated, or the page may have moved. Head home to continue exploring training and free tools.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <Button variant="accent" size="lg" asChild>
            <Link to="/">Return home</Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link to="/#contact">Contact us</Link>
          </Button>
        </div>
        <div className="pt-8 flex items-center justify-center gap-6 text-sm text-muted-foreground font-sans">
          <Link to="/privacy" className="underline underline-offset-4 hover:text-foreground min-h-11 inline-flex items-center">
            Privacy Policy
          </Link>
          <button
            type="button"
            onClick={openCookieSettings}
            className="underline underline-offset-4 hover:text-foreground min-h-11 inline-flex items-center"
          >
            Cookie settings
          </button>
        </div>
      </main>
    </div>
  );
};

export default NotFound;
