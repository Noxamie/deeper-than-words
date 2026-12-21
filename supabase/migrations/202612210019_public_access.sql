begin;
create or replace function deeper_internal.research_allowed(p_user uuid) returns boolean
language sql stable security definer set search_path='' as $$
 select exists(select from auth.users where id=p_user and email_confirmed_at is not null)
 and (deeper_internal.research_global() or exists(
 select from deeper_internal.research_pilot_accounts
 where user_id=p_user and expires_at>statement_timestamp()))
$$;
revoke all on function deeper_internal.research_allowed(uuid) from public,anon,authenticated;

-- Independent of dismissals. Store no invitation content.
create table if not exists deeper_internal.invite_budget(
 owner_id uuid primary key references auth.users(id) on delete cascade,
 started timestamptz not null, last_sent timestamptz not null, used int not null
);
alter table deeper_internal.invite_budget enable row level security;
revoke all on deeper_internal.invite_budget from public,anon,authenticated;
create or replace function deeper_internal.limit_invitation() returns trigger
language plpgsql security definer set search_path='' as $$
declare t timestamptz:=clock_timestamp();
begin
 if new.invitation is null then return new; end if;
 insert into deeper_internal.invite_budget as b values(new.sender,t,t,1)
 on conflict(owner_id) do update set
 used=case when b.started<=t-interval '1 hour' then 1 else b.used+1 end,
 started=case when b.started<=t-interval '1 hour' then t else b.started end,last_sent=t
 where b.last_sent<=t-interval '15 seconds' and (b.used<20 or b.started<=t-interval '1 hour');
 if not found then raise exception 'Слишком частые приглашения. Попробуй позже.'; end if;
 return new;
end $$;
revoke all on function deeper_internal.limit_invitation() from public,anon,authenticated;
drop trigger if exists limit_invitation on deeper_internal.connections;
create trigger limit_invitation after insert or update of sent_at on deeper_internal.connections
 for each row execute function deeper_internal.limit_invitation();
commit;
