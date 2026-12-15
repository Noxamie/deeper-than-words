-- Run after migrations 001–012 in a disposable database with an Auth shim.
\set ON_ERROR_STOP on
begin;

create function pg_temp.user_id(n integer) returns uuid language sql immutable as $$
  select ('00000000-0000-0000-0000-'||lpad(n::text,12,'0'))::uuid
$$;
create function pg_temp.as_user(n integer) returns void language sql as $$
  select set_config('request.jwt.claims',jsonb_build_object('sub',pg_temp.user_id(n),'session_id',pg_temp.user_id(n))::text,true)::text;
$$;

insert into auth.users(id,email_confirmed_at)
  select pg_temp.user_id(n),case when n<=4 then now() end from generate_series(1,5) n;
insert into auth.sessions(id,user_id) select id,id from auth.users;
insert into deeper_internal.research_pilot_accounts values (pg_temp.user_id(1),'infinity'),(pg_temp.user_id(2),'infinity');

set local role authenticated;
select pg_temp.as_user(1);
do $$ begin
  assert public.research_pilot_ready();
  perform public.save_member('Synthetic 1');
end $$;
select pg_temp.as_user(3);
do $$ begin
  assert not public.research_pilot_ready();
  begin perform public.close_profile_feed(); raise exception 'Restricted mode opened the network';
  exception when insufficient_privilege then null; end;
end $$;

reset role;
update deeper_internal.settings set research_enabled=true where singleton;
set local role authenticated;
do $$
declare
  sections jsonb := '[{"title":"Synthetic headline","kind":"profile-headline","note":"Synthetic","rows":[]}]';
  answers jsonb := '[["Synthetic question","Synthetic answer"]]';
  box jsonb := '{"format":"deeper-words","version":1,"purpose":"sync","salt":"AAAAAAAAAAAAAAAAAAAAAA==","iv":"AAAAAAAAAAAAAAAA","data":"AAAAAAAAAAAAAAAAAAAAAAA="}';
  code text; codes text[] := '{}';
  version integer; payload jsonb; study text;
  studies text[]:=array['childhood','self','attachment','stress','care','conflict','love',
    'boundaries','resources','jealousy','echo','unique','personality','thinking'];
begin
  for n in 1..4 loop
    perform pg_temp.as_user(n);
    code:=(public.save_member('Synthetic '||n)).friend_code;
    assert (public.save_member('Synthetic updated '||n)).friend_code=code;
    codes:=array_append(codes,code);
    perform public.save_snapshot(0,box);
    assert (select count(*) from public.research_snapshots)=1;
  end loop;
  perform pg_temp.as_user(5);
  begin perform public.save_snapshot(0,box); raise exception 'Unconfirmed account could save';
  exception when insufficient_privilege then null; end;
  begin perform public.close_profile_feed(); raise exception 'Unconfirmed account could open the network';
  exception when insufficient_privilege then null; end;
  perform pg_temp.as_user(1);
  for n in 2..4 loop
    assert public.request_friend(codes[n])='requested';
    perform pg_temp.as_user(n);
    perform public.manage_friend(pg_temp.user_id(1),true);
    assert public.close_profile_feed()='[]';
    perform pg_temp.as_user(1);
  end loop;
  begin
    perform public.send_research(pg_temp.user_id(2),'Synthetic sensitive','[{"sensitive":true}]');
    raise exception 'Ordinary export accepted intimate content';
  exception when invalid_parameter_value then null; end;
  perform public.send_research(pg_temp.user_id(2),'Synthetic ordinary selection',sections);
  perform public.set_profile_access_v2(pg_temp.user_id(2),pg_temp.user_id(1),0,
    (select jsonb_object_agg(name,'answers') from unnest(studies) as names(name)),true,true,true);
  perform public.set_profile_access_v2(pg_temp.user_id(3),pg_temp.user_id(1),0,'{"self":"results"}',true,false,false);
  begin
    perform public.set_profile_access_v2(pg_temp.user_id(4),pg_temp.user_id(1),0,'{"intimacy":"answers"}',true,true,true);
    raise exception 'Ordinary access accepted intimate content';
  exception when check_violation then null; end;
  foreach study in array studies loop
    perform public.publish_profile_study(pg_temp.user_id(1),study,gen_random_uuid(),clock_timestamp(),sections,answers);
  end loop;
  perform pg_temp.as_user(2);
  assert jsonb_array_length(public.close_profile_feed())=14;
  payload:=public.read_close_study(pg_temp.user_id(1),'self');
  assert payload->0->'answers'=answers and (payload->0->>'show_joint')::boolean;
  delete from public.research_snapshots where owner_id=pg_temp.user_id(1);
  perform pg_temp.as_user(3);
  assert jsonb_array_length(public.close_profile_feed())=1;
  assert public.read_close_study(pg_temp.user_id(1),'self')->0->'answers'='[]'::jsonb;
  assert public.read_close_study(pg_temp.user_id(1),'stress')='[]';
  perform pg_temp.as_user(4);
  assert public.close_profile_feed()='[]';
  assert public.read_close_study(pg_temp.user_id(1),'self')='[]';
  perform pg_temp.as_user(1);
  select s.version into strict version from public.research_snapshots s;
  perform public.save_snapshot(version,box);
  begin perform public.save_snapshot(version,box); raise exception 'Stale save accepted';
  exception when sqlstate 'PT409' then null; end;
  assert (select count(*) from public.research_snapshot_history)=1;
  perform public.set_profile_access_v2(pg_temp.user_id(2),pg_temp.user_id(1),1,'{}',false,false,false);
  perform pg_temp.as_user(2);
  assert public.close_profile_feed()='[]';
  perform pg_temp.as_user(3);
  assert jsonb_array_length(public.close_profile_feed())=1;
  perform pg_temp.as_user(1);
  delete from public.research_snapshots where owner_id=pg_temp.user_id(1);
  assert (select count(*) from public.research_snapshot_history)=0;
  assert (select count(*) from public.list_friends() where accepted)=3;
end $$;
rollback;
