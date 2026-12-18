-- Deutsch Master DeepL durable translation quota.
-- Historical migration 20261026000000 was already applied to Staging.
-- This file restores the missing source-controlled migration from the live
-- Staging catalog. Do not re-apply it to Staging or Production.
--
-- Security contract:
--   * private.translation_quota is not directly accessible to API roles.
--   * RLS is enabled and no end-user policies exist.
--   * SECURITY DEFINER uses an empty search_path and a fully-qualified table.
--   * Only service_role may execute the quota RPC.

create schema if not exists private;

create table if not exists private.translation_quota (
  bucket text not null,
  window_started_at timestamptz not null default now(),
  window_requests integer not null default 0,
  day date not null default ((now() at time zone 'utc')::date),
  day_chars integer not null default 0,
  updated_at timestamptz not null default now(),
  constraint translation_quota_pkey primary key (bucket),
  constraint translation_quota_bucket_len check (char_length(bucket) >= 3 and char_length(bucket) <= 160),
  constraint translation_quota_requests_nonnegative check (window_requests >= 0),
  constraint translation_quota_chars_nonnegative check (day_chars >= 0)
);

alter table private.translation_quota enable row level security;
revoke all on table private.translation_quota from public, anon, authenticated, service_role;

CREATE OR REPLACE FUNCTION public.consume_translation_quota(p_ip_hash text, p_chars integer, p_window_seconds integer, p_ip_max_requests integer, p_daily_chars integer, p_global_max_requests integer)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
  v_now timestamptz := clock_timestamp();
  v_day date := ((clock_timestamp() at time zone 'utc')::date);
  v_ip_bucket text;
  v_global private.translation_quota%rowtype;
  v_ip private.translation_quota%rowtype;
  v_retry integer;
begin
  if p_ip_hash is null
     or char_length(p_ip_hash) < 16
     or char_length(p_ip_hash) > 128
     or p_ip_hash !~ '^[0-9a-f]+$'
     or p_chars is null or p_chars < 0 or p_chars > 1000
     or p_window_seconds is null or p_window_seconds < 1 or p_window_seconds > 86400
     or p_ip_max_requests is null or p_ip_max_requests < 1 or p_ip_max_requests > 1000
     or p_daily_chars is null or p_daily_chars < 0 or p_daily_chars > 1000000
     or p_global_max_requests is null or p_global_max_requests < 1
     or p_global_max_requests > 100000
  then
    return jsonb_build_object('allowed', false, 'reason', 'invalid',
      'retry_after_seconds', 0);
  end if;

  v_ip_bucket := 'ip:' || p_ip_hash;

  insert into private.translation_quota (bucket) values ('global')
    on conflict (bucket) do nothing;
  insert into private.translation_quota (bucket) values (v_ip_bucket)
    on conflict (bucket) do nothing;

  -- Deterministic lock order.
  perform 1
  from private.translation_quota
  where bucket in ('global', v_ip_bucket)
  order by bucket
  for update;

  -- Normalize expired windows and the previous UTC day before checking.
  update private.translation_quota q
  set window_started_at = case
        when q.window_started_at <= v_now - make_interval(secs => p_window_seconds)
          then v_now else q.window_started_at end,
      window_requests = case
        when q.window_started_at <= v_now - make_interval(secs => p_window_seconds)
          then 0 else q.window_requests end,
      day = v_day,
      day_chars = case when q.day <> v_day then 0 else q.day_chars end,
      updated_at = v_now
  where q.bucket in ('global', v_ip_bucket);

  select * into v_global
  from private.translation_quota where bucket = 'global' for update;
  select * into v_ip
  from private.translation_quota where bucket = v_ip_bucket for update;

  if v_global.day_chars + p_chars > p_daily_chars then
    v_retry := greatest(1, ceil(extract(epoch from
      (((v_day + 1)::timestamp at time zone 'utc') - v_now)))::integer);
    return jsonb_build_object('allowed', false, 'reason', 'daily_chars',
      'retry_after_seconds', v_retry);
  end if;

  if v_global.window_requests >= p_global_max_requests then
    v_retry := greatest(1, ceil(extract(epoch from
      ((v_global.window_started_at + make_interval(secs => p_window_seconds)) - v_now)))::integer);
    return jsonb_build_object('allowed', false, 'reason', 'global_requests',
      'retry_after_seconds', v_retry);
  end if;

  if v_ip.window_requests >= p_ip_max_requests then
    v_retry := greatest(1, ceil(extract(epoch from
      ((v_ip.window_started_at + make_interval(secs => p_window_seconds)) - v_now)))::integer);
    return jsonb_build_object('allowed', false, 'reason', 'ip_requests',
      'retry_after_seconds', v_retry);
  end if;

  update private.translation_quota
  set window_requests = window_requests + 1,
      day_chars = day_chars + p_chars,
      updated_at = v_now
  where bucket in ('global', v_ip_bucket);

  -- Opportunistic, bounded cleanup: old per-IP buckets are not needed.
  if random() < 0.01 then
    delete from private.translation_quota
    where bucket like 'ip:%'
      and updated_at < v_now - interval '30 days';
  end if;

  return jsonb_build_object('allowed', true, 'reason', 'ok',
    'retry_after_seconds', 0);
end;
$function$


revoke all on function public.consume_translation_quota(text,integer,integer,integer,integer,integer) from public, anon, authenticated;
grant execute on function public.consume_translation_quota(text,integer,integer,integer,integer,integer) to service_role;

comment on table private.translation_quota is
  'Private durable rate-limit counters for DeepL translation. Never expose directly through the Data API.';
