-- Deutsch Master AI: atomic USD budget reservations and post-response reconciliation.
-- Staging first. No learner prompts or response text are persisted.
-- Amounts are integer micro-USD to avoid floating point accounting.

CREATE SCHEMA IF NOT EXISTS private;
REVOKE ALL ON SCHEMA private FROM PUBLIC, anon;
GRANT USAGE ON SCHEMA private TO service_role;

CREATE TABLE IF NOT EXISTS private.ai_budget_config (
  id smallint PRIMARY KEY CHECK (id = 1),
  monthly_limit_micro_usd bigint NOT NULL CHECK (monthly_limit_micro_usd > 0),
  per_user_limit_micro_usd bigint NOT NULL CHECK (per_user_limit_micro_usd > 0
    AND per_user_limit_micro_usd <= monthly_limit_micro_usd),
  reservation_buffer_bps integer NOT NULL DEFAULT 12500
    CHECK (reservation_buffer_bps BETWEEN 10000 AND 20000),
  enabled boolean NOT NULL DEFAULT true,
  updated_at timestamptz NOT NULL DEFAULT pg_catalog.now()
);

-- $10/month global hard ceiling and $2/month per learner as a conservative
-- initial allocation. Both values remain server-controlled and configurable.
INSERT INTO private.ai_budget_config
  (id, monthly_limit_micro_usd, per_user_limit_micro_usd, reservation_buffer_bps, enabled)
VALUES
  (1, 10000000, 2000000, 12500, true)
ON CONFLICT (id) DO NOTHING;

CREATE TABLE IF NOT EXISTS private.ai_budget_model_prices (
  model_name text PRIMARY KEY CHECK (char_length(btrim(model_name)) BETWEEN 1 AND 100),
  input_micro_usd_per_million bigint NOT NULL CHECK (input_micro_usd_per_million >= 0),
  output_micro_usd_per_million bigint NOT NULL CHECK (output_micro_usd_per_million >= 0),
  enabled boolean NOT NULL DEFAULT true,
  price_source text NOT NULL DEFAULT 'manual-server-allowlist',
  updated_at timestamptz NOT NULL DEFAULT pg_catalog.now()
);

-- Standard API tier; the estimator deliberately charges all input tokens at
-- the uncached input rate. No browser-supplied price/model can enter this table.
INSERT INTO private.ai_budget_model_prices
  (model_name, input_micro_usd_per_million, output_micro_usd_per_million, enabled, price_source)
VALUES
  ('gpt-6.2-sol', 2000000, 10000000, true, 'OpenAI standard API pricing reviewed 2026-12-19')
ON CONFLICT (model_name) DO NOTHING;

CREATE TABLE IF NOT EXISTS private.ai_budget_global_usage (
  month_start date PRIMARY KEY,
  reserved_micro_usd bigint NOT NULL DEFAULT 0 CHECK (reserved_micro_usd >= 0),
  spent_micro_usd bigint NOT NULL DEFAULT 0 CHECK (spent_micro_usd >= 0),
  updated_at timestamptz NOT NULL DEFAULT pg_catalog.now()
);

CREATE TABLE IF NOT EXISTS private.ai_budget_user_usage (
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  month_start date NOT NULL,
  reserved_micro_usd bigint NOT NULL DEFAULT 0 CHECK (reserved_micro_usd >= 0),
  spent_micro_usd bigint NOT NULL DEFAULT 0 CHECK (spent_micro_usd >= 0),
  updated_at timestamptz NOT NULL DEFAULT pg_catalog.now(),
  PRIMARY KEY (user_id, month_start)
);

CREATE TABLE IF NOT EXISTS private.ai_budget_reservations (
  reservation_id uuid PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  month_start date NOT NULL,
  model_name text NOT NULL REFERENCES private.ai_budget_model_prices(model_name),
  max_input_tokens integer NOT NULL CHECK (max_input_tokens BETWEEN 1 AND 50000),
  max_output_tokens integer NOT NULL CHECK (max_output_tokens BETWEEN 1 AND 1000),
  reserved_micro_usd bigint NOT NULL CHECK (reserved_micro_usd > 0),
  input_micro_usd_per_million bigint NOT NULL CHECK (input_micro_usd_per_million >= 0),
  output_micro_usd_per_million bigint NOT NULL CHECK (output_micro_usd_per_million >= 0),
  status text NOT NULL DEFAULT 'reserved'
    CHECK (status IN ('reserved','retained','settled')),
  actual_input_tokens integer CHECK (actual_input_tokens IS NULL OR actual_input_tokens >= 0),
  actual_output_tokens integer CHECK (actual_output_tokens IS NULL OR actual_output_tokens >= 0),
  actual_micro_usd bigint CHECK (actual_micro_usd IS NULL OR actual_micro_usd >= 0),
  created_at timestamptz NOT NULL DEFAULT pg_catalog.now(),
  retained_at timestamptz,
  settled_at timestamptz
);
CREATE INDEX IF NOT EXISTS ai_budget_reservations_user_month_idx
  ON private.ai_budget_reservations(user_id, month_start, created_at DESC);
