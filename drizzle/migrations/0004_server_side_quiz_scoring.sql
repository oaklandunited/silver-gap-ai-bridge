CREATE OR REPLACE FUNCTION public.compute_student_progress_score()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_type public.material_type;
  v_questions jsonb;
  v_total integer;
  v_correct integer;
BEGIN
  SELECT tm.type, tm.content->'questions'
  INTO v_type, v_questions
  FROM public.training_materials tm
  WHERE tm.id = NEW.material_id;

  IF v_type = 'quiz' AND jsonb_typeof(v_questions) = 'array' THEN
    v_total := jsonb_array_length(v_questions);
    IF v_total > 0 THEN
      SELECT count(*)
      INTO v_correct
      FROM jsonb_array_elements(v_questions) WITH ORDINALITY AS q(item, ord)
      WHERE COALESCE(NEW.answers ->> ((q.ord - 1)::text), '') = COALESCE(q.item ->> 'correct', '');

      NEW.score := round((v_correct::numeric / v_total::numeric) * 100)::integer;
    ELSE
      NEW.score := 0;
    END IF;
  ELSE
    NEW.score := NULL;
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS compute_student_progress_score_trigger ON public.student_progress;
CREATE TRIGGER compute_student_progress_score_trigger
BEFORE INSERT OR UPDATE ON public.student_progress
FOR EACH ROW
EXECUTE FUNCTION public.compute_student_progress_score();