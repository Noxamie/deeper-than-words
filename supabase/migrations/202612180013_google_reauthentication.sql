begin;

create or replace function public.delete_own_account() returns void
language plpgsql security definer set search_path = '' as $$
declare
  actor uuid := auth.uid();
begin
  perform deeper_internal.require_app_session();
  if coalesce(auth.jwt()->'app_metadata'->>'provider','') = 'google'
     and exists (select 1 from auth.identities where user_id=actor and provider='google')
     and exists (
       select 1 from auth.sessions s where s.id=deeper_internal.session_id() and s.user_id=actor
         and s.created_at between clock_timestamp()-interval '5 minutes' and clock_timestamp()+interval '15 seconds'
     )
     and exists (
       select 1 from jsonb_array_elements(coalesce(auth.jwt()->'amr','[]'::jsonb)) entry
       where entry->>'method'='oauth' and case when entry->>'timestamp' ~ '^[0-9]{1,12}$'
         then (entry->>'timestamp')::bigint between extract(epoch from clock_timestamp())::bigint-300
          and extract(epoch from clock_timestamp())::bigint+15 else false end
     )
  then
    delete from auth.users where id=actor;
    return;
  end if;
  perform deeper_internal.delete_own_account();
end $$;

commit;
