-- Deutsch Master AI Core database security and quota tests (pgTAP).
--
-- SCOPE: LOCAL TEST STACK OR OWNER-APPROVED STAGING ONLY. NEVER PRODUCTION.
--   Local:   supabase test db --file supabase/tests/ai_core_rls_test.sql
--   Staging: supabase test db --file supabase/tests/ai_core_rls_test.sql --linked
--
-- Requires migration 20261218125520_ai_core.sql to be applied first.
-- Uses fake auth.users fixtures and rolls the entire transaction back.
-- Proves table grants, RLS, invoker RPC permissions, per-user/platform quota,
-- bounded learning history, cascade behavior, and absence of transcript fields.

CREATE EXTENSION IF NOT EXISTS pgtap;
RESET ROLE;
BEGIN;
SELECT plan(36);

-- ============ 0. Schema, RLS, and grants ============
SELECT has_table('public', 'ai_daily_usage', 'per-user AI quota table exists');
SELECT has_table('public', 'ai_global_daily_usage', 'platform-wide AI quota table exists');
SELECT has_table('public', 'ai_learning_events', 'compact AI learning-signal table exists');

SELECT ok((SELECT relrowsecurity FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace WHERE n.nspname='public' AND c.relname='ai_daily_usage'), 'per-user quota table has RLS enabled');
SELECT ok((SELECT relrowsecurity FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace WHERE n.nspname='public' AND c.relname='ai_global_daily_usage'), 'global quota table has RLS enabled');
SELECT ok((SELECT relrowsecurity FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace WHERE n.nspname='public' AND c.relname='ai_learning_events'), 'learning events table has RLS enabled');

SELECT ok(
  NOT (has_table_privilege('anon','public.ai_daily_usage','SELECT') OR has_table_privilege('anon','public.ai_daily_usage','INSERT') OR has_table_privilege('anon','public.ai_daily_usage','UPDATE') OR has_table_privilege('anon','public.ai_daily_usage','DELETE') OR has_table_privilege('anon','public.ai_daily_usage','TRUNCATE') OR has_table_privilege('anon','public.ai_daily_usage','REFERENCES') OR has_table_privilege('anon','public.ai_daily_usage','TRIGGER'))
  AND NOT (has_table_privilege('authenticated','public.ai_daily_usage','SELECT') OR has_table_privilege('authenticated','public.ai_daily_usage','INSERT') OR has_table_privilege('authenticated','public.ai_daily_usage','UPDATE') OR has_table_privilege('authenticated','public.ai_daily_usage','DELETE') OR has_table_privilege('authenticated','public.ai_daily_usage','TRUNCATE') OR has_table_privilege('authenticated','public.ai_daily_usage','REFERENCES') OR has_table_privilege('authenticated','public.ai_daily_usage','TRIGGER'))
  AND has_table_privilege('service_role','public.ai_daily_usage','SELECT')
  AND has_table_privilege('service_role','public.ai_daily_usage','INSERT')
  AND has_table_privilege('service_role','public.ai_daily_usage','UPDATE')
  AND has_table_privilege('service_role','public.ai_daily_usage','DELETE')
  AND has_table_privilege('service_role','public.ai_daily_usage','TRUNCATE')
  AND has_table_privilege('service_role','public.ai_daily_usage','REFERENCES')
  AND has_table_privilege('service_role','public.ai_daily_usage','TRIGGER'),
  'per-user quota counters are inaccessible to PUBLIC, anon, and authenticated'
);
SELECT ok(
  NOT (has_table_privilege('anon','public.ai_global_daily_usage','SELECT') OR has_table_privilege('anon','public.ai_global_daily_usage','INSERT') OR has_table_privilege('anon','public.ai_global_daily_usage','UPDATE') OR has_table_privilege('anon','public.ai_global_daily_usage','DELETE') OR has_table_privilege('anon','public.ai_global_daily_usage','TRUNCATE') OR has_table_privilege('anon','public.ai_global_daily_usage','REFERENCES') OR has_table_privilege('anon','public.ai_global_daily_usage','TRIGGER'))
  AND NOT (has_table_privilege('authenticated','public.ai_global_daily_usage','SELECT') OR has_table_privilege('authenticated','public.ai_global_daily_usage','INSERT') OR has_table_privilege('authenticated','public.ai_global_daily_usage','UPDATE') OR has_table_privilege('authenticated','public.ai_global_daily_usage','DELETE') OR has_table_privilege('authenticated','public.ai_global_daily_usage','TRUNCATE') OR has_table_privilege('authenticated','public.ai_global_daily_usage','REFERENCES') OR has_table_privilege('authenticated','public.ai_global_daily_usage','TRIGGER'))
  AND has_table_privilege('service_role','public.ai_global_daily_usage','SELECT')
  AND has_table_privilege('service_role','public.ai_global_daily_usage','INSERT')
  AND has_table_privilege('service_role','public.ai_global_daily_usage','UPDATE')
  AND has_table_privilege('service_role','public.ai_global_daily_usage','DELETE')
  AND has_table_privilege('service_role','public.ai_global_daily_usage','TRUNCATE')
  AND has_table_privilege('service_role','public.ai_global_daily_usage','REFERENCES')
  AND has_table_privilege('service_role','public.ai_global_daily_usage','TRIGGER'),
  'platform quota counters are inaccessible to PUBLIC, anon, and authenticated'
);
SELECT ok(
  NOT (has_table_privilege('anon','public.ai_learning_events','SELECT') OR has_table_privilege('anon','public.ai_learning_events','INSERT') OR has_table_privilege('anon','public.ai_learning_events','UPDATE') OR has_table_privilege('anon','public.ai_learning_events','DELETE') OR has_table_privilege('anon','public.ai_learning_events','TRUNCATE') OR has_table_privilege('anon','public.ai_learning_events','REFERENCES') OR has_table_privilege('anon','public.ai_learning_events','TRIGGER'))
  AND has_table_privilege('authenticated','public.ai_learning_events','SELECT')
  AND NOT (has_table_privilege('authenticated','public.ai_learning_events','INSERT') OR has_table_privilege('authenticated','public.ai_learning_events','UPDATE') OR has_table_privilege('authenticated','public.ai_learning_events','DELETE') OR has_table_privilege('authenticated','public.ai_learning_events','TRUNCATE') OR has_table_privilege('authenticated','public.ai_learning_events','REFERENCES') OR has_table_privilege('authenticated','public.ai_learning_events','TRIGGER')),
  'learning events are default-deny, with authenticated own-row SELECT only'
);
SELECT ok(has_table_privilege('authenticated','public.ai_learning_events','SELECT') AND NOT has_table_privilege('authenticated','public.ai_learning_events','INSERT') AND NOT has_table_privilege('authenticated','public.ai_learning_events','UPDATE') AND NOT has_table_privilege('authenticated','public.ai_learning_events','DELETE'), 'authenticated users can only select learning signals');
SELECT ok((SELECT count(*)=1 FROM pg_policies WHERE schemaname='public' AND tablename='ai_learning_events' AND cmd='SELECT'), 'learning signals have one own-row SELECT policy');
SELECT ok((SELECT count(*)=8 AND count(*) FILTER (WHERE column_name IN ('prompt','messages','transcript','content','raw_text'))=0 FROM information_schema.columns WHERE table_schema='public' AND table_name='ai_learning_events'), 'learning events contain eight compact columns and no raw transcript fields');
SELECT ok(EXISTS (SELECT 1 FROM pg_indexes WHERE schemaname='public' AND tablename='ai_learning_events' AND indexname='ai_learning_events_user_recent_idx'), 'recent learning history has a user/time index');
SELECT ok(EXISTS (SELECT 1 FROM pg_constraint c JOIN pg_class t ON t.oid=c.conrelid JOIN pg_namespace n ON n.oid=t.relnamespace WHERE n.nspname='public' AND t.relname='ai_learning_events' AND c.contype='f' AND pg_get_constraintdef(c.oid) LIKE '%REFERENCES auth.users(id) ON DELETE CASCADE%'), 'learning signals cascade when the account is deleted');

