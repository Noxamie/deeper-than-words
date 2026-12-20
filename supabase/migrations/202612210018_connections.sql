begin;
create function deeper_internal.reset_connection_history() returns trigger
language plpgsql security definer set search_path='' as $$
begin
 if new.show_joint is not true or new.materials is distinct from old.materials or new.profile_key is distinct from old.profile_key then
   update deeper_internal.connections set history=false where sender=new.owner_id and recipient=new.viewer_id;
 end if;
 return new;
end $$;
revoke all on function deeper_internal.reset_connection_history() from public,anon,authenticated;
create trigger reset_connection_history after update on deeper_internal.profile_permissions
for each row execute function deeper_internal.reset_connection_history();
create table deeper_internal.connections (
 sender uuid not null, recipient uuid not null,
 lower_id uuid generated always as (least(sender,recipient)) stored,
 upper_id uuid generated always as (greatest(sender,recipient)) stored,
 primary key(sender,recipient),
 foreign key(lower_id,upper_id) references public.friendships on delete cascade,
 stats boolean not null default false,
 history boolean not null default false, invitation text, sent_at timestamptz
);
alter table deeper_internal.connections enable row level security;
revoke all on deeper_internal.connections from public,anon,authenticated;
create function public.connection_info(p_friend uuid,p_action text default 'read',p_study text default null)
returns jsonb language plpgsql security definer set search_path='' as $$
declare me uuid:=auth.uid(); result jsonb;
begin
 perform deeper_internal.require_profile_network();
 perform set_config('response.headers','[{"Cache-Control":"private, no-store"}]',true);
 if p_friend is null or p_friend=me or not deeper_internal.research_allowed(p_friend) then raise insufficient_privilege; end if;
 perform 1 from public.friendships where lower_id=least(me,p_friend) and upper_id=greatest(me,p_friend) and accepted for update;
 if not found then raise insufficient_privilege; end if;
 if p_action in ('allow','deny') then
   insert into deeper_internal.connections(sender,recipient,stats) values(me,p_friend,p_action='allow')
   on conflict(sender,recipient) do update set stats=excluded.stats;
 elsif p_action in ('history-on','history-off') then
   insert into deeper_internal.connections(sender,recipient,history) values(me,p_friend,p_action='history-on')
   on conflict(sender,recipient) do update set history=excluded.history;
 elsif p_action='invite' then
   if p_study is null or not deeper_internal.profile_study(p_study) or p_study in ('intimacy','intimate-history') then raise invalid_parameter_value; end if;
   insert into deeper_internal.connections(sender,recipient,invitation,sent_at) values(me,p_friend,p_study,now())
   on conflict(sender,recipient) do update set invitation=excluded.invitation,sent_at=now();
 elsif p_action='dismiss' then
   update deeper_internal.connections set invitation=null,sent_at=null where sender=p_friend and recipient=me;
 elsif p_action is distinct from 'read' then raise invalid_parameter_value;
 end if;
 select jsonb_build_object('sharing',coalesce((select stats from deeper_internal.connections where sender=me and recipient=p_friend),false),
 'history',coalesce((select history from deeper_internal.connections where sender=me and recipient=p_friend),false),
 'invitation',c.invitation,'date',c.sent_at,'stats',case when c.stats then
 (select jsonb_build_object('unique',count(distinct p.study),'attempts',count(*),'latest',max(p.completed_at))
 from deeper_internal.profile_publications p join deeper_internal.profile_permissions a using(owner_id,viewer_id)
 where p.owner_id=p_friend and p.viewer_id=me and p.study not in ('intimacy','intimate-history') and a.materials ? p.study) end)
 into result from (select 1) x left join deeper_internal.connections c on c.sender=p_friend and c.recipient=me;
 return result;
end $$;
revoke all on function public.connection_info(uuid,text,text) from public,anon,authenticated;
grant execute on function public.connection_info(uuid,text,text) to authenticated;
create function public.connection_history(p_friend uuid)
returns jsonb language plpgsql security definer set search_path='' as $$
declare me uuid:=auth.uid();
begin
 perform public.connection_info(p_friend);
 if (select count(*) from deeper_internal.connections where lower_id=least(me,p_friend)
    and upper_id=greatest(me,p_friend) and history)<>2 then return '[]'::jsonb;end if;
 return (select coalesce(jsonb_agg(jsonb_build_object('mine',p.owner_id=me,'study',p.study,'date',p.completed_at,
  'sections',(select coalesce(jsonb_agg(jsonb_build_object('score',x->'score','kind','score-metric','rows','[]'::jsonb,'title','')),'[]')
     from jsonb_array_elements(deeper_internal.project_profile_sections(p.sections,'charts')) x
     where x->>'kind'='score-metric')) order by p.completed_at),'[]')
 from deeper_internal.profile_publications p join deeper_internal.profile_permissions a using(owner_id,viewer_id)
 join deeper_internal.profile_permissions b on b.owner_id=p.viewer_id and b.viewer_id=p.owner_id
 where a.lower_id=least(me,p_friend) and a.upper_id=greatest(me,p_friend)
 and a.show_joint and b.show_joint and a.materials->>p.study in ('charts','results','answers')
 and b.materials->>p.study in ('charts','results','answers') and p.study not in ('intimacy','intimate-history')
 and exists(select from deeper_internal.profile_publications q where q.owner_id=p.viewer_id and q.viewer_id=p.owner_id and q.study=p.study));
end $$;
revoke all on function public.connection_history(uuid) from public,anon,authenticated;
grant execute on function public.connection_history(uuid) to authenticated;
commit;
