begin;
create function public.delete_own_account() returns void
language plpgsql security definer set search_path = '' as $$
declare
  actor uuid := auth.uid();
  auth_methods jsonb := coalesce(auth.jwt()->'amr', '[]'::jsonb);
  recent_password boolean;
begin
  if actor is null then raise insufficient_privilege; end if;
  select exists(
    select 1 from jsonb_array_elements(auth_methods) as entry
    where entry->>'method'='password'
      and case when entry->>'timestamp' ~ '^[0-9]{1,12}$'
        then (entry->>'timestamp')::bigint between
          extract(epoch from clock_timestamp())::bigint - 300 and extract(epoch from clock_timestamp())::bigint + 15
        else false end
  ) into recent_password;
  if not recent_password then
    raise sqlstate 'PT403' using message = 'RECENT_PASSWORD_REQUIRED';
  end if;
  delete from auth.users where id=actor;
end $$;
revoke all on function public.delete_own_account() from public, anon, authenticated;
grant execute on function public.delete_own_account() to authenticated;
commit;
