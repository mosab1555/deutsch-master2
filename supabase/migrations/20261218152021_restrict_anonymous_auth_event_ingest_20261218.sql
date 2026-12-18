-- Restrict auth-event ingestion to authenticated users.
-- Aligns the Staging ACL/policy contract with the already-hardened Production
-- table: anonymous OAuth/login failures are not persisted. AuthModule logging
-- is intentionally fail-safe when the caller has no authenticated session.
--
-- This table stores operational metadata only. The authenticated caller may
-- read/insert only their own rows; no client UPDATE/DELETE path is granted.
-- service_role does not need direct table access (client writes use the user's
-- authenticated JWT; server-side maintenance uses the owning role).

REVOKE ALL ON TABLE public.auth_events FROM PUBLIC, anon, service_role;
GRANT SELECT, INSERT ON TABLE public.auth_events TO authenticated;

DROP POLICY IF EXISTS auth_events_select_own ON public.auth_events;
CREATE POLICY auth_events_select_own
  ON public.auth_events
  FOR SELECT
  TO authenticated
  USING ((SELECT auth.uid()) = user_id);

DROP POLICY IF EXISTS auth_events_insert_own ON public.auth_events;
CREATE POLICY auth_events_insert_own
  ON public.auth_events
  FOR INSERT
  TO authenticated
  WITH CHECK ((SELECT auth.uid()) = user_id);
