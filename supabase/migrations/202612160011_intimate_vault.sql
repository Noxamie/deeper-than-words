begin;

alter table deeper_internal.settings add column intimate_backup_enabled boolean not null default false;
alter table deeper_internal.settings add column intimate_sharing_enabled boolean not null default false;

create table deeper_internal.intimate_heads (
  owner_id uuid primary key references auth.users(id) on delete cascade,
  revision bigint not null default 0
);
create table deeper_internal.intimate_versions (
  owner_id uuid not null references deeper_internal.intimate_heads(owner_id) on delete cascade,
  revision bigint not null,
  created_at timestamptz not null default now(),
  envelope jsonb not null,
  primary key (owner_id, revision)
);
create table deeper_internal.intimate_deliveries (
  id uuid primary key default gen_random_uuid(),
  sender uuid not null references auth.users(id) on delete cascade,
  recipient uuid not null references auth.users(id) on delete cascade,
  lower_id uuid generated always as (least(sender,recipient)) stored,
  upper_id uuid generated always as (greatest(sender,recipient)) stored,
  created_at timestamptz not null default now(),
  envelope jsonb not null,
  foreign key (lower_id,upper_id) references public.friendships on delete cascade,
  check (sender<>recipient)
);
create index intimate_delivery_sender on deeper_internal.intimate_deliveries(sender);
create index intimate_delivery_recipient on deeper_internal.intimate_deliveries(recipient);

alter table deeper_internal.intimate_heads enable row level security;
alter table deeper_internal.intimate_versions enable row level security;
alter table deeper_internal.intimate_deliveries enable row level security;
revoke all on deeper_internal.intimate_heads,deeper_internal.intimate_versions,deeper_internal.intimate_deliveries
  from public,anon,authenticated;

create function deeper_internal.require_intimate(p_sharing boolean) returns void
language plpgsql stable security definer set search_path='' as $$
begin
  perform deeper_internal.require_app_session();
  if not public.research_pilot_ready() or not coalesce((
    select case when p_sharing then intimate_sharing_enabled else intimate_backup_enabled end
    from deeper_internal.settings where singleton
  ),false) then raise insufficient_privilege; end if;
end $$;

create function deeper_internal.validate_intimate_envelope(p_box jsonb,p_purpose text) returns void
language plpgsql immutable set search_path='' as $$
begin
  if jsonb_typeof(p_box) is distinct from 'object' or octet_length(p_box::text)>524288
    or jsonb_typeof(p_box->'salt') is distinct from 'string'
    or jsonb_typeof(p_box->'iv') is distinct from 'string'
    or jsonb_typeof(p_box->'data') is distinct from 'string'
    or p_box->>'format' is distinct from 'deeper-words'
    or p_box->'version' is distinct from '1'::jsonb
    or p_box->>'purpose' is distinct from p_purpose
    or not coalesce((p_box->>'salt') ~ '^[A-Za-z0-9+/]{22}==$'
      and (p_box->>'iv') ~ '^[A-Za-z0-9+/]{16}$'
      and (p_box->>'data') ~ '^[A-Za-z0-9+/]+={0,2}$',false)
    or octet_length(decode(p_box->>'data','base64'))<17
    or (p_box - array['format','version','purpose','salt','iv','data'])<>'{}'::jsonb
  then raise invalid_parameter_value; end if;
end $$;

create function public.intimate_history(p_version bigint default null) returns jsonb
language plpgsql stable security definer set search_path='' as $$
begin
  perform deeper_internal.require_intimate(false);
  perform set_config('response.headers','[{"Cache-Control":"private, no-store"}]',true);
  return jsonb_build_object(
    'revision',coalesce((select revision from deeper_internal.intimate_heads where owner_id=auth.uid()),0),
    'versions',coalesce((select jsonb_agg(jsonb_build_object('revision',revision,'created_at',created_at)
      order by revision desc) from deeper_internal.intimate_versions where owner_id=auth.uid()),'[]'::jsonb),
    'envelope',(select envelope from deeper_internal.intimate_versions where owner_id=auth.uid() and revision=p_version));
end $$;

