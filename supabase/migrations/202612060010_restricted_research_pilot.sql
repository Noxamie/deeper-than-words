begin;

-- Deliberately empty on installation. This table is never exposed to API roles.
create table deeper_internal.research_pilot_accounts (
  user_id uuid primary key references auth.users(id) on delete cascade,
  expires_at timestamptz not null
);
alter table deeper_internal.research_pilot_accounts enable row level security;
revoke all on deeper_internal.research_pilot_accounts from public, anon, authenticated;

create function deeper_internal.research_global() returns boolean
language sql stable security definer set search_path='' as $$
  select coalesce((select research_enabled from deeper_internal.settings where singleton),false)
$$;

create function deeper_internal.research_allowed(p_user uuid) returns boolean
language sql stable security definer set search_path='' as $$
  select p_user is not null and (deeper_internal.research_global() or (
    (select count(*)=2 from deeper_internal.research_pilot_accounts where expires_at>statement_timestamp())
    and exists(select from deeper_internal.research_pilot_accounts where user_id=p_user and expires_at>statement_timestamp())
  ))
$$;

create or replace function deeper_internal.require_profile_network() returns void
language plpgsql stable security definer set search_path='' as $$
begin
  perform deeper_internal.require_app_session();
  if not deeper_internal.research_allowed(auth.uid()) then raise insufficient_privilege; end if;
end $$;

-- A client can check its own enrollment without discovering the other user or the allowlist.
create function public.research_pilot_ready() returns boolean
language plpgsql stable security definer set search_path='' as $$
begin
  perform deeper_internal.require_app_session();
  return not deeper_internal.research_global() and deeper_internal.research_allowed(auth.uid());
end $$;
revoke all on function public.research_pilot_ready() from public, anon, authenticated;
grant execute on function public.research_pilot_ready() to authenticated;

revoke all on function deeper_internal.research_global(), deeper_internal.research_allowed(uuid)
  from public, anon, authenticated;

create or replace function deeper_internal.save_snapshot(p_version integer, p_data jsonb) returns integer
language plpgsql security definer set search_path = '' as $$
declare me uuid := auth.uid(); next_version integer; previous public.research_snapshots;
begin
  if me is null then raise insufficient_privilege; end if;
  if not deeper_internal.research_allowed(me) then raise insufficient_privilege; end if;
  if p_version=0 then
    insert into public.research_snapshots(owner_id,version,data)
      values(me,nextval('public.snapshot_revision'),p_data)
      on conflict do nothing returning version into next_version;
  else
    select * into previous from public.research_snapshots
      where owner_id=me and version=p_version for update;
    if found then
      insert into public.research_snapshot_history(owner_id,version,saved_at,data)
        values (me,previous.version,previous.saved_at,previous.data);
      update public.research_snapshots set version=nextval('public.snapshot_revision'),data=p_data,saved_at=now()
        where owner_id=me returning version into next_version;
      delete from public.research_snapshot_history where owner_id=me and version in (
        select version from public.research_snapshot_history where owner_id=me order by version desc offset 10
      );
    end if;
  end if;
  if next_version is null then raise sqlstate 'PT409' using message='SYNC_CONFLICT'; end if;
  return next_version;
end $$;

create or replace function public.set_profile_access(p_friend uuid,p_profile uuid,p_revision integer,p_materials jsonb,p_new boolean,p_updates boolean)
returns jsonb language plpgsql security definer set search_path='' as $$
declare me uuid := auth.uid(); old_access deeper_internal.profile_permissions%rowtype;
begin
  perform deeper_internal.require_profile_network();
  if p_friend is null or p_friend=me or p_profile is null or p_new is null or p_updates is null or p_revision is null then raise insufficient_privilege; end if;
  if jsonb_typeof(p_materials) is distinct from 'object' or octet_length(p_materials::text)>2048 then raise invalid_parameter_value; end if;
  if exists(select 1 from jsonb_each_text(p_materials) v where not deeper_internal.profile_study(v.key)
    or coalesce(v.value,'') not in ('summary','charts','detail','results','answers')) then raise invalid_parameter_value; end if;
  if not deeper_internal.research_global() and (
    not deeper_internal.research_allowed(p_friend) or p_materials ?| array['intimacy','intimate-history']
  ) then raise insufficient_privilege; end if;
  perform 1 from public.friendships where lower_id=least(me,p_friend) and upper_id=greatest(me,p_friend) and accepted for update;
  if not found then raise insufficient_privilege; end if;
  select * into old_access from deeper_internal.profile_permissions where owner_id=me and viewer_id=p_friend;
  if coalesce(old_access.revision,0)<>p_revision then raise sqlstate 'PT409' using message='PROFILE_ACCESS_CHANGED'; end if;
  if old_access.profile_key is distinct from p_profile then
    delete from deeper_internal.profile_publications where owner_id=me and viewer_id=p_friend;
  end if;
  insert into deeper_internal.profile_permissions(owner_id,viewer_id,profile_key,materials,publish_new,publish_updates)
    values(me,p_friend,p_profile,p_materials,p_new,p_updates)
    on conflict(owner_id,viewer_id) do update set profile_key=excluded.profile_key, materials=excluded.materials,
      publish_new=excluded.publish_new,publish_updates=excluded.publish_updates,
      since=clock_timestamp(),revision=profile_permissions.revision+1;
  delete from deeper_internal.profile_publications where owner_id=me and viewer_id=p_friend and not(p_materials ? study);
  update deeper_internal.profile_publications set answers='[]'
    where owner_id=me and viewer_id=p_friend and p_materials->>study<>'answers' and answers<>'[]';
  return public.profile_access(p_friend);
