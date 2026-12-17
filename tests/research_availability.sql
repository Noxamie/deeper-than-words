-- Isolated database only, after migrations 001–014.
\set ON_ERROR_STOP on
begin;

create function pg_temp.actor(n int) returns uuid language sql immutable as $$
  select ('08000000-0000-0000-0000-'||lpad(n::text,12,'0'))::uuid
$$;
create function pg_temp.assume_actor(n int) returns void language sql as $$
  select set_config('request.jwt.claims', jsonb_build_object(
    'sub',pg_temp.actor(n),'session_id',pg_temp.actor(n),'aal','aal1')::text,true)::text
$$;

update deeper_internal.settings set research_enabled=false where singleton;
update deeper_internal.research_pilot_accounts set expires_at='-infinity';
insert into auth.users(id,email_confirmed_at)
select pg_temp.actor(n),case when n<4 then current_timestamp end
from generate_series(1,4) n;
insert into auth.sessions(id,user_id) select pg_temp.actor(n),pg_temp.actor(n) from generate_series(1,4) n;
insert into deeper_internal.research_pilot_accounts
values (pg_temp.actor(1),'infinity'),(pg_temp.actor(2),'infinity');

set local role authenticated;
select pg_temp.assume_actor(1);
do $$ begin assert public.research_available(); end $$;
select pg_temp.assume_actor(3);
do $$ begin assert not public.research_available(); end $$;
reset role;

update deeper_internal.settings set research_enabled=true where singleton;
set local role authenticated;
do $$ begin
  assert public.research_available();
  assert not public.research_pilot_ready();
  perform public.save_member('Synthetic rollout');
end $$;
select pg_temp.assume_actor(4);
do $$ begin assert not public.research_available(); end $$;
select pg_temp.assume_actor(5);
do $$ begin
  begin
    perform public.research_available();
    raise exception 'expected a revoked-session denial';
  exception when sqlstate 'PT403' then null;
  end;
end $$;
reset role;
do $$ begin assert not has_function_privilege('anon','public.research_available()','execute'); end $$;
rollback;
