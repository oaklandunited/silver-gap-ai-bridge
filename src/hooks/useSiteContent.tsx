import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

const cache: Record<string, any> = {};
let fetched = false;
let listeners: (() => void)[] = [];

const fetchAll = async () => {
  if (fetched) return;
  const { data } = await supabase.from("site_content").select("section_key, content");
  if (data) {
    data.forEach((row: any) => { cache[row.section_key] = row.content; });
    fetched = true;
    listeners.forEach((fn) => fn());
  }
};

export function useSiteContent<T = Record<string, any>>(sectionKey: string, defaults: T): T {
  const [content, setContent] = useState<T>(() => {
    const cached = cache[sectionKey];
    return cached ? { ...defaults, ...cached } : defaults;
  });

  useEffect(() => {
    fetchAll();
    const update = () => {
      const cached = cache[sectionKey];
      if (cached) setContent({ ...defaults, ...cached });
    };
    listeners.push(update);
    // If already fetched, apply immediately
    if (fetched) update();
    return () => { listeners = listeners.filter((l) => l !== update); };
  }, [sectionKey]);

  return content;
}
