-- Deutsch Master Academy AI — isolated quotas only (separate Academy Supabase project).
-- This migration deliberately does NOT create learner AI memory/event tables.
-- Apply only to the independently approved Academy Supabase project.
-- Do not apply to learner Production or learner Staging.

create table if not exists public.academy_ai_daily_usage (
  user_id uuid not null references auth.users(id) on delete cascade,
  usage_date date not null,
  request_count integer not null default 0 check (request_count >= 0),
  updated_at timestamptz not null default now(),
  primary key (user_id, usage_date)
);
alter table public.academy_ai_daily_usage enable row level security;
revoke all on public.academy_ai_daily_usage from public, anon, authenticated;
grant all on public.academy_ai_daily_usage to service_role;
create index if not exists academy_ai_daily_usage_date_idx
  on public.academy_ai_daily_usage(usage_date);

create table if not exists public.academy_ai_global_daily_usage (
  usage_date date primary key,
  request_count integer not null default 0 check (request_count >= 0),
  updated_at timestamptz not null default now()
);
alter table public.academy_ai_global_daily_usage enable row level security;
revoke all on public.academy_ai_global_daily_usage from public, anon, authenticated;
grant all on public.academy_ai_global_daily_usage to service_role;

-- SECURITY INVOKER; execution is service_role only. Reservation is atomic
-- across concurrent academy requests and never exceeds either daily limit.
create or replace function public.consume_academy_ai_daily_quota(
  p_user_id uuid,
  p_day date,
  p_limit integer,
  p_global_limit integer
)
returns boolean language plpgsql security invoker set search_path=public
as $academy_quota$
declare
  v_count integer;
  v_global_count integer;
begin
  if p_user_id is null or p_day is null
     or p_limit<1 or p_limit>100
     or p_global_limit<1 or p_global_limit>10000 then
    return false;
  end if;

  delete from public.academy_ai_daily_usage where usage_date < p_day - 90;
  delete from public.academy_ai_global_daily_usage where usage_date < p_day - 90;

  insert into public.academy_ai_global_daily_usage as global_row(usage_date,request_count,updated_at)
  values(p_day,1,now())
  on conflict(usage_date) do update
    set request_count=global_row.request_count+1,updated_at=now()
    where global_row.request_count<p_global_limit
  returning request_count into v_global_count;

  if v_global_count is null then return false; end if;

  insert into public.academy_ai_daily_usage as usage_row(user_id,usage_date,request_count,updated_at)
  values(p_user_id,p_day,1,now())
  on conflict(user_id,usage_date) do update
    set request_count=usage_row.request_count+1,updated_at=now()
    where usage_row.request_count<p_limit
  returning request_count into v_count;

  if v_count is null then
    update public.academy_ai_global_daily_usage
    set request_count=greatest(request_count-1,0),updated_at=now()
    where usage_date=p_day;
    return false;
  end if;

  return true;
end;
$academy_quota$;
revoke all on function public.consume_academy_ai_daily_quota(uuid,date,integer,integer) from public, anon, authenticated;
grant execute on function public.consume_academy_ai_daily_quota(uuid,date,integer,integer) to service_role;
