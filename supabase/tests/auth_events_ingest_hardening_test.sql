-- Auth-event ingestion hardening regression test (Staging/local only).
-- Verifies anonymous and service roles cannot read/write this operational log,
-- while authenticated users retain own-row access. All work is enclosed in a
-- transaction for a clean rollback.

CREATE EXTENSION IF NOT EXISTS pgtap;
RESET ROLE;
BEGIN;
SELECT plan(19);

SELECT ok(
  (SELECT c.relrowsecurity
   FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace
   WHERE n.nspname='public' AND c.relname='auth_events'),
  'auth_events has RLS enabled'
);
SELECT ok(NOT has_table_privilege('anon','public.auth_events','SELECT'),
  'anon cannot read auth events');
SELECT ok(NOT has_table_privilege('anon','public.auth_events','INSERT'),
  'anon cannot insert auth events');
SELECT ok(
  NOT has_table_privilege('anon','public.auth_events','UPDATE')
  AND NOT has_table_privilege('anon','public.auth_events','DELETE'),
  'anon has no mutation privileges'
);
SELECT ok(has_table_privilege('authenticated','public.auth_events','SELECT'),
  'authenticated retains SELECT privilege');
SELECT ok(has_table_privilege('authenticated','public.auth_events','INSERT'),
  'authenticated retains INSERT privilege');
SELECT ok(
  NOT has_table_privilege('authenticated','public.auth_events','UPDATE')
  AND NOT has_table_privilege('authenticated','public.auth_events','DELETE'),
  'authenticated cannot rewrite or delete auth events'
);
SELECT ok(
  NOT has_sequence_privilege('anon','public.auth_events_id_seq','USAGE'),
  'anon cannot consume auth-event sequence values'
);
SELECT ok(
  has_sequence_privilege('authenticated','public.auth_events_id_seq','USAGE'),
  'authenticated retains sequence USAGE for inserts'
);
SELECT ok(
  NOT has_sequence_privilege('service_role','public.auth_events_id_seq','USAGE'),
  'service_role cannot consume auth-event sequence values directly'
);
SELECT ok(
  NOT has_table_privilege('service_role','public.auth_events','SELECT')
  AND NOT has_table_privilege('service_role','public.auth_events','INSERT'),
  'service_role has no direct auth-events table privilege'
);
SELECT is(
  (SELECT roles::text FROM pg_policies
   WHERE schemaname='public' AND tablename='auth_events' AND policyname='auth_events_select_own'),
  '{authenticated}',
  'SELECT policy is limited to authenticated'
);
SELECT is(
  (SELECT roles::text FROM pg_policies
   WHERE schemaname='public' AND tablename='auth_events' AND policyname='auth_events_insert_own'),
  '{authenticated}',
  'INSERT policy is limited to authenticated'
);
SELECT ok(
  (SELECT qual LIKE '%auth.uid()%'
   FROM pg_policies
   WHERE schemaname='public' AND tablename='auth_events' AND policyname='auth_events_select_own'),
  'SELECT policy is constrained to caller own user id'
);
SELECT ok(
  (SELECT with_check LIKE '%auth.uid()%'
   FROM pg_policies
   WHERE schemaname='public' AND tablename='auth_events' AND policyname='auth_events_insert_own'),
  'INSERT policy is constrained to caller own user id'
);

-- Use throwaway Auth identities to prove that own-event ingestion still
-- works under an authenticated JWT, while cross-user and anonymous inserts fail.
INSERT INTO auth.users
  (id,email,encrypted_password,email_confirmed_at,created_at,updated_at,
   raw_app_meta_data,raw_user_meta_data,is_super_admin,role)
VALUES
  ('f0000000-0000-4000-8000-0000000000c1','auth-event-own@fixture.invalid','x',
   now(),now(),now(),'{}','{}',false,'authenticated'),
  ('f0000000-0000-4000-8000-0000000000c2','auth-event-other@fixture.invalid','x',
   now(),now(),now(),'{}','{}',false,'authenticated')
ON CONFLICT (id) DO NOTHING;

RESET ROLE;
SET LOCAL ROLE authenticated;
SELECT set_config('request.jwt.claim.sub','f0000000-0000-4000-8000-0000000000c1',true);
SELECT set_config('request.jwt.claims','{"role":"authenticated","sub":"f0000000-0000-4000-8000-0000000000c1"}',true);

SELECT lives_ok(
  $q$INSERT INTO public.auth_events(user_id,event_type,provider,success,user_agent)
    VALUES ('f0000000-0000-4000-8000-0000000000c1','fixture_login','email',true,'pgTAP fixture')$q$,
  'authenticated user can insert an own auth event'
);
SELECT is(
  (SELECT count(*)::int FROM public.auth_events
   WHERE user_id='f0000000-0000-4000-8000-0000000000c1' AND event_type='fixture_login'),
  1,
  'authenticated user can read the own auth event'
);
SELECT throws_like(
  $q$INSERT INTO public.auth_events(user_id,event_type,success)
    VALUES ('f0000000-0000-4000-8000-0000000000c2','cross_user_fixture',false)$q$,
  '%new row violates row-level security policy%',
  'authenticated user cannot insert an auth event for another user'
);

RESET ROLE;
SET LOCAL ROLE anon;
SELECT throws_like(
  $q$INSERT INTO public.auth_events(user_id,event_type,success)
    VALUES (NULL,'anonymous_fixture',false)$q$,
  '%permission denied for table auth_events%',
  'anon is denied direct auth-event ingestion'
);
RESET ROLE;

SELECT * FROM finish();
ROLLBACK;
