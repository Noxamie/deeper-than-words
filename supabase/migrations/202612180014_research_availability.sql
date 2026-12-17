begin;

-- Report only the caller's effective access. The existing session, email
-- confirmation and rollout checks remain the authority for all writes.
create function public.research_available() returns boolean
language plpgsql stable security definer set search_path = '' as $$
begin
  perform deeper_internal.require_app_session();
  return deeper_internal.research_allowed(auth.uid());
end
$$;

revoke all on function public.research_available() from public, anon, authenticated;
grant execute on function public.research_available() to authenticated;

commit;
