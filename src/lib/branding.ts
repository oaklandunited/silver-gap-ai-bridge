import { useSiteSettings } from "@/lib/siteSettings";

export const brandingDefaults = {
  site_name: "The Silver Gap",
  accent_word: "Gap",
  tagline: "Practical, privacy-first AI training for experienced professionals.",
  email: "info@thesilvergap.com",
  phone: "(561) 916-5554",
};

/** How the settings are stored. */
export type Branding = typeof brandingDefaults;

/** Ready-to-use values for the interface. */
export type BrandingView = {
  siteName: string;
  accentWord: string;
  tagline: string;
  email: string;
  phone: string;
  phoneDigits: string;
  phoneHref: string;
};

/** The site's own name, tagline and contact details, as set in the owner area. */
export function useBranding(): BrandingView {
  const c = useSiteSettings<Branding>("branding", brandingDefaults);

  const siteName =
    String(c.site_name ?? brandingDefaults.site_name).trim() || brandingDefaults.site_name;
  const accentWord = String(c.accent_word ?? brandingDefaults.accent_word).trim();
  const tagline =
    String(c.tagline ?? brandingDefaults.tagline).trim() || brandingDefaults.tagline;
  const email = String(c.email ?? brandingDefaults.email).trim() || brandingDefaults.email;
  const phone = String(c.phone ?? brandingDefaults.phone).trim() || brandingDefaults.phone;
  const phoneDigits = phone.replace(/\D/g, "");

  return {
    siteName,
    accentWord,
    tagline,
    email,
    phone,
    phoneDigits,
    phoneHref: `tel:+1${phoneDigits}`,
  };
}
