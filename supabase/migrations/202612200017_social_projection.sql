begin;
-- Older distributions can contain verbatim options. Keep them behind
-- the same consent boundary as answers, including for stored publications.
create or replace function deeper_internal.project_profile_sections(p_sections jsonb,p_mode text)
returns jsonb language sql immutable set search_path='' as $$
  select coalesce(jsonb_agg(item order by position),'[]'::jsonb)
  from jsonb_array_elements(p_sections) with ordinality as items(item,position)
  where p_mode in ('summary','detail','charts','results','answers') and (
    item->>'kind' in ('profile-headline','profile-summary')
    or (p_mode='answers' and item->>'kind' in ('score-metric','score-donut','profile-life'))
    or (p_mode in ('charts','results') and item->>'kind'='score-metric' and
        case when jsonb_typeof(item#>'{score,items}')='array'
             then jsonb_array_length(item#>'{score,items}')>=2 else false end)
    or (p_mode in ('detail','results') and item->>'kind'='profile-life')
  )
$$;
revoke all on function deeper_internal.project_profile_sections(jsonb,text) from public,anon,authenticated;
create or replace function public.research_access_status() returns jsonb
language plpgsql stable security definer set search_path='' as $$
begin
  perform deeper_internal.require_app_session();
  if deeper_internal.research_allowed(auth.uid()) then return '{"state":"allowed","extendedOrdinary":true,"socialProjection":true}'::jsonb; end if;
  if not deeper_internal.research_global() and exists (
    select 1 from deeper_internal.research_pilot_accounts
    where user_id=auth.uid() and expires_at<=statement_timestamp()
  ) then return '{"state":"expired"}'::jsonb; end if;
  return '{"state":"denied"}'::jsonb;
end $$;
revoke all on function public.research_access_status() from public,anon,authenticated;
grant execute on function public.research_access_status() to authenticated;
commit;
