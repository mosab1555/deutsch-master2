-- Deutsch Master AI Core: minimal learning signals and atomic daily quota.
-- Student prompts and raw conversation text are deliberately not stored.
create table if not exists public.ai_daily_usage (
  user_id uuid not null references auth.users(id) on delete cascade,
  usage_date date not null,
  request_count integer not null default 0 check (request_count >= 0),
  updated_at timestamptz not null default now(),
  primary key (user_id, usage_date)
);
alter table public.ai_daily_usage enable row level security;
revoke all on public.ai_daily_usage from public, anon, authenticated;
grant all on public.ai_daily_usage to service_role;

create table if not exists public.ai_global_daily_usage (
  usage_date date primary key,
  request_count integer not null default 0 check (request_count >= 0),
  updated_at timestamptz not null default now()
);
alter table public.ai_global_daily_usage enable row level security;
revoke all on public.ai_global_daily_usage from public,anon,authenticated;
grant all on public.ai_global_daily_usage to service_role;
create index if not exists ai_daily_usage_date_idx on public.ai_daily_usage(usage_date);

create table if not exists public.ai_learning_events (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  task text not null check (task in ('tutor','correct','translate','vocab','explain','examples','practice','roleplay','writing_review')),
  learner_level text not null check (learner_level in ('A1','A2','B1','B2')),
  error_tags text[] not null default '{}' check (cardinality(error_tags)<=5 and error_tags <@ array['articles','gender','plural','vocabulary','word_order','verb_conjugation','present_tense','perfect_tense','case_nominative','case_accusative','case_dative','prepositions','adjective_endings','pronunciation','listening','speaking','writing','reading','comprehension','sentence_structure','register','spelling','translation','grammar','fluency','roleplay','other']::text[]),
  skill_tags text[] not null default '{}' check (cardinality(skill_tags)<=5 and skill_tags <@ array['articles','gender','plural','vocabulary','word_order','verb_conjugation','present_tense','perfect_tense','case_nominative','case_accusative','case_dative','prepositions','adjective_endings','pronunciation','listening','speaking','writing','reading','comprehension','sentence_structure','register','spelling','translation','grammar','fluency','roleplay','other']::text[]),
  was_correct boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists ai_learning_events_user_recent_idx on public.ai_learning_events(user_id,created_at desc);
alter table public.ai_learning_events enable row level security;
revoke all on public.ai_learning_events from public, anon, authenticated;
drop policy if exists ai_learning_events_select_own on public.ai_learning_events;
create policy ai_learning_events_select_own on public.ai_learning_events for select to authenticated using ((select auth.uid())=user_id);
revoke insert,update,delete on public.ai_learning_events from anon,authenticated;
grant select on public.ai_learning_events to authenticated;
grant all on public.ai_learning_events to service_role;

-- SECURITY INVOKER: only the server-only service_role may execute this RPC.
-- Keep at most the newest 300 compact learning events per learner.
create or replace function public.record_ai_learning_event(
  p_user_id uuid,
  p_task text,
  p_learner_level text,
  p_error_tags text[],
  p_skill_tags text[],
  p_was_correct boolean
)
returns void language plpgsql security invoker set search_path=public
as $function$
begin
  if p_user_id is null
     or p_task not in ('correct','vocab','explain','translate','examples','practice','roleplay','writing_review','tutor')
     or p_learner_level not in ('A1','A2','B1','B2')
     or p_was_correct is null then
    raise exception 'Invalid AI learning event';
  end if;

  -- Serialize writes for one learner so concurrent requests cannot exceed
  -- the retention bound by racing their cleanup statements.
  perform pg_advisory_xact_lock(hashtextextended(p_user_id::text, 0));

  insert into public.ai_learning_events(
    user_id,task,learner_level,error_tags,skill_tags,was_correct
  )
  values(
    p_user_id,p_task,p_learner_level,
    coalesce(p_error_tags,'{}'::text[]),
    coalesce(p_skill_tags,'{}'::text[]),
    p_was_correct
  );

  delete from public.ai_learning_events
  where user_id=p_user_id
    and id not in (
      select id from public.ai_learning_events
      where user_id=p_user_id
      order by created_at desc,id desc
      limit 300
    );
end;
$function$;
revoke all on function public.record_ai_learning_event(uuid,text,text,text[],text[],boolean) from public,anon,authenticated;
grant execute on function public.record_ai_learning_event(uuid,text,text,text[],text[],boolean) to service_role;

-- SECURITY INVOKER: only the server-only service_role may execute this RPC.
create or replace function public.consume_ai_daily_quota(
  p_user_id uuid,
  p_day date,
  p_limit integer,
  p_global_limit integer
)
returns boolean language plpgsql security invoker set search_path=public
as $quota$
declare
  v_count integer;
  v_global_count integer;
begin
  if p_user_id is null or p_day is null
     or p_limit<1 or p_limit>100
     or p_global_limit<1 or p_global_limit>10000 then
    return false;
  end if;

  -- Retain quota counters for 90 days; older daily rows are operational
  -- counters only and do not contain learning content.
  delete from public.ai_daily_usage where usage_date < p_day - 90;
  delete from public.ai_global_daily_usage where usage_date < p_day - 90;

  -- Reserve from the platform-wide budget first. The unique date row is
  -- atomically locked by ON CONFLICT, so concurrent requests cannot overshoot.
  insert into public.ai_global_daily_usage as global_row(usage_date,request_count,updated_at)
  values(p_day,1,now())
  on conflict(usage_date) do update
    set request_count=global_row.request_count+1,updated_at=now()
    where global_row.request_count<p_global_limit
  returning request_count into v_global_count;

  if v_global_count is null then return false; end if;

  insert into public.ai_daily_usage as usage_row(user_id,usage_date,request_count,updated_at)
  values(p_user_id,p_day,1,now())
  on conflict(user_id,usage_date) do update
    set request_count=usage_row.request_count+1,updated_at=now()
    where usage_row.request_count<p_limit
  returning request_count into v_count;

  if v_count is null then
    -- This account has exhausted its own quota; release the global reservation.
    update public.ai_global_daily_usage
    set request_count=greatest(request_count-1,0),updated_at=now()
    where usage_date=p_day;
    return false;
  end if;

  return true;
end;
$quota$;
revoke all on function public.consume_ai_daily_quota(uuid,date,integer,integer) from public,anon,authenticated;
grant execute on function public.consume_ai_daily_quota(uuid,date,integer,integer) to service_role;