import { supabase } from "@/integrations/supabase/client";

export const imageryDefaults = {
  hero_image_url: "",
  hero_alt: "Organized professional workspace for practical AI training",
};

export type Imagery = typeof imageryDefaults;

const BUCKET = "public-assets";
const MAX_BYTES = 5 * 1024 * 1024;

/** Uploads a picture to the site's asset library and returns its public address. */
export async function uploadBrandImage(file: File, folder = "hero"): Promise<string> {
  if (!file.type.startsWith("image/")) {
    throw new Error("That file is not a picture.");
  }
  if (file.size > MAX_BYTES) {
    throw new Error("That picture is larger than 5 MB. Please choose a smaller one.");
  }

  const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
  const path = `${folder}/${folder}-${Date.now()}.${ext || "jpg"}`;

  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(path, file, { contentType: file.type, upsert: true });

  if (error) throw error;

  const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
  return data.publicUrl;
}

/** Checks an address the owner pasted, so a broken link is caught before saving. */
export function normalizeImageUrl(value: string): string {
  const trimmed = value.trim();
  if (!/^https?:\/\/\S+$/i.test(trimmed)) {
    throw new Error("Enter a full web address that starts with http:// or https://");
  }
  return trimmed;
}
