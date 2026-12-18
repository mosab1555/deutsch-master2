-- Deutsch Master RLS/policy hardening integration test (pgTAP).
-- SCOPE: local or owner-approved non-production Staging only. NEVER Production.
-- The fixture identity and progress rows are inserted inside a transaction
-- and removed by ROLLBACK at the end.
--
-- Requires migration 20261218131636_rls_policy_security_hardening.sql.

CREATE EXTENSION IF NOT EXISTS pgtap;
RESET ROLE;
BEGIN;
SELECT plan(19);

-- 1. Public API wrappers are invoker functions; privileged bodies are private.
SELECT is(
  (
    SELECT count(*)::int
    FROM pg_proc p
    JOIN pg_namespace n ON n.oid = p.pronamespace
    WHERE n.nspname = 'public'
      AND p.proname = ANY(ARRAY[
        'is_platform_owner','academy_role','is_academy_member',
        'is_academy_manager','class_academy','is_class_teacher',
        'is_class_student','get_or_create_user_progress','update_user_progress'
      ])
      AND NOT p.prosecdef
  ),
  9,
  'all nine exposed helper/progress functions are SECURITY INVOKER wrappers'
);

SELECT is(
  (
    SELECT count(*)::int
    FROM pg_proc p
    JOIN pg_namespace n ON n.oid = p.pronamespace
    WHERE n.nspname = 'private'
      AND p.proname = ANY(ARRAY[
        'is_platform_owner','academy_role','is_academy_member',
        'is_academy_manager','class_academy','is_class_teacher',
        'is_class_student','get_or_create_user_progress','update_user_progress'
      ])
      AND p.prosecdef
      AND pg_catalog.array_to_string(p.proconfig, ',') = 'search_path=""'
  ),
  9,
  'all nine private implementations are SECURITY DEFINER with an empty search_path'
);

SELECT ok(
  has_schema_privilege('authenticated','private','USAGE')
  AND has_schema_privilege('service_role','private','USAGE')
  AND NOT has_schema_privilege('anon','private','USAGE'),
  'private schema usage is limited to authenticated and service_role'
);

SELECT ok(
  has_function_privilege('authenticated','public.is_platform_owner()','EXECUTE')
  AND has_function_privilege('authenticated','public.get_or_create_user_progress(uuid,jsonb)','EXECUTE')
  AND has_function_privilege('authenticated','public.update_user_progress(uuid,jsonb,bigint,text)','EXECUTE'),
  'authenticated retains the public API wrapper execution contract'
);

SELECT ok(
  NOT has_function_privilege('anon','public.is_platform_owner()','EXECUTE')
  AND NOT has_function_privilege('anon','public.get_or_create_user_progress(uuid,jsonb)','EXECUTE')
  AND NOT has_function_privilege('anon','public.update_user_progress(uuid,jsonb,bigint,text)','EXECUTE'),
  'anonymous users cannot execute authorization/progress wrappers'
);

SELECT ok(
  has_function_privilege('authenticated','private.is_platform_owner()','EXECUTE')
  AND has_function_privilege('authenticated','private.update_user_progress(uuid,jsonb,bigint,text)','EXECUTE')
  AND NOT has_function_privilege('anon','private.is_platform_owner()','EXECUTE'),
  'private helper execute grants match the wrapper/RLS caller model'
);

-- 2. Duplicate read policies are consolidated without changing their OR rules.
SELECT is(
  (SELECT count(*)::int FROM pg_policies
   WHERE schemaname='public' AND tablename='profiles' AND cmd='SELECT'),
  1,
  'profiles have one consolidated SELECT policy'
);

SELECT is(
  (SELECT count(*)::int FROM pg_policies
   WHERE schemaname='public' AND tablename='user_progress' AND cmd='SELECT'),
  1,
  'user_progress has one consolidated SELECT policy'
);

