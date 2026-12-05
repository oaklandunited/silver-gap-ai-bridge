DROP POLICY IF EXISTS "Anyone can view site content" ON public.site_content;

CREATE POLICY "Public can view public site content"
ON public.site_content
FOR SELECT
TO anon
USING (
  section_key = ANY (ARRAY[
    'hero'::text,
    'problem'::text,
    'services'::text,
    'methodology'::text,
    'testimonials'::text,
    'about'::text,
    'faq'::text,
    'contact'::text,
    'footer'::text
  ])
);

CREATE POLICY "Authenticated can view public site content or admins all"
ON public.site_content
FOR SELECT
TO authenticated
USING (
  section_key = ANY (ARRAY[
    'hero'::text,
    'problem'::text,
    'services'::text,
    'methodology'::text,
    'testimonials'::text,
    'about'::text,
    'faq'::text,
    'contact'::text,
    'footer'::text
  ])
  OR (SELECT public.has_role((SELECT auth.uid()), 'admin'::public.app_role))
);

DROP POLICY IF EXISTS "Anyone can read public assets" ON storage.objects;