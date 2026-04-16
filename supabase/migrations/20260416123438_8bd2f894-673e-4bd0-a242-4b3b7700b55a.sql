
INSERT INTO storage.buckets (id, name, public) VALUES ('public-assets', 'public-assets', true);

CREATE POLICY "Anyone can read public assets"
  ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'public-assets');

CREATE POLICY "Admins can upload public assets"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'public-assets' AND public.has_role(auth.uid(), 'admin'));
