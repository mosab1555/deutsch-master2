-- Academy AI quota-only migration test (pgTAP).
--
-- SCOPE: THE SEPARATELY APPROVED ACADEMY PROJECT OR LOCAL ACADEMY TEST DB ONLY.
-- NEVER run against learner Production or learner Staging.
--   Local Academy test DB: supabase test db --file supabase/tests/academy_ai_quota_test.sql
--   Approved Academy project: supabase test db --file supabase/tests/academy_ai_quota_test.sql --linked
--
-- Requires supabase/migrations/20261218000001_academy_ai_quota.sql.
-- Uses fake auth.users fixtures and rolls back all rows.

CREATE EXTENSION IF NOT EXISTS pgtap;
RESET ROLE;
BEGIN;
SELECT plan(18);

SELECT has_table('public','academy_ai_daily_usage','Academy per-user quota table exists');
SELECT has_table('public','academy_ai_global_daily_usage','Academy platform quota table exists');
SELECT ok((SELECT relrowsecurity FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace WHERE n.nspname='public' AND c.relname='academy_ai_daily_usage'),'Academy per-user quota table has RLS enabled');
SELECT ok((SELECT relrowsecurity FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace WHERE n.nspname='public' AND c.relname='academy_ai_global_daily_usage'),'Academy global quota table has RLS enabled');
SELECT ok(NOT has_table_privilege('anon','public.academy_ai_daily_usage','ALL') AND NOT has_table_privilege('authenticated','public.academy_ai_daily_usage','ALL') AND has_table_privilege('service_role','public.academy_ai_daily_usage','ALL'),'Academy per-user quota is service-role-only');
SELECT ok(NOT has_table_privilege('anon','public.academy_ai_global_daily_usage','ALL') AND NOT has_table_privilege('authenticated','public.academy_ai_global_daily_usage','ALL') AND has_table_privilege('service_role','public.academy_ai_global_daily_usage','ALL'),'Academy global quota is service-role-only');
SELECT ok((SELECT NOT prosecdef FROM pg_proc WHERE oid=to_regprocedure('public.consume_academy_ai_daily_quota(uuid,date,integer,integer)')),'Academy quota RPC is SECURITY INVOKER');
SELECT ok(has_function_privilege('service_role','public.consume_academy_ai_daily_quota(uuid,date,integer,integer)','EXECUTE'),'service_role can execute Academy quota RPC');
SELECT ok(NOT has_function_privilege('anon','public.consume_academy_ai_daily_quota(uuid,date,integer,integer)','EXECUTE') AND NOT has_function_privilege('authenticated','public.consume_academy_ai_daily_quota(uuid,date,integer,integer)','EXECUTE'),'clients cannot execute Academy quota RPC');

INSERT INTO auth.users
  (id,email,encrypted_password,email_confirmed_at,created_at,updated_at,
   raw_app_meta_data,raw_user_meta_data,is_super_admin,role)
VALUES
  ('e0000000-0000-4000-8000-0000000000a1','academy-ai-a@fixture.invalid','x',now(),now(),now(),'{}','{}',false,'authenticated'),
  ('e0000000-0000-4000-8000-0000000000b2','academy-ai-b@fixture.invalid','x',now(),now(),now(),'{}','{}',false,'authenticated')
ON CONFLICT (id) DO NOTHING;
RESET ROLE;
SET ROLE service_role;

SELECT ok(public.consume_academy_ai_daily_quota('e0000000-0000-4000-8000-0000000000a1',current_date,2,3),'Academy teacher A request 1 is allowed');
SELECT ok(public.consume_academy_ai_daily_quota('e0000000-0000-4000-8000-0000000000a1',current_date,2,3),'Academy teacher A request 2 is allowed');
SELECT ok(NOT public.consume_academy_ai_daily_quota('e0000000-0000-4000-8000-0000000000a1',current_date,2,3),'Academy teacher A request 3 is denied at per-user limit');
SELECT is((SELECT request_count FROM public.academy_ai_daily_usage WHERE user_id='e0000000-0000-4000-8000-0000000000a1' AND usage_date=current_date),2,'denied per-user call does not increment Academy teacher counter');
SELECT ok(public.consume_academy_ai_daily_quota('e0000000-0000-4000-8000-0000000000b2',current_date,5,3),'Academy teacher B uses final platform-wide slot');
SELECT ok(NOT public.consume_academy_ai_daily_quota('e0000000-0000-4000-8000-0000000000b2',current_date,5,3),'next Academy request is denied at platform-wide limit');
SELECT is((SELECT request_count FROM public.academy_ai_global_daily_usage WHERE usage_date=current_date),3,'Academy global counter never exceeds configured cap');
SELECT is((SELECT request_count FROM public.academy_ai_daily_usage WHERE user_id='e0000000-0000-4000-8000-0000000000b2' AND usage_date=current_date),1,'platform-wide rejection does not increment Academy teacher B counter');
SELECT ok(
  pg_get_functiondef(to_regprocedure('public.consume_academy_ai_daily_quota(uuid,date,integer,integer)')) LIKE '%p_day - 90%',
  'Academy quota counters have 90-day cleanup'
);

SELECT * FROM finish();
ROLLBACK;
