begin;
-- Existing 012 constraints continue to reject 18+ in ordinary publication.
create or replace function deeper_internal.profile_study(p_study text)
returns boolean language sql immutable set search_path='' as $$
  select p_study in ('childhood','self','attachment','stress','care','conflict','love','boundaries','resources','jealousy',
    'echo','unique','intimacy','intimate-history','personality','thinking','perfectionism','emotion-awareness','values','approval')
$$;
revoke all on function deeper_internal.profile_study(text) from public,anon,authenticated;

create function public.research_access_status() returns jsonb
language plpgsql stable security definer set search_path='' as $$
begin
  perform deeper_internal.require_app_session();
  if deeper_internal.research_allowed(auth.uid()) then return '{"state":"allowed","extendedOrdinary":true}'::jsonb; end if;
  if not deeper_internal.research_global() and exists (
    select 1 from deeper_internal.research_pilot_accounts
    where user_id=auth.uid() and expires_at<=statement_timestamp()
  ) then return '{"state":"expired"}'::jsonb; end if;
  return '{"state":"denied"}'::jsonb;
end $$;
revoke all on function public.research_access_status() from public,anon,authenticated;
grant execute on function public.research_access_status() to authenticated;
commit;
