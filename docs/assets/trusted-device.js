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
  if(!id||!source||!online.config?.researchEnabled||!storagePassword||!diskEnabled||!(!source.unsafe&&protectedStores.has(source)||ordinaryOnly(onlineSnapshot(true))))throw Error('locked');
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
  return Boolean(trustId()&&profile&&diskEnabled&&storagePassword&&online.config?.researchEnabled&&(!profile.unsafe&&protectedStores.has(profile)||ordinaryOnly(onlineSnapshot(true))));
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
    'Открой исследование 18+ и задай для него отдельный пароль. После разделения копии вернись сюда, чтобы запомнить устройство.';
  return '<section class="panel"><h2>Доверенное устройство</h2><p>'+
    (trustedHere?'Автоматическое открытие включено для этого сеанса.':
    eligible?'На личном устройстве можно открывать обычные ответы без пароля до 30 дней. Доступ получит каждый, кто откроет этот браузер.':reason)+
    '</p><div class="actions">'+(eligible&&!trustedHere?btn('Запомнить это устройство','trust-enable'):'')+
    (trustedHere?btn('Забыть устройство','trust-forget','bare'):'')+'</div></section>';
}

// Capture only private fields, never a second copy of the ordinary profile.
const protectedStores=new WeakMap(),localVersions=new WeakMap();
function partitionLocal(snapshot){
  const clean=scrubPrivateSnapshot(snapshot),p=snapshot.profile;
  const privateIds=new Set(catalogStudies.filter(s=>s.private).map(s=>s.id));
  const select=(obj,answers=false)=>Object.fromEntries(Object.entries(obj||{}).filter(([id])=>
    !answers&&privateIds.has(id)||answers&&[...privateIds].some(k=>id.startsWith(k+'-'))));
  const part={owner:p.accountOwner,journal:select(p.journal),catalog:{
    answers:select(p.catalog.answers,true),progress:select(p.catalog.progress),drafts:select(p.catalog.drafts)},
    runs:snapshot.runs.flatMap((r,i)=>isIntimateResearch(r.research)?[[i,r]]:[]),
    favorites:snapshot.favorites.flatMap((v,i)=>privateObservationIds.has(v)?[[i,v]]:[]),
    resume:privateIds.has(p.resumeStudy)?p.resumeStudy:null};
  return {clean,part};
}
function joinLocal(clean,part){
  if(!part.owner||part.owner!==clean.profile.accountOwner)throw Error('Другой аккаунт.');
  const p=clean.profile;
  for(const key of ['answers','progress','drafts']){
    if(Object.keys(part.catalog[key]).length)Object.assign(p.catalog[key]??={},part.catalog[key]);
  }
  if(Object.keys(part.journal).length)Object.assign(p.journal??={},part.journal);
  for(const k of ['runs','favorites'])for(const [i,row] of part[k])clean[k].splice(i,0,row);
  if(part.resume)p.resumeStudy=part.resume;
  return clean;
}
function protectedField(){
  const store=protectedStores.get(profile);
  if(!accountIdentity()||!diskEnabled||store?.key)return '';
  return (store?'':'<p>Для отдельного хранения данных 18+ задай новый пароль. Без него восстановить эту часть нельзя.</p>')+
    passwordField(store?'Пароль 18+':'Новый пароль 18+',12,store ? ('current-password') : ('new-password'))+
    (store?'':passwordField('Повтори пароль 18+',12,'new-password').replace('name="password"','name="again"'));
}
function samePayload(a,b){
  const sorted=(_,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.entries(v).sort(([a],[b])=>a<b?-1:a>b?1:0)):v;
  return JSON.stringify(a,sorted)===JSON.stringify(b,sorted);
}
async function encodeLocal(snapshot,password,key,store){
  if(!store)return seal(snapshot,password,'account-local',key);
  const {clean,part}=partitionLocal(snapshot);
  if(!store.key&&!ordinaryOnly({...snapshot,profile:{...snapshot.profile,unsafe:false,resumeStudy:null}}))throw Error('Открой данные 18+ перед изменением.');
  const inner=store.key?await seal(part,null,'protected-v2',store.key):store.box;
  if(!inner||inner.length>2000000)throw Error('Превышен размер копии.');
  const raw=await seal({...clean,protectedBox:inner},password,'account-split-v2',key);
  if(raw.length>2000000)throw Error('Превышен размер копии.');
  return raw;
}
async function unlockProtected(fields){
  const source=profile,owner=accountIdentity(),old=protectedStores.get(source);
  if(!owner||!diskEnabled||old?.key)return;
  const secret=fields.get('password');
  if(!secret||secret.length<12||secret===storagePassword||!old&&secret!==fields.get('again'))
    throw Error('Нужен отдельный пароль 18+ от 12 символов. Проверь повторный ввод.');
  const valid=()=>source===profile&&owner===accountIdentity()&&diskEnabled&&old===protectedStores.get(source);
  const salt=crypto.getRandomValues(new Uint8Array(16));
  const key={salt,key:await keyFor(secret,salt)};
  const part=old?await unseal(old.box,secret,'protected-v2'):null;
  await saveQueue;
  if(!valid()||pendingSaves)throw Error('Дождись сохранения и повтори.');
  const before=encryptedAccountLocal(),password=storagePassword;
  const snapshot=structuredClone(onlineSnapshot(true));
  if(part){
    if(!ordinaryOnly({...snapshot,profile:{...snapshot.profile,unsafe:false,resumeStudy:null}}))throw Error('Сначала сохрани отдельную копию имеющихся ответов.');
    joinLocal(snapshot,part);
  }
  const store={key};
  if(localVersions.has(source)&&localVersions.get(source)!==before||old&&old.raw!==before)throw Error("Копия изменилась в другой вкладке. Открой её заново.");
  const raw=await encodeLocal({...snapshot,localSavedAt:new Date().toISOString(),autoCloud:deviceCloudEnabled,cloudVersion:online.version},password,null,store);
  const {protectedBox,localSavedAt,autoCloud,cloudVersion,...check}=await unseal(raw,password,'account-local');
  if(!samePayload(joinLocal(check,await unseal(protectedBox,secret,'protected-v2')),snapshot))throw Error('Копия не прошла проверку.');
  if(!valid()||pendingSaves||password!==storagePassword||before!==encryptedAccountLocal())throw Error('Копия изменилась. Повтори открытие.');
  await writeAccountCopy(profileStorageKey(active),raw,before,()=>valid()&&!pendingSaves&&password===storagePassword);
  if(part){
    source.catalog=snapshot.profile.catalog;source.journal=snapshot.profile.journal;
    source.resumeStudy=snapshot.profile.resumeStudy;
    savedRuns.set(source.id,snapshot.runs);reportFavorites.set(source.id,new Set(snapshot.favorites));
  }
  localVersions.set(source,raw);store.raw=raw;protectedStores.set(source,store);
}
