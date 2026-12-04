begin;

create table deeper_internal.profile_permissions (
  owner_id uuid not null,
  viewer_id uuid not null,
  lower_id uuid generated always as (least(owner_id,viewer_id)) stored,
  upper_id uuid generated always as (greatest(owner_id,viewer_id)) stored,
  profile_key uuid not null,
  revision integer not null default 1,
  materials jsonb not null check (jsonb_typeof(materials)='object'),
  publish_new boolean not null,
  publish_updates boolean not null,
  since timestamptz not null default clock_timestamp(),
  primary key (owner_id,viewer_id),
  foreign key (lower_id,upper_id) references public.friendships on delete cascade
);
create index profile_permissions_friend_idx on deeper_internal.profile_permissions(lower_id,upper_id);
create table deeper_internal.profile_publications (
  sequence_id bigint generated always as identity primary key,
  owner_id uuid not null,
  viewer_id uuid not null,
  study text not null,
  version uuid not null,
  completed_at timestamptz not null,
  published_at timestamptz not null default clock_timestamp(),
  sections jsonb not null check (jsonb_typeof(sections)='array'),
  answers jsonb not null check (jsonb_typeof(answers)='array'),
  unique(owner_id,viewer_id,study,version),
  foreign key(owner_id,viewer_id) references deeper_internal.profile_permissions on delete cascade
);
create index profile_publications_latest_idx on deeper_internal.profile_publications(owner_id,viewer_id,study,completed_at desc,sequence_id desc);
alter table deeper_internal.profile_permissions enable row level security;
alter table deeper_internal.profile_publications enable row level security;
revoke all on deeper_internal.profile_permissions,deeper_internal.profile_publications from public,anon,authenticated;

create function deeper_internal.profile_study(p_study text) returns boolean language sql immutable set search_path='' as $$
  select p_study in ('childhood','self','attachment','stress','care','conflict','love','boundaries','resources','jealousy',
    'echo','unique','intimacy','intimate-history','personality','thinking')
$$;
create function deeper_internal.require_profile_network() returns void language plpgsql stable security definer set search_path='' as $$
begin
  perform deeper_internal.require_app_session();
  if not coalesce((select research_enabled from deeper_internal.settings where singleton),false) then raise insufficient_privilege; end if;
end $$;

create function public.profile_access(p_friend uuid) returns jsonb language plpgsql stable security definer set search_path='' as $$
declare me uuid := auth.uid();
begin
  perform deeper_internal.require_profile_network();
  if not exists(select 1 from public.friendships where lower_id=least(me,p_friend) and upper_id=greatest(me,p_friend) and accepted) then
    raise insufficient_privilege;
  end if;
  return coalesce((select jsonb_build_object('materials',materials,'publish_new',publish_new,'publish_updates',publish_updates,
    'revision',revision,'profile_key',profile_key) from deeper_internal.profile_permissions where owner_id=me and viewer_id=p_friend),
    '{"materials":{},"publish_new":false,"publish_updates":false,"revision":0,"profile_key":null}'::jsonb);
end $$;

create function public.set_profile_access(p_friend uuid,p_profile uuid,p_revision integer,p_materials jsonb,p_new boolean,p_updates boolean)
returns jsonb language plpgsql security definer set search_path='' as $$
declare me uuid := auth.uid(); old_access deeper_internal.profile_permissions%rowtype;
begin
  perform deeper_internal.require_profile_network();
  if p_friend is null or p_friend=me or p_profile is null or p_new is null or p_updates is null or p_revision is null then raise insufficient_privilege; end if;
  if jsonb_typeof(p_materials) is distinct from 'object' or octet_length(p_materials::text)>2048 then raise invalid_parameter_value; end if;
  if exists(select 1 from jsonb_each_text(p_materials) v where not deeper_internal.profile_study(v.key)
    or coalesce(v.value,'') not in ('results','answers')) then raise invalid_parameter_value; end if;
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
    where owner_id=me and viewer_id=p_friend and p_materials->>study='results' and answers<>'[]';
  return public.profile_access(p_friend);
end $$;

create function public.publish_profile_study(p_profile uuid,p_study text,p_version uuid,p_completed timestamptz,
  p_sections jsonb,p_answers jsonb,p_friend uuid default null,p_intimate boolean default false)
