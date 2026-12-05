-- SQL Editor only. Confirm a fresh backup before replacing these two UUIDs.
begin;
lock table deeper_internal.settings in share mode;
lock table deeper_internal.research_pilot_accounts in exclusive mode;
do $$
declare
  pilot uuid[] := array['REPLACE_WITH_FIRST_AUTH_USER_UUID'::uuid,'REPLACE_WITH_SECOND_AUTH_USER_UUID'::uuid];
begin
  if pilot[1]=pilot[2] then raise exception 'Choose two different test accounts'; end if;
  if (select research_enabled from deeper_internal.settings where singleton) is distinct from false then
    raise exception 'Global research must be off';
  end if;
  if exists(select from deeper_internal.research_pilot_accounts) then
    raise exception 'Pilot entries already exist; inspect them before continuing';
  end if;
  if (select count(*) from public.member_profiles where user_id=any(pilot))<>2 then
    raise exception 'Both existing test profiles are required';
  end if;
  if exists(select from public.research_snapshots where owner_id=any(pilot))
    or exists(select from public.research_snapshot_history where owner_id=any(pilot))
    or exists(select from public.research_shares where owner_id=any(pilot) or recipient_id=any(pilot))
    or exists(select from deeper_internal.profile_permissions where owner_id=any(pilot) or viewer_id=any(pilot))
    or exists(select from deeper_internal.profile_publications where owner_id=any(pilot) or viewer_id=any(pilot))
    or exists(select from public.shared_rounds where lower_id=any(pilot) or upper_id=any(pilot))
    or exists(select from public.friend_agreements where lower_id=any(pilot) or upper_id=any(pilot)) then
    raise exception 'Existing research data or grants found. No changes were made';
  end if;
  insert into deeper_internal.research_pilot_accounts(user_id,expires_at)
    select account,clock_timestamp()+interval '24 hours' from unnest(pilot) as accounts(account);
end $$;
select count(*) as enrolled_accounts, min(expires_at) at time zone 'UTC' as closes_at_utc
from deeper_internal.research_pilot_accounts;
commit;
