-- Read-only. Run the entire script in Supabase SQL Editor.
-- expected fingerprints were captured after migrations 001–008 on an isolated PostgreSQL.
-- Inspect differences before any repair. Formatting or PostgreSQL versions can affect fingerprints.
begin read only;
with routines as (
select 'function' kind, n.nspname||'.'||p.proname||'('||oidvectortypes(p.proargtypes)||')' name,
 jsonb_build_object('definition',pg_get_functiondef(p.oid),'definer',p.prosecdef,'settings',p.proconfig,
 'anon',has_function_privilege('anon',p.oid,'execute'),
 'authenticated',has_function_privilege('authenticated',p.oid,'execute'),
 'dependencies',coalesce((select jsonb_agg(d.desc order by d.desc) from (
   select distinct pg_describe_object(x.refclassid,x.refobjid,x.refobjsubid) desc
   from pg_depend x where x.classid='pg_proc'::regclass and x.objid=p.oid and x.deptype<>'e') d),'[]'::jsonb)) details
from pg_proc p join pg_namespace n on n.oid=p.pronamespace
where n.nspname in ('public','deeper_internal') and p.proname in ('allow_code_operation','app_session_allowed','close_profile_feed','decide_agreement','delete_own_account','list_friends','list_my_app_sessions','list_shared_rounds','manage_friend','manage_shared_round','new_friend_code','open_shared_round','profile_access','profile_study','propose_agreement','publish_profile_study','read_close_study','request_friend','require_app_session','require_profile_network','revoke_my_app_session','rotate_friend_code','save_member','save_shared_round_answer','save_snapshot','send_research','session_id','set_profile_access','visible_profile_studies','withdraw_profile_study')
), tables as (
select 'table' kind,n.nspname||'.'||c.relname name,
 jsonb_build_object('rls',c.relrowsecurity,'force_rls',c.relforcerowsecurity,
 'columns',(select jsonb_agg(jsonb_build_object('column',a.attname,'type',format_type(a.atttypid,a.atttypmod),
   'not_null',a.attnotnull,'generated',a.attgenerated,'identity',a.attidentity,'default',pg_get_expr(d.adbin,d.adrelid)) order by a.attnum)
   from pg_attribute a left join pg_attrdef d on d.adrelid=c.oid and d.adnum=a.attnum
   where a.attrelid=c.oid and a.attnum>0 and not a.attisdropped),
 'policies',coalesce((select jsonb_agg(to_jsonb(p) order by p.policyname) from pg_policies p where p.schemaname=n.nspname and p.tablename=c.relname),'[]'::jsonb),
 'constraints',coalesce((select jsonb_agg(jsonb_build_object('name',k.conname,'valid',k.convalidated,
   'definition',pg_get_constraintdef(k.oid)) order by k.conname) from pg_constraint k where k.conrelid=c.oid),'[]'::jsonb),
 'indexes',coalesce((select jsonb_agg(idx.indexdef order by idx.indexname) from pg_indexes idx where idx.schemaname=n.nspname and idx.tablename=c.relname),'[]'::jsonb),
 'triggers',coalesce((select jsonb_agg(pg_get_triggerdef(t.oid) order by t.tgname) from pg_trigger t where t.tgrelid=c.oid and not t.tgisinternal),'[]'::jsonb),
 'grants',(select jsonb_object_agg(role||'.'||op,has_table_privilege(role,c.oid,op))
   from (values('anon'),('authenticated')) roles(role) cross join (values('select'),('insert'),('update'),('delete')) operations(op))) details
from pg_class c join pg_namespace n on n.oid=c.relnamespace
where n.nspname in ('public','deeper_internal') and c.relname in ('friend_agreements','friend_code_limits','friendships','member_profiles','profile_permissions','profile_publications','research_shares','research_snapshot_history','research_snapshots','settings','shared_round_answers','shared_rounds')
), actual as (select * from routines union all select * from tables)
, expected(kind,name,fingerprint) as (values
('function','deeper_internal.allow_code_operation(uuid, text, integer, interval)','42a22fc8e60aa793631a3b5ba37c1ab5'),
('function','deeper_internal.app_session_allowed()','206142403ec0a65a7bab7efdb554a600'),
('function','deeper_internal.delete_own_account()','ce0900fbfb4beaf3683d590fc6189f62'),
('function','deeper_internal.list_friends()','aa22341c2913c8463f84b37801ff443c'),
('function','deeper_internal.list_shared_rounds()','0a74cbabaf407aabe22567cf973782f8'),
('function','deeper_internal.manage_friend(uuid, boolean)','ce2019dc5df7be9db3c5b2e7c0c628e7'),
('function','deeper_internal.manage_shared_round(uuid, boolean)','3cee8b6601e6398b37aaf18826fc33bc'),
('function','deeper_internal.new_friend_code()','f12f2c81582dc89a904818e30039b585'),
('function','deeper_internal.open_shared_round(uuid, text)','ee97c1d26561d7d3dd2bd18276a194ab'),
('function','deeper_internal.profile_study(text)','14ccdc37e7ada18d6867a81f4e3fa473'),
('function','deeper_internal.request_friend(text)','240d05618bc245835a887916d91b4d15'),
('function','deeper_internal.require_app_session()','c75550d160877552d7cb4647fd781ca8'),
('function','deeper_internal.require_profile_network()','4c252b504d6dd037227fb468adf1a1fc'),
('function','deeper_internal.rotate_friend_code()','882b2f93dda5200d173c61b4de728341'),
('function','deeper_internal.save_member(text)','207fe99c7c142b4187be40982ace9e24'),
('function','deeper_internal.save_shared_round_answer(uuid, text, text)','41402204a306ee559eab40d3fca13cbf'),
('function','deeper_internal.save_snapshot(integer, jsonb)','e5a3a4d4e70e6c4f7fc19652a7fa152c'),
('function','deeper_internal.send_research(uuid, text, jsonb)','6f0aad05410c1f0f0393b7298791c6df'),
('function','deeper_internal.session_id()','5e79471fc2cb9fe35e5078969df25f6d'),
('function','deeper_internal.visible_profile_studies(uuid)','be643d6a37ec02379501a078bea3bf50'),
('function','public.close_profile_feed()','d48671f51e82881274d2c400ac8c3aec'),
('function','public.decide_agreement(uuid, integer, boolean)','3c5f485113727f999881e726df3ee48d'),
('function','public.delete_own_account()','5ba23d93618fffa13181e5bb0d3c2748'),
('function','public.list_friends()','46c67d25f7933688579d80623d628ea4'),
('function','public.list_my_app_sessions()','d3f13276417cb2d4637debee325fa57f'),
('function','public.list_shared_rounds()','4b452c0630657ac7d8d676b16d883a82'),
('function','public.manage_friend(uuid, boolean)','5d9968f4c1c4bc21edc0be926d5b3b5f'),
('function','public.manage_shared_round(uuid, boolean)','ae076117f5ccad4e1a108a378874f792'),
('function','public.open_shared_round(uuid, text)','a3c6091eb9b2af8dd3f6542f8aa8c3f3'),
('function','public.profile_access(uuid)','35d46a2825d0b7ac89e2b188bab09f79'),
('function','public.propose_agreement(uuid, text, uuid, integer)','c79b92bbd7afb1c4fab8426166423856'),
('function','public.publish_profile_study(uuid, text, uuid, timestamp with time zone, jsonb, jsonb, uuid, boolean)','c9533e97fa25a8fc3b4651e6da337d81'),
('function','public.read_close_study(uuid, text)','aebff204f0fe4d5b999356774e9fd0c2'),
('function','public.request_friend(text)','7841dd154544f55a358142d237659fd6'),
('function','public.revoke_my_app_session(uuid)','39bd2311d811dee13b31a1fae3f08748'),
('function','public.rotate_friend_code()','10974656815eaeeb16edc9df97a95447'),
('function','public.save_member(text)','aa998813486aa75ed07c4426e0912bb3'),
('function','public.save_shared_round_answer(uuid, text, text)','01f3fbb46f0324c7fa42e5f77a0e8606'),
('function','public.save_snapshot(integer, jsonb)','7fbe9763a16229ea2c6b33ae39f46d91'),
('function','public.send_research(uuid, text, jsonb)','dbccee70f693ad67e13f619c0dd6eaeb'),
('function','public.set_profile_access(uuid, uuid, integer, jsonb, boolean, boolean)','cc693464f80d698b6be11d896227c45b'),
('function','public.withdraw_profile_study(uuid, text)','aedd7ed06172d34d59f742c83bcbe9f6'),
('table','deeper_internal.friend_code_limits','3c8c5def8a6f65d5043e8db23605b8eb'),
('table','deeper_internal.profile_permissions','ca67340849483ab9ac043172b5a44548'),
('table','deeper_internal.profile_publications','17d9d1df6167a6c55b8858680360079e'),
('table','deeper_internal.settings','17f428e4f921852afc418525580a3541'),
('table','public.friend_agreements','a57ecf88dd67bcbacda57bae8bc2a803'),
('table','public.friendships','3eb91778489e474324dca398b7ec7019'),
('table','public.member_profiles','08c715e4f11ec57d37a73bd45a44b68a'),
('table','public.research_shares','45436d1e8428ed05a986ca46db8c5566'),
('table','public.research_snapshot_history','f21f5b6ce0f773dc954a1cb9fd7f2be4'),
('table','public.research_snapshots','c95de6b9fd3bba77984b1a443b12444d'),
('table','public.shared_round_answers','b1ebc3b2bca8ed0a30ddfa4ad768512c'),
('table','public.shared_rounds','31a6f01874c474a478ab6d0981f69750')
)
select coalesce(e.kind,a.kind) as kind,coalesce(e.name,a.name) as object,
 case when a.name is null then 'MISSING' when e.name is null then 'EXTRA'
      when e.fingerprint=md5(a.details::text) then 'MATCH' else 'REVIEW' end as state,
 a.details
from expected e full join actual a using(kind,name)
union all
select 'auth','GoTrue dependencies',case when to_regprocedure('auth.uid()') is not null and to_regprocedure('auth.jwt()') is not null
 and exists(select from pg_attribute where attrelid=to_regclass('auth.sessions') and attname='not_after' and not attisdropped)
 and exists(select from pg_attribute where attrelid=to_regclass('auth.mfa_factors') and attname='status' and not attisdropped) then 'PRESENT' else 'MISSING' end,
 jsonb_build_object('authUid',to_regprocedure('auth.uid()') is not null,'authJwt',to_regprocedure('auth.jwt()') is not null,
 'sessions',to_regclass('auth.sessions') is not null,'factors',to_regclass('auth.mfa_factors') is not null)
union all
select 'config','research_enabled',
  case when to_regclass('deeper_internal.settings') is null then 'MISSING' else 'CHECK' end,
  jsonb_build_object('value',case when to_regclass('deeper_internal.settings') is not null
    then (xpath('/table/row/research_enabled/text()',query_to_xml(
      'select research_enabled from deeper_internal.settings where singleton',false,false,'')))[1]::text end)
order by 1,2;
rollback;