CREATE INDEX IF NOT EXISTS ai_budget_reservations_status_month_idx
  ON private.ai_budget_reservations(status, month_start);

ALTER TABLE private.ai_budget_config ENABLE ROW LEVEL SECURITY;
ALTER TABLE private.ai_budget_model_prices ENABLE ROW LEVEL SECURITY;
ALTER TABLE private.ai_budget_global_usage ENABLE ROW LEVEL SECURITY;
ALTER TABLE private.ai_budget_user_usage ENABLE ROW LEVEL SECURITY;
ALTER TABLE private.ai_budget_reservations ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON private.ai_budget_config FROM PUBLIC, anon, authenticated;
REVOKE ALL ON private.ai_budget_model_prices FROM PUBLIC, anon, authenticated;
REVOKE ALL ON private.ai_budget_global_usage FROM PUBLIC, anon, authenticated;
REVOKE ALL ON private.ai_budget_user_usage FROM PUBLIC, anon, authenticated;
REVOKE ALL ON private.ai_budget_reservations FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON private.ai_budget_config TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON private.ai_budget_model_prices TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON private.ai_budget_global_usage TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON private.ai_budget_user_usage TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON private.ai_budget_reservations TO service_role;

-- Lock order for all write RPCs:
--   config row -> global month row -> user month row -> reservation row.
-- The config row is a single, short-lived serialization point. No network call
-- is made while a database transaction/lock is open.

CREATE OR REPLACE FUNCTION private.reserve_ai_monthly_budget(
  p_user_id uuid,
  p_reservation_id uuid,
  p_model_name text,
  p_max_input_tokens integer,
  p_max_output_tokens integer
)
RETURNS TABLE (
  allowed boolean,
  reservation_id uuid,
  reserved_micro_usd bigint,
  error_code text
)
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $fn$
DECLARE
  v_config private.ai_budget_config%ROWTYPE;
  v_price private.ai_budget_model_prices%ROWTYPE;
  v_global private.ai_budget_global_usage%ROWTYPE;
  v_user private.ai_budget_user_usage%ROWTYPE;
  v_month_start date;
  v_reserve bigint;
