begin;
-- 019 is required. Deployment does not change any feature flag.
create or replace function deeper_internal.require_intimate(p_sharing boolean) returns void
language plpgsql stable security definer set search_path='' as $$
begin
 perform deeper_internal.require_app_session();
 if not deeper_internal.research_allowed(auth.uid()) or not coalesce((
  select case when p_sharing then intimate_sharing_enabled else intimate_backup_enabled end
  from deeper_internal.settings where singleton),false) then raise insufficient_privilege; end if;
end $$;
revoke all on function deeper_internal.require_intimate(boolean) from public,anon,authenticated;

-- AFTER triggers charge only the winning branch of an upsert.
drop trigger if exists limit_invitation on deeper_internal.connections;
drop trigger if exists limit_new_invitation on deeper_internal.connections;
create trigger limit_new_invitation after insert on deeper_internal.connections
 for each row when (new.invitation is not null) execute function deeper_internal.limit_invitation();
create trigger limit_invitation after update of sent_at,invitation on deeper_internal.connections
 for each row when (new.invitation is not null and
 (new.sent_at is distinct from old.sent_at or new.invitation is distinct from old.invitation))
 execute function deeper_internal.limit_invitation();

-- Per-session half of the device unlock. No passwords, profile answers or tokens.
create table if not exists deeper_internal.device_unlock(
 sid uuid primary key references auth.sessions(id) on delete cascade,
 owner_id uuid not null references auth.users(id) on delete cascade,
 secret text not null default (replace(gen_random_uuid()::text,'-','')||replace(gen_random_uuid()::text,'-',''))
);
alter table deeper_internal.device_unlock enable row level security;
revoke all on deeper_internal.device_unlock from public,anon,authenticated;
create or replace function public.device_unlock(p_action text) returns text
language plpgsql security definer set search_path='' as $$
declare s uuid:=deeper_internal.session_id(); u uuid:=auth.uid();
begin
 perform deeper_internal.require_app_session();
 perform set_config('response.headers','[{"Cache-Control":"private, no-store"}]',true);
 if p_action='forget' then
  delete from deeper_internal.device_unlock where sid=s and owner_id=u;
  return null;
 end if;
 perform deeper_internal.require_profile_network();
 if p_action='enable' then
  insert into deeper_internal.device_unlock(sid,owner_id) values(s,u)
  on conflict(sid) do update set secret=excluded.secret where device_unlock.owner_id=u;
 elsif p_action is distinct from 'read' then raise insufficient_privilege; end if;
 return (select secret from deeper_internal.device_unlock where sid=s and owner_id=u);
end $$;
revoke all on function public.device_unlock(text) from public,anon,authenticated;
grant execute on function public.device_unlock(text) to authenticated;

create table if not exists deeper_internal.access_events(
 owner_id uuid references auth.users(id) on delete cascade,
 peer uuid references auth.users(id) on delete cascade,
 happened timestamptz not null default clock_timestamp(), kind text not null);
create index if not exists access_events_owner on deeper_internal.access_events(owner_id,happened desc);
alter table deeper_internal.access_events enable row level security;
revoke all on deeper_internal.access_events from public,anon,authenticated;
create or replace function deeper_internal.record_access() returns trigger
language plpgsql security definer set search_path='' as $$
begin
 if tg_table_name='profile_permissions' then
  if tg_op='UPDATE' and (new.materials,new.show_joint,new.publish_new,new.publish_updates) is not distinct from
    (old.materials,old.show_joint,old.publish_new,old.publish_updates) then return new; end if;
  insert into deeper_internal.access_events(owner_id,peer,kind) values(new.owner_id,new.viewer_id,
   case when new.materials='{}' then 'closed' else 'changed' end);
 else
  if new.invitation is not null and (tg_op='INSERT' or new.sent_at is distinct from old.sent_at) then
   insert into deeper_internal.access_events(owner_id,peer,kind) values(new.recipient,new.sender,'invite');
  end if;
  if new.history is distinct from coalesce(old.history,false) then
   insert into deeper_internal.access_events(owner_id,peer,kind) values(new.sender,new.recipient,case when new.history then 'history' else 'no-history' end);
  end if;
  if new.stats is distinct from coalesce(old.stats,false) then
   insert into deeper_internal.access_events(owner_id,peer,kind) values(new.sender,new.recipient,case when new.stats then 'stats' else 'no-stats' end);
  end if;
 end if;
 return new;
end $$;
revoke all on function deeper_internal.record_access() from public,anon,authenticated;
drop trigger if exists access_log on deeper_internal.profile_permissions;
create trigger access_log after insert or update on deeper_internal.profile_permissions for each row execute function deeper_internal.record_access();
drop trigger if exists connection_log on deeper_internal.connections;
create trigger connection_log after insert or update on deeper_internal.connections for each row execute function deeper_internal.record_access();
create or replace function public.my_access_events() returns jsonb
language plpgsql security definer set search_path='' as $$
begin
 perform deeper_internal.require_profile_network();
 perform set_config('response.headers','[{"Cache-Control":"private, no-store"}]',true);
 return (select coalesce(jsonb_agg(x order by happened desc),'[]') from (
 select peer,happened,kind from deeper_internal.access_events where owner_id=auth.uid()
 order by happened desc limit 50) x);
end $$;
revoke all on function public.my_access_events() from public,anon,authenticated;
grant execute on function public.my_access_events() to authenticated;
commit;
