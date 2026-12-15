begin;

-- Keep the restricted rollout unless the owner explicitly enables ordinary cloud access.
-- Supabase Auth is the source of truth for email confirmation, including after JWT refresh.
create or replace function deeper_internal.research_allowed(p_user uuid) returns boolean
language sql stable security definer set search_path='' as $$
  select exists (
    select 1 from auth.users u where u.id=p_user and u.email_confirmed_at is not null
  ) and (deeper_internal.research_global() or (
    (select count(*)=2 from deeper_internal.research_pilot_accounts where expires_at>statement_timestamp())
    and exists(select from deeper_internal.research_pilot_accounts
      where user_id=p_user and expires_at>statement_timestamp())
  ))
$$;

-- Ordinary projections contain readable material. Preserve existing rows for review
-- and reject new intimate projections regardless of which client calls the RPC.
alter table deeper_internal.profile_permissions add constraint ordinary_profile_materials
  check (not (materials ?| array['intimacy','intimate-history'])) not valid;
alter table deeper_internal.profile_publications add constraint ordinary_profile_study
  check (study not in ('intimacy','intimate-history')) not valid;

-- The older chosen-sections export remains available for ordinary content only.
create or replace function public.send_research(p_recipient uuid,p_title text,p_sections jsonb)
returns uuid language plpgsql security definer set search_path='' as $$
begin
  perform deeper_internal.require_app_session();
  if not deeper_internal.research_allowed(auth.uid())
     or not deeper_internal.research_allowed(p_recipient) then raise insufficient_privilege; end if;
  if jsonb_typeof(p_sections) is distinct from 'array' then raise invalid_parameter_value; end if;
  if exists(select from jsonb_array_elements(p_sections) s where
    s->>'sensitive'='true' or s->'score'->>'study' in ('intimacy','intimate-history')) then
    raise invalid_parameter_value;
  end if;
  return deeper_internal.send_research(p_recipient,p_title,p_sections);
end $$;

commit;
