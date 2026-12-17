let localSaveVerified=false, localSaveError=false, cloudSaveError=false, cloudWritePending=false;
let draftTimer;
const saveGlyphs={
  saved:'M3 15a4 4 0 0 1 1-7.9 6 6 0 0 1 11.6-1A4.5 4.5 0 0 1 18 15h-2M7 14l3 3 6-7',
  saving:'M3 15a4 4 0 0 1 1-7.9 6 6 0 0 1 11.6-1A4.5 4.5 0 0 1 18 15h-3M8 15h.01M11 15h.01',
  local:'M6 17h12V7H6zM3 20h18M10 14h4',
  locked:'M6 10h12v10H6z M8 10V7a4 4 0 0 1 8 0v3',
  offline:'M4 10a12 12 0 0 1 16 0M7 14a8 8 0 0 1 10 0M10 18a3 3 0 0 1 4 0M3 3l18 18',
  error:'M12 3 2 20h20zM12 9v5M12 17h.01',
  unavailable:'M3 15a4 4 0 0 1 1-7.9 6 6 0 0 1 11.6-1A4.5 4.5 0 0 1 18 15H7M3 3l18 18',
  session:'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v5l3 2'
};
function saveStatus(){
  const local=Boolean(profile&&diskEnabled&&(localSavedAt||localSaveVerified)&&!pendingSaves&&!draftTimer&&!localSaveError);
  const allowed=Boolean(accountIdentity()&&online.config?.researchEnabled);
  const locked=!profile&&(accountIdentity()?(encryptedAccountLocal()||accountCopy||pendingAccountDraft()):getDisk(profileKey(0)));
  const privateStudy=route==='catalog'&&catalogById[catalogFocus]?.private||
    route==='insights'&&isIntimateResearch(selectedResearch)||route==='portrait'&&portraitScopes.has(personalOwner());
  const queued=Boolean(pendingAccountDraft());
  const current=Boolean(automaticSync&&profile&&Number.isInteger(online.version)&&online.version>0&&savedCloudAt&&!draftTimer&&automaticSync.saved===serializedSnapshot());
  const states={
    saved:['Сохранено','Все изменения обычных исследований сохранены. Можно закрыть страницу и продолжить позже.'],
    saving:['Сохраняется…','Последние изменения ещё записываются.'],
    local:['Сохранено на устройстве',privateStudy?'Ответы 18+ зашифрованы в этом браузере.':'Ответы сохранены на этом устройстве. После возвращения открой их своим личным паролем.'],
    offline:['Нет подключения','Последние ответы ещё не сохранены. Пока не закрывай вкладку.'],
    locked:['Открыть мои данные','Введи личный пароль и продолжи с прежнего места.'],
    error:['Не удалось сохранить','Открой сведения о сохранении, чтобы проверить причину.'],
    unavailable:['Облако недоступно','Облачное сохранение пока недоступно этому аккаунту.'],
    session:['Только в этой вкладке','Включи защищённое хранение, чтобы продолжить после закрытия.']
  };
  const key=locked?'locked':localSaveError||(!privateStudy&&cloudSaveError)?'error':
    pendingSaves||draftTimer||!privateStudy&&cloudWritePending?'saving':
    !privateStudy&&navigator.onLine&&allowed&&current?'saved':
    local||!privateStudy&&queued&&!navigator.onLine&&automaticSync?.recovered===serializedSnapshot()?'local':
    !navigator.onLine?'offline':
    !privateStudy&&allowed&&automaticSync&&!current?'saving':
    accountIdentity()&&!allowed?'unavailable':'session';
  return {key,label:states[key][0],description:states[key][1],local,allowed,queued,privateStudy,current};
}
function saveStatusContents(state){
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+saveGlyphs[state.key]+'"/></svg>'+
    '<span data-save-label>'+escape(state.label)+'</span>';
}
function saveStatusButton(){
  const state=saveStatus();
  return '<button class="btn atlas-save" type="button" data-action="save-details" data-save-state="'+state.key+
    '" title="'+escape(state.description)+'" aria-label="'+escape(state.label)+'" aria-haspopup="dialog">'+saveStatusContents(state)+'</button>'+
    '<span class="save-announcement" role="status" aria-live="polite"></span>';
}
function refreshSaveBadge(){
  const button=document.querySelector('.atlas-save');
  if(!button)return;
  const state=saveStatus();
  const completion=document.querySelector('[data-completion-save]');
  if(completion&&completion.textContent!==state.label)completion.textContent=state.label;
  if(button.dataset.saveState===state.key&&button.title===state.description)return;
  button.dataset.saveState=state.key;
  button.title=state.description;
  button.setAttribute('aria-label',state.label);
  button.innerHTML=saveStatusContents(state);
  button.nextElementSibling.textContent=state.label;
}
function saveDetails(){
  const state=saveStatus();
  if(state.key==='locked'){
    if(accountIdentity()){
      if(encryptedAccountLocal())accountUnlock('resume');
      else onlineSync('load',true);
    }else useProfile(0,'resume');
    return;
  }
  const time=date=>date?escape(dateTimeLabel(date)):'Пока нет';
  const cloud=state.privateStudy?'Ответы 18+ остаются на устройстве.':
    !state.allowed?'Сохранение на других устройствах пока недоступно.':
    state.current?'Последние обычные ответы сохранены.':
    !navigator.onLine?'Нет подключения.':cloudSaveError?escape(syncStatus):automaticSync?'Изменения ещё сохраняются.':'Пока выключено.';
  const retry=Boolean(profile&&(diskEnabled||automaticSync));
  openModal('Состояние сохранения','<p>'+escape(state.description)+'</p><dl class="save-facts"><dt>На этом устройстве</dt><dd>'+
    (state.local?'Ответы сохранены':diskEnabled?'Последняя запись ещё не подтверждена':'Ответы остаются во вкладке')+
    '</dd><dt>Последняя запись на устройстве</dt><dd>'+time(localSavedAt)+
    '</dd><dt>На других устройствах</dt><dd>'+cloud+'</dd><dt>Последнее сохранение в аккаунте</dt><dd>'+
    time(savedCloudAt)+'</dd><dt>Есть изменения для отправки</dt><dd>'+((state.queued||automaticSync&&!state.current)&&!state.privateStudy?'Да':'Нет')+
    '</dd></dl>'+(!diskEnabled&&profile?btn('Настроить сохранение','save-setup','primary'):'')+
    (!profile&&!accountIdentity()?btn('Открыть личный профиль','save-open','bare'):'')+
    (profile&&diskEnabled&&state.allowed&&!state.privateStudy&&!automaticSync&&!safetyBlock&&!cloudSaveError?
      btn(accountCopy?'Открыть мои данные':'Включить облачное сохранение','save-connect','bare'):'')+
    (retry?btn('Повторить сохранение','save-retry','bare'):'')+
    (cloudSaveError&&!automaticSync&&state.allowed&&state.queued?btn('Посмотреть изменения','save-conflict','bare'):'')+
    modalActions('Закрыть'),async()=>dialog.close());
}
function resumeSavedStudy(fallback='home'){
  const progress=profile?.catalog?.progress??{};
  const canResume=entry=>['questions','report','context'].includes(entry?.view);
  const recent=Object.entries(progress).filter(([id,entry])=>Object.hasOwn(catalogById,id)&&canResume(entry))
    .sort(([,a],[,b])=>String(b.modified??b.date??'').localeCompare(String(a.modified??a.date??'')))[0]?.[0];
  const wanted=profile?.resumeStudy??resumeCloudStudy;
  const study=catalogById[canResume(progress[wanted])?wanted:recent];
  if(study){catalogOpen(study.id);return;}
  if(profile?.cursor){go('interview');return;}
  go(fallback);
}
function hasLegacyCloudArchive(snapshot){
  const data=snapshot?.profile?.catalog;
  return Boolean(snapshot?.privateArchive||data&&catalogStudies.some(study=>study.private&&(
    Object.hasOwn(data.progress??{},study.id)||Object.hasOwn(data.drafts??{},study.id)||
    Object.keys(data.answers??{}).some(key=>key.startsWith(study.id+'-')))));
}
const legacyCloudArchiveMessage='В облачной копии есть прежний архив 18+. Синхронизация остановлена, чтобы сохранить его.';
function resumeDeviceCloud(data,password){
  if(data.autoCloud!==true||!online.config?.researchEnabled||safetyBlock)return;
  // Use the acknowledged base, never adopt a newer remote version as a write base.
  online.version=Number.isInteger(data.cloudVersion)?data.cloudVersion:null;
  enableCloudAutosave(password,null);
}

function connectProtectedCloud(){
  dialog.close();
  if(!accountIdentity()||!profile||!diskEnabled||!online.config?.researchEnabled||safetyBlock)return;
  if(accountCopy){onlineSync('load',true);return;}
  if(accountCopy!==null){say('Статус облака пока неизвестен. Проверь подключение.');return;}
  openModal('Включить облачное сохранение','<p>Обычные исследования будут шифроваться тем же паролем и сохраняться в этот аккаунт. Личные ответы 18+ останутся на устройстве.</p>'+
    modalActions('Включить'),async()=>{
    deviceCloudEnabled=true;online.version=null;
    dialog.close();enableCloudAutosave(storagePassword,null);
    await persist();refreshSaveBadge();
  });
}