SELECT ok((SELECT NOT prosecdef FROM pg_proc WHERE oid=to_regprocedure('public.consume_ai_daily_quota(uuid,date,integer,integer)')), 'daily quota RPC is SECURITY INVOKER');
SELECT ok((SELECT NOT prosecdef FROM pg_proc WHERE oid=to_regprocedure('public.record_ai_learning_event(uuid,text,text,text[],text[],boolean)')), 'learning-event RPC is SECURITY INVOKER');
SELECT ok(has_function_privilege('service_role','public.consume_ai_daily_quota(uuid,date,integer,integer)','EXECUTE') AND has_function_privilege('service_role','public.record_ai_learning_event(uuid,text,text,text[],text[],boolean)','EXECUTE'), 'service_role can execute both protected RPCs');
SELECT ok(NOT has_function_privilege('anon','public.consume_ai_daily_quota(uuid,date,integer,integer)','EXECUTE') AND NOT has_function_privilege('authenticated','public.consume_ai_daily_quota(uuid,date,integer,integer)','EXECUTE'), 'anon and authenticated cannot execute quota RPC');
SELECT ok(NOT has_function_privilege('anon','public.record_ai_learning_event(uuid,text,text,text[],text[],boolean)','EXECUTE') AND NOT has_function_privilege('authenticated','public.record_ai_learning_event(uuid,text,text,text[],text[],boolean)','EXECUTE'), 'anon and authenticated cannot execute learning writer RPC');

-- ============ 1. Disposable test identities ============
INSERT INTO auth.users
  (id,email,encrypted_password,email_confirmed_at,created_at,updated_at,raw_app_meta_data,raw_user_meta_data,is_super_admin,role)
