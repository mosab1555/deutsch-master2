-- Deutsch Master AI monthly budget database tests (pgTAP).
-- Runs in one transaction and rolls back all temporary users and ledger rows.
-- Requires 20261219120000_ai_monthly_budget.sql.

CREATE EXTENSION IF NOT EXISTS pgtap;
RESET ROLE;
BEGIN;
SELECT plan(38);

SELECT has_table('private','ai_budget_config','private budget config exists');
SELECT has_table('private','ai_budget_model_prices','private model price allowlist exists');
SELECT has_table('private','ai_budget_global_usage','global monthly ledger exists');
SELECT has_table('private','ai_budget_user_usage','per-learner monthly ledger exists');
SELECT has_table('private','ai_budget_reservations','reservation audit rows exist');

SELECT ok(
  (SELECT monthly_limit_micro_usd=10000000
      AND per_user_limit_micro_usd=2000000
      AND reservation_buffer_bps=12500
   FROM private.ai_budget_config WHERE id=1),
  'initial configuration encodes a $10 monthly platform cap, $2 per learner, and 25% reserve buffer'
);
SELECT ok(
  (SELECT input_micro_usd_per_million=2000000
      AND output_micro_usd_per_million=10000000
      AND enabled
   FROM private.ai_budget_model_prices WHERE model_name='gpt-6.2-sol'),
  'only the reviewed standard gpt-6.2-sol input/output price is enabled'
);
SELECT ok(
  (SELECT bool_and(relrowsecurity)
   FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace
   WHERE n.nspname='private'
     AND c.relname IN ('ai_budget_config','ai_budget_model_prices','ai_budget_global_usage','ai_budget_user_usage','ai_budget_reservations')),
  'all budget tables have RLS enabled'
);
SELECT ok(
  NOT has_table_privilege('anon','private.ai_budget_config','SELECT')
  AND NOT has_table_privilege('authenticated','private.ai_budget_config','SELECT')
  AND NOT has_table_privilege('anon','private.ai_budget_reservations','SELECT')
  AND NOT has_table_privilege('authenticated','private.ai_budget_reservations','SELECT')
  AND has_table_privilege('service_role','private.ai_budget_config','SELECT')
  AND has_table_privilege('service_role','private.ai_budget_reservations','SELECT'),
  'budget configuration and reservations are private to the server role'
);
SELECT ok(
  (SELECT NOT prosecdef FROM pg_proc WHERE oid=to_regprocedure('public.reserve_ai_monthly_budget(uuid,uuid,text,integer,integer)'))
  AND (SELECT NOT prosecdef FROM pg_proc WHERE oid=to_regprocedure('public.settle_ai_monthly_budget(uuid,uuid,integer,integer)'))
  AND (SELECT NOT prosecdef FROM pg_proc WHERE oid=to_regprocedure('public.retain_ai_monthly_budget(uuid,uuid)')),
  'public budget RPC wrappers are SECURITY INVOKER'
);
SELECT ok(
  has_function_privilege('service_role','public.reserve_ai_monthly_budget(uuid,uuid,text,integer,integer)','EXECUTE')
  AND has_function_privilege('service_role','public.settle_ai_monthly_budget(uuid,uuid,integer,integer)','EXECUTE')
  AND has_function_privilege('service_role','public.retain_ai_monthly_budget(uuid,uuid)','EXECUTE')
  AND NOT has_function_privilege('anon','public.reserve_ai_monthly_budget(uuid,uuid,text,integer,integer)','EXECUTE')
  AND NOT has_function_privilege('authenticated','public.reserve_ai_monthly_budget(uuid,uuid,text,integer,integer)','EXECUTE'),
  'only service_role can reserve, reconcile, or retain monthly budget'
);
SELECT ok(
  pg_get_functiondef(to_regprocedure('private.reserve_ai_monthly_budget(uuid,uuid,text,integer,integer)')) LIKE '%timezone(''UTC''%'
  AND pg_get_functiondef(to_regprocedure('private.reserve_ai_monthly_budget(uuid,uuid,text,integer,integer)')) LIKE '%FOR UPDATE%',
  'month key is computed in UTC and reservations serialize on the config row'
);
SELECT ok(
  (SELECT count(*)=16
      AND count(*) FILTER (WHERE column_name IN ('prompt','messages','transcript','content','raw_text'))=0
   FROM information_schema.columns
   WHERE table_schema='private' AND table_name='ai_budget_reservations'),
  'reservation records store accounting metadata only, never learner prompts or transcripts'
);

