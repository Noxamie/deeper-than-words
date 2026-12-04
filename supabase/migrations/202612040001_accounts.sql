begin;
create schema deeper_internal;
revoke all on schema deeper_internal from public, anon, authenticated;
create table deeper_internal.settings (
  singleton boolean primary key default true check (singleton),
  research_enabled boolean not null default false
);
insert into deeper_internal.settings default values;
create table public.member_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null check (char_length(btrim(display_name)) between 1 and 80),
  friend_code text not null unique default replace(gen_random_uuid()::text, '-', '')
);
create table public.friendships (
  lower_id uuid not null references public.member_profiles(user_id) on delete cascade,
  upper_id uuid not null references public.member_profiles(user_id) on delete cascade,
  requested_by uuid not null,
  accepted boolean not null default false,
  primary key (lower_id, upper_id),
  check (lower_id < upper_id and requested_by in (lower_id, upper_id))
);
create sequence public.snapshot_revision as integer;
create table public.research_snapshots (
  owner_id uuid primary key references public.member_profiles(user_id) on delete cascade,
  version integer not null check (version > 0),
  saved_at timestamptz not null default now(),
  data jsonb not null check (jsonb_typeof(data) = 'object'
    and data ?& array['format','version','purpose','salt','iv','data']
    and data->>'format' = 'deeper-words' and data->>'purpose' = 'sync'
    and jsonb_typeof(data->'data') = 'string' and octet_length(data::text) <= 524288)
);
create table public.research_shares (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.member_profiles(user_id) on delete cascade,
  recipient_id uuid not null references public.member_profiles(user_id) on delete cascade,
  friendship_lower_id uuid not null,
  friendship_upper_id uuid not null,
  created_at timestamptz not null default now(),
  title text not null check (char_length(title) between 1 and 150),
  data jsonb not null check (jsonb_typeof(data) = 'array' and octet_length(data::text) <= 131072),
  foreign key (friendship_lower_id, friendship_upper_id) references public.friendships on delete cascade,
  check (owner_id <> recipient_id and friendship_lower_id = least(owner_id, recipient_id)
    and friendship_upper_id = greatest(owner_id, recipient_id))
);
create index research_shares_recipient_idx on public.research_shares(recipient_id);
create index relationships_upper_idx on public.friendships(upper_id);

alter table public.member_profiles enable row level security;
alter table public.friendships enable row level security;
alter table public.research_snapshots enable row level security;
alter table public.research_shares enable row level security;
revoke all on public.member_profiles, public.friendships, public.research_snapshots, public.research_shares from public, anon, authenticated;
grant select on public.member_profiles, public.research_snapshots, public.research_shares to authenticated;
grant delete on public.research_snapshots, public.research_shares to authenticated;
create policy own_member on public.member_profiles for select to authenticated using (auth.uid() = user_id);
create policy own_snapshot on public.research_snapshots for select to authenticated using (auth.uid() = owner_id);
create policy delete_own_snapshot on public.research_snapshots for delete to authenticated using (auth.uid() = owner_id);
create policy read_report on public.research_shares for select to authenticated using (auth.uid() in (owner_id, recipient_id));
create policy revoke_report on public.research_shares for delete to authenticated using (auth.uid() = owner_id);

create function public.save_member(p_name text) returns public.member_profiles
language plpgsql security definer set search_path = '' as $$
declare member public.member_profiles;
begin
  if auth.uid() is null then raise insufficient_privilege; end if;
  insert into public.member_profiles(user_id, display_name) values(auth.uid(), btrim(p_name))
  on conflict (user_id) do update set display_name = excluded.display_name returning * into member;
  return member;
end $$;

create function public.list_friends() returns table (friend_id uuid, display_name text, accepted boolean, incoming boolean)
language sql stable security definer set search_path = '' as $$
  select m.user_id, m.display_name, f.accepted, f.requested_by <> auth.uid()
  from public.friendships f join public.member_profiles m on m.user_id =
    case when f.lower_id = auth.uid() then f.upper_id else f.lower_id end
  where auth.uid() in (f.lower_id, f.upper_id)
  order by m.display_name, m.user_id
$$;

create function public.request_friend(p_code text) returns void
language plpgsql security definer set search_path = '' as $$
declare me uuid := auth.uid(); target uuid;
begin
  if me is null then raise insufficient_privilege; end if;
  select user_id into target from public.member_profiles where friend_code = lower(btrim(p_code));
  if target is null or target = me then raise exception 'INVALID_FRIEND_CODE'; end if;
  insert into public.friendships(lower_id, upper_id, requested_by)
    values(least(me,target), greatest(me,target),me) on conflict do nothing;
end $$;

create function public.manage_friend(p_friend uuid, p_accept boolean) returns void
language plpgsql security definer set search_path = '' as $$
declare me uuid := auth.uid();
begin
  if me is null then raise insufficient_privilege; end if;
  if p_accept then
    update public.friendships set accepted = true where lower_id = least(me,p_friend)
      and upper_id = greatest(me,p_friend) and requested_by <> me;
  else
    delete from public.friendships where lower_id = least(me,p_friend) and upper_id = greatest(me,p_friend);
  end if;
end $$;

create function public.save_snapshot(p_version integer, p_data jsonb) returns integer
language plpgsql security definer set search_path = '' as $$
declare me uuid := auth.uid(); next_version integer;
begin
  if me is null then raise insufficient_privilege; end if;
  if not (select research_enabled from deeper_internal.settings where singleton) then raise insufficient_privilege; end if;
  if p_version = 0 then
    insert into public.research_snapshots(owner_id,version,data) values(me,nextval('public.snapshot_revision'),p_data)
      on conflict do nothing returning version into next_version;
  else
    update public.research_snapshots set version=nextval('public.snapshot_revision'), data=p_data, saved_at=now()
      where owner_id=me and version=p_version returning version into next_version;
  end if;
  if next_version is null then raise sqlstate 'PT409' using message = 'SYNC_CONFLICT'; end if;
  return next_version;
end $$;

create function public.send_research(p_recipient uuid, p_title text, p_sections jsonb) returns uuid
language plpgsql security definer set search_path = '' as $$
declare me uuid := auth.uid(); report_id uuid;
begin
  if me is null then raise insufficient_privilege; end if;
  if not (select research_enabled from deeper_internal.settings where singleton) then raise insufficient_privilege; end if;
  perform 1 from public.friendships where lower_id=least(me,p_recipient)
    and upper_id=greatest(me,p_recipient) and accepted for key share;
  if not found then raise insufficient_privilege; end if;
  insert into public.research_shares(owner_id, recipient_id, friendship_lower_id, friendship_upper_id, title, data)
    values(me,p_recipient,least(me,p_recipient),greatest(me,p_recipient),p_title,p_sections) returning id into report_id;
  return report_id;
end $$;

revoke all on function public.save_member(text), public.list_friends(), public.request_friend(text),
  public.manage_friend(uuid,boolean), public.save_snapshot(integer,jsonb), public.send_research(uuid,text,jsonb)
  from public, anon, authenticated;
grant execute on function public.save_member(text), public.list_friends(), public.request_friend(text),
  public.manage_friend(uuid,boolean), public.save_snapshot(integer,jsonb), public.send_research(uuid,text,jsonb)
  to authenticated;
commit;
