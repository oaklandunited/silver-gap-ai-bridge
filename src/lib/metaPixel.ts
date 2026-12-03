import { canTrack, onConsentChange } from "@/lib/consent";

export const META_PIXEL_ID = "4687189398274770";

interface FbqFunction {
  (...args: unknown[]): void;
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push: FbqFunction;
  loaded: boolean;
  version: string;
}

declare global {
  interface Window {
    fbq?: FbqFunction;
    _fbq?: FbqFunction;
  }
}

let initialized = false;
let lastTrackedPath: string | null = null;

function ensureMetaPixelStub(): FbqFunction {
  if (window.fbq) return window.fbq;
  const fbq = function (...args: unknown[]) {
    if (fbq.callMethod) {
      fbq.callMethod.apply(fbq, args);
    } else {
      fbq.queue.push(args);
    }
  } as FbqFunction;
  fbq.queue = [];
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  window.fbq = fbq;
  if (!window._fbq) window._fbq = fbq;

  if (!document.querySelector('script[src="https://connect.facebook.net/en_US/fbevents.js"]')) {
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(script);
  }
  return fbq;
}

async function syncMetaPixelConsent(pathname: string) {
  const allowed = await canTrack("advertising");
  if (!allowed) {
    if (initialized && window.fbq) {
      window.fbq("consent", "revoke");
    }
    return;
  }

  const fbq = ensureMetaPixelStub();
  if (!initialized) {
    fbq("init", META_PIXEL_ID, {}, { agent: "lovable" });
    initialized = true;
  } else {
    fbq("consent", "grant");
  }

  if (lastTrackedPath !== pathname) {
    lastTrackedPath = pathname;
    fbq("track", "PageView");
  }
}

export function startMetaPixel(getPathname: () => string): () => void {
  void syncMetaPixelConsent(getPathname());
  return onConsentChange(() => {
    void syncMetaPixelConsent(getPathname());
  });
}

export async function trackMetaPageView(pathname: string) {
  await syncMetaPixelConsent(pathname);
}

export async function trackMetaLead(eventId?: string) {
  const allowed = await canTrack("advertising");
  if (!allowed) return;
  const fbq = ensureMetaPixelStub();
  if (!initialized) {
    fbq("init", META_PIXEL_ID, {}, { agent: "lovable" });
    initialized = true;
  }
  const id = eventId ?? `lead_${crypto.randomUUID()}`;
  fbq("track", "Lead", {}, { eventID: id });
}