INSERT INTO auth.users
  (id,email,encrypted_password,email_confirmed_at,created_at,updated_at,raw_app_meta_data,raw_user_meta_data,is_super_admin,role)
VALUES
  ('d1111111-1111-4111-8111-1111111111a1','ai-budget-a@fixture.invalid','x',pg_catalog.now(),pg_catalog.now(),pg_catalog.now(),'{}','{}',false,'authenticated'),
  ('d2222222-2222-4222-8222-2222222222b2','ai-budget-b@fixture.invalid','x',pg_catalog.now(),pg_catalog.now(),pg_catalog.now(),'{}','{}',false,'authenticated')
ON CONFLICT (id) DO NOTHING;

RESET ROLE;
SET ROLE service_role;

UPDATE private.ai_budget_config
SET monthly_limit_micro_usd=10000000,
    per_user_limit_micro_usd=62500,
    reservation_buffer_bps=12500,
    enabled=true
WHERE id=1;

SELECT is(
  (SELECT allowed FROM public.reserve_ai_monthly_budget(
    'd1111111-1111-4111-8111-1111111111a1',
    'c1111111-1111-4111-8111-1111111111c1',
    'gpt-6.2-sol',20000,1000
  )),
  true,
  'first learner reservation is allowed under the configured budget'
);
SELECT is(
  (SELECT reserved_micro_usd FROM private.ai_budget_reservations
   WHERE reservation_id='c1111111-1111-4111-8111-1111111111c1'),
  62500::bigint,
  'reservation uses token maximums, price snapshot, and 25% buffer'
);
SELECT is(
  (SELECT error_code FROM public.reserve_ai_monthly_budget(
    'd1111111-1111-4111-8111-1111111111a1',
    'c1111111-1111-4111-8111-1111111111c2',
    'gpt-6.2-sol',20000,1000
  )),
  'USER_MONTHLY_BUDGET_EXHAUSTED'::text,
  'a learner cannot reserve beyond the per-user monthly ceiling'
);
SELECT is(
  (SELECT reserved_micro_usd FROM private.ai_budget_user_usage
   WHERE user_id='d1111111-1111-4111-8111-1111111111a1'
     AND month_start=pg_catalog.date_trunc('month',pg_catalog.timezone('UTC',pg_catalog.now()))::date),
  62500::bigint,
  'denied per-user reservation does not increase the reserved ledger'
);

SELECT ok(
  (SELECT settled FROM public.settle_ai_monthly_budget(
    'c1111111-1111-4111-8111-1111111111c1',
    'd1111111-1111-4111-8111-1111111111a1',
    1000,100
  )),
  'provider usage settles the reservation successfully'
);
SELECT is(
  (SELECT actual_micro_usd FROM private.ai_budget_reservations
   WHERE reservation_id='c1111111-1111-4111-8111-1111111111c1'),
  3000::bigint,
  'actual token usage is calculated with the reservation price snapshot'
);
SELECT is(
  (SELECT reserved_micro_usd FROM private.ai_budget_global_usage
   WHERE month_start=pg_catalog.date_trunc('month',pg_catalog.timezone('UTC',pg_catalog.now()))::date),
  0::bigint,
  'settlement releases the unused reservation'
);
SELECT is(
  (SELECT spent_micro_usd FROM private.ai_budget_global_usage
   WHERE month_start=pg_catalog.date_trunc('month',pg_catalog.timezone('UTC',pg_catalog.now()))::date),
  3000::bigint,
  'settlement adds actual usage to platform spend'
);
SELECT ok(
  (SELECT settled FROM public.settle_ai_monthly_budget(
    'c1111111-1111-4111-8111-1111111111c1',
    'd1111111-1111-4111-8111-1111111111a1',
    1000,100
  )),
  'same token usage can be settled idempotently'
);
SELECT ok(
  NOT (SELECT settled FROM public.settle_ai_monthly_budget(
    'c1111111-1111-4111-8111-1111111111c1',
    'd1111111-1111-4111-8111-1111111111a1',
    1000,101
  )),
  'a different retry payload cannot alter an already settled reservation'
);

UPDATE private.ai_budget_config
SET monthly_limit_micro_usd=65500,
    per_user_limit_micro_usd=65500
WHERE id=1;

