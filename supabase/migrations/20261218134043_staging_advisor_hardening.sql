-- Deutsch Master — explicit default-deny policies and missing FK indexes.
-- Applied to the non-production Staging project first.
--
-- The six tables below are privileged/internal. They previously had RLS enabled
-- with no policies, which already denied browser-role access. Explicit
-- RESTRICTIVE false policies document and preserve that deny-by-default
-- contract for anon/authenticated while service_role/owners retain their
-- existing privileged execution paths.
--
-- The ten indexes cover FK columns identified as unindexed by Supabase
-- advisors. Unused-index notices are expected until real workload arrives;
-- do not remove these FK indexes based only on a low-traffic advisor snapshot.

CREATE POLICY deny_client_access
  ON private.translation_quota
  AS RESTRICTIVE
  FOR ALL
  TO anon, authenticated
  USING (false)
  WITH CHECK (false);

CREATE POLICY deny_client_access
  ON public.academy_link_codes
  AS RESTRICTIVE
  FOR ALL
  TO anon, authenticated
  USING (false)
  WITH CHECK (false);

CREATE POLICY deny_client_access
  ON public.academy_prod_links
  AS RESTRICTIVE
  FOR ALL
  TO anon, authenticated
  USING (false)
  WITH CHECK (false);

CREATE POLICY deny_client_access
  ON public.ai_daily_usage
  AS RESTRICTIVE
  FOR ALL
  TO anon, authenticated
  USING (false)
  WITH CHECK (false);

CREATE POLICY deny_client_access
  ON public.ai_global_daily_usage
  AS RESTRICTIVE
  FOR ALL
  TO anon, authenticated
  USING (false)
  WITH CHECK (false);

CREATE POLICY deny_client_access
  ON public.platform_owners
  AS RESTRICTIVE
  FOR ALL
  TO anon, authenticated
  USING (false)
  WITH CHECK (false);

CREATE INDEX IF NOT EXISTS idx_academies_created_by_fk
  ON public.academies (created_by);

CREATE INDEX IF NOT EXISTS idx_academy_audit_events_actor_id_fk
  ON public.academy_audit_events (actor_id);

CREATE INDEX IF NOT EXISTS idx_academy_link_codes_created_by_fk
  ON public.academy_link_codes (created_by);

CREATE INDEX IF NOT EXISTS idx_academy_link_codes_student_user_id_fk
  ON public.academy_link_codes (student_user_id);

CREATE INDEX IF NOT EXISTS idx_academy_members_invited_by_fk
  ON public.academy_members (invited_by);

CREATE INDEX IF NOT EXISTS idx_academy_prod_links_created_by_fk
  ON public.academy_prod_links (created_by);

CREATE INDEX IF NOT EXISTS idx_class_enrollments_enrolled_by_fk
  ON public.class_enrollments (enrolled_by);

CREATE INDEX IF NOT EXISTS idx_class_teachers_assigned_by_fk
  ON public.class_teachers (assigned_by);

CREATE INDEX IF NOT EXISTS idx_classes_created_by_fk
  ON public.classes (created_by);

CREATE INDEX IF NOT EXISTS idx_platform_owners_added_by_fk
  ON public.platform_owners (added_by);
