import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function withAutoScrollBehavior(run: () => void) {
  const root = document.documentElement;
  const prevBehavior = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto";
  try {
    run();
  } finally {
    root.style.scrollBehavior = prevBehavior;
  }
}

function scrollToTop(smooth: boolean) {
  if (smooth && !prefersReducedMotion()) {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    return;
  }
  withAutoScrollBehavior(() => window.scrollTo(0, 0));
}

function scrollToElement(element: HTMLElement, smooth: boolean) {
  if (smooth && !prefersReducedMotion()) {
    element.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  withAutoScrollBehavior(() => element.scrollIntoView({ behavior: "auto", block: "start" }));
}

function decodeHashId(hash: string): string {
  const raw = hash.slice(1);
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

/**
 * Coordinates scroll restoration for React Router navigations:
 * - Hash links scroll the matching element into view (offset by CSS scroll-margin-top).
 * - New page routes without a hash reset to the top immediately.
 * - Same-page query-string changes (e.g. lesson/tab params) preserve scroll position.
 */
export function ScrollManager() {
  const { pathname, search, hash, key } = useLocation();
  const prevRef = useRef<{ pathname: string; search: string; hash: string; key: string } | null>(null);

  useEffect(() => {
    const prev = prevRef.current;
    prevRef.current = { pathname, search, hash, key };

    if (hash) {
      const targetId = decodeHashId(hash);
      if (!targetId) return;

      const smooth = prev !== null && prev.pathname === pathname;
      let attempts = 0;
      let timerId: number | undefined;
      let rafId = 0;

      const tryScroll = () => {
        const target = document.getElementById(targetId);
        if (target) {
          scrollToElement(target, smooth);
          return;
        }
        attempts += 1;
        if (attempts < 6) {
          timerId = window.setTimeout(() => {
            rafId = window.requestAnimationFrame(tryScroll);
          }, 30);
        }
      };

      rafId = window.requestAnimationFrame(tryScroll);
      return () => {
        window.cancelAnimationFrame(rafId);
        if (timerId !== undefined) window.clearTimeout(timerId);
      };
    }

    if (!prev) return;

    if (prev.pathname !== pathname) {
      scrollToTop(false);
      return;
    }

    if (prev.hash || (prev.search === search && prev.key !== key)) {
      scrollToTop(true);
    }
  }, [pathname, search, hash, key]);

  return null;
}
