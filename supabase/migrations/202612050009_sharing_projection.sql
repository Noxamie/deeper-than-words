begin;

alter table deeper_internal.profile_permissions add column show_joint boolean not null default true;

create function deeper_internal.project_profile_sections(p_sections jsonb,p_mode text)
returns jsonb language sql immutable set search_path='' as $$
  select coalesce(jsonb_agg(item order by position),'[]'::jsonb)
  from jsonb_array_elements(p_sections) with ordinality as items(item,position)
  where item->>'kind' in ('profile-headline','profile-summary')
    or (p_mode in ('charts','results','answers') and item->>'kind' in ('score-metric','score-donut'))
    or (p_mode in ('detail','results','answers') and item->>'kind'='profile-life')
$$;

create or replace function public.profile_access(p_friend uuid) returns jsonb language plpgsql stable security definer set search_path='' as $$
declare me uuid := auth.uid();
begin
  perform deeper_internal.require_profile_network();
  if not exists(select 1 from public.friendships where lower_id=least(me,p_friend) and upper_id=greatest(me,p_friend) and accepted) then
    raise insufficient_privilege;
  end if;
  return coalesce((select jsonb_build_object('materials',materials,'publish_new',publish_new,'publish_updates',publish_updates,
    'show_joint',show_joint,'revision',revision,'profile_key',profile_key) from deeper_internal.profile_permissions where owner_id=me and viewer_id=p_friend),
    '{"materials":{},"publish_new":false,"publish_updates":false,"show_joint":false,"revision":0,"profile_key":null}'::jsonb);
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

create or replace function public.read_close_study(p_friend uuid,p_study text) returns jsonb language plpgsql stable security definer set search_path='' as $$
begin
  perform deeper_internal.require_profile_network();
  perform set_config('response.headers','[{"Cache-Control":"private, no-store"}]',true);
  return coalesce((select jsonb_agg(jsonb_build_object('owner',p.owner_id,'study',p.study,'version',p.version,
    'sections',deeper_internal.project_profile_sections(p.sections,a.materials->>p.study),'answers',case when a.materials->>p.study='answers' then p.answers else '[]'::jsonb end,
    'show_joint',a.show_joint,'show_answers',a.materials->>p.study='answers','published_at',p.published_at))
    from deeper_internal.visible_profile_studies(p_friend) p join deeper_internal.profile_permissions a using(owner_id,viewer_id)
    where p.study=p_study and exists(select 1 from deeper_internal.visible_profile_studies(p_friend) incoming
      where incoming.study=p_study and incoming.owner_id=p_friend)),'[]'::jsonb);
end $$;

create or replace function public.preview_close_study(p_friend uuid,p_study text) returns jsonb language plpgsql stable security definer set search_path='' as $$
begin
  perform deeper_internal.require_profile_network();
  perform set_config('response.headers','[{"Cache-Control":"private, no-store"}]',true);
  return coalesce((select jsonb_agg(jsonb_build_object('owner',p.owner_id,'study',p.study,'version',p.version,
    'sections',deeper_internal.project_profile_sections(p.sections,a.materials->>p.study),'answers',case when a.materials->>p.study='answers' then p.answers else '[]'::jsonb end,
    'show_joint',a.show_joint,'show_answers',a.materials->>p.study='answers','published_at',p.published_at))
    from deeper_internal.visible_profile_studies(p_friend) p join deeper_internal.profile_permissions a using(owner_id,viewer_id)
    where p.study=p_study and p.owner_id=auth.uid() and p.viewer_id=p_friend),'[]'::jsonb);
end $$;
create function public.set_profile_access_v2(p_friend uuid,p_profile uuid,p_revision integer,p_materials jsonb,
  p_new boolean,p_updates boolean,p_joint boolean)
returns jsonb language plpgsql security definer set search_path='' as $$
begin
  if p_joint is null then raise invalid_parameter_value; end if;
  perform public.set_profile_access(p_friend,p_profile,p_revision,p_materials,p_new,p_updates);
  update deeper_internal.profile_permissions set show_joint=p_joint where owner_id=auth.uid() and viewer_id=p_friend;
  return public.profile_access(p_friend);
end $$;

revoke all on function public.set_profile_access_v2(uuid,uuid,integer,jsonb,boolean,boolean,boolean) from public,anon,authenticated;
grant execute on function public.set_profile_access_v2(uuid,uuid,integer,jsonb,boolean,boolean,boolean) to authenticated;
revoke all on function deeper_internal.project_profile_sections(jsonb,text) from public,anon,authenticated;
revoke all on function public.preview_close_study(uuid,text) from public,anon,authenticated;
grant execute on function public.preview_close_study(uuid,text) to authenticated;
commit;
