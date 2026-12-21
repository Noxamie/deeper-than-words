const partnerPartLabels={
  conclusions:'Заключение',
  charts:'Диаграммы',
  answers:'Исходные ответы'
};
function partnerSharingAvailable(){
  return Boolean(accountIdentity()&&online.config?.researchEnabled&&online.config.intimateSharing&&
    online.config.privatePartnerSharing===true&&!safetyBlock);
}
function partnerStudy(id){
  return Object.hasOwn(catalogById,id)&&catalogById[id].private?catalogById[id]:null;
}
function partnerRead(friend,id=null,outgoing=null,metadata=false){
  return cloudRpc('partner_intimate_read',{p_friend:friend,p_id:id,p_outgoing:outgoing,p_metadata:metadata});
}
function partnerContext(){
  const actor=accountIdentity();
  const view=route;
  const form=dialog.open?dialog.firstElementChild:null;
  return ()=>{
    if(!partnerSharingAvailable()||actor!==accountIdentity()||view!==route||
      (form&&(!dialog.open||dialog.firstElementChild!==form)))throw new Error('Открой приватный обмен заново.');
    return actor;
  };
}
function partnerConsent(label){
  return '<label class="option"><input type="checkbox" required> '+escape(label)+'</label>';
}
function partnerFinishedStudies(){
  return catalogStudies.filter(study=>{
    const entry=profile?.catalog?.progress?.[study.id];
    return study.private&&!study.edition&&entry?.completed&&!entry.updated&&entry.view==='report';
  });
}
function partnerPayload(study,parts,joint,sender,recipient){
  const result=personalScoring(study);
  const dataset=intimateDataset(study);
  const sections={};
  if(parts.includes('conclusions')){
    const detailed=dataset?intimateInterpretation(dataset):[];
    const selected=new Set(['headline','outline','conclusion',...detailed.map((_,index)=>'intimate-'+index)]);
    sections.conclusions=scoreSections(result,selected).map(({title,note})=>({title,note,rows:[]}));
  }
  if(parts.includes('charts')){
    sections.charts=scoreSections(result).filter(section=>section.kind==='score-metric')
      .map(({title,kind,score})=>({title,kind,score,rows:[]}));
    if(!sections.charts.length)throw new Error('В этом результате пока недостаточно ответов для диаграмм.');
  }
  if(parts.includes('answers')){
    sections.answers=catalogSections(study).filter(section=>section.rows.length)
      .map(({title,rows})=>({title,rows}));
  }
  if(parts.some(part=>!sections[part]?.length))throw new Error('Для одного из выбранных разделов пока нет данных.');
  return {version:1,study:study.id,method:catalogEntry(study).methodVersion??null,sender,recipient,joint,sections};
}
function partnerCompose(friendId,studyId){
  if(!adultUnlocked())throw new Error('Сначала открой своё исследование 18+ и подтверди возраст.');
  const friends=online.friends.filter(friend=>friend.accepted&&(!friendId||friend.friend_id===friendId));
  const studies=partnerFinishedStudies().filter(study=>!studyId||study.id===studyId);
  if(!friends.length||!studies.length)throw new Error('Нужны завершённое исследование 18+ и подтверждённый близкий человек.');
  const profileAtOpen=profile;
  openModal('Поделиться результатом 18+',
    '<label class="field">Кому открыть<select name="friend" required><option value="">Выбери партнёра</option>'+
    friends.map(friend=>'<option value="'+escape(friend.friend_id)+'"'+(friendId?' selected':'')+'>'+escape(friend.display_name)+'</option>').join('')+
    '</select></label><label class="field">Исследование<select name="study">'+studies.map(study=>
      '<option value="'+study.id+'">'+escape(study.title)+'</option>').join('')+'</select></label>'+
    '<fieldset><legend>Что открыть</legend>'+Object.entries(partnerPartLabels).map(([id,label])=>
      '<label class="option"><input type="checkbox" name="part" value="'+id+'"> '+label+'</label>').join('')+'</fieldset>'+
    '<label class="option"><input type="checkbox" name="joint"> Разрешить совместный отчёт, если партнёр тоже разрешит</label>'+
    '<p>Совместный отчёт использует открытые диаграммы. Для него используйте один длинный пароль передачи на двоих. Передай пароль партнёру отдельно. Новая отправка заменит предыдущую для этого партнёра и исследования.</p>'+
    passwordField('Пароль передачи',20,'new-password')+
    partnerConsent('Мне исполнилось 18 лет, и я хочу отправить выбранные материалы этому человеку')+modalActions('Отправить'),async fields=>{
      const check=partnerContext();
      const actor=check();
      const friend=fields.get('friend');
      const study=studies.find(item=>item.id===fields.get('study'));
      const parts=fields.getAll('part').filter(part=>Object.hasOwn(partnerPartLabels,part));
      const joint=fields.has('joint');
      if(!study||!friends.some(item=>item.friend_id===friend)||!parts.length)throw new Error('Выбери партнёра, исследование и разделы.');
      if(joint&&!parts.includes('charts'))throw new Error('Для совместного отчёта открой диаграммы.');
      if(profile!==profileAtOpen||!adultUnlocked())throw new Error('Открой нужное исследование заново.');
      const {revision}=await partnerRead(friend);
      check();
      if(profile!==profileAtOpen||!adultUnlocked())throw new Error('Профиль закрыт.');
      const packet=partnerPayload(study,parts,joint,actor,friend);
      const envelope=JSON.parse(await seal(packet,fields.get('password'),'intimate-share'));
      check();
      if(profile!==profileAtOpen||!adultUnlocked())throw new Error('Профиль закрыт.');
      await cloudRpc('partner_intimate_publish',{p_recipient:friend,p_revision:revision,p_study:study.id,p_parts:parts,p_joint:joint,p_envelope:envelope});
      check();
      dialog.close();say('Выбранные материалы открыты партнёру.');
    });
}
async function partnerInbox(friend){
  const check=partnerContext();
  const {items}=await partnerRead(friend.friend_id);
  check();
  const sent=items.filter(item=>item.sent&&item.joint);
  openModal('Материалы 18+ · '+friend.display_name,
    (items.length?'<ul class="stack">'+items.map(item=>{
      const study=partnerStudy(item.study);
      if(!study||!profileUuid.test(item.id))return '';
      const own=item.joint&&sent.find(other=>other.study===item.study&&profileUuid.test(other.id));
      const key=friend.friend_id+'~'+item.id;
      return '<li><strong>'+escape(study.title)+'</strong><p>'+escape((item.sent?'Отправлено':'Получено')+' · '+dateTimeLabel(item.date))+
        '</p><p>'+escape(item.parts.map(part=>partnerPartLabels[part]).filter(Boolean).join(' · '))+'</p>'+
        btn(item.sent?'Отозвать':'Открыть',(item.sent?'partner-revoke:':'partner-open:')+key,'bare')+
        (!item.sent&&own?btn('Совместный отчёт','partner-open:'+key+'~'+own.id,'bare'):'')+'</li>';
    }).join('')+'</ul>':'<p>Пока нет открытых материалов 18+.</p>')+
    (adultUnlocked()&&partnerFinishedStudies().length?btn('Поделиться результатом 18+','partner-compose:'+friend.friend_id,'primary'):'')+
    modalActions('Закрыть'),async()=>dialog.close());
}
async function partnerDecode(item,password,sender,recipient){
  const packet=await unseal(JSON.stringify(item.envelope),password,'intimate-share');
  if(packet.version!==1||packet.sender!==sender||packet.recipient!==recipient||
    packet.study!==item.study||packet.joint!==item.joint||!partnerStudy(packet.study)||
    !packet.sections||item.parts.some(part=>!Object.hasOwn(partnerPartLabels,part)||!Array.isArray(packet.sections[part])))
    throw new Error('Не удалось проверить материалы.');
  return packet;
}
function partnerCharts(packet,parts){
  return parts.includes('charts')?onlineSections(packet.sections.charts).flatMap(section=>{
    const score=section.kind==='score-metric'&&validScoreMetric(section.score);
    return score?.study===packet.study?[section]:[];
  }):[];
}
function partnerComparison(mine,theirs,mineParts,theirParts){
  const axes=[];
  if(mine.method&&mine.method===theirs.method){
    const first=partnerCharts(mine,mineParts).map(section=>validScoreMetric(section.score));
    const second=partnerCharts(theirs,theirParts).map(section=>validScoreMetric(section.score));
    for(const metric of first){
      const other=second.find(item=>item.id===metric.id&&JSON.stringify(item.items)===JSON.stringify(metric.items));
      if(other)axes.push({label:metric.label,metrics:[metric,other]});
    }
  }
  return '<p>Сравниваются только совпадающие вопросы одной версии. Различия описывают ответы и могут стать темой разговора.</p>'+
    (axes.length?groupComparisonMarkup({names:['Твой результат','Партнёр'],axes},false):
      '<p>У этих результатов пока нет сопоставимых показателей.</p>');
}
function partnerClearRead(){
  const view=dialog.querySelector('[data-partner-private]');
  if(!view)return;
  view.replaceChildren();
  if(dialog.open)dialog.close();
}
function partnerShowPrivate(title,body,friend,id,outgoing){
  openModal(title,'<div data-partner-private>'+body+'</div>'+modalActions('Закрыть'),async()=>partnerClearRead());
  const view=dialog.querySelector('[data-partner-private]');
  const check=partnerContext();
  let pending=false;
  const timer=setInterval(async()=>{
    if(!view.isConnected||!dialog.open){clearInterval(timer);return;}
    if(pending)return;
    pending=true;
    try{check();await partnerRead(friend,id,outgoing,true);check();}
    catch{if(view.isConnected){partnerClearRead();say('Доступ к материалам закрыт.');}}
    finally{pending=false;}
  },5000);
  dialog.addEventListener('close',()=>{
    clearInterval(timer);
    view.replaceChildren();
  },{once:true});
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)partnerClearRead();});
window.addEventListener('offline',partnerClearRead);
window.addEventListener('pagehide',partnerClearRead);
async function partnerAction(action,value){
  if(!partnerSharingAvailable())return;
  const [friendId,id,outgoing=null]=value.split('~');
  if(action==='partner-compose-study'){partnerCompose(null,friendId);return;}
  if(action==='partner-compose-all'){partnerCompose();return;}
  const friend=closePerson(friendId);
  if(!friend)return;
  if(action==='partner-inbox'){await partnerInbox(friend);return;}
  if(action==='partner-compose'){partnerCompose(friendId);return;}
  if(!profileUuid.test(id)||outgoing&&!profileUuid.test(outgoing))return;
  if(action==='partner-revoke'){
    openModal('Закрыть доступ к материалам 18+?',
      '<p>Партнёр потеряет доступ к этой отправке и связанному совместному отчёту. Сохранённые им копии могут остаться.</p>'+
      modalActions('Отозвать доступ'),async()=>{
        const check=partnerContext();check();await cloudRpc('intimate_revoke',{p_id:id});check();
        dialog.close();say('Доступ отозван.');
      });
  }
  if(action==='partner-open'){
    openModal(outgoing?'Открыть совместный отчёт 18+':'Открыть материалы 18+',
      passwordField('Пароль передачи')+partnerConsent('Мне исполнилось 18 лет, и я хочу открыть эти материалы')+modalActions('Открыть'),async fields=>{
        const check=partnerContext(),actor=check();
        const {incoming,outgoing:own}=await partnerRead(friendId,id,outgoing);
        check();
        const theirs=await partnerDecode(incoming,fields.get('password'),friendId,actor);
        const mine=own?await partnerDecode(own,fields.get('password'),actor,friendId):null;
        await partnerRead(friendId,id,outgoing,true);
        check();
        if(document.hidden)throw new Error('Вернись на вкладку и открой материалы заново.');
        const contents=mine?partnerComparison(mine,theirs,own.parts,incoming.parts):incoming.parts.map(part=>{
          const sections=part==='charts'?partnerCharts(theirs,incoming.parts):onlineSections(theirs.sections[part]);
          const markup=part==='charts'?'<div class="score-rings">'+sections.map(section=>
            scoreRing(validScoreMetric(section.score),'Значение по ответам, учтённым в этой шкале.')).join('')+'</div>':
            sharedSectionsView(sections);
          return '<section><h3>'+partnerPartLabels[part]+'</h3>'+markup+'</section>';
        }).join('');
        partnerShowPrivate(outgoing?'Совместный отчёт 18+':partnerStudy(theirs.study).title,contents,friendId,id,outgoing);
      });
  }
}