SELECT is(
  (
    SELECT count(*)::int
    FROM pg_policies
    WHERE schemaname='public'
      AND (
        (coalesce(qual,'') LIKE '%auth.uid()%' AND coalesce(qual,'') NOT LIKE '%SELECT auth.uid()%')
        OR
        (coalesce(with_check,'') LIKE '%auth.uid()%' AND coalesce(with_check,'') NOT LIKE '%SELECT auth.uid()%')
      )
  ),
  0,
  'all policies that reference auth.uid use a statement-level scalar SELECT'
);

-- 3. Verify the public invoker wrapper reaches the ownership-checked private
--    implementation and does not weaken user-progress isolation.
INSERT INTO auth.users
  (id,email,encrypted_password,email_confirmed_at,created_at,updated_at,
   raw_app_meta_data,raw_user_meta_data,is_super_admin,role)
VALUES
  ('f0000000-0000-4000-8000-0000000000a1','rls-hardening@fixture.invalid','x',
   now(),now(),now(),'{}','{}',false,'authenticated')
ON CONFLICT (id) DO NOTHING;

RESET ROLE;
SET ROLE authenticated;
SELECT set_config('request.jwt.claim.sub','f0000000-0000-4000-8000-0000000000a1',true);
SELECT set_config('request.jwt.claims','{"role":"authenticated","sub":"f0000000-0000-4000-8000-0000000000a1"}',true);

SELECT ok(NOT public.is_platform_owner(),'ordinary learner is not a platform owner');

SELECT lives_ok(
  $$SELECT * FROM public.get_or_create_user_progress(
    'f0000000-0000-4000-8000-0000000000a1',
    '{"fixture":"rls-hardening"}'::jsonb
  )$$,
  'learner can create/read own progress through the public invoker wrapper'
);

SELECT is(
  (SELECT user_id FROM public.get_or_create_user_progress(
    'f0000000-0000-4000-8000-0000000000a1','{}'::jsonb
  )),
  'f0000000-0000-4000-8000-0000000000a1'::uuid,
  'get_or_create wrapper returns only the caller own user id'
);

SELECT throws_like(
  $$SELECT * FROM public.get_or_create_user_progress(
    'f0000000-0000-4000-8000-0000000000b2','{}'::jsonb
  )$$,
  '%not authorized%',
  'learner cannot get/create another user progress through the wrapper'
);

SELECT is(
  (SELECT new_version FROM public.update_user_progress(
    'f0000000-0000-4000-8000-0000000000a1',
    '{"fixture":"rls-hardening-updated"}'::jsonb,
    1,
    'fixture-device'
  )),
  2::bigint,
  'learner can update own progress with the expected version'
);

SELECT throws_like(
  $$SELECT * FROM public.update_user_progress(
    'f0000000-0000-4000-8000-0000000000b2',
    '{"fixture":"cross-user"}'::jsonb,
    1,
    'fixture-device'
  )$$,
  '%not authorized%',
  'learner cannot update another user progress through the wrapper'
);

SELECT ok(
  NOT (SELECT success FROM public.update_user_progress(
    'f0000000-0000-4000-8000-0000000000a1',
    '{"fixture":"stale-write"}'::jsonb,
    1,
    'fixture-device'
  )),
  'optimistic version conflict remains a non-mutating rejection'
);

SELECT is(
  (SELECT state->>'fixture' FROM public.user_progress
   WHERE user_id='f0000000-0000-4000-8000-0000000000a1'),
  'rls-hardening-updated',
  'stale write did not overwrite the latest progress state'
);

RESET ROLE;
SET ROLE anon;

SELECT throws_like(
  'SELECT private.is_platform_owner()',
  '%permission denied%',
  'anonymous users cannot call private helper implementations'
);

SELECT throws_like(
  'SELECT public.is_platform_owner()',
  '%permission denied%',
  'anonymous users cannot call public helper wrappers'
);

RESET ROLE;
SELECT * FROM finish();
ROLLBACK;