BEGIN
  IF p_user_id IS NULL OR p_reservation_id IS NULL
     OR p_model_name IS NULL
     OR p_max_input_tokens IS NULL OR p_max_input_tokens < 1 OR p_max_input_tokens > 50000
     OR p_max_output_tokens IS NULL OR p_max_output_tokens < 1 OR p_max_output_tokens > 1000 THEN
    RETURN QUERY SELECT false, p_reservation_id, 0::bigint, 'INVALID_REQUEST'::text;
    RETURN;
  END IF;

  SELECT cfg.* INTO v_config
  FROM private.ai_budget_config cfg
  WHERE cfg.id = 1
  FOR UPDATE;

  IF NOT FOUND OR v_config.enabled IS DISTINCT FROM true
     OR v_config.monthly_limit_micro_usd <= 0
     OR v_config.per_user_limit_micro_usd <= 0
     OR v_config.reservation_buffer_bps < 10000 THEN
    RETURN QUERY SELECT false, p_reservation_id, 0::bigint, 'BUDGET_NOT_CONFIGURED'::text;
    RETURN;
  END IF;

  SELECT price.* INTO v_price
  FROM private.ai_budget_model_prices price
  WHERE price.model_name = p_model_name
    AND price.enabled = true;

  IF NOT FOUND THEN
    RETURN QUERY SELECT false, p_reservation_id, 0::bigint, 'MODEL_NOT_ALLOWLISTED'::text;
    RETURN;
  END IF;

  IF EXISTS (
    SELECT 1
    FROM private.ai_budget_reservations r
    WHERE r.reservation_id = p_reservation_id
  ) THEN
    RETURN QUERY SELECT false, p_reservation_id, 0::bigint, 'DUPLICATE_RESERVATION'::text;
    RETURN;
  END IF;

  v_month_start := pg_catalog.date_trunc(
    'month',
    pg_catalog.timezone('UTC', pg_catalog.now())
  )::date;

  -- Rates are micro-USD per million tokens. Charge cached input at the
  -- standard input rate (no discount) to keep the estimate conservative.
  v_reserve := pg_catalog.ceil(
    (
      (p_max_input_tokens::numeric * v_price.input_micro_usd_per_million)
      + (p_max_output_tokens::numeric * v_price.output_micro_usd_per_million)
    ) * v_config.reservation_buffer_bps
    / 10000000000.0
  )::bigint;

  IF v_reserve <= 0 THEN
    RETURN QUERY SELECT false, p_reservation_id, 0::bigint, 'INVALID_PRICE'::text;
    RETURN;
  END IF;

  INSERT INTO private.ai_budget_global_usage(month_start)
  VALUES (v_month_start)
  ON CONFLICT (month_start) DO NOTHING;

  SELECT usage.* INTO v_global
  FROM private.ai_budget_global_usage usage
  WHERE usage.month_start = v_month_start
  FOR UPDATE;

  INSERT INTO private.ai_budget_user_usage(user_id, month_start)
  VALUES (p_user_id, v_month_start)
  ON CONFLICT (user_id, month_start) DO NOTHING;

  SELECT usage.* INTO v_user
  FROM private.ai_budget_user_usage usage
  WHERE usage.user_id = p_user_id
    AND usage.month_start = v_month_start
  FOR UPDATE;

  IF v_global.spent_micro_usd + v_global.reserved_micro_usd + v_reserve
     > v_config.monthly_limit_micro_usd THEN
    RETURN QUERY SELECT false, p_reservation_id, v_reserve, 'MONTHLY_BUDGET_EXHAUSTED'::text;
    RETURN;
  END IF;

  IF v_user.spent_micro_usd + v_user.reserved_micro_usd + v_reserve
     > v_config.per_user_limit_micro_usd THEN
    RETURN QUERY SELECT false, p_reservation_id, v_reserve, 'USER_MONTHLY_BUDGET_EXHAUSTED'::text;
    RETURN;
  END IF;

  UPDATE private.ai_budget_global_usage usage
  SET reserved_micro_usd = usage.reserved_micro_usd + v_reserve,
      updated_at = pg_catalog.now()
  WHERE usage.month_start = v_month_start;

  UPDATE private.ai_budget_user_usage usage
  SET reserved_micro_usd = usage.reserved_micro_usd + v_reserve,
      updated_at = pg_catalog.now()
  WHERE usage.user_id = p_user_id
    AND usage.month_start = v_month_start;

  INSERT INTO private.ai_budget_reservations(
    reservation_id, user_id, month_start, model_name,
    max_input_tokens, max_output_tokens, reserved_micro_usd,
    input_micro_usd_per_million, output_micro_usd_per_million, status
  )
  VALUES (
    p_reservation_id, p_user_id, v_month_start, p_model_name,
    p_max_input_tokens, p_max_output_tokens, v_reserve,
    v_price.input_micro_usd_per_million, v_price.output_micro_usd_per_million,
    'reserved'
  );

  RETURN QUERY SELECT true, p_reservation_id, v_reserve, NULL::text;
END;
$fn$;

CREATE OR REPLACE FUNCTION private.settle_ai_monthly_budget(
  p_reservation_id uuid,
  p_user_id uuid,
  p_input_tokens integer,
  p_output_tokens integer
)
RETURNS TABLE (settled boolean, actual_micro_usd bigint, error_code text)
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $fn$
DECLARE
  v_config private.ai_budget_config%ROWTYPE;
  v_reservation private.ai_budget_reservations%ROWTYPE;
  v_actual bigint;
  v_usage_out_of_bounds boolean;
