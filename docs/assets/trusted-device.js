// Two independent layers: a non-exportable browser key and a revocable Auth session secret.
let trustedHere=false, trustEpoch=0;
function trustId(){
  const sid=sessionId(online.session),user=accountIdentity();
  return user&&sid&&accountSessionRemembered&&sessionId(storedAccountSession())===sid?
    [online.config.url,user,sid].join('|'):null;
}
async function deviceRecord(id,value){
  if(!id)return;
  const db=await new Promise((ok,fail)=>{
    const req=indexedDB.open('atlas-private-device',1);
    req.onupgradeneeded=()=>req.result.createObjectStore('session');
    req.onerror=()=>fail(req.error); req.onsuccess=()=>ok(req.result);
  });
  try{
    return await new Promise((ok,fail)=>{
      const tx=db.transaction('session',value===undefined?'readonly':'readwrite');
      const store=tx.objectStore('session');
      const req=value===undefined?store.get(id):value===null?store.delete(id):store.put(value,id);
      tx.oncomplete=()=>ok(req.result);tx.onabort=()=>fail(tx.error);
    });
  }finally{db.close();}
}
function ordinaryOnly(data){
  // Older portrait views created empty entries even for unopened studies.
  const snapshot=structuredClone(data);
  const progress=snapshot.profile?.catalog?.progress;
  for(const study of catalogStudies){
    const row=progress?.[study.id];
    if(study.private&&row?.view==='intro'&&row.mode==='short'&&row.cursor===null&&
      Object.keys(row).length===3)delete progress[study.id];
  }
  return !snapshot.profile?.unsafe&&JSON.stringify(snapshot)===JSON.stringify(scrubPrivateSnapshot(snapshot));
}
async function deviceCipher(action){
  const hex=await cloudRpc('device_unlock',{p_action:action});
  if(typeof hex!=='string'||!/^[a-f0-9]{64}$/.test(hex))throw Error('locked');
  return crypto.subtle.importKey('raw',Uint8Array.from(hex.match(/../g),v=>parseInt(v,16)),'AES-GCM',false,['encrypt','decrypt']);
}
const deviceAlg=(iv,id)=>({name:'AES-GCM',iv,additionalData:utf.encode(id)});
async function enableTrust(){
  const id=trustId(),epoch=++trustEpoch,source=profile;
  if(!id||!source||!online.config?.researchEnabled||!storagePassword||!diskEnabled||!ordinaryOnly(onlineSnapshot(true)))throw Error('locked');
  const valid=()=>id===trustId()&&source===profile&&epoch===trustEpoch;
  const remote=await deviceCipher('enable');
  const local=await crypto.subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt']);
  const a=crypto.getRandomValues(new Uint8Array(12)),b=crypto.getRandomValues(new Uint8Array(12));
  if(!valid())throw Error('changed');
  const box=await crypto.subtle.encrypt(deviceAlg(a,id),remote,utf.encode(storagePassword));
  const sealed=await crypto.subtle.encrypt(deviceAlg(b,id),local,box);
  if(!valid())throw Error('changed');
  await deviceRecord(id,{local,a,b,sealed,expires:Date.now()+30*86400000});
  if(!valid()){await deviceRecord(id,null);return;}
  trustedHere=true;
}
async function forgetTrust(){
  const id=trustId();trustedHere=false;trustEpoch++;
  if(!id)return;
  const [disk,server]=await Promise.allSettled([deviceRecord(id,null),cloudRpc('device_unlock',{p_action:'forget'})]);
  if(disk.status==='rejected'&&server.status==='rejected')throw Error('Не удалось забыть устройство. Заверши сеанс.');
}
async function restoreTrusted(){
  const id=trustId(),epoch=trustEpoch,copy=encryptedAccountLocal();
  if(!id||!copy||profile||!online.config?.researchEnabled||pendingAccountDraft())return;
  const valid=()=>epoch===trustEpoch&&id===trustId()&&!profile&&copy===encryptedAccountLocal();
  try{
    const record=await deviceRecord(id);
    if(!record||!valid())return;
    if(record.expires!==undefined&&(!Number.isFinite(record.expires)||record.expires<=Date.now())){
      await deviceRecord(id,null);return;
    }
    const remote=await deviceCipher('read');
    const box=await crypto.subtle.decrypt(deviceAlg(record.b,id),record.local,record.sealed);
    const password=new TextDecoder().decode(await crypto.subtle.decrypt(deviceAlg(record.a,id),remote,box));
    const data=await unseal(copy,password,'account-local');
    if(!valid()||!online.config?.researchEnabled||data.profile?.accountOwner!==accountIdentity()||!ordinaryOnly(data))return;
    onlineRestore(data,true);
    storagePassword=password;diskEnabled=true;localSavedAt=data.localSavedAt??null;localSaveVerified=true;
    deviceCloudEnabled=data.autoCloud===true;trustedHere=true;
    resumeDeviceCloud(data,password);
  }catch{ /* Missing migration, offline, rotated credentials or cleared storage: keep locked. */ }
}
function trustEligible(){
  return Boolean(trustId()&&profile&&diskEnabled&&storagePassword&&online.config?.researchEnabled&&ordinaryOnly(onlineSnapshot(true)));
}
function offerTrust(){
  if(!trustedHere&&trustEligible()&&!dialog.open){
    openModal('Запомнить это устройство?', '<p>До 30 дней при действующем сеансе обычные результаты будут открываться без пароля. Любой, кто откроет этот браузер, сможет их прочитать. Выбирай только на личном устройстве.</p>'+
      modalActions('Запомнить это устройство'),async()=>{
        await enableTrust();
        dialog.close();render();say('Автоматическое открытие включено.');
      });
  }
}
function trustPanel(){
  if(!accountIdentity())return '';
  const eligible=trustEligible();
  const reason=!trustId()?'Для автоматического открытия нужен сохранённый вход.':
    !profile||!diskEnabled?'Сначала открой или создай защищённую копию на устройстве.':
    !online.config?.researchEnabled?'Для проверки сеанса нужен доступ к облаку.':
    'В этой копии есть защищённые материалы или ограничения безопасности. Для открытия нужен пароль.';
  return '<section class="panel"><h2>Доверенное устройство</h2><p>'+
    (trustedHere?'Автоматическое открытие включено для этого сеанса.':
    eligible?'На личном устройстве можно открывать обычные ответы без пароля до 30 дней. Доступ получит каждый, кто откроет этот браузер.':reason)+
    '</p><div class="actions">'+(eligible&&!trustedHere?btn('Запомнить это устройство','trust-enable'):'')+
    (trustedHere?btn('Забыть устройство','trust-forget','bare'):'')+'</div></section>';
}
