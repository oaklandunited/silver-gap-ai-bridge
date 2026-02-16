
-- Allow admins to read all profiles (for student management)
CREATE POLICY "Admins can view all profiles"
  ON public.profiles FOR SELECT
  USING (has_role(auth.uid(), 'admin'::app_role));

-- Allow admins to read all enrollments (for student management)
CREATE POLICY "Admins can view all enrollments"
  ON public.enrollments FOR SELECT
  USING (has_role(auth.uid(), 'admin'::app_role));

-- Allow admins to manage enrollments
CREATE POLICY "Admins can manage enrollments"
  ON public.enrollments FOR ALL
  USING (has_role(auth.uid(), 'admin'::app_role));

-- Allow admins to view all student progress
CREATE POLICY "Admins can view all progress"
  ON public.student_progress FOR SELECT
  USING (has_role(auth.uid(), 'admin'::app_role));

-- Allow admins to delete student progress (for material cleanup)
CREATE POLICY "Admins can delete progress"
  ON public.student_progress FOR DELETE
  USING (has_role(auth.uid(), 'admin'::app_role));
