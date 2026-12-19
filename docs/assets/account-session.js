/* The bundled client is @supabase/auth-js 2.120.1. See supabase-auth.LICENSE.txt. */
const accountSessionPrefix='atlas-supabase-session:';
let accountAuthClient=null;
let accountSdkLoading=null;
let accountSessionKey=null;
let accountSessionChecking=false;
let accountSessionUnavailable=false;
let accountSessionRemembered=false;

function rememberDeviceChoice(){
  return document.querySelector('#remember-device')?.checked!==false;
}
function hasStoredAccountSession(){
  try{return Object.keys(localStorage).some(key=>key.startsWith(accountSessionPrefix));}
  catch{return false;}
}
function loadAccountSdk(){
  if(window.AtlasSupabaseAuth)return Promise.resolve();
  accountSdkLoading??=new Promise((resolve,reject)=>{
    const script=document.createElement('script');
    script.src='./assets/supabase-auth.min.js';
    script.onload=resolve;
    script.onerror=()=>{
      script.remove();
      reject(new Error('Не удалось загрузить сохранение сеанса.'));
    };
    document.head.append(script);
  }).catch(error=>{accountSdkLoading=null;throw error;});
  return accountSdkLoading;
}
async function accountAuth(){
  if(accountAuthClient||!online.config)return accountAuthClient;
  await loadAccountSdk();
  if(accountAuthClient||!online.config||!window.AtlasSupabaseAuth)return accountAuthClient;
  accountSessionKey=accountSessionPrefix+online.config.url;
  accountAuthClient=new AtlasSupabaseAuth.GoTrueClient({
    url:online.config.url+'/auth/v1',
    headers:{apikey:online.config.key,Authorization:'Bearer '+online.config.key},
    storageKey:accountSessionKey,
    persistSession:true,
    autoRefreshToken:true,
    // Existing PKCE and recovery handlers validate and consume their own callbacks.
    detectSessionInUrl:false
  });
  accountAuthClient.onAuthStateChange((event,session)=>{
    if(!['TOKEN_REFRESHED','SIGNED_OUT','SIGNED_IN'].includes(event))return;
    // Do not call another SDK method from within its session lock.
    queueMicrotask(()=>{
      const previous=online.session;
      if(!previous||accountSessionChecking)return;
      if(event==='SIGNED_OUT'||!sameAccountSession(previous,session)){
        endAccountView();
        return;
      }
      if(previous.refresh_token)online.session=withAccountProvider(session,previous);
    });
  });
  return accountAuthClient;
}
function withAccountProvider(session,previous=session){
  return {...session,atlasGoogle:session.user?.app_metadata?.provider==='google'||
    (session.user?.app_metadata?.provider!=='email'&&previous.atlasGoogle===true)};
}
function endAccountView(){
  if(profile&&diskEnabled&&draftTimer)persist();
  clearAccountScreen();
  if(dialog.open)dialog.close();
  go('account');
}
async function rememberAccountSession(session){
  if(!session.refresh_token)return session;
  try{
    const client=await accountAuth();
    if(!client)return session;
    const {data,error}=await client.setSession({
      access_token:session.access_token,refresh_token:session.refresh_token
    });
    if(error||!data.session||data.session.user?.id!==session.user?.id)throw error??new Error();
    return withAccountProvider(data.session,session);
  }catch{
    say('Вход доступен в этой вкладке. Браузер не смог запомнить сеанс.');
    return session;
  }
}
function sessionId(session){
  try{
    const payload=session.access_token.split('.')[1].replace(/-/g,'+').replace(/_/g,'/');
    return JSON.parse(atob(payload)).session_id??null;
  }catch{return null;}
}
function sameAccountSession(first,second){
  if(!first||!second||first.user?.id!==second.user?.id)return false;
  const firstId=sessionId(first), secondId=sessionId(second);
  return !firstId||!secondId||firstId===secondId;
}
function storedAccountSession(){
  const key=accountSessionKey??(online.config?accountSessionPrefix+online.config.url:null);
  try{return key?JSON.parse(getDisk(key)??'null'):null;}
  catch{return null;}
}
function forgetAccountSession(owner=online.session?.user?.id,expected=online.session){
  const stored=storedAccountSession();
  if(owner&&stored?.user?.id===owner&&(!expected||sameAccountSession(stored,expected))){
    const key=accountSessionKey??accountSessionPrefix+online.config.url;
    try{putDisk(key,null);}
    catch{}
  }
}
async function accountRequestToken(){
  const current=online.session;
  if(!current?.expires_at||current.expires_at>Date.now()/1000+30||
    !sameAccountSession(storedAccountSession(),current))return current?.access_token;
  const client=await accountAuth();
  if(!client)throw new Error('Не удалось открыть сохранённый сеанс.');
  const {data,error}=await client.getSession();
  if(error)throw error;
  if(!sameAccountSession(data.session,current)||!sameAccountSession(online.session,current))
    throw new Error('Сеанс больше не действует. Войди снова.');
  online.session=withAccountProvider(data.session,current);
  return data.session.access_token;
}
async function recoverAccountSession(){
  if(!hasStoredAccountSession()){accountSessionChecking=false;accountSessionUnavailable=false;render();return;}
  accountSessionChecking=true;
  accountSessionUnavailable=false;
  render();
  let session;
  try{
    if(!online.config)online.checked=false;
    await configureOnline();
    if(!online.config)throw new Error('Config unavailable');
    const client=await accountAuth();
    if(!client)throw new Error('Client unavailable');
    const {data,error}=await client.getSession();
    if(error)throw error;
    if(!data.session)return;
    session=withAccountProvider(data.session);
    await onlineFinishLogin(session,{restoring:true});
  }catch(error){
    if(error.status===401||error.code==='APP_SESSION_REQUIRED'){
      // The server explicitly rejected this identity. Keep encrypted research copies.
      forgetAccountSession(session?.user?.id,session);
    }else accountSessionUnavailable=!online.config||Boolean(storedAccountSession());
  }finally{
    accountSessionChecking=false;
    render();
  }
}
window.addEventListener('storage',event=>{
  if(!accountSessionRemembered||(event.key!==accountSessionKey&&event.key!==null)||!online.session)return;
  let next;
  try{next=JSON.parse(event.newValue);}
  catch{next=null;}
  if(!sameAccountSession(next,online.session))endAccountView();
});
async function checkReturnedAccount(){
  if(accountSessionChecking)return;
  if(accountSessionUnavailable){await recoverAccountSession();return;}
  if(accountSessionRemembered&&!sameAccountSession(storedAccountSession(),online.session)){endAccountView();return;}
  const previous=online.config?.researchAccess;
  if(online.session&&route!=='close-people'){
    await refreshResearchAccess();
    if(previous!==online.config?.researchAccess&&['account','my-data'].includes(route)&&!dialog.open)render();
  }
  if(!online.session?.refresh_token||!online.security)return;
  try {await cloudRpc('list_my_app_sessions');}
  catch { /* Offline access keeps local protections. The request handles a server revocation. */ }
}
window.addEventListener('online',checkReturnedAccount);
window.addEventListener('pageshow',event=>{if(event.persisted)checkReturnedAccount();});
document.addEventListener('visibilitychange',()=>{
  if(!document.hidden)checkReturnedAccount();
});
