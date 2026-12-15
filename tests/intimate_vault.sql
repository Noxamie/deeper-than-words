-- Run only against an isolated database with migrations and disposable Auth fixtures.
begin;

insert into auth.users(id,email_confirmed_at) values ('00000000-0000-0000-0000-000000000001',now()),
 ('00000000-0000-0000-0000-000000000002',now()),('00000000-0000-0000-0000-000000000003',now());
insert into auth.sessions(id,user_id) select id,id from auth.users where id::text like '00000000-%';
insert into public.member_profiles(user_id,display_name) select id,'Synthetic' from auth.users where id::text like '00000000-%';
insert into public.friendships(lower_id,upper_id,requested_by,accepted)
values ('00000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000002',
 '00000000-0000-0000-0000-000000000001',true);
insert into deeper_internal.research_pilot_accounts values
 ('00000000-0000-0000-0000-000000000001','infinity'),
 ('00000000-0000-0000-0000-000000000002','infinity');
update deeper_internal.settings set research_enabled=false,intimate_backup_enabled=false,intimate_sharing_enabled=false;
set local role authenticated;
select set_config('request.jwt.claims','{"sub":"00000000-0000-0000-0000-000000000001","session_id":"00000000-0000-0000-0000-000000000001"}',true);
do $$ begin
  assert public.research_pilot_ready();
  begin
    perform public.intimate_history();
    raise exception 'Disabled feature allowed access';
  exception when insufficient_privilege then null;
  end;
end $$;
reset role;
update deeper_internal.settings set intimate_backup_enabled=true,intimate_sharing_enabled=true;
set local role authenticated;
select set_config('request.jwt.claims','{"sub":"00000000-0000-0000-0000-000000000001","session_id":"00000000-0000-0000-0000-000000000001"}',true);
do $$
declare box jsonb := '{"format":"deeper-words","version":1,"purpose":"intimate-backup","salt":"AAAAAAAAAAAAAAAAAAAAAA==","iv":"AAAAAAAAAAAAAAAA","data":"AAAAAAAAAAAAAAAAAAAAAAA="}';
  outgoing uuid;
begin
  assert public.intimate_save(0,box)=1;
  assert public.intimate_save(1,box)=2;
  assert public.intimate_history(1)->'envelope'=box;
  assert jsonb_array_length(public.intimate_history()->'versions')=2;
  perform public.save_snapshot(0,jsonb_set(box,'{purpose}','"sync"'));
  outgoing:=public.intimate_send('00000000-0000-0000-0000-000000000002',2,jsonb_set(box,'{purpose}','"intimate-share"'));
  perform set_config('request.jwt.claims','{"sub":"00000000-0000-0000-0000-000000000002","session_id":"00000000-0000-0000-0000-000000000002"}',true);
  assert public.intimate_history(1)->'envelope'='null';
  assert public.intimate_messages(outgoing)->'messages'->0->'envelope'=jsonb_set(box,'{purpose}','"intimate-share"');
  perform public.intimate_revoke(outgoing);
  assert jsonb_array_length(public.intimate_messages(outgoing)->'messages')=1;
  perform set_config('request.jwt.claims','{"sub":"00000000-0000-0000-0000-000000000003","session_id":"00000000-0000-0000-0000-000000000003"}',true);
  begin
    perform public.intimate_messages(outgoing);
    raise exception 'Outside account read delivery';
  exception when insufficient_privilege then null;
  end;
  perform set_config('request.jwt.claims','{"sub":"00000000-0000-0000-0000-000000000001","session_id":"00000000-0000-0000-0000-000000000001"}',true);
  perform public.intimate_revoke(outgoing);
  assert jsonb_array_length(public.intimate_messages(outgoing)->'messages')=0;
  perform public.intimate_send('00000000-0000-0000-0000-000000000002',2,jsonb_set(box,'{purpose}','"intimate-share"'));
  perform public.intimate_erase();
  assert jsonb_array_length(public.intimate_history()->'versions')=0;
  assert jsonb_array_length(public.intimate_messages()->'messages')=0;
  assert (select count(*) from public.research_snapshots)=1;
  begin
    perform public.intimate_save(2,box);
    raise exception 'Stale save restored erased history';
  exception when sqlstate 'PT409' then null;
  end;
end $$;
rollback;
