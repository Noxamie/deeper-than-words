begin;
create table deeper_internal.friend_code_limits (
  user_id uuid not null references auth.users(id) on delete cascade,
  operation text not null,
  opened_at timestamptz not null default now(),
  attempts integer not null check (attempts > 0),
  primary key(user_id, operation)
);
revoke all on deeper_internal.friend_code_limits from public, anon, authenticated;

create function deeper_internal.allow_code_operation(
  actor uuid, operation_name text, maximum int, window_size interval
) returns boolean language sql set search_path = '' as $$
  insert into deeper_internal.friend_code_limits as limits(user_id,operation,attempts)
    values (actor,operation_name,1)
  on conflict (user_id,operation) do update
    set attempts=case when limits.opened_at+window_size<=now() then 1 else limits.attempts+1 end,
        opened_at=case when limits.opened_at+window_size<=now() then now() else limits.opened_at end
    where limits.attempts<maximum or limits.opened_at+window_size<=now()
  returning attempts<=maximum
$$;

create function deeper_internal.new_friend_code() returns text
language sql volatile set search_path = '' as $$
  -- The first 12 hexadecimal digits of one random UUID precede its fixed fields.
  -- Use four digits from a second independent random UUID for 64 random bits.
  select left(replace(gen_random_uuid()::text,'-',''),12) || left(gen_random_uuid()::text,4)
$$;
alter table public.member_profiles alter column friend_code
  set default deeper_internal.new_friend_code();

create or replace function public.save_member(p_name text) returns public.member_profiles
language plpgsql security definer set search_path = '' as $$
declare member public.member_profiles;
begin
  if auth.uid() is null then raise insufficient_privilege; end if;
  for attempt in 1..8 loop
    begin
      insert into public.member_profiles(user_id,display_name) values(auth.uid(),btrim(p_name))
      on conflict (user_id) do update set display_name=excluded.display_name returning * into member;
      return member;
    exception when unique_violation then
      if attempt=8 then raise; end if;
    end;
  end loop;
end $$;

drop function public.request_friend(text);
create function public.request_friend(p_code text) returns text
language plpgsql security definer set search_path = '' as $$
declare me uuid := auth.uid(); target uuid; normalized text;
begin
  if me is null then raise insufficient_privilege; end if;
  if not coalesce(deeper_internal.allow_code_operation(me,'request',5,interval '15 minutes'),false) then
    return 'limited';
  end if;
  if p_code is null or char_length(p_code)>80 then return 'invalid'; end if;
  if not exists(select 1 from public.member_profiles where user_id=me) then return 'invalid'; end if;
  normalized := regexp_replace(lower(btrim(p_code)),'[-[:space:]]','','g');
  if normalized is null or normalized !~ '^([0-9a-f]{16}|[0-9a-f]{32})$' then return 'invalid'; end if;
  select user_id into target from public.member_profiles where friend_code=normalized;
  if target is null or target=me then return 'invalid'; end if;
  insert into public.friendships(lower_id,upper_id,requested_by)
    values (least(me,target),greatest(me,target),me) on conflict do nothing;
  return 'requested';
end $$;

create function public.rotate_friend_code() returns text
language plpgsql security definer set search_path = '' as $$
declare me uuid := auth.uid(); fresh_code text;
begin
  if me is null then raise insufficient_privilege; end if;
  if not coalesce(deeper_internal.allow_code_operation(me,'rotate',3,interval '24 hours'),false) then
    return 'limited';
  end if;
  for attempt in 1..8 loop
    begin
      update public.member_profiles set friend_code=deeper_internal.new_friend_code() where user_id=me
        returning friend_code into fresh_code;
      return coalesce(fresh_code,'missing');
    exception when unique_violation then
      if attempt=8 then raise; end if;
    end;
  end loop;
end $$;
revoke all on function public.request_friend(text), public.rotate_friend_code() from public, anon, authenticated;
grant execute on function public.request_friend(text), public.rotate_friend_code() to authenticated;
commit;
