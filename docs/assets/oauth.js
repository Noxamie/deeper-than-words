const oauthReturnUrl='https://noxamie.github.io/deeper-than-words/';
const oauthStorageKey='atlas-google-pkce';
const googleMark='<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94a11.07 11.07 0 0 1-4.8 7.24l7.73 6C44.38 38.09 46.98 31.95 46.98 24.55z"/><path fill="#FBBC05" d="M10.53 28.59a14.4 14.4 0 0 1 0-9.18l-7.98-6.19a24 24 0 0 0 0 21.56z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6.01c-2.15 1.45-4.93 2.31-8.18 2.31-6.26 0-11.57-4.22-13.47-9.91l-7.99 6.19C6.5 42.62 14.62 48 24 48z"/></svg>';
function googleAccountButton(){
  return '<button class="google-signin" type="button" data-action="google-sign-in">'+googleMark+'<span>Продолжить через Google</span></button>';
}
function googleAccountLayout(emailForm){
  return '<section class="oauth-layout"><div class="oauth-cover"><p class="atlas-kicker">Личное пространство</p>'+
    '<h2>Твой атлас всегда рядом</h2><img src="./assets/immersive-light.svg" alt="">'+
    '<p>Здесь можно открыть свой профиль, вернуться к исследованиям и настроить доступ для близких.</p></div>'+
    '<div class="oauth-form"><label class="option"><input type="checkbox" id="remember-device" checked> Запомнить вход на этом устройстве</label>'+googleAccountButton()+'<p class="oauth-separator">Или войди с электронной почтой</p>'+emailForm+
    '<p><a href="./privacy.html">Политика конфиденциальности</a></p></div></section>';
}
const oauthUrlSafe=bytes=>to64(bytes).replaceAll('+','-').replaceAll('/','_').replaceAll('=','');
async function startGoogleAuth(button,erase=false){
  if(!online.config||button?.disabled)return;
  if(erase&&!accountIdentity())return;
  if(button)button.disabled=true;
  try{
    if(profile){
      await saveQueue;
      if(diskEnabled&&!(await persist()))throw new Error('Сначала сохрани зашифрованную копию.');
      if(!diskEnabled&&!confirm('Переход к Google закроет эту страницу. Ответы, которые остались только во вкладке, могут пропасть. Продолжить?'))return;
    }
    const verifier=oauthUrlSafe(crypto.getRandomValues(new Uint8Array(48)));
    const challenge=oauthUrlSafe(new Uint8Array(await crypto.subtle.digest('SHA-256',utf.encode(verifier))));
    sessionStorage.setItem(oauthStorageKey,JSON.stringify({verifier,started:Date.now(),remember:erase?Boolean(storedAccountSession()):rememberDeviceChoice(),erase:erase?accountIdentity():null}));
    const target=new URL('/auth/v1/authorize',online.config.url);
    target.search=new URLSearchParams({provider:'google',redirect_to:oauthReturnUrl,code_challenge:challenge,code_challenge_method:'s256',prompt:'select_account'}).toString();
    location.assign(target);
  }catch(error){say(error.message==='Сначала сохрани зашифрованную копию.'?error.message:'Не удалось открыть вход через Google. Попробуй снова или используй электронную почту.');}
  finally{if(button)button.disabled=false;}
}
async function consumeGoogleCallback(){
  const url=new URL(location.href);
  const fragment=new URLSearchParams(url.hash.slice(1));
  const code=url.searchParams.get('code');
  const error=url.searchParams.get('error')??fragment.get('error');
  let pending=null;
  try{pending=JSON.parse(sessionStorage.getItem(oauthStorageKey));}catch{}
  if(!code&&!(pending&&error))return false;
  try{sessionStorage.removeItem(oauthStorageKey);}catch{}
  for(const key of ['code','error','error_code','error_description'])url.searchParams.delete(key);
  url.hash='';
  history.replaceState(null,'',url.pathname+url.search);
  await configureOnline();
  go('account');
  if(error){say(error==='access_denied'?'Вход через Google отменён.':'Не удалось завершить вход через Google. Попробуй снова.');return true;}
  if(!pending||Date.now()-pending.started>15*60000){say('Срок входа истёк. Начни вход через Google заново.');return true;}
  try{
    const session=await cloudRequest('/auth/v1/token?grant_type=pkce',{method:'POST',token:null,
      body:{auth_code:code,code_verifier:pending.verifier}});
    if(!session?.user?.id||!session.access_token)throw new Error();
    if(pending.erase&&session.user.id!==pending.erase){say('Для удаления выбери тот же аккаунт Google.');return true;}
    const factors=await accountFactors(session.access_token);
    session.atlasGoogle=true;
    const remember=pending.remember!==false;
    if(factors.length){pendingMfa={session,factors,remember,erase:Boolean(pending.erase)};go('account');}
    else{
      await onlineFinishLogin(session,{remember});
      if(pending.erase)confirmGoogleErasure();
    }
  }catch {say('Не удалось завершить вход через Google. Попробуй снова или войди по электронной почте.');}
  return true;
}
function confirmGoogleErasure(){
  if(!online.session?.atlasGoogle||!accountIdentity())return;
  openModal('Удалить аккаунт и данные','<p>Аккаунт, облачные копии и связанные материалы будут удалены. Скачанные файлы и копии на устройствах удаляются отдельно.</p>'+
    '<label class="field">Введи УДАЛИТЬ АККАУНТ<input name="confirmation" required autocomplete="off"></label>'+modalActions('Удалить аккаунт'),async form=>{
    if(form.get('confirmation')!=='УДАЛИТЬ АККАУНТ')throw new Error('Введи УДАЛИТЬ АККАУНТ.');
    try{await cloudRpc('delete_own_account');}
    catch(error){if(error.status===403)throw new Error('Подтверждение удаления через Google сейчас недоступно.');throw error;}
    stopAutomaticSync();clearDeletedAccount();dialog.close();say('Аккаунт удалён.');go('home');
  });
}
