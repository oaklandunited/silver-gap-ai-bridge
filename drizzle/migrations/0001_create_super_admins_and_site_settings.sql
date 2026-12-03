-- Super admin allow-list: which accounts own the owner-only area
CREATE TABLE public.super_admins (
  user_id uuid PRIMARY KEY,
  created_at timestamp with time zone NOT NULL DEFAULT now()
);

GRANT SELECT ON public.super_admins TO authenticated;
GRANT ALL ON public.super_admins TO service_role;

ALTER TABLE public.super_admins ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own super admin row"
  ON public.super_admins FOR SELECT TO authenticated
  USING ((select auth.uid()) = user_id);

-- Helper: is this account on the allow-list?
CREATE OR REPLACE FUNCTION public.is_super_admin(_user_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  select exists (
    select 1 from public.super_admins where user_id = _user_id
  )
$$;

REVOKE EXECUTE ON FUNCTION public.is_super_admin(uuid) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.is_super_admin(uuid) TO authenticated, service_role;

CREATE POLICY "Super admins can add super admins"
  ON public.super_admins FOR INSERT TO authenticated
  WITH CHECK ((select public.is_super_admin((select auth.uid()))));

CREATE POLICY "Super admins can remove super admins"
  ON public.super_admins FOR DELETE TO authenticated
  USING ((select public.is_super_admin((select auth.uid()))));

-- Site settings: branding, imagery, theming for the public site
CREATE TABLE public.site_settings (
  section_key text PRIMARY KEY,
  content jsonb NOT NULL DEFAULT '{}'::jsonb,
  updated_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_by uuid
);

GRANT SELECT ON public.site_settings TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.site_settings TO authenticated;
GRANT ALL ON public.site_settings TO service_role;

ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view site settings"
  ON public.site_settings FOR SELECT TO public
  USING (true);

CREATE POLICY "Super admins can add site settings"
  ON public.site_settings FOR INSERT TO authenticated
  WITH CHECK ((select public.is_super_admin((select auth.uid()))));

CREATE POLICY "Super admins can change site settings"
  ON public.site_settings FOR UPDATE TO authenticated
  USING ((select public.is_super_admin((select auth.uid()))))
  WITH CHECK ((select public.is_super_admin((select auth.uid()))));

CREATE POLICY "Super admins can delete site settings"
  ON public.site_settings FOR DELETE TO authenticated
  USING ((select public.is_super_admin((select auth.uid()))));

CREATE TRIGGER update_site_settings_updated_at
  BEFORE UPDATE ON public.site_settings
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Seed: the account that owns this setup is the only super admin
INSERT INTO public.super_admins (user_id)
SELECT id FROM auth.users WHERE email = 'ai.legaltechnology@gmail.com'
ON CONFLICT (user_id) DO NOTHING;