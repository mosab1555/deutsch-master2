-- Repair the private progress helper after RLS hardening.
-- ON CONFLICT without an inference target preserves the previous DO NOTHING
-- behavior while avoiding PL/pgSQL ambiguity with the RETURNS TABLE user_id
-- output variable. The only current unique conflict for a generated row is
-- the per-user unique index; this remains equivalent to the former target.

CREATE OR REPLACE FUNCTION private.get_or_create_user_progress(
  p_user_id uuid,
  p_initial_state jsonb DEFAULT '{}'::jsonb
)
RETURNS TABLE (
  id bigint,
  user_id uuid,
  state jsonb,
  version bigint,
  updated_at timestamptz
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $fn$
BEGIN
  IF p_user_id IS DISTINCT FROM (SELECT auth.uid()) THEN
    RAISE EXCEPTION 'not authorized: p_user_id must equal auth.uid()'
      USING ERRCODE = '42501';
  END IF;

  INSERT INTO public.user_progress (user_id, state, version)
  VALUES (p_user_id, p_initial_state, 1)
  ON CONFLICT DO NOTHING;

  RETURN QUERY
  SELECT up.id, up.user_id, up.state, up.version, up.updated_at
  FROM public.user_progress up
  WHERE up.user_id = p_user_id;
END;
$fn$;

REVOKE ALL ON FUNCTION private.get_or_create_user_progress(uuid,jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION private.get_or_create_user_progress(uuid,jsonb) TO authenticated, service_role;
