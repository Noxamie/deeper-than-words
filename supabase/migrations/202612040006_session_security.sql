begin;

-- Keep the existing identity/sharing policies; this additional policy requires
-- a current GoTrue session and a verified second factor when one is enrolled.
create function deeper_internal.session_id() returns uuid
language sql stable set search_path = '' as $$
  select case when auth.jwt()->>'session_id' ~*
    '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
    then (auth.jwt()->>'session_id')::uuid end
$$;

create function deeper_internal.app_session_allowed() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from auth.sessions s
    where s.id = deeper_internal.session_id() and s.user_id = auth.uid()
      and (s.not_after is null or s.not_after > now())
  ) and (
    coalesce(auth.jwt()->>'aal' = 'aal2',false) or not exists (
      select 1 from auth.mfa_factors f where f.user_id = auth.uid() and f.status::text = 'verified'
    )
  )
$$;
revoke all on function deeper_internal.app_session_allowed() from public, anon, authenticated;
grant execute on function deeper_internal.app_session_allowed() to authenticated;

create function deeper_internal.require_app_session() returns void
language plpgsql stable security definer set search_path = '' as $$
begin
  if not deeper_internal.app_session_allowed() then
    raise sqlstate 'PT403' using message = 'APP_SESSION_REQUIRED';
  end if;
end $$;

create policy app_session_guard on public.member_profiles as restrictive
for all to authenticated using (deeper_internal.app_session_allowed()) with check (deeper_internal.app_session_allowed());
create policy app_session_guard on public.research_snapshots as restrictive
for all to authenticated using (deeper_internal.app_session_allowed()) with check (deeper_internal.app_session_allowed());
create policy app_session_guard on public.research_snapshot_history as restrictive
for all to authenticated using (deeper_internal.app_session_allowed()) with check (deeper_internal.app_session_allowed());
create policy app_session_guard on public.research_shares as restrictive
for all to authenticated using (deeper_internal.app_session_allowed()) with check (deeper_internal.app_session_allowed());

-- Keep the original implementations private and preserve their RPC signatures.

alter function public.save_member(text) set schema deeper_internal;
revoke all on function deeper_internal.save_member(text) from public, anon, authenticated;
create function public.save_member(p_name text) returns public.member_profiles language plpgsql security definer set search_path = '' as $$
begin
  perform deeper_internal.require_app_session();
  return deeper_internal.save_member(p_name);
end $$;
revoke all on function public.save_member(text) from public, anon, authenticated;
grant execute on function public.save_member(text) to authenticated;

alter function public.list_friends() set schema deeper_internal;
revoke all on function deeper_internal.list_friends() from public, anon, authenticated;
create function public.list_friends() returns table (friend_id uuid, display_name text, accepted boolean, incoming boolean) language plpgsql security definer set search_path = '' as $$
begin
  perform deeper_internal.require_app_session();
  return query select * from deeper_internal.list_friends();
end $$;
revoke all on function public.list_friends() from public, anon, authenticated;
grant execute on function public.list_friends() to authenticated;

alter function public.request_friend(text) set schema deeper_internal;
revoke all on function deeper_internal.request_friend(text) from public, anon, authenticated;
create function public.request_friend(p_code text) returns text language plpgsql security definer set search_path = '' as $$
begin
  perform deeper_internal.require_app_session();
  return deeper_internal.request_friend(p_code);
end $$;
revoke all on function public.request_friend(text) from public, anon, authenticated;
grant execute on function public.request_friend(text) to authenticated;

alter function public.manage_friend(uuid,boolean) set schema deeper_internal;
revoke all on function deeper_internal.manage_friend(uuid,boolean) from public, anon, authenticated;
create function public.manage_friend(p_friend uuid,p_accept boolean) returns void language plpgsql security definer set search_path = '' as $$
begin
  perform deeper_internal.require_app_session();
  perform deeper_internal.manage_friend(p_friend,p_accept);
end $$;
revoke all on function public.manage_friend(uuid,boolean) from public, anon, authenticated;
grant execute on function public.manage_friend(uuid,boolean) to authenticated;

alter function public.save_snapshot(integer,jsonb) set schema deeper_internal;
revoke all on function deeper_internal.save_snapshot(integer,jsonb) from public, anon, authenticated;
create function public.save_snapshot(p_version integer,p_data jsonb) returns integer language plpgsql security definer set search_path = '' as $$
begin
  perform deeper_internal.require_app_session();
  return deeper_internal.save_snapshot(p_version,p_data);
end $$;
revoke all on function public.save_snapshot(integer,jsonb) from public, anon, authenticated;
grant execute on function public.save_snapshot(integer,jsonb) to authenticated;

alter function public.send_research(uuid,text,jsonb) set schema deeper_internal;
revoke all on function deeper_internal.send_research(uuid,text,jsonb) from public, anon, authenticated;
create function public.send_research(p_recipient uuid,p_title text,p_sections jsonb) returns uuid language plpgsql security definer set search_path = '' as $$
begin
  perform deeper_internal.require_app_session();
  return deeper_internal.send_research(p_recipient,p_title,p_sections);
