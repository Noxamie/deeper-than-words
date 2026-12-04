-- Run only against a disposable PostgreSQL database with the local auth shim.
\set ON_ERROR_STOP on
insert into auth.users(id) values ('00000000-0000-0000-0000-000000000001'),
 ('00000000-0000-0000-0000-000000000002'), ('00000000-0000-0000-0000-000000000003');
set role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000001',false);
select (public.save_member('Synthetic 1')).friend_code as first_code \gset
select (public.save_member('Synthetic 1 edited')).friend_code = :'first_code' as permanent \gset
\if :permanent
\else
  \quit 1
\endif
do $$ begin
  perform public.save_snapshot(0,'{}');
  raise exception 'Disabled storage accepted a write';
 exception when insufficient_privilege then null;
end $$;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000002',false);
select (public.save_member('Synthetic 2')).friend_code as second_code \gset
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000003',false);
select (public.save_member('Synthetic 3')).friend_code as third_code \gset
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000001',false);
select public.request_friend(:'second_code'),public.request_friend(:'third_code');
select public.manage_friend('00000000-0000-0000-0000-000000000002',true);
do $$ begin
  if (select count(*) from public.list_friends() where not accepted) <> 2 then
    raise exception 'Sender accepted own request or the second friend disappeared';
  end if;
end $$;
reset role;
update deeper_internal.settings set research_enabled=true;
set role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000002',false);
select public.manage_friend('00000000-0000-0000-0000-000000000001',true);
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000003',false);
select public.manage_friend('00000000-0000-0000-0000-000000000001',true);
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000001',false);
select public.save_snapshot(0,'{"format":"deeper-words","version":1,"purpose":"sync","salt":"test","iv":"test","data":"synthetic"}');
select public.send_research('00000000-0000-0000-0000-000000000002','Synthetic','[{"title":"Selected","rows":[["Question","Answer"]]}]');
do $$ begin
  if (select count(*) from public.list_friends() where accepted)<>2 then raise exception 'Multiple friends unsupported'; end if;
  perform public.save_snapshot(0,'{"format":"deeper-words","version":1,"purpose":"sync","salt":"test","iv":"test","data":"synthetic"}');
  raise exception 'Old device overwrote a newer snapshot';
 exception when sqlstate 'PT409' then null;
end $$;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000003',false);
do $$ begin
  if exists(select from public.research_snapshots) or exists(select from public.research_shares)
    or (select count(*) from public.member_profiles)<>1 then raise exception 'Unauthorized reads allowed'; end if;
end $$;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000002',false);
do $$ begin
  if (select count(*) from public.research_shares)<>1 or exists(select from public.research_snapshots) then
    raise exception 'Recipient or snapshot policy incorrect';
  end if;
  delete from public.research_shares;
  if (select count(*) from public.research_shares)<>1 then raise exception 'Recipient revoked owner report'; end if;
end $$;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000001',false);
delete from public.research_shares;
select public.send_research('00000000-0000-0000-0000-000000000002','Synthetic 2','[]');
select public.manage_friend('00000000-0000-0000-0000-000000000002',false);
do $$ begin
  if exists(select from public.research_shares) then raise exception 'Removing a friend left shared reports'; end if;
end $$;
reset role;
set role anon;
do $$ begin
  perform public.list_friends();
  raise exception 'Anonymous could call authenticated RPC';
exception when insufficient_privilege then null;
end $$;
reset role;

-- Audit account-data erasure with real fixture relationships and history, using
-- a transaction so the other assertions can still be inspected afterward.
begin;
set role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000001',false);
select public.open_shared_round('00000000-0000-0000-0000-000000000003','family') as round \gset
select public.save_snapshot(
  (select version from public.research_snapshots),
  '{"format":"deeper-words","version":1,"purpose":"sync","salt":"test","iv":"test","data":"next-version"}'
);
do $$ begin
  if (select count(*) from public.research_snapshot_history)<>1 then raise exception 'Missing prior version'; end if;
  perform 1 from public.shared_round_answers;
  raise exception 'Authenticated role can read raw round table';
exception when insufficient_privilege then null;
end $$;
reset role;
delete from auth.users where id='00000000-0000-0000-0000-000000000001';
do $$ begin
  if exists(select from public.member_profiles where user_id='00000000-0000-0000-0000-000000000001')
    or exists(select from public.research_snapshots)
    or exists(select from public.research_snapshot_history)
    or exists(select from public.shared_rounds)
    or exists(select from public.friendships)
    or exists(select from deeper_internal.friend_code_limits where user_id='00000000-0000-0000-0000-000000000001')
  then raise exception 'Account deletion left linked data'; end if;
end $$;
rollback;
