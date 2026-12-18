-- Auth-event ingestion hardening regression test (Staging/local only).
-- Verifies anonymous and service roles cannot read/write this operational log,
-- while authenticated users retain own-row access. All work is enclosed in a
-- transaction for a clean rollback.

CREATE EXTENSION IF NOT EXISTS pgtap;
RESET ROLE;
BEGIN;
SELECT plan(12);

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

SELECT * FROM finish();
ROLLBACK;
