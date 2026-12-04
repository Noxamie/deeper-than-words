begin;
create table public.shared_rounds (
  id uuid primary key default gen_random_uuid(),
  lower_id uuid not null,
  upper_id uuid not null,
  creator uuid not null check (creator in (lower_id,upper_id)),
  topic text not null check (topic in ('support','space','romantic','friends','family')),
  accepted boolean not null default false,
  created_at timestamptz not null default now(),
  foreign key(lower_id,upper_id) references public.friendships on delete cascade
);
create index shared_rounds_upper_idx on public.shared_rounds(upper_id);
create index shared_rounds_lower_idx on public.shared_rounds(lower_id);
create table public.shared_round_answers (
  round_id uuid not null references public.shared_rounds(id) on delete cascade,
  owner_id uuid not null references public.member_profiles(user_id) on delete cascade,
  choice text not null check (choice in ('private','share','skip','defer')),
  answer text not null check (char_length(answer)<=2000 and (choice<>'share' or char_length(btrim(answer))>0)),
  primary key(round_id,owner_id)
);
alter table public.shared_rounds enable row level security;
alter table public.shared_round_answers enable row level security;
revoke all on public.shared_rounds, public.shared_round_answers from public, anon, authenticated;

create function public.open_shared_round(p_friend uuid,p_topic text) returns uuid
language plpgsql security definer set search_path = '' as $$
declare me uuid := auth.uid(); result_id uuid;
begin
  if me is null or not (select research_enabled from deeper_internal.settings where singleton) then raise insufficient_privilege; end if;
  perform 1 from public.friendships where lower_id=least(me,p_friend) and upper_id=greatest(me,p_friend) and accepted for update;
  if not found then raise insufficient_privilege; end if;
  if (select count(*) from public.shared_rounds where lower_id=least(me,p_friend) and upper_id=greatest(me,p_friend))>=30
    then raise exception 'ROUND_LIMIT'; end if;
  insert into public.shared_rounds(lower_id,upper_id,creator,topic)
    values(least(me,p_friend),greatest(me,p_friend),me,p_topic) returning id into result_id;
  return result_id;
end $$;

create function public.manage_shared_round(p_round uuid,p_accept boolean) returns void
language plpgsql security definer set search_path = '' as $$
declare me uuid := auth.uid();
begin
  if me is null then raise insufficient_privilege; end if;
  if p_accept then
    update public.shared_rounds set accepted=true
      where id=p_round and me in (lower_id,upper_id) and creator<>me;
  else
    delete from public.shared_rounds where id=p_round and me in (lower_id,upper_id);
  end if;
end $$;

create function public.save_shared_round_answer(p_round uuid,p_choice text,p_answer text) returns void
language plpgsql security definer set search_path = '' as $$
declare me uuid := auth.uid();
begin
  if me is null or not (select research_enabled from deeper_internal.settings where singleton) then raise insufficient_privilege; end if;
  perform 1 from public.shared_rounds where id=p_round and accepted and me in (lower_id,upper_id) for key share;
  if not found then raise insufficient_privilege; end if;
  insert into public.shared_round_answers(round_id,owner_id,choice,answer)
    values(p_round,me,p_choice,case when p_choice='share' then btrim(p_answer) else '' end)
    on conflict(round_id,owner_id) do update set choice=excluded.choice,answer=excluded.answer;
end $$;

create function public.list_shared_rounds() returns table(
  id uuid, friend_id uuid, topic text, accepted boolean, incoming boolean, my_choice text, my_answer text, shared_answer text
) language sql stable security definer set search_path = '' as $$
  select r.id,case when r.lower_id=auth.uid() then r.upper_id else r.lower_id end,
    r.topic,r.accepted,r.creator<>auth.uid(),mine.choice,mine.answer,
    case when r.accepted and mine.choice='share' and theirs.choice='share' then theirs.answer end
  from public.shared_rounds r
  left join public.shared_round_answers mine on mine.round_id=r.id and mine.owner_id=auth.uid()
  left join public.shared_round_answers theirs on theirs.round_id=r.id and theirs.owner_id<>auth.uid()
  where auth.uid() in (r.lower_id,r.upper_id) order by r.created_at desc
$$;

revoke all on function public.open_shared_round(uuid,text), public.manage_shared_round(uuid,boolean),
  public.save_shared_round_answer(uuid,text,text),public.list_shared_rounds() from public, anon, authenticated;
grant execute on function public.open_shared_round(uuid,text), public.manage_shared_round(uuid,boolean),
  public.save_shared_round_answer(uuid,text,text), public.list_shared_rounds() to authenticated;
commit;