BEGIN
  SELECT cfg.* INTO v_config FROM private.ai_budget_config cfg WHERE cfg.id = 1 FOR UPDATE;
  IF NOT FOUND THEN
    RETURN QUERY SELECT false, 0::bigint, 'BUDGET_NOT_CONFIGURED'::text;
    RETURN;
  END IF;

  SELECT r.* INTO v_reservation
  FROM private.ai_budget_reservations r
  WHERE r.reservation_id = p_reservation_id AND r.user_id = p_user_id
  FOR UPDATE;
  IF NOT FOUND THEN
    RETURN QUERY SELECT false, 0::bigint, 'RESERVATION_NOT_FOUND'::text;
    RETURN;
  END IF;

  IF v_reservation.status = 'settled' THEN
    RETURN QUERY SELECT
      v_reservation.actual_input_tokens = p_input_tokens
      AND v_reservation.actual_output_tokens = p_output_tokens,
      COALESCE(v_reservation.actual_micro_usd, 0),
      CASE WHEN v_reservation.actual_input_tokens = p_input_tokens
        AND v_reservation.actual_output_tokens = p_output_tokens
        THEN NULL::text ELSE 'SETTLEMENT_IDEMPOTENCY_MISMATCH'::text END;
    RETURN;
  END IF;

  IF v_reservation.status NOT IN ('reserved','retained') THEN
    RETURN QUERY SELECT false, 0::bigint, 'RESERVATION_STATE_INVALID'::text;
    RETURN;
  END IF;

  IF p_input_tokens IS NULL OR p_output_tokens IS NULL
     OR p_input_tokens < 0 OR p_output_tokens < 0 THEN
    UPDATE private.ai_budget_reservations r
    SET status = 'retained', retained_at = pg_catalog.now()
    WHERE r.reservation_id = p_reservation_id;
    RETURN QUERY SELECT false, 0::bigint, 'USAGE_INVALID'::text;
    RETURN;
  END IF;

  v_usage_out_of_bounds :=
    p_input_tokens > v_reservation.max_input_tokens
    OR p_output_tokens > v_reservation.max_output_tokens;

  v_actual := pg_catalog.ceil((
    (p_input_tokens::numeric * v_reservation.input_micro_usd_per_million)
    + (p_output_tokens::numeric * v_reservation.output_micro_usd_per_million)
  ) / 1000000.0)::bigint;

  IF v_actual > v_reservation.reserved_micro_usd THEN
    UPDATE private.ai_budget_global_usage usage
    SET reserved_micro_usd = usage.reserved_micro_usd - v_reservation.reserved_micro_usd,
        spent_micro_usd = usage.spent_micro_usd + v_actual,
        updated_at = pg_catalog.now()
    WHERE usage.month_start = v_reservation.month_start
      AND usage.reserved_micro_usd >= v_reservation.reserved_micro_usd;
    IF NOT FOUND THEN RAISE EXCEPTION 'AI global reservation ledger is inconsistent'; END IF;

    UPDATE private.ai_budget_user_usage usage
    SET reserved_micro_usd = usage.reserved_micro_usd - v_reservation.reserved_micro_usd,
        spent_micro_usd = usage.spent_micro_usd + v_actual,
        updated_at = pg_catalog.now()
    WHERE usage.user_id = p_user_id AND usage.month_start = v_reservation.month_start
      AND usage.reserved_micro_usd >= v_reservation.reserved_micro_usd;
    IF NOT FOUND THEN RAISE EXCEPTION 'AI learner reservation ledger is inconsistent'; END IF;

    UPDATE private.ai_budget_reservations r
    SET status = 'settled', actual_input_tokens = p_input_tokens,
        actual_output_tokens = p_output_tokens, actual_micro_usd = v_actual,
        settled_at = pg_catalog.now()
    WHERE r.reservation_id = p_reservation_id;

    RETURN QUERY SELECT false, v_actual, 'ACTUAL_COST_EXCEEDS_RESERVATION'::text;
    RETURN;
  END IF;

  UPDATE private.ai_budget_global_usage usage
  SET reserved_micro_usd = usage.reserved_micro_usd - v_reservation.reserved_micro_usd,
      spent_micro_usd = usage.spent_micro_usd + v_actual, updated_at = pg_catalog.now()
  WHERE usage.month_start = v_reservation.month_start
    AND usage.reserved_micro_usd >= v_reservation.reserved_micro_usd;
  IF NOT FOUND THEN RAISE EXCEPTION 'AI global reservation ledger is inconsistent'; END IF;

  UPDATE private.ai_budget_user_usage usage
  SET reserved_micro_usd = usage.reserved_micro_usd - v_reservation.reserved_micro_usd,
      spent_micro_usd = usage.spent_micro_usd + v_actual, updated_at = pg_catalog.now()
  WHERE usage.user_id = p_user_id AND usage.month_start = v_reservation.month_start
    AND usage.reserved_micro_usd >= v_reservation.reserved_micro_usd;
  IF NOT FOUND THEN RAISE EXCEPTION 'AI learner reservation ledger is inconsistent'; END IF;

  UPDATE private.ai_budget_reservations r
  SET status = 'settled', actual_input_tokens = p_input_tokens,
      actual_output_tokens = p_output_tokens, actual_micro_usd = v_actual,
      settled_at = pg_catalog.now()
  WHERE r.reservation_id = p_reservation_id;

  IF v_usage_out_of_bounds THEN
    RETURN QUERY SELECT false, v_actual, 'USAGE_OUT_OF_RESERVED_BOUNDS'::text;
    RETURN;
  END IF;
  RETURN QUERY SELECT true, v_actual, NULL::text;