SELECT is(
  (SELECT allowed FROM public.reserve_ai_monthly_budget(
    'd1111111-1111-4111-8111-1111111111a1',
    'c1111111-1111-4111-8111-1111111111c3',
    'gpt-6.2-sol',20000,1000
  )),
  true,
  'second reservation fits exactly within remaining platform budget'
);
SELECT is(
  (SELECT error_code FROM public.reserve_ai_monthly_budget(
    'd2222222-2222-4222-8222-2222222222b2',
    'c2222222-2222-4222-8222-2222222222c4',
    'gpt-6.2-sol',20000,1000
  )),
  'MONTHLY_BUDGET_EXHAUSTED'::text,
  'platform-wide monthly hard ceiling rejects the next learner'
);
SELECT is(
  (SELECT reserved_micro_usd+spent_micro_usd FROM private.ai_budget_global_usage
   WHERE month_start=pg_catalog.date_trunc('month',pg_catalog.timezone('UTC',pg_catalog.now()))::date),
  65500::bigint,
  'global ledger never exceeds the configured monthly cap after reservation'
);
SELECT is(
  (SELECT error_code FROM public.reserve_ai_monthly_budget(
    'd2222222-2222-4222-8222-2222222222b2',
    'c2222222-2222-4222-8222-2222222222c5',
    'unlisted-model',20000,1000
  )),
  'MODEL_NOT_ALLOWLISTED'::text,
  'a model outside the server price allowlist is rejected'
);

SELECT ok(
  public.retain_ai_monthly_budget(
    'c1111111-1111-4111-8111-1111111111c3',
    'd1111111-1111-4111-8111-1111111111a1'
  ),
  'unknown provider usage can be explicitly retained'
);
SELECT is(
  (SELECT status FROM private.ai_budget_reservations
   WHERE reservation_id='c1111111-1111-4111-8111-1111111111c3'),
  'retained'::text,
  'retained reservation is visible as unresolved usage'
);
SELECT is(
  (SELECT reserved_micro_usd FROM private.ai_budget_global_usage
   WHERE month_start=pg_catalog.date_trunc('month',pg_catalog.timezone('UTC',pg_catalog.now()))::date),
  62500::bigint,
  'unknown usage remains fully reserved and is not treated as zero spend'
);
SELECT ok(
  (SELECT settled FROM public.settle_ai_monthly_budget(
    'c1111111-1111-4111-8111-1111111111c3',
    'd1111111-1111-4111-8111-1111111111a1',
    0,0
  )),
  'retained reservation can be reconciled later when usage becomes known'
);
SELECT is(
  (SELECT reserved_micro_usd FROM private.ai_budget_global_usage
   WHERE month_start=pg_catalog.date_trunc('month',pg_catalog.timezone('UTC',pg_catalog.now()))::date),
  0::bigint,
  'late reconciliation releases the retained reservation'
);

UPDATE private.ai_budget_config
SET monthly_limit_micro_usd=3015, per_user_limit_micro_usd=3015, enabled=true
WHERE id=1;

SELECT is(
  (SELECT allowed FROM public.reserve_ai_monthly_budget(
    'd2222222-2222-4222-8222-2222222222b2',
    'c2222222-2222-4222-8222-2222222222c7',
    'gpt-6.2-sol',1,1
  )),
  true,
  'a minimal request can reserve the remaining platform budget headroom'
);
SELECT is(
  (SELECT error_code FROM public.settle_ai_monthly_budget(
    'c2222222-2222-4222-8222-2222222222c7',
    'd2222222-2222-4222-8222-2222222222b2',
    2,2
  )),
  'ACTUAL_COST_EXCEEDS_RESERVATION'::text,
  'actual provider usage beyond the reservation is detected'
);
SELECT is(
  (SELECT spent_micro_usd FROM private.ai_budget_global_usage
   WHERE month_start=pg_catalog.date_trunc('month',pg_catalog.timezone('UTC',pg_catalog.now()))::date),
  3024::bigint,
  'provider overage is recorded as actual spend rather than hidden'
);
SELECT is(
  (SELECT error_code FROM public.reserve_ai_monthly_budget(
    'd1111111-1111-4111-8111-1111111111a1',
    'c1111111-1111-4111-8111-1111111111c8',
    'gpt-6.2-sol',1,1
  )),
  'MONTHLY_BUDGET_EXHAUSTED'::text,
  'recorded overage blocks subsequent monthly reservations'
);

UPDATE private.ai_budget_config SET enabled=false WHERE id=1;
SELECT is(
  (SELECT error_code FROM public.reserve_ai_monthly_budget(
    'd2222222-2222-4222-8222-2222222222b2',
    'c2222222-2222-4222-8222-2222222222c6',
    'gpt-6.2-sol',20000,1000
  )),
  'BUDGET_NOT_CONFIGURED'::text,
  'missing or disabled monthly budget fails closed'
);

SELECT ok(num_failed()=0,'all monthly budget assertions passed');
SELECT * FROM finish();
ROLLBACK;
