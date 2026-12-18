-- Deutsch Master — RLS performance + exposed SECURITY DEFINER hardening.
-- Staging only first. Preserve every existing access decision; this migration
-- changes execution shape, not the identity/tenant/assignment predicates.
--
-- 1) Internal SECURITY DEFINER implementations move to the non-exposed
--    private schema, use an empty search_path, and fully qualify all objects.
-- 2) Existing public function signatures remain available as SECURITY INVOKER
--    compatibility wrappers, so RLS policies and existing SQL callers keep
--    their function names and result contracts.
-- 3) RLS auth.uid() calls are wrapped in scalar SELECTs for statement-level
--    initPlan evaluation.
-- 4) Duplicate permissive SELECT policies on profiles/user_progress are
--    consolidated with explicit OR logic identical to the former policies.

BEGIN;

CREATE SCHEMA IF NOT EXISTS private;
REVOKE ALL ON SCHEMA private FROM PUBLIC, anon;
GRANT USAGE ON SCHEMA private TO authenticated, service_role;

-- ---------------------------------------------------------------------------
-- Private authorization helpers. These deliberately remain SECURITY DEFINER
-- because they must inspect RLS-protected membership/assignment rows without
-- recursive policy evaluation. Their bodies are fully qualified and the
-- search_path is empty.
-- ---------------------------------------------------------------------------

CREATE OR REPLACE FUNCTION private.is_platform_owner()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $fn$
  SELECT EXISTS (
    SELECT 1
    FROM public.platform_owners po
    WHERE po.user_id = (SELECT auth.uid())
  );
$fn$;

CREATE OR REPLACE FUNCTION private.academy_role(p_academy uuid)
RETURNS text
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $fn$
  SELECT m.role
  FROM public.academy_members m
  WHERE m.academy_id = p_academy
    AND m.user_id = (SELECT auth.uid())
    AND m.status = 'active'
  LIMIT 1;
$fn$;

