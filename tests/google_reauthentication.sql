-- Isolated Auth fixtures only. Apply migrations 001–013 before running.
\set ON_ERROR_STOP on
begin;
insert into auth.users(id,email_confirmed_at) values
 ('00000000-0000-0000-0000-000000000021',now()),('00000000-0000-0000-0000-000000000022',now()),
 ('00000000-0000-0000-0000-000000000023',now()),('00000000-0000-0000-0000-000000000024',now());
insert into auth.identities(user_id,provider) values
 ('00000000-0000-0000-0000-000000000021','google'),
 ('00000000-0000-0000-0000-000000000022','google');
insert into auth.sessions(id,user_id,created_at)
  select id,id,case when right(id::text,2)='22' then now()-interval '10 minutes' else now() end
  from auth.users where right(id::text,2) in ('21','22','23','24');
create function pg_temp.assume(n text,method text) returns void language sql as $$
  select set_config('request.jwt.claims',jsonb_build_object(
    'sub','00000000-0000-0000-0000-0000000000'||n,'session_id','00000000-0000-0000-0000-0000000000'||n,
    'app_metadata',jsonb_build_object('provider','google'),
    'amr',jsonb_build_array(jsonb_build_object('method',method,'timestamp',extract(epoch from now())::bigint)))::text,true);
$$;
set local role authenticated;
do $$ begin
  perform pg_temp.assume('22','oauth');
  begin perform public.delete_own_account(); raise exception 'Accepted old OAuth session';
  exception when sqlstate 'PT403' then null; end;
  perform pg_temp.assume('23','oauth');
  begin perform public.delete_own_account(); raise exception 'Accepted account without Google identity';
  exception when sqlstate 'PT403' then null; end;
  perform pg_temp.assume('21','oauth');
  perform public.delete_own_account();
  perform pg_temp.assume('24','password');
  perform public.delete_own_account();
end $$;
reset role;
do $$ begin
  assert (select count(*) from auth.users where right(id::text,2) in ('21','24'))=0;
  assert (select count(*) from auth.users where right(id::text,2) in ('22','23'))=2;
end $$;
rollback;