end $$;
revoke all on function public.send_research(uuid,text,jsonb) from public, anon, authenticated;
grant execute on function public.send_research(uuid,text,jsonb) to authenticated;

alter function public.rotate_friend_code() set schema deeper_internal;
revoke all on function deeper_internal.rotate_friend_code() from public, anon, authenticated;
create function public.rotate_friend_code() returns text language plpgsql security definer set search_path = '' as $$
begin
  perform deeper_internal.require_app_session();
  return deeper_internal.rotate_friend_code();
end $$;
revoke all on function public.rotate_friend_code() from public, anon, authenticated;
grant execute on function public.rotate_friend_code() to authenticated;

alter function public.open_shared_round(uuid,text) set schema deeper_internal;
revoke all on function deeper_internal.open_shared_round(uuid,text) from public, anon, authenticated;
create function public.open_shared_round(p_friend uuid,p_topic text) returns uuid language plpgsql security definer set search_path = '' as $$
begin
  perform deeper_internal.require_app_session();
  return deeper_internal.open_shared_round(p_friend,p_topic);
end $$;
revoke all on function public.open_shared_round(uuid,text) from public, anon, authenticated;
grant execute on function public.open_shared_round(uuid,text) to authenticated;

alter function public.manage_shared_round(uuid,boolean) set schema deeper_internal;
revoke all on function deeper_internal.manage_shared_round(uuid,boolean) from public, anon, authenticated;
create function public.manage_shared_round(p_round uuid,p_accept boolean) returns void language plpgsql security definer set search_path = '' as $$
begin
  perform deeper_internal.require_app_session();
  perform deeper_internal.manage_shared_round(p_round,p_accept);
end $$;
revoke all on function public.manage_shared_round(uuid,boolean) from public, anon, authenticated;
grant execute on function public.manage_shared_round(uuid,boolean) to authenticated;

alter function public.save_shared_round_answer(uuid,text,text) set schema deeper_internal;
revoke all on function deeper_internal.save_shared_round_answer(uuid,text,text) from public, anon, authenticated;
create function public.save_shared_round_answer(p_round uuid,p_choice text,p_answer text) returns void language plpgsql security definer set search_path = '' as $$
begin
  perform deeper_internal.require_app_session();
  perform deeper_internal.save_shared_round_answer(p_round,p_choice,p_answer);
end $$;
revoke all on function public.save_shared_round_answer(uuid,text,text) from public, anon, authenticated;
grant execute on function public.save_shared_round_answer(uuid,text,text) to authenticated;

alter function public.list_shared_rounds() set schema deeper_internal;
revoke all on function deeper_internal.list_shared_rounds() from public, anon, authenticated;
create function public.list_shared_rounds() returns table (id uuid, friend_id uuid, topic text, accepted boolean, incoming boolean, my_choice text, my_answer text, shared_answer text) language plpgsql security definer set search_path = '' as $$
begin
  perform deeper_internal.require_app_session();
  return query select * from deeper_internal.list_shared_rounds();
end $$;
revoke all on function public.list_shared_rounds() from public, anon, authenticated;
grant execute on function public.list_shared_rounds() to authenticated;

alter function public.delete_own_account() set schema deeper_internal;
revoke all on function deeper_internal.delete_own_account() from public, anon, authenticated;
create function public.delete_own_account() returns void language plpgsql security definer set search_path = '' as $$
begin
  perform deeper_internal.require_app_session();
  if not exists (
    select 1 from jsonb_array_elements(coalesce(auth.jwt()->'amr','[]'::jsonb)) entry
    where entry->>'method'='password' and entry->>'timestamp' ~ '^[0-9]{1,12}$'
      and (entry->>'timestamp')::bigint >= extract(epoch from clock_timestamp())::bigint-300
  ) then raise sqlstate 'PT403' using message='RECENT_PASSWORD_REQUIRED'; end if;
  perform deeper_internal.delete_own_account();
end $$;
revoke all on function public.delete_own_account() from public, anon, authenticated;
grant execute on function public.delete_own_account() to authenticated;

create function public.list_my_app_sessions()
returns table (session_id uuid, created_at timestamptz, last_seen_at timestamptz, user_agent text, is_current boolean)
language plpgsql security definer set search_path = '' as $$
begin
  perform deeper_internal.require_app_session();
  return query select s.id,s.created_at,s.updated_at,left(s.user_agent,350),s.id=deeper_internal.session_id()
  from auth.sessions s where s.user_id=auth.uid() and (s.not_after is null or s.not_after>now())
  order by s.id=deeper_internal.session_id() desc,s.updated_at desc;
end $$;

create function public.revoke_my_app_session(p_session uuid) returns void
language plpgsql security definer set search_path = '' as $$
begin
  perform deeper_internal.require_app_session();
  delete from auth.sessions s
    where s.id=p_session and s.user_id=auth.uid() and s.id<>deeper_internal.session_id();
  if not found then raise insufficient_privilege; end if;
end $$;

revoke all on function public.list_my_app_sessions(),public.revoke_my_app_session(uuid) from public, anon, authenticated;
grant execute on function public.list_my_app_sessions(),public.revoke_my_app_session(uuid) to authenticated;
commit;
