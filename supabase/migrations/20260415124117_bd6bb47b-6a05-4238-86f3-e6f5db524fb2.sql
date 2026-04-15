-- 1. Drop self-enrollment policy on enrollments
DROP POLICY IF EXISTS "Users can enroll themselves" ON public.enrollments;

-- 2. Fix student_progress INSERT policy to check enrollment
DROP POLICY IF EXISTS "Users can update own progress" ON public.student_progress;
CREATE POLICY "Users can insert own progress"
ON public.student_progress
FOR INSERT
TO authenticated
WITH CHECK (
  auth.uid() = user_id
  AND EXISTS (
    SELECT 1 FROM public.training_materials tm
    JOIN public.enrollments e ON e.workshop_id = tm.workshop_id
    WHERE tm.id = material_id
      AND e.user_id = auth.uid()
      AND e.status = 'active'
  )
);

-- 3. Fix student_progress UPDATE policy to also check enrollment
DROP POLICY IF EXISTS "Users can modify own progress" ON public.student_progress;
CREATE POLICY "Users can modify own progress"
ON public.student_progress
FOR UPDATE
TO authenticated
USING (
  auth.uid() = user_id
  AND EXISTS (
    SELECT 1 FROM public.training_materials tm
    JOIN public.enrollments e ON e.workshop_id = tm.workshop_id
    WHERE tm.id = material_id
      AND e.user_id = auth.uid()
      AND e.status = 'active'
  )
);

-- 4. Explicit deny on user_roles for non-admin INSERT/UPDATE/DELETE
-- RLS is already enabled and no INSERT policy exists (default deny), but let's be explicit
-- We add a policy that only admins can manage roles
CREATE POLICY "Only admins can manage roles"
ON public.user_roles
FOR ALL
TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role))
WITH CHECK (has_role(auth.uid(), 'admin'::app_role));