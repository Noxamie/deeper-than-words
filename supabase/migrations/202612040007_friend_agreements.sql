begin;
create table public.friend_agreements (
  id uuid primary key default gen_random_uuid(),
  lower_id uuid not null,
  upper_id uuid not null,
  proposed_by uuid not null check (proposed_by in (lower_id,upper_id)),
  wording text not null check (char_length(btrim(wording)) between 1 and 2000),
  state text not null default 'proposed' check (state in ('proposed','accepted','withdrawn')),
  revision integer not null default 1 check (revision >= 1),
  updated_at timestamptz not null default now(),
  foreign key(lower_id,upper_id) references public.friendships(lower_id,upper_id) on delete cascade
);
create index friend_agreements_lower_idx on public.friend_agreements(lower_id,upper_id);
create index friend_agreements_upper_idx on public.friend_agreements(upper_id,lower_id);
alter table public.friend_agreements enable row level security;
revoke all on public.friend_agreements from public,anon,authenticated;
grant select on public.friend_agreements to authenticated;
create policy agreement_visible_to_members on public.friend_agreements for select to authenticated using (
  auth.uid() in (lower_id,upper_id) and state<>'withdrawn' and deeper_internal.app_session_allowed()
);
create function public.propose_agreement(
  p_friend uuid,p_wording text,p_agreement uuid,p_revision integer
) returns uuid
language plpgsql security definer set search_path='' as $$
declare me uuid := auth.uid(); lo uuid := least(me,p_friend); hi uuid := greatest(me,p_friend); result_id uuid;
begin
  perform deeper_internal.require_app_session();
  if not (select research_enabled from deeper_internal.settings where singleton) then raise insufficient_privilege; end if;
  perform 1 from public.friendships where lower_id=lo and upper_id=hi and accepted for update;
  if not found then raise insufficient_privilege; end if;
  if p_agreement is null then
    if (select count(*) from public.friend_agreements where lower_id=lo and upper_id=hi and state<>'withdrawn')>=40
    then raise sqlstate 'PT409' using message='AGREEMENT_LIMIT'; end if;
    insert into public.friend_agreements(lower_id,upper_id,proposed_by,wording)
      values(lo,hi,me,btrim(p_wording)) returning id into result_id;
  else
    update public.friend_agreements set wording=btrim(p_wording),proposed_by=me,state='proposed',revision=revision+1,updated_at=now()
      where id=p_agreement and lower_id=lo and upper_id=hi and revision=p_revision and state<>'withdrawn'
      returning id into result_id;
    if not found then raise sqlstate 'PT409' using message='AGREEMENT_CHANGED'; end if;
  end if;
  return result_id;
end $$;

create function public.decide_agreement(p_agreement uuid,p_revision integer,p_accept boolean) returns void
language plpgsql security definer set search_path='' as $$
declare me uuid := auth.uid();
begin
  perform deeper_internal.require_app_session();
  if p_accept then
    if not (select research_enabled from deeper_internal.settings where singleton) then raise insufficient_privilege; end if;
    update public.friend_agreements set state='accepted',revision=revision+1,updated_at=now()
      where id=p_agreement and me in (lower_id,upper_id) and proposed_by<>me and state='proposed' and revision=p_revision;
  else
    update public.friend_agreements set state='withdrawn',wording='Удалено',revision=revision+1,updated_at=now()
      where id=p_agreement and me in (lower_id,upper_id) and state<>'withdrawn' and revision=p_revision;
  end if;
  if not found then raise sqlstate 'PT409' using message='AGREEMENT_CHANGED'; end if;
end $$;
revoke all on function public.propose_agreement(uuid,text,uuid,integer),public.decide_agreement(uuid,integer,boolean) from public,anon,authenticated;
grant execute on function public.propose_agreement(uuid,text,uuid,integer),public.decide_agreement(uuid,integer,boolean) to authenticated;
commit;
