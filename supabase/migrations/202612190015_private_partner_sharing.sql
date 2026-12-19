begin;

alter table deeper_internal.settings
  add column private_partner_sharing_enabled boolean not null default false;

create function deeper_internal.require_private_partner_sharing() returns void
language plpgsql stable security definer set search_path='' as $$
begin
  perform deeper_internal.require_intimate(true);
  if not coalesce((select private_partner_sharing_enabled from deeper_internal.settings where singleton),false)
  then raise insufficient_privilege; end if;
end $$;
revoke all on function deeper_internal.require_private_partner_sharing() from public,anon,authenticated;

alter table deeper_internal.intimate_deliveries
  add column study text check (study in ('intimacy','intimate-history')),
  add column parts text[] not null default '{}',
  add column joint boolean not null default false,
  add constraint intimate_partner_permissions check (
    parts <@ array['conclusions','charts','answers']::text[]
    and array_position(parts,null) is null
    and ((study is null and cardinality(parts)=0 and not joint)
      or (study is not null and cardinality(parts) between 1 and 3
        and (not joint or 'charts'=any(parts))))
  );

create function public.partner_intimate_publish(
  p_recipient uuid, p_revision bigint, p_study text, p_parts text[], p_joint boolean, p_envelope jsonb
) returns uuid
language plpgsql security definer set search_path='' as $$
declare item uuid;
begin
  perform deeper_internal.require_private_partner_sharing();
  if p_study is null or p_parts is null or p_joint is null
    or cardinality(p_parts)<>(select count(distinct part) from unnest(p_parts) as choices(part))
  then raise invalid_parameter_value; end if;
  -- Reuse the existing revision lock, encrypted envelope, feature flag and friendship checks.
  item:=public.intimate_send(p_recipient,p_revision,p_envelope);
  delete from deeper_internal.intimate_deliveries
    where sender=auth.uid() and recipient=p_recipient and study=p_study;
  update deeper_internal.intimate_deliveries
    set study=p_study,parts=p_parts,joint=p_joint where id=item and sender=auth.uid();
  return item;
end $$;

create function public.partner_intimate_read(
  p_friend uuid, p_id uuid default null, p_outgoing uuid default null, p_metadata boolean default false
) returns jsonb
language plpgsql stable security definer set search_path='' as $$
declare me uuid:=auth.uid(); incoming deeper_internal.intimate_deliveries; outgoing deeper_internal.intimate_deliveries;
begin
  perform deeper_internal.require_private_partner_sharing();
  perform set_config('response.headers','[{"Cache-Control":"private, no-store"}]',true);
  if p_friend is null or p_friend=me or not deeper_internal.research_allowed(p_friend)
    or not exists(select 1 from public.friendships where lower_id=least(me,p_friend)
      and upper_id=greatest(me,p_friend) and accepted)
  then raise insufficient_privilege; end if;

  if p_id is null then
    if p_outgoing is not null then raise invalid_parameter_value; end if;
    return jsonb_build_object(
      'revision',coalesce((select revision from deeper_internal.intimate_heads where owner_id=me),0),
      'items',coalesce((select jsonb_agg(jsonb_build_object(
        'id',d.id,'study',d.study,'parts',d.parts,'joint',d.joint,'sent',d.sender=me,'date',d.created_at)
        order by d.created_at desc,d.id)
        from deeper_internal.intimate_deliveries d
        where d.lower_id=least(me,p_friend) and d.upper_id=greatest(me,p_friend) and d.study is not null),'[]'::jsonb));
  end if;

  select * into incoming from deeper_internal.intimate_deliveries
    where id=p_id and sender=p_friend and recipient=me and study is not null;
  if not found then raise insufficient_privilege; end if;
  if p_outgoing is not null then
    select * into outgoing from deeper_internal.intimate_deliveries
      where id=p_outgoing and sender=me and recipient=p_friend and study=incoming.study and joint;
    if not found or not incoming.joint then raise insufficient_privilege; end if;
  end if;
  if p_metadata then return '{"available":true}'::jsonb; end if;
  return jsonb_build_object(
    'incoming',jsonb_build_object('study',incoming.study,'parts',incoming.parts,'joint',incoming.joint,'envelope',incoming.envelope),
    'outgoing',case when p_outgoing is not null then jsonb_build_object('study',outgoing.study,
      'parts',outgoing.parts,'joint',outgoing.joint,'envelope',outgoing.envelope) end);
end $$;

create or replace function public.intimate_messages(p_id uuid default null) returns jsonb
language plpgsql stable security definer set search_path='' as $$
begin
  perform deeper_internal.require_private_partner_sharing();
  perform set_config('response.headers','[{"Cache-Control":"private, no-store"}]',true);
  return jsonb_build_object('revision',coalesce((select revision from deeper_internal.intimate_heads where owner_id=auth.uid()),0),
    'messages',coalesce((select jsonb_agg(jsonb_build_object('id',d.id,'sender',d.sender,'recipient',d.recipient,
    'created_at',d.created_at,'envelope',case when p_id is not null then d.envelope end) order by d.created_at desc)
    from deeper_internal.intimate_deliveries d join public.friendships f using(lower_id,upper_id)
    where d.study is null and auth.uid() in (sender,recipient) and f.accepted and deeper_internal.research_allowed(sender)
    and deeper_internal.research_allowed(recipient) and (p_id is null or d.id=p_id)),'[]'::jsonb));
end $$;

revoke all on function public.partner_intimate_publish(uuid,bigint,text,text[],boolean,jsonb),
  public.partner_intimate_read(uuid,uuid,uuid,boolean) from public,anon,authenticated;
grant execute on function public.partner_intimate_publish(uuid,bigint,text,text[],boolean,jsonb),
  public.partner_intimate_read(uuid,uuid,uuid,boolean) to authenticated;
commit;
