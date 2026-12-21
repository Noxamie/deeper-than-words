begin;
-- Only encrypted partner deliveries. Ordinary publications keep their whitelist.
alter table deeper_internal.intimate_deliveries
  drop constraint intimate_deliveries_study_check,
  drop constraint intimate_partner_permissions,
  add constraint intimate_deliveries_study_check check
    (study in ('intimacy','intimate-history','evolution','desire','agreements')),
  add constraint intimate_partner_permissions check (
    array_position(parts,null) is null and (
      (study is null and cardinality(parts)=0 and not joint)
      or (study is not null and cardinality(parts) between 1 and 5
        and parts && array['conclusions','charts','answers']::text[]
        and (not joint or 'charts'=any(parts))
        and (parts <@ array['conclusions','charts','answers']::text[]
          or (study='evolution' and parts <@ array['conclusions','charts','answers','prior','older']::text[])))
    )
  );
create function public.partner_periods_ready() returns boolean
language sql stable security invoker set search_path='' as $$select true$$;
revoke all on function public.partner_periods_ready() from public,anon;
grant execute on function public.partner_periods_ready() to authenticated;
notify pgrst,'reload schema';
commit;
