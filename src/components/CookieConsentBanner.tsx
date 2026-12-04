import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  needsAnswer,
  onConsentChange,
  readChoice,
  saveChoices,
  type Purpose,
} from "@/lib/consent";

const PURPOSES: Purpose[] = ["analytics", "advertising"];
const OPEN_SETTINGS_EVENT = "open-cookie-settings";

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));
}

function isGpcEnabled(): boolean {
  return (
    typeof navigator !== "undefined" &&
    (navigator as unknown as { globalPrivacyControl?: boolean }).globalPrivacyControl === true
  );
}

export function CookieConsentBanner({ appContentId }: { appContentId: string }) {
  const { pathname } = useLocation();
  const [showBanner, setShowBanner] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [analyticsOn, setAnalyticsOn] = useState(false);
  const [advertisingOn, setAdvertisingOn] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const gpc = isGpcEnabled();

  const syncSwitches = () => {
    setAnalyticsOn(!gpc && readChoice("analytics") === "granted");
    setAdvertisingOn(!gpc && readChoice("advertising") === "granted");
  };

  useEffect(() => {
    let active = true;
    const check = () => {
      void needsAnswer(PURPOSES).then((needed) => {
        if (active) setShowBanner(needed);
      });
    };
    check();
    const unsub = onConsentChange(() => {
      check();
      syncSwitches();
    });
    const onOpenSettings = () => {
      syncSwitches();
      setShowSettings(true);
    };
    window.addEventListener(OPEN_SETTINGS_EVENT, onOpenSettings);
    return () => {
      active = false;
      unsub();
      window.removeEventListener(OPEN_SETTINGS_EVENT, onOpenSettings);
    };
  }, [pathname]);

  // Full modal only for Cookie settings; first-visit consent uses a compact bottom bar
  // so marketing pages keep the brand/hero visible.
  const isBlockingModal = showSettings;

  // Inert background + scroll lock + focus trap for settings modal only
  useEffect(() => {
    const appEl = document.getElementById(appContentId) as (HTMLElement & { inert?: boolean }) | null;
    if (!isBlockingModal) {
      if (appEl) appEl.inert = false;
      document.body.style.overflow = "";
      return;
    }
    if (appEl) appEl.inert = true;
    document.body.style.overflow = "hidden";

    const container = dialogRef.current;
    const focusables = () =>
      Array.from(
        container?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      );
    focusables()[0]?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusables();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      if (appEl) appEl.inert = false;
      document.body.style.overflow = "";
    };
  }, [isBlockingModal, appContentId]);

  // Pad page bottom while the non-blocking consent bar is shown
  useEffect(() => {
    if (!showBanner || showSettings) {
      document.body.style.paddingBottom = "";
      return;
    }
    const updatePadding = () => {
      const height = panelRef.current?.offsetHeight ?? 0;
      document.body.style.paddingBottom = height > 0 ? `${height}px` : "";
    };
    updatePadding();
    window.addEventListener("resize", updatePadding);
    return () => {
      window.removeEventListener("resize", updatePadding);
      document.body.style.paddingBottom = "";
    };
  }, [showBanner, showSettings]);

  const handleRejectAll = () => {
    saveChoices({ analytics: "denied", advertising: "denied" });
    setShowBanner(false);
    setShowSettings(false);
  };

  const handleAcceptAll = () => {
    saveChoices({ analytics: "granted", advertising: "granted" });
    setShowBanner(false);
    setShowSettings(false);
  };

  const handleSaveSettings = () => {
    saveChoices({
      analytics: analyticsOn ? "granted" : "denied",
      advertising: advertisingOn ? "granted" : "denied",
    });
    setShowBanner(false);
    setShowSettings(false);
  };

  const openSettings = () => {
    syncSwitches();
    setShowSettings(true);
  };

  if (!showBanner && !showSettings) return null;

  const bannerBody = (
    <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-6">
      <div className="space-y-1 flex-1 min-w-0">
        <h2 className="font-serif text-lg font-bold text-foreground">Your privacy choices</h2>
        <p className="text-sm leading-relaxed text-muted-foreground font-sans">
          We count visits without identifying you. Accepting also measures clicks and ads.{" "}
          <Link to="/privacy" className="text-accent underline underline-offset-4 hover:text-accent/80">
            Privacy Policy
          </Link>
        </p>
      </div>
      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 shrink-0">
        <Button type="button" variant="outline" onClick={handleRejectAll} className="min-h-11 font-semibold">
          Reject all
        </Button>
        <Button type="button" variant="accent" onClick={handleAcceptAll} className="min-h-11 font-semibold">
          Accept all
        </Button>
        <Button type="button" variant="ghost" onClick={openSettings} className="text-muted-foreground min-h-11">
          Cookie settings
        </Button>
      </div>
    </div>
  );

  const settingsBody = (
    <div className="space-y-5">
      <div className="space-y-1">
        <h2 className="font-serif text-xl font-bold text-foreground">Cookie settings</h2>
        <p className="text-sm text-muted-foreground font-sans">
          We count visits without identifying you. Choose what else you allow below.
        </p>
      </div>

      {gpc && (
        <p className="text-sm rounded-md bg-muted px-3 py-2 text-foreground font-sans">
          Your browser's Global Privacy Control signal applies, so optional tracking is turned off.
        </p>
      )}

      <div className="divide-y divide-border rounded-lg border border-border">
        <div className="flex items-start justify-between gap-4 p-4">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-foreground font-sans">Necessary</p>
            <p className="text-xs text-muted-foreground font-sans">
              Always active. Keeps the site working reliably and remembers your privacy choices.
            </p>
          </div>
          <span className="text-xs font-medium text-muted-foreground whitespace-nowrap">Always on</span>
        </div>

        <div className="flex items-start justify-between gap-4 p-4">
          <div className="space-y-1">
            <label htmlFor="consent-analytics" className="text-sm font-semibold text-foreground font-sans">
              Analytics, provided by Lovable
            </label>
            <p className="text-xs text-muted-foreground font-sans">
              We count visits without identifying you. Accepting also measures clicks to help us improve the site.
            </p>
          </div>
          <Switch
            id="consent-analytics"
            checked={gpc ? false : analyticsOn}
            disabled={gpc}
            onCheckedChange={setAnalyticsOn}
          />
        </div>

        <div className="flex items-start justify-between gap-4 p-4">
          <div className="space-y-1">
            <label htmlFor="consent-advertising" className="text-sm font-semibold text-foreground font-sans">
              Advertising, provided by Meta
            </label>
            <p className="text-xs text-muted-foreground font-sans">
              Uses advertising cookies to measure visits and Starter Kit downloads from our Facebook and Instagram ads.
            </p>
          </div>
          <Switch
            id="consent-advertising"
            checked={gpc ? false : advertisingOn}
            disabled={gpc}
            onCheckedChange={setAdvertisingOn}
          />
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Button type="button" variant="accent" onClick={handleSaveSettings}>
          Save preferences
        </Button>
      </div>
    </div>
  );

  if (!isBlockingModal) {
    return (
      <div
        ref={panelRef}
        className="fixed bottom-0 inset-x-0 z-50 border-t border-border bg-card/95 backdrop-blur-md shadow-lg px-4 sm:px-6 py-4"
        role="region"
        aria-label="Your privacy choices"
      >
        <div className="container mx-auto max-w-5xl">{bannerBody}</div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/60 p-4">
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Cookie settings"
        className="w-full max-w-lg rounded-xl border border-border bg-card p-6 shadow-2xl"
      >
        {settingsBody}
      </div>
    </div>
  );
}