returns jsonb language plpgsql security definer set search_path='' as $$
declare me uuid := auth.uid(); target record; previous deeper_internal.profile_publications%rowtype;
  delivered jsonb := '[]'; intimate boolean := p_study in ('intimacy','intimate-history');
  sections_clean jsonb;
begin
  perform deeper_internal.require_profile_network();
  if not coalesce(deeper_internal.profile_study(p_study),false) or p_version is null or p_profile is null
    or p_completed is null or not isfinite(p_completed) or p_completed>clock_timestamp()+interval '10 minutes' then raise invalid_parameter_value; end if;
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

create function deeper_internal.visible_profile_studies(p_friend uuid) returns setof deeper_internal.profile_publications
language sql stable security definer set search_path='' as $$
  select distinct on (p.owner_id,p.study) p.*
  from deeper_internal.profile_publications p
  join deeper_internal.profile_permissions a using(owner_id,viewer_id)
  join public.friendships f using(lower_id,upper_id)
  where f.accepted and a.materials ? p.study
    and ((p.owner_id=p_friend and p.viewer_id=auth.uid()) or (p.owner_id=auth.uid() and p.viewer_id=p_friend))
  order by p.owner_id,p.study,p.completed_at desc,p.sequence_id desc
$$;

create function public.close_profile_feed() returns jsonb language plpgsql stable security definer set search_path='' as $$
begin
  perform deeper_internal.require_profile_network();
  perform set_config('response.headers','[{"Cache-Control":"private, no-store"}]',true);
  return coalesce((select jsonb_agg(jsonb_build_object('friend',f.friend_id,'owner',p.owner_id,'study',p.study,
    'published_at',p.published_at,'version',p.version,'headline',
      (select section->>'note' from jsonb_array_elements(p.sections) section where section->>'kind'='profile-headline' limit 1),
      'updated',exists(select 1 from deeper_internal.profile_publications h where h.owner_id=p.owner_id and h.viewer_id=p.viewer_id
        and h.study=p.study and h.completed_at<p.completed_at)) order by p.published_at desc)
    from public.list_friends() f cross join lateral deeper_internal.visible_profile_studies(f.friend_id) p where f.accepted),'[]'::jsonb);
end $$;

create function public.read_close_study(p_friend uuid,p_study text) returns jsonb language plpgsql stable security definer set search_path='' as $$
begin
  perform deeper_internal.require_profile_network();
  perform set_config('response.headers','[{"Cache-Control":"private, no-store"}]',true);
  return coalesce((select jsonb_agg(jsonb_build_object('owner',p.owner_id,'study',p.study,'version',p.version,
    'sections',p.sections,'answers',case when a.materials->>p.study='answers' then p.answers else '[]'::jsonb end,
    'show_answers',a.materials->>p.study='answers','published_at',p.published_at))
    from deeper_internal.visible_profile_studies(p_friend) p join deeper_internal.profile_permissions a using(owner_id,viewer_id)
    where p.study=p_study and exists(select 1 from deeper_internal.visible_profile_studies(p_friend) incoming
      where incoming.study=p_study and incoming.owner_id=p_friend)),'[]'::jsonb);
end $$;

create function public.withdraw_profile_study(p_profile uuid,p_study text default null) returns void language plpgsql security definer set search_path='' as $$
begin
  perform deeper_internal.require_app_session();
  delete from deeper_internal.profile_publications p using deeper_internal.profile_permissions a
    where p.owner_id=auth.uid() and p.owner_id=a.owner_id and p.viewer_id=a.viewer_id
      and a.profile_key=p_profile and (p_study is null or p.study=p_study);
end $$;

revoke all on function deeper_internal.profile_study(text),deeper_internal.require_profile_network(),
  deeper_internal.visible_profile_studies(uuid) from public,anon,authenticated;
revoke all on function public.profile_access(uuid),public.set_profile_access(uuid,uuid,integer,jsonb,boolean,boolean),
  public.publish_profile_study(uuid,text,uuid,timestamptz,jsonb,jsonb,uuid,boolean),
  public.close_profile_feed(),public.read_close_study(uuid,text),public.withdraw_profile_study(uuid,text) from public,anon,authenticated;
grant execute on function public.profile_access(uuid),public.set_profile_access(uuid,uuid,integer,jsonb,boolean,boolean),
  public.publish_profile_study(uuid,text,uuid,timestamptz,jsonb,jsonb,uuid,boolean),
  public.close_profile_feed(),public.read_close_study(uuid,text),public.withdraw_profile_study(uuid,text) to authenticated;
commit;
