import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { openCookieSettings } from "@/components/CookieConsentBanner";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-muted px-6">
      <div className="text-center space-y-4">
        <h1 className="mb-4 text-4xl font-bold">404</h1>
        <p className="mb-4 text-xl text-muted-foreground">Oops! Page not found</p>
        <a href="/" className="text-primary underline hover:text-primary/90">
          Return to Home
        </a>
        <div className="pt-6 flex items-center justify-center gap-4 text-sm text-muted-foreground">
          <Link to="/privacy" className="underline hover:text-foreground">
            Privacy Policy
          </Link>
          <button type="button" onClick={openCookieSettings} className="underline hover:text-foreground">
            Cookie settings
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
