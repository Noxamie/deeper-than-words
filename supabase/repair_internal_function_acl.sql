-- Targeted hardening for the four effective EXECUTE grants observed in the CSV.
-- Existing public RPCs invoke these helpers with owner privileges.
begin;
revoke execute on function deeper_internal.allow_code_operation(uuid,text,integer,interval),
  deeper_internal.new_friend_code(), deeper_internal.require_app_session(), deeper_internal.session_id()
  from public, anon, authenticated;
commit;