create function public.intimate_save(p_revision bigint,p_envelope jsonb) returns bigint
language plpgsql security definer set search_path='' as $$
declare me uuid:=auth.uid(); next_version bigint;
begin
  perform deeper_internal.require_intimate(false);
  perform deeper_internal.validate_intimate_envelope(p_envelope,'intimate-backup');
  insert into deeper_internal.intimate_heads(owner_id) values(me) on conflict do nothing;
  update deeper_internal.intimate_heads set revision=revision+1 where owner_id=me and revision=p_revision returning revision into next_version;
  if next_version is null then raise sqlstate 'PT409' using message='INTIMATE_VERSION_CHANGED'; end if;
  insert into deeper_internal.intimate_versions(owner_id,revision,envelope) values(me,next_version,p_envelope);
  delete from deeper_internal.intimate_versions where owner_id=me and revision in (
    select revision from deeper_internal.intimate_versions where owner_id=me order by revision desc offset 11
  );
  return next_version;
end $$;

create function public.intimate_erase() returns void
language plpgsql security definer set search_path='' as $$
declare me uuid:=auth.uid();
begin
  perform deeper_internal.require_app_session();
  insert into deeper_internal.intimate_heads(owner_id,revision) values(me,1)
  on conflict (owner_id) do update set revision=intimate_heads.revision+1;
  delete from deeper_internal.intimate_versions where owner_id=me;
  delete from deeper_internal.intimate_deliveries where sender=me;
end $$;

create function public.intimate_send(p_recipient uuid,p_revision bigint,p_envelope jsonb) returns uuid
language plpgsql security definer set search_path='' as $$
declare me uuid:=auth.uid(); item uuid;
begin
  perform deeper_internal.require_intimate(true);
  perform deeper_internal.validate_intimate_envelope(p_envelope,'intimate-share');
  if p_recipient is null or p_recipient=me or not deeper_internal.research_allowed(p_recipient)
    then raise insufficient_privilege; end if;
  insert into deeper_internal.intimate_heads(owner_id) values(me) on conflict do nothing;
  perform 1 from deeper_internal.intimate_heads where owner_id=me and revision=p_revision for update;
  if not found then raise sqlstate 'PT409' using message='INTIMATE_VERSION_CHANGED'; end if;
  perform 1 from public.friendships where lower_id=least(me,p_recipient) and upper_id=greatest(me,p_recipient) and accepted for update;
  if not found then raise insufficient_privilege; end if;
  if (select count(*) from deeper_internal.intimate_deliveries where sender=me)>=50 then raise program_limit_exceeded; end if;
  insert into deeper_internal.intimate_deliveries(sender,recipient,envelope)
    values(me,p_recipient,p_envelope) returning id into item;
  return item;
end $$;

create function public.intimate_messages(p_id uuid default null) returns jsonb
language plpgsql stable security definer set search_path='' as $$
begin
  perform deeper_internal.require_intimate(true);
  perform set_config('response.headers','[{"Cache-Control":"private, no-store"}]',true);
  return jsonb_build_object('revision',coalesce((select revision from deeper_internal.intimate_heads where owner_id=auth.uid()),0),
    'messages',coalesce((select jsonb_agg(jsonb_build_object('id',d.id,'sender',d.sender,'recipient',d.recipient,
    'created_at',d.created_at,'envelope',case when p_id is not null then d.envelope end) order by d.created_at desc)
    from deeper_internal.intimate_deliveries d join public.friendships f using(lower_id,upper_id)
    where auth.uid() in (sender,recipient) and f.accepted and deeper_internal.research_allowed(sender)
    and deeper_internal.research_allowed(recipient) and (p_id is null or d.id=p_id)),'[]'::jsonb));
end $$;

create function public.intimate_revoke(p_id uuid) returns void
language plpgsql security definer set search_path='' as $$
begin
  perform deeper_internal.require_app_session();
  delete from deeper_internal.intimate_deliveries where id=p_id and sender=auth.uid();
end $$;

revoke all on function deeper_internal.require_intimate(boolean),deeper_internal.validate_intimate_envelope(jsonb,text)
  from public,anon,authenticated;
revoke all on function public.intimate_history(bigint),public.intimate_save(bigint,jsonb),public.intimate_erase(),
  public.intimate_send(uuid,bigint,jsonb),public.intimate_messages(uuid),public.intimate_revoke(uuid) from public,anon,authenticated;
grant execute on function public.intimate_history(bigint),public.intimate_save(bigint,jsonb),public.intimate_erase(),
  public.intimate_send(uuid,bigint,jsonb),public.intimate_messages(uuid),public.intimate_revoke(uuid) to authenticated;
commit;