VALUES
  ('d0000000-0000-4000-8000-0000000000a1','ai-student-a@fixture.invalid','x',now(),now(),now(),'{}','{}',false,'authenticated'),
  ('d0000000-0000-4000-8000-0000000000b2','ai-student-b@fixture.invalid','x',now(),now(),now(),'{}','{}',false,'authenticated')
ON CONFLICT (id) DO NOTHING;
RESET ROLE;
SET ROLE service_role;

-- ============ 2. Atomic per-user + platform quota ============
SELECT ok(public.consume_ai_daily_quota('d0000000-0000-4000-8000-0000000000a1',current_date,2,3), 'student A quota request 1 is allowed');
SELECT ok(public.consume_ai_daily_quota('d0000000-0000-4000-8000-0000000000a1',current_date,2,3), 'student A quota request 2 is allowed');
SELECT ok(NOT public.consume_ai_daily_quota('d0000000-0000-4000-8000-0000000000a1',current_date,2,3), 'student A request 3 is denied at the per-user limit');
SELECT is((SELECT request_count FROM public.ai_daily_usage WHERE user_id='d0000000-0000-4000-8000-0000000000a1' AND usage_date=current_date), 2, 'denied per-user request does not increment the user counter');
SELECT ok(public.consume_ai_daily_quota('d0000000-0000-4000-8000-0000000000b2',current_date,5,3), 'student B can use the final platform-wide slot');
SELECT ok(NOT public.consume_ai_daily_quota('d0000000-0000-4000-8000-0000000000b2',current_date,5,3), 'next request is denied at the platform-wide limit');
SELECT is((SELECT request_count FROM public.ai_global_daily_usage WHERE usage_date=current_date), 3, 'platform-wide counter never exceeds its configured limit');
SELECT is((SELECT request_count FROM public.ai_daily_usage WHERE user_id='d0000000-0000-4000-8000-0000000000b2' AND usage_date=current_date), 1, 'platform-wide rejection does not increment student B quota');

-- ============ 3. Bounded compact learner memory ============
SELECT lives_ok(
  $$SELECT public.record_ai_learning_event('d0000000-0000-4000-8000-0000000000a1','correct','A1','{}'::text[],'{}'::text[],true) FROM generate_series(1,301)$$,
  '301 learning events can be written through the privileged retention RPC');
SELECT is((SELECT count(*)::int FROM public.ai_learning_events WHERE user_id='d0000000-0000-4000-8000-0000000000a1'), 300, 'only the newest 300 learning events are retained');
SELECT lives_ok(
  $$SELECT public.record_ai_learning_event('d0000000-0000-4000-8000-0000000000b2','writing_review','A2','{}'::text[],'{}'::text[],false)$$,
  'student B can receive a distinct compact learning signal');

-- ============ 4. Authenticated own-row access ============
RESET ROLE; SET ROLE authenticated;
SELECT set_config('request.jwt.claim.sub','d0000000-0000-4000-8000-0000000000a1',true);
SELECT set_config('request.jwt.claims','{"role":"authenticated","sub":"d0000000-0000-4000-8000-0000000000a1"}',true);
SELECT is((SELECT count(*)::int FROM public.ai_learning_events), 300, 'student A sees exactly A own learning signals');
RESET ROLE; SET ROLE authenticated;
SELECT set_config('request.jwt.claim.sub','d0000000-0000-4000-8000-0000000000b2',true);
SELECT set_config('request.jwt.claims','{"role":"authenticated","sub":"d0000000-0000-4000-8000-0000000000b2"}',true);
SELECT is((SELECT count(*)::int FROM public.ai_learning_events), 1, 'student B sees only B learning signals');
SELECT throws_like(
  $$INSERT INTO public.ai_learning_events(user_id,task,learner_level) VALUES ('d0000000-0000-4000-8000-0000000000b2','correct','A1')$$,
  '%permission denied%',
  'authenticated students cannot forge learning signals');

-- ============ 5. Anonymous denial and retention definitions ============
RESET ROLE; SET ROLE anon;
SELECT throws_like('SELECT 1 FROM public.ai_learning_events', '%permission denied%', 'anonymous users cannot read AI learning signals');
RESET ROLE;
SELECT ok(pg_get_functiondef(to_regprocedure('public.consume_ai_daily_quota(uuid,date,integer,integer)')) LIKE '%p_day - 90%' AND pg_get_functiondef(to_regprocedure('public.record_ai_learning_event(uuid,text,text,text[],text[],boolean)')) LIKE '%limit 300%', 'quota counters have 90-day cleanup and learner memory is capped at 300');
SELECT ok(EXISTS (SELECT 1 FROM pg_constraint c JOIN pg_class t ON t.oid=c.conrelid JOIN pg_namespace n ON n.oid=t.relnamespace WHERE n.nspname='public' AND t.relname='ai_learning_events' AND c.contype='c' AND pg_get_constraintdef(c.oid) LIKE '%error_tags%'), 'learning error tags are constrained in PostgreSQL');

SELECT * FROM finish();
ROLLBACK;
