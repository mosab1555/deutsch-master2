-- The auth_events table now accepts only authenticated own-row inserts.
-- Restrict its SERIAL sequence as well so anon/service_role cannot consume
-- identifiers directly. Authenticated retains USAGE for INSERT defaults.

REVOKE ALL ON SEQUENCE public.auth_events_id_seq FROM PUBLIC, anon, service_role;
GRANT USAGE ON SEQUENCE public.auth_events_id_seq TO authenticated;
