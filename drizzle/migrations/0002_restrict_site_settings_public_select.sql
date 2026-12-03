DROP POLICY IF EXISTS "Anyone can view site settings" ON public.site_settings;

CREATE POLICY "Public can view public site settings"
ON public.site_settings
FOR SELECT
TO anon
USING (section_key IN ('branding', 'imagery', 'theme'));

CREATE POLICY "Authenticated can view public site settings or super admins all"
ON public.site_settings
FOR SELECT
TO authenticated
USING (
  section_key IN ('branding', 'imagery', 'theme')
  OR (SELECT public.is_super_admin((SELECT auth.uid())))
);