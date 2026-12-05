-- Read-only preflight and postflight. No account data or secrets are returned.
begin read only;
with tables(name) as (
  values ('public.research_snapshots'), ('public.research_snapshot_history'),
    ('public.research_shares'), ('public.friend_agreements'), ('deeper_internal.profile_permissions'),
    ('deeper_internal.profile_publications'), ('deeper_internal.settings')
), routines(name, after_009) as (
  values ('public.save_snapshot(integer,jsonb)', false),
    ('public.list_my_app_sessions()', false),
    ('public.profile_access(uuid)', false),
    ('public.set_profile_access(uuid,uuid,integer,jsonb,boolean,boolean)', false),
    ('public.publish_profile_study(uuid,text,uuid,timestamptz,jsonb,jsonb,uuid,boolean)', false),
    ('public.read_close_study(uuid,text)', false),
    ('public.preview_close_study(uuid,text)', true),
    ('public.set_profile_access_v2(uuid,uuid,integer,jsonb,boolean,boolean,boolean)', true)
), checks as (
  select 'rls' as category, t.name,
    coalesce(c.relrowsecurity,false) as ok
  from tables t left join pg_class c on c.oid=to_regclass(t.name)
  where t.name <> 'deeper_internal.settings' -- Settings use private schema and table ACLs.
  union all
  select 'private table ACL', t.name,
    coalesce(not has_table_privilege('authenticated',to_regclass(t.name),'SELECT')
      and not has_table_privilege('anon',to_regclass(t.name),'SELECT'),false)
  from tables t where t.name like 'deeper_internal.%'
  union all
  select case when r.after_009 then '009 RPC' else 'existing RPC' end,r.name,
    coalesce(p.prosecdef and has_function_privilege('authenticated',p.oid,'EXECUTE')
      and not has_function_privilege('anon',p.oid,'EXECUTE'),false)
  from routines r left join pg_proc p on p.oid=to_regprocedure(r.name)
  union all
  select '009 schema','show_joint exists as non-null boolean',exists(
    select 1 from pg_attribute where attrelid=to_regclass('deeper_internal.profile_permissions')
    and attname='show_joint' and atttypid='boolean'::regtype and attnotnull and not attisdropped
  )
  union all
  select '009 schema','private projector inaccessible to API roles',coalesce(
    not has_function_privilege('anon',to_regprocedure('deeper_internal.project_profile_sections(jsonb,text)'),'EXECUTE')
    and not has_function_privilege('authenticated',to_regprocedure('deeper_internal.project_profile_sections(jsonb,text)'),'EXECUTE'),false
  )
  union all
  select 'private schema ACL','deeper_internal not available to API roles',coalesce(
    not has_schema_privilege('anon',to_regnamespace('deeper_internal'),'USAGE')
    and not has_schema_privilege('authenticated',to_regnamespace('deeper_internal'),'USAGE'),false
  )
  union all
  select 'history','snapshot deletion cascades to history',exists(
    select 1 from pg_constraint where contype='f' and convalidated and confdeltype='c'
    and conrelid=to_regclass('public.research_snapshot_history') and confrelid=to_regclass('public.research_snapshots')
  )
)
select category,name,ok from checks order by 1,2;
rollback;
