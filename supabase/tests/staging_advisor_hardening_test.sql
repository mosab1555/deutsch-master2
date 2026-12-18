-- Deutsch Master explicit RLS deny policy + foreign-key index tests.
-- Run only on local or owner-approved non-production Staging. NEVER Production.
-- The test is read-only and ends with ROLLBACK.

RESET ROLE;
BEGIN;
SELECT plan(16);

SELECT ok(
  EXISTS (SELECT 1 FROM pg_indexes WHERE schemaname='public' AND indexname='idx_academies_created_by_fk'),
  'academies.created_by has an FK-supporting index'
);
SELECT ok(
  EXISTS (SELECT 1 FROM pg_indexes WHERE schemaname='public' AND indexname='idx_academy_audit_events_actor_id_fk'),
  'academy_audit_events.actor_id has an FK-supporting index'
);
SELECT ok(
  EXISTS (SELECT 1 FROM pg_indexes WHERE schemaname='public' AND indexname='idx_academy_link_codes_created_by_fk'),
  'academy_link_codes.created_by has an FK-supporting index'
);
SELECT ok(
  EXISTS (SELECT 1 FROM pg_indexes WHERE schemaname='public' AND indexname='idx_academy_link_codes_student_user_id_fk'),
  'academy_link_codes.student_user_id has an FK-supporting index'
);
SELECT ok(
  EXISTS (SELECT 1 FROM pg_indexes WHERE schemaname='public' AND indexname='idx_academy_members_invited_by_fk'),
  'academy_members.invited_by has an FK-supporting index'
);
SELECT ok(
  EXISTS (SELECT 1 FROM pg_indexes WHERE schemaname='public' AND indexname='idx_academy_prod_links_created_by_fk'),
  'academy_prod_links.created_by has an FK-supporting index'
);
SELECT ok(
  EXISTS (SELECT 1 FROM pg_indexes WHERE schemaname='public' AND indexname='idx_class_enrollments_enrolled_by_fk'),
  'class_enrollments.enrolled_by has an FK-supporting index'
);
SELECT ok(
  EXISTS (SELECT 1 FROM pg_indexes WHERE schemaname='public' AND indexname='idx_class_teachers_assigned_by_fk'),
  'class_teachers.assigned_by has an FK-supporting index'
);
SELECT ok(
  EXISTS (SELECT 1 FROM pg_indexes WHERE schemaname='public' AND indexname='idx_classes_created_by_fk'),
  'classes.created_by has an FK-supporting index'
);
SELECT ok(
  EXISTS (SELECT 1 FROM pg_indexes WHERE schemaname='public' AND indexname='idx_platform_owners_added_by_fk'),
  'platform_owners.added_by has an FK-supporting index'
);

SELECT ok(
  EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='private' AND tablename='translation_quota'
    AND policyname='deny_client_access' AND cmd='ALL' AND permissive='RESTRICTIVE'
    AND roles @> ARRAY['anon','authenticated']::name[] AND qual='false' AND with_check='false'),
  'translation quota remains explicitly denied to browser roles'
);
SELECT ok(
  EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='academy_link_codes'
    AND policyname='deny_client_access' AND cmd='ALL' AND permissive='RESTRICTIVE'
    AND roles @> ARRAY['anon','authenticated']::name[] AND qual='false' AND with_check='false'),
  'academy link codes remain explicitly denied to browser roles'
);
SELECT ok(
  EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='academy_prod_links'
    AND policyname='deny_client_access' AND cmd='ALL' AND permissive='RESTRICTIVE'
    AND roles @> ARRAY['anon','authenticated']::name[] AND qual='false' AND with_check='false'),
  'academy production links remain explicitly denied to browser roles'
);
SELECT ok(
  EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='ai_daily_usage'
    AND policyname='deny_client_access' AND cmd='ALL' AND permissive='RESTRICTIVE'
    AND roles @> ARRAY['anon','authenticated']::name[] AND qual='false' AND with_check='false'),
  'AI per-user quota rows remain explicitly denied to browser roles'
);
SELECT ok(
  EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='ai_global_daily_usage'
    AND policyname='deny_client_access' AND cmd='ALL' AND permissive='RESTRICTIVE'
    AND roles @> ARRAY['anon','authenticated']::name[] AND qual='false' AND with_check='false'),
  'AI global quota rows remain explicitly denied to browser roles'
);
SELECT ok(
  EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='platform_owners'
    AND policyname='deny_client_access' AND cmd='ALL' AND permissive='RESTRICTIVE'
    AND roles @> ARRAY['anon','authenticated']::name[] AND qual='false' AND with_check='false'),
  'platform owner registry remains explicitly denied to browser roles'
);

SELECT * FROM finish();
ROLLBACK;
