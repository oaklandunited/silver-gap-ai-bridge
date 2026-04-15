CREATE POLICY "Anyone can view material metadata"
ON public.training_materials
FOR SELECT
TO public
USING (true);