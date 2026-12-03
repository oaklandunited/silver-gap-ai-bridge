import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

const cache: Record<string, any> = {};
let fetched = false;
let inFlight: Promise<void> | null = null;
let listeners: (() => void)[] = [];

const fetchAll = async () => {
  if (fetched) return;
  if (inFlight) return inFlight;
  inFlight = (async () => {
    const { data } = await supabase.from("site_settings").select("section_key, content");
    if (data) {
      data.forEach((row: any) => {
        cache[row.section_key] = row.content;
      });
      fetched = true;
      listeners.forEach((fn) => fn());
    }
    inFlight = null;
  })();
  return inFlight;
};

/**
 * Reads a group of owner-managed site settings (branding, imagery, theming).
 * Public visitors can read them; only a super admin can change them.
 */
export function useSiteSettings<T = Record<string, any>>(sectionKey: string, defaults: T): T {
  const [content, setContent] = useState<T>(() => {
    const cached = cache[sectionKey];
    return cached ? { ...defaults, ...cached } : defaults;
  });

  useEffect(() => {
    let active = true;
    fetchAll();
    const update = () => {
      const cached = cache[sectionKey];
      if (cached && active) setContent({ ...defaults, ...cached });
    };
    listeners.push(update);
    if (fetched) update();
    return () => {
      active = false;
      listeners = listeners.filter((l) => l !== update);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sectionKey]);

  return content;
}

export function getCachedSiteSettings(sectionKey: string): any {
  return cache[sectionKey];
}

/** Saves a group of settings and refreshes every open view immediately. */
export async function saveSiteSettings(sectionKey: string, content: Record<string, any>) {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { error } = await supabase.from("site_settings").upsert(
    {
      section_key: sectionKey,
      content,
      updated_by: user?.id ?? null,
    },
    { onConflict: "section_key" },
  );

  if (error) throw error;

  cache[sectionKey] = content;
  fetched = true;
  listeners.forEach((fn) => fn());
}
