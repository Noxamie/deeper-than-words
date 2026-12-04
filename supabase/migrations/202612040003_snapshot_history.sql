begin;
create table public.research_snapshot_history (
  owner_id uuid not null references public.research_snapshots(owner_id) on delete cascade,
  version integer not null,
  saved_at timestamptz not null,
  data jsonb not null,
  primary key (owner_id, version)
);
alter table public.research_snapshot_history enable row level security;
revoke all on public.research_snapshot_history from public, anon, authenticated;
grant select on public.research_snapshot_history to authenticated;
create policy read_own_snapshot_history on public.research_snapshot_history for select to authenticated
  using (owner_id=auth.uid());

create or replace function public.save_snapshot(p_version integer, p_data jsonb) returns integer
language plpgsql security definer set search_path = '' as $$
declare me uuid := auth.uid(); next_version integer; previous public.research_snapshots;
begin
  if me is null then raise insufficient_privilege; end if;
  if not (select research_enabled from deeper_internal.settings where singleton) then raise insufficient_privilege; end if;
  if p_version=0 then
    insert into public.research_snapshots(owner_id,version,data)
      values(me,nextval('public.snapshot_revision'),p_data)
      on conflict do nothing returning version into next_version;
  else
    select * into previous from public.research_snapshots
      where owner_id=me and version=p_version for update;
    if found then
      insert into public.research_snapshot_history(owner_id,version,saved_at,data)
        values (me,previous.version,previous.saved_at,previous.data);
      update public.research_snapshots set version=nextval('public.snapshot_revision'),data=p_data,saved_at=now()
        where owner_id=me returning version into next_version;
      delete from public.research_snapshot_history where owner_id=me and version in (
        select version from public.research_snapshot_history where owner_id=me order by version desc offset 10
      );
    end if;
  end if;
  if next_version is null then raise sqlstate 'PT409' using message='SYNC_CONFLICT'; end if;
  return next_version;
end $$;
commit;