END;
$fn$;

CREATE OR REPLACE FUNCTION private.retain_ai_monthly_budget(
  p_reservation_id uuid,
  p_user_id uuid
)
RETURNS boolean
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $fn$
DECLARE
  v_config_id smallint;
BEGIN
  SELECT cfg.id INTO v_config_id
  FROM private.ai_budget_config cfg
  WHERE cfg.id = 1
  FOR UPDATE;

  IF NOT FOUND THEN
    RETURN false;
  END IF;

  UPDATE private.ai_budget_reservations r
  SET status = 'retained',
      retained_at = COALESCE(r.retained_at, pg_catalog.now())
  WHERE r.reservation_id = p_reservation_id
    AND r.user_id = p_user_id
    AND r.status = 'reserved';

  RETURN FOUND;
END;
$fn$;

-- Public Data API wrappers are SECURITY INVOKER and executable only by the
-- server-only service_role. The implementation and ledgers remain private.
CREATE OR REPLACE FUNCTION public.reserve_ai_monthly_budget(
  p_user_id uuid,
  p_reservation_id uuid,
  p_model_name text,
  p_max_input_tokens integer,
  p_max_output_tokens integer
)
RETURNS TABLE (allowed boolean, reservation_id uuid, reserved_micro_usd bigint, error_code text)
LANGUAGE sql SECURITY INVOKER SET search_path = ''
AS $wrapper$
  SELECT * FROM private.reserve_ai_monthly_budget(
    p_user_id, p_reservation_id, p_model_name, p_max_input_tokens, p_max_output_tokens
  );
$wrapper$;

CREATE OR REPLACE FUNCTION public.settle_ai_monthly_budget(
  p_reservation_id uuid,
  p_user_id uuid,
  p_input_tokens integer,
  p_output_tokens integer
)
RETURNS TABLE (settled boolean, actual_micro_usd bigint, error_code text)
LANGUAGE sql SECURITY INVOKER SET search_path = ''
AS $wrapper$
  SELECT * FROM private.settle_ai_monthly_budget(
    p_reservation_id, p_user_id, p_input_tokens, p_output_tokens
  );
$wrapper$;

CREATE OR REPLACE FUNCTION public.retain_ai_monthly_budget(
  p_reservation_id uuid,
  p_user_id uuid
)
RETURNS boolean
LANGUAGE sql SECURITY INVOKER SET search_path = ''
AS $wrapper$
  SELECT private.retain_ai_monthly_budget(p_reservation_id, p_user_id);
$wrapper$;

REVOKE ALL ON FUNCTION private.reserve_ai_monthly_budget(uuid,uuid,text,integer,integer) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION private.settle_ai_monthly_budget(uuid,uuid,integer,integer) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION private.retain_ai_monthly_budget(uuid,uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION private.reserve_ai_monthly_budget(uuid,uuid,text,integer,integer) TO service_role;
GRANT EXECUTE ON FUNCTION private.settle_ai_monthly_budget(uuid,uuid,integer,integer) TO service_role;
GRANT EXECUTE ON FUNCTION private.retain_ai_monthly_budget(uuid,uuid) TO service_role;

REVOKE ALL ON FUNCTION public.reserve_ai_monthly_budget(uuid,uuid,text,integer,integer) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.settle_ai_monthly_budget(uuid,uuid,integer,integer) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.retain_ai_monthly_budget(uuid,uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.reserve_ai_monthly_budget(uuid,uuid,text,integer,integer) TO service_role;
GRANT EXECUTE ON FUNCTION public.settle_ai_monthly_budget(uuid,uuid,integer,integer) TO service_role;
GRANT EXECUTE ON FUNCTION public.retain_ai_monthly_budget(uuid,uuid) TO service_role;
