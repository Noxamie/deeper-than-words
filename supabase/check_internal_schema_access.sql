begin read only;
select role_name,
  has_schema_privilege(role_name,'deeper_internal','USAGE') as internal_schema_usage,
  has_function_privilege(role_name,'deeper_internal.allow_code_operation(uuid,text,integer,interval)','EXECUTE') as code_rate_helper,
  has_function_privilege(role_name,'deeper_internal.new_friend_code()','EXECUTE') as code_generator,
  has_function_privilege(role_name,'deeper_internal.require_app_session()','EXECUTE') as session_check,
  has_function_privilege(role_name,'deeper_internal.session_id()','EXECUTE') as session_id_helper
from (values ('anon'),('authenticated')) as roles(role_name);
rollback;