CREATE OR REPLACE FUNCTION private.is_academy_member(p_academy uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $fn$
  SELECT EXISTS (
    SELECT 1
    FROM public.academy_members m
    WHERE m.academy_id = p_academy
      AND m.user_id = (SELECT auth.uid())
      AND m.status = 'active'
  );
$fn$;

CREATE OR REPLACE FUNCTION private.is_academy_manager(p_academy uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $fn$
  SELECT private.is_platform_owner() OR EXISTS (
    SELECT 1
    FROM public.academy_members m
    WHERE m.academy_id = p_academy
      AND m.user_id = (SELECT auth.uid())
      AND m.status = 'active'
      AND m.role IN ('academy_owner','academy_admin')
  );
$fn$;

CREATE OR REPLACE FUNCTION private.class_academy(p_class uuid)
RETURNS uuid
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $fn$
  SELECT c.academy_id
  FROM public.classes c
  WHERE c.id = p_class
  LIMIT 1;
$fn$;

CREATE OR REPLACE FUNCTION private.is_class_teacher(p_class uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $fn$
  SELECT EXISTS (
    SELECT 1
    FROM public.class_teachers t
    WHERE t.class_id = p_class
      AND t.teacher_id = (SELECT auth.uid())
  )
  OR private.is_academy_manager(private.class_academy(p_class))
  OR private.is_platform_owner();
$fn$;

CREATE OR REPLACE FUNCTION private.is_class_student(p_class uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $fn$
  SELECT EXISTS (
    SELECT 1
    FROM public.class_enrollments e
    WHERE e.class_id = p_class
      AND e.student_id = (SELECT auth.uid())
  );
$fn$;

-- Preserve the progress RPC contract while moving privileged execution into
-- private, ownership-checked implementations.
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
  ON CONFLICT (user_id) DO NOTHING;

  RETURN QUERY
  SELECT up.id, up.user_id, up.state, up.version, up.updated_at
  FROM public.user_progress up
  WHERE up.user_id = p_user_id;
END;
$fn$;

CREATE OR REPLACE FUNCTION private.update_user_progress(
  p_user_id uuid,
  p_state jsonb,
  p_expected_version bigint,
  p_device_id text
)
RETURNS TABLE (
  success boolean,
  new_version bigint,
  current_state jsonb,
  current_version bigint
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $fn$
DECLARE
  v_current_version bigint;
  v_current_state jsonb;
BEGIN
  IF p_user_id IS DISTINCT FROM (SELECT auth.uid()) THEN
    RAISE EXCEPTION 'not authorized: p_user_id must equal auth.uid()'
      USING ERRCODE = '42501';
  END IF;

  SELECT up.version, up.state
  INTO v_current_version, v_current_state
  FROM public.user_progress up
  WHERE up.user_id = p_user_id;

  IF NOT FOUND THEN
    INSERT INTO public.user_progress (user_id, state, version, device_id)
    VALUES (p_user_id, p_state, 1, p_device_id)
    RETURNING public.user_progress.version, public.user_progress.state
    INTO v_current_version, v_current_state;

    RETURN QUERY
    SELECT true, v_current_version, v_current_state, v_current_version;
    RETURN;
  END IF;

  IF p_expected_version IS NOT NULL
     AND v_current_version <> p_expected_version THEN
    RETURN QUERY
    SELECT false, v_current_version, v_current_state, v_current_version;
    RETURN;
  END IF;

  UPDATE public.user_progress up
  SET state = p_state,
      version = v_current_version + 1,
      device_id = p_device_id,
      updated_at = pg_catalog.now()
  WHERE up.user_id = p_user_id
  RETURNING up.version, up.state
  INTO v_current_version, v_current_state;

  RETURN QUERY
  SELECT true, v_current_version, v_current_state, v_current_version;
END;
$fn$;

-- Private function grants. The schema itself is not part of the default
-- exposed Data API schemas; only authenticated/service_role may execute.
REVOKE ALL ON FUNCTION private.is_platform_owner() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION private.academy_role(uuid) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION private.is_academy_member(uuid) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION private.is_academy_manager(uuid) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION private.class_academy(uuid) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION private.is_class_teacher(uuid) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION private.is_class_student(uuid) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION private.get_or_create_user_progress(uuid,jsonb) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION private.update_user_progress(uuid,jsonb,bigint,text) FROM PUBLIC, anon, authenticated;

GRANT EXECUTE ON FUNCTION private.is_platform_owner() TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION private.academy_role(uuid) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION private.is_academy_member(uuid) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION private.is_academy_manager(uuid) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION private.class_academy(uuid) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION private.is_class_teacher(uuid) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION private.is_class_student(uuid) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION private.get_or_create_user_progress(uuid,jsonb) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION private.update_user_progress(uuid,jsonb,bigint,text) TO authenticated, service_role;

-- ---------------------------------------------------------------------------
-- Public SECURITY INVOKER compatibility wrappers. They preserve the same
-- names, signatures, return values, and caller-identity semantics.
-- ---------------------------------------------------------------------------

CREATE OR REPLACE FUNCTION public.is_platform_owner()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = ''
AS $fn$
  SELECT private.is_platform_owner();
$fn$;

CREATE OR REPLACE FUNCTION public.academy_role(p_academy uuid)
RETURNS text
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = ''
AS $fn$
  SELECT private.academy_role(p_academy);
$fn$;

CREATE OR REPLACE FUNCTION public.is_academy_member(p_academy uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = ''
AS $fn$
  SELECT private.is_academy_member(p_academy);
$fn$;

CREATE OR REPLACE FUNCTION public.is_academy_manager(p_academy uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = ''
AS $fn$
  SELECT private.is_academy_manager(p_academy);
$fn$;

CREATE OR REPLACE FUNCTION public.class_academy(p_class uuid)
RETURNS uuid
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = ''
AS $fn$
  SELECT private.class_academy(p_class);
$fn$;

CREATE OR REPLACE FUNCTION public.is_class_teacher(p_class uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = ''
AS $fn$
  SELECT private.is_class_teacher(p_class);
$fn$;

CREATE OR REPLACE FUNCTION public.is_class_student(p_class uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = ''
AS $fn$
  SELECT private.is_class_student(p_class);
$fn$;

CREATE OR REPLACE FUNCTION public.get_or_create_user_progress(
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
LANGUAGE sql
SECURITY INVOKER
SET search_path = ''
AS $fn$
  SELECT * FROM private.get_or_create_user_progress(p_user_id, p_initial_state);
$fn$;

CREATE OR REPLACE FUNCTION public.update_user_progress(
  p_user_id uuid,
  p_state jsonb,
  p_expected_version bigint,
  p_device_id text
)
RETURNS TABLE (
  success boolean,
  new_version bigint,
  current_state jsonb,
  current_version bigint
)
LANGUAGE sql
SECURITY INVOKER
SET search_path = ''
AS $fn$
  SELECT * FROM private.update_user_progress(
    p_user_id, p_state, p_expected_version, p_device_id
  );
$fn$;

-- Only signed-in users and trusted service-role tooling may call the public
-- wrappers. No public/anon execution remains.
REVOKE ALL ON FUNCTION public.is_platform_owner() FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.academy_role(uuid) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.is_academy_member(uuid) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.is_academy_manager(uuid) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.class_academy(uuid) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.is_class_teacher(uuid) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.is_class_student(uuid) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.get_or_create_user_progress(uuid,jsonb) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.update_user_progress(uuid,jsonb,bigint,text) FROM PUBLIC, anon;

GRANT EXECUTE ON FUNCTION public.is_platform_owner() TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.academy_role(uuid) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.is_academy_member(uuid) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.is_academy_manager(uuid) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.class_academy(uuid) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.is_class_teacher(uuid) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.is_class_student(uuid) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.get_or_create_user_progress(uuid,jsonb) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.update_user_progress(uuid,jsonb,bigint,text) TO authenticated, service_role;

-- ---------------------------------------------------------------------------
-- RLS policy performance: evaluate auth.uid() once per statement.
-- The AI learning-events SELECT policy already uses this pattern.
-- ---------------------------------------------------------------------------

ALTER POLICY auth_events_insert_own ON public.auth_events
  WITH CHECK (((SELECT auth.uid()) = user_id) OR user_id IS NULL);
ALTER POLICY auth_events_select_own ON public.auth_events
  USING ((SELECT auth.uid()) = user_id);

ALTER POLICY enroll_select_scoped ON public.class_enrollments
  USING (
    student_id = (SELECT auth.uid())
    OR public.is_platform_owner()
    OR public.is_class_teacher(class_id)
    OR public.is_academy_manager(public.class_academy(class_id))
  );

ALTER POLICY cteacher_select_member ON public.class_teachers
  USING (
    public.is_platform_owner()
    OR public.is_academy_member(public.class_academy(class_id))
    OR teacher_id = (SELECT auth.uid())
  );

ALTER POLICY classes_select_member ON public.classes
  USING (
    public.is_platform_owner()
    OR public.is_academy_manager(academy_id)
    OR EXISTS (
      SELECT 1
      FROM public.class_teachers t
      WHERE t.class_id = classes.id
        AND t.teacher_id = (SELECT auth.uid())
    )
    OR EXISTS (
      SELECT 1
      FROM public.class_enrollments e
      WHERE e.class_id = classes.id
        AND e.student_id = (SELECT auth.uid())
    )
  );

ALTER POLICY consent_insert_own ON public.consent_records
  WITH CHECK (user_id = (SELECT auth.uid()));
ALTER POLICY consent_select_own ON public.consent_records
  USING (user_id = (SELECT auth.uid()));

ALTER POLICY devices_delete_own ON public.devices
  USING ((SELECT auth.uid()) = user_id);
ALTER POLICY devices_insert_own ON public.devices
  WITH CHECK ((SELECT auth.uid()) = user_id);
ALTER POLICY devices_select_own ON public.devices
  USING ((SELECT auth.uid()) = user_id);
ALTER POLICY devices_update_own ON public.devices
  USING ((SELECT auth.uid()) = user_id)
  WITH CHECK ((SELECT auth.uid()) = user_id);

ALTER POLICY profiles_delete_own ON public.profiles
  USING ((SELECT auth.uid()) = id);
ALTER POLICY profiles_insert_own ON public.profiles
  WITH CHECK ((SELECT auth.uid()) = id);
ALTER POLICY profiles_update_own ON public.profiles
  USING ((SELECT auth.uid()) = id)
  WITH CHECK ((SELECT auth.uid()) = id);

ALTER POLICY sync_queue_delete_own ON public.sync_queue
  USING ((SELECT auth.uid()) = user_id);
ALTER POLICY sync_queue_insert_own ON public.sync_queue
  WITH CHECK ((SELECT auth.uid()) = user_id);
ALTER POLICY sync_queue_select_own ON public.sync_queue
  USING ((SELECT auth.uid()) = user_id);
ALTER POLICY sync_queue_update_own ON public.sync_queue
  USING ((SELECT auth.uid()) = user_id)
  WITH CHECK ((SELECT auth.uid()) = user_id);

ALTER POLICY user_progress_delete_own ON public.user_progress
  USING ((SELECT auth.uid()) = user_id);
ALTER POLICY user_progress_insert_own ON public.user_progress
  WITH CHECK ((SELECT auth.uid()) = user_id);
ALTER POLICY user_progress_update_own ON public.user_progress
  USING ((SELECT auth.uid()) = user_id)
  WITH CHECK ((SELECT auth.uid()) = user_id);

-- Preserve profiles read access as the union of own-profile, active same-
-- academy membership, and platform-owner access. One permissive SELECT policy
-- now encodes the same three alternatives.
DROP POLICY IF EXISTS profiles_select_own ON public.profiles;
DROP POLICY IF EXISTS profiles_academy_read ON public.profiles;
CREATE POLICY profiles_select_scoped ON public.profiles
  FOR SELECT
  USING (
    id = (SELECT auth.uid())
    OR EXISTS (
      SELECT 1
      FROM public.academy_members me
      JOIN public.academy_members other
        ON other.academy_id = me.academy_id
      WHERE me.user_id = (SELECT auth.uid())
        AND me.status = 'active'
        AND other.user_id = profiles.id
        AND other.status = 'active'
    )
    OR public.is_platform_owner()
  );

-- Preserve learner self-read plus existing assigned-teacher and
-- academy-owner/admin progress visibility. No other class/student access is
-- introduced by this consolidation.
DROP POLICY IF EXISTS user_progress_select_own ON public.user_progress;
DROP POLICY IF EXISTS progress_teacher_read ON public.user_progress;
CREATE POLICY user_progress_select_scoped ON public.user_progress
  FOR SELECT
  USING (
    user_id = (SELECT auth.uid())
    OR EXISTS (
      SELECT 1
      FROM public.class_enrollments e
      JOIN public.class_teachers t
        ON t.class_id = e.class_id
      WHERE e.student_id = user_progress.user_id
        AND t.teacher_id = (SELECT auth.uid())
    )
    OR EXISTS (
      SELECT 1
      FROM public.academy_members sm
      JOIN public.academy_members vm
        ON vm.academy_id = sm.academy_id
      WHERE sm.user_id = user_progress.user_id
        AND sm.status = 'active'
        AND vm.user_id = (SELECT auth.uid())
        AND vm.status = 'active'
        AND vm.role IN ('academy_owner','academy_admin')
    )
    OR public.is_platform_owner()
  );

COMMIT;