end $$;

create or replace function public.publish_profile_study(p_profile uuid,p_study text,p_version uuid,p_completed timestamptz,
  p_sections jsonb,p_answers jsonb,p_friend uuid default null,p_intimate boolean default false)
returns jsonb language plpgsql security definer set search_path='' as $$
declare me uuid := auth.uid(); target record; previous deeper_internal.profile_publications%rowtype;
  delivered jsonb := '[]'; intimate boolean := p_study in ('intimacy','intimate-history');
  sections_clean jsonb;
begin
  perform deeper_internal.require_profile_network();
  if not coalesce(deeper_internal.profile_study(p_study),false) or p_version is null or p_profile is null
    or p_completed is null or not isfinite(p_completed) or p_completed>clock_timestamp()+interval '10 minutes' then raise invalid_parameter_value; end if;
  if not deeper_internal.research_global() and (intimate or
    (p_friend is not null and not deeper_internal.research_allowed(p_friend))) then raise insufficient_privilege; end if;
  if p_friend=me then raise insufficient_privilege; end if;
  if intimate and (p_friend is null or p_intimate is distinct from true) then raise insufficient_privilege; end if;
  if jsonb_typeof(p_sections) is distinct from 'array' or jsonb_typeof(p_answers) is distinct from 'array' then raise invalid_parameter_value; end if;
  if jsonb_array_length(p_sections) not between 1 and 64 or jsonb_array_length(p_answers)>220
    or octet_length(p_sections::text)>65536 or octet_length(p_answers::text)>196608 then raise invalid_parameter_value; end if;
  if exists(select 1 from jsonb_array_elements(p_sections) s where
    coalesce(s->>'kind','') not in ('profile-headline','profile-summary','profile-life','score-metric','score-donut') or
    jsonb_typeof(s->'title') is distinct from 'string' or jsonb_typeof(s->'rows') is distinct from 'array'
    or jsonb_array_length(s->'rows')<>0 or char_length(s->>'title')>180
    or coalesce(s->'score'->>'study',p_study)<>p_study) then raise invalid_parameter_value; end if;
  select jsonb_agg(jsonb_build_object('title',s->'title','kind',s->'kind','note',s->'note','rows','[]'::jsonb,
    'score',s->'score','chart',s->'chart')) into sections_clean from jsonb_array_elements(p_sections) s;
  if exists(select 1 from jsonb_array_elements(p_answers) a where
    jsonb_typeof(a) is distinct from 'array' or jsonb_array_length(a)<>2 or jsonb_typeof(a->0) is distinct from 'string'
    or jsonb_typeof(a->1) is distinct from 'string' or char_length(a->>0)>1000 or char_length(a->>1)>2200) then raise invalid_parameter_value; end if;
  -- Serialize against grant changes and friendship deletion using the same parent row lock.
  for target in select f.lower_id,f.upper_id from public.friendships f
    where me in (f.lower_id,f.upper_id) and f.accepted and (p_friend is null or p_friend in (f.lower_id,f.upper_id))
    order by f.lower_id,f.upper_id for update
  loop
    declare viewer uuid := case when target.lower_id=me then target.upper_id else target.lower_id end;
      access deeper_internal.profile_permissions%rowtype; mode text;
    begin
      if not deeper_internal.research_allowed(viewer) then continue; end if;
      select * into access from deeper_internal.profile_permissions where owner_id=me and viewer_id=viewer;
      mode := access.materials->>p_study;
      if mode is null or access.profile_key<>p_profile then continue; end if;
      select * into previous from deeper_internal.profile_publications where owner_id=me and viewer_id=viewer and study=p_study
        order by completed_at desc,sequence_id desc limit 1;
      if previous.version=p_version and p_friend is null then
        delivered := delivered||jsonb_build_array(viewer); continue;
      end if;
      if (p_friend is null and (p_completed<access.since or
        (previous.version is null and not access.publish_new) or (previous.version is not null and not access.publish_updates)))
        or previous.completed_at>p_completed then continue; end if;
      insert into deeper_internal.profile_publications(owner_id,viewer_id,study,version,completed_at,sections,answers)
        values(me,viewer,p_study,p_version,p_completed,sections_clean,case when mode='answers' then p_answers else '[]'::jsonb end)
        on conflict(owner_id,viewer_id,study,version) do update set sections=excluded.sections,answers=excluded.answers;
      delete from deeper_internal.profile_publications where sequence_id in (
        select sequence_id from deeper_internal.profile_publications where owner_id=me and viewer_id=viewer and study=p_study
        order by completed_at desc,sequence_id desc offset 5);
      delivered := delivered||jsonb_build_array(viewer);
    end;
  end loop;
  return delivered;
end $$;

commit;
