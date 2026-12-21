function cleanJournal(data){
  const journal={};
  for(const s of catalogStudies){
    const row=data?.[s.id];
    if(!row||typeof row!=='object')continue;
    journal[s.id]={track:row.track===true};
    for(const k of ['note','sentence','rating','reason','due']){
      if(typeof row[k]==='string')journal[s.id][k]=row[k].slice(0,2000);
    }
  }
  return journal;
}
function tracking(s){
  if(!profile)return '';
  return '<label class="option"><input type="checkbox" data-track="'+s.id+'" '+(profile.journal?.[s.id]?.track?'checked':'')+'> Отслеживать мои изменения со временем</label><p class="small">Можно проходить исследование многократно. При отслеживании предыдущая попытка сохраняется перед повтором. Отключение не стирает историю.</p>';
}
function personalJournal(s,n){
  const row=profile.journal?.[s.id]||{};
  return '<details class="panel"><summary>Личные заметки и история</summary>'+tracking(s)+
    '<p>Заметки не передаются друзьям. Они не влияют на выводы. Для сохранения после закрытия включи защищённое хранение.</p>'+
    '<label class="field">Обстоятельства и мысли<textarea maxlength="2000" data-note="note">'+escape(row.note||'')+'</textarea></label>'+
    '<label class="field">Как тебе вывод?<select data-note="rating">'+['','Это про меня','Частично про меня','Не согласен с выводом'].map(v=>'<option '+(row.rating===v?'selected':'')+'>'+v+'</option>').join('')+'</select></label>'+
    '<label class="field">Что хотелось бы уточнить?<textarea maxlength="2000" data-note="reason">'+escape(row.reason||'')+'</textarea></label>'+
    '<label class="field">Важный абзац<select data-note="sentence"><option value="">Не сохранять</option>'+[...new Set([row.sentence,...n.findings.map(f=>f.text)].filter(Boolean))].map(t=>'<option '+(row.sentence===t?'selected':'')+'>'+escape(t)+'</option>').join('')+'</select></label>'+
    (!s.private?'<label class="field">Напомнить в приложении<input type="date" data-note="due" value="'+escape(row.due||'')+'"></label>':'')+btn('Все попытки','go:world')+'</details>';
}
document.addEventListener('change',e=>{
  const el=e.target;
  if(!profile||route!=='catalog'||!el.matches('[data-track],[data-note]'))return;
  const s=catalogById[catalogFocus];
  if(!s||!canDisplayStudy(s))return;
  profile.journal??={};
  const row=profile.journal[s.id]??={};
  if(el.dataset.track)row.track=el.checked;
  else row[el.dataset.note]=el.value.slice(0,2000);
  persist();
});
function changeReading(a,b){
  if(!a?.methodVersion||a.methodVersion!==b?.methodVersion||a.research!==b.research||a.context!==b.context)return '';
  const axes=collectPairScores(a.sections||[],b.sections||[]).filter(x=>'study-'+x.study===a.research&&x.first.stats.count>=2&&x.second.stats.count>=2);
  if(!axes.length)return '';
  return '<h3>Как изменились ответы</h3>'+axes.map(x=>{
    const d=x.b-x.a;
    return '<p><strong>'+escape(x.label)+'</strong> · '+scoreNumber(x.a)+' → '+scoreNumber(x.b)+' ('+(d>0?'+':'')+scoreNumber(d)+')</p><p>'+
      escape(x.first.stats.level===x.second.stats.level?'Общее направление ответов сохранилось. '+scoreSentence(scoreReading(x.second)):
      'Раньше — '+scoreSentence(scoreReading(x.first)).replace(/^./u,c=>c.toLowerCase())+' Сейчас — '+scoreSentence(scoreReading(x.second)).replace(/^./u,c=>c.toLowerCase()))+'</p>';
  }).join('')+'<p>Учтены только одинаковые вопросы. Разница может отражать обстоятельства этих дней и сама по себе не означает улучшения или ухудшения.</p>';
}
function currentAttempt(s){
  const entry=catalogEntry(s),result=personalScoring(s);
  return {date:entry.date,research:'study-'+s.id,context:result.context,methodVersion:entry.methodVersion,sections:scoreSections(result)};
}
function connectionsPortrait(print=false){
  if(!profile)return '';
  const ready=portraitStudies().filter(s=>!s.private&&!catalogEntry(s).updated).map(study=>({result:personalScoring(study)}));
  if(!ready.length)return '';
  const links=profileBridges.flatMap(([l,r])=>{
    const pair=ready.filter(x=>[l,r].includes(x.result.study.id));
    if(pair.length!==2)return [];
    const text=profileSynthesis(pair,true);
    return text?['<details class="panel"'+(print?' open':'')+'><summary>'+pair.map(x=>escape(x.result.study.title)).join(' ↔ ')+'</summary>'+text+'</details>']:[];
  });
  const chapters=ready.map(({result})=>{
    const n=narrativeForResult(result);
    if(!n.findings.length)return '';
    const s=result.study;
    const runs=historyFor(s);
    const selected=runs.length>1;
    return '<article><h3>'+escape(s.title)+'</h3>'+prestigeConclusion(result,n,false,false)+
      (print?'':'<details><summary>На чём основан вывод</summary><p>Учтено ответов: '+Number(n.coverage)+'</p>'+profilingPatternView(n)+btn('Открыть исследование','catalog-open:'+s.id,'bare')+'</details>')+
      (selected?historyPanel(s,runs,print):'')+'</article>';
  }).join('');
  return '<section class="panel"><h2>Твой портрет</h2>'+(!links.length?profileSynthesis(ready):'')+(chapters||'<p>Пока недостаточно ответов для общего вывода.</p>')+(links.length?'<h3>Карта связей</h3><p>Это сочетания твоих реакций. Они не устанавливают причину.</p>'+links.join(''):'')+
    (!print?btn('Личная книга PDF','book-print','primary'):'')+'</section>';
}
function comparisonRadar({axes,names}){
  const list=axes.filter(x=>x.first.type==='scale'&&x.first.stats.count>1).slice(0,8);
  if(list.length<3)return '';
  const point=(i,r)=>[145+Math.sin(i*2*Math.PI/list.length)*r,145-Math.cos(i*2*Math.PI/list.length)*r];
  const polygon=radius=>list.map((a,i)=>point(i,radius(a))).join(' ');
  return '<figure class="panel"><figcaption>Профили участников</figcaption><svg style="max-width:460px;width:100%" viewBox="0 0 290 290" role="img" aria-label="Сравнение по общим шкалам">'+
    [30,60,90,120].map(r=>'<polygon fill="none" stroke="currentColor" opacity=".22" points="'+polygon(()=>r)+'"/>').join('')+
    list.map((a,i)=>'<text fill="currentColor" text-anchor="middle" x="'+point(i,135)[0]+'" y="'+(point(i,135)[1]+5)+'">'+(i+1)+'</text>').join('')+
    names.map((_,i)=>'<polygon id="curve-'+i+'" fill="none" stroke-width="2" stroke="'+chartTone(i)+'" points="'+polygon(a=>120*(a.metrics[i].stats.average-a.first.min)/(a.first.max-a.first.min))+'"/>').join('')+
    '</svg><div class="actions">'+names.map((name,i)=>'<button type="button" class="btn" aria-pressed="true" data-curve="'+i+'" style="border-color:'+chartTone(i)+'">'+escape(name)+'</button>').join('')+'</div><ol>'+list.map(a=>'<li>'+escape(a.label)+'</li>').join('')+'</ol><p>Дальше от центра — более выраженный ответ. Нажми на имя, чтобы скрыть линию. Точные значения приведены ниже.</p></figure>';
}
function demoPage(){
  const study=catalogById.personality,names=['Мой результат','Саша','Женя'];
  const axes=scoringSpecs.personality.map(([id,label,items,low,high],i)=>{
    const metrics=names.map((_,j)=>({study:study.id,id,label,low,high,min:1,max:5,type:'scale',stats:scoringCompute(items.map(()=>[1,5,4][(i+j)%3]),'scale',items.length)}));
    return {first:metrics[0],label,metrics};
  });
  return heading('Демонстрация','Все профили вымышлены. Пример не сохраняется и не связан с твоим аккаунтом.')+
    '<section class="panel"><h2>Пример портрета</h2><p>Тебе нравится узнавать новое, хотя в большой компании ты предпочитаешь сначала присмотреться. Если удаётся поговорить с кем-то наедине, знакомство может идти легче. В совместных делах тебе важно учитывать интересы другого, даже когда его предложение тебя удивляет.</p>'+
    scoreTimeline('Интерес к общению',[[1700000000000,3],[1710000000000,2],[1720000000000,1]],1,5)+'</section>'+
    '<section class="panel"><h2>Саша · вымышленный друг</h2><p>Учебный ползунок. На уровне «Всё» дополнительно подтверждают передачу исходных ответов. Материалы 18+ всегда отдельно.</p><input type="range" min="0" max="2" value="0" aria-label="Учебный доступ" data-demo-share><output>Ничего · доступ закрыт</output><p><a href="./assets/guide/living-demo.pdf" download>Скачать пример PDF</a></p></section>'+
    [2,3].map(count=>{
      const data={names:names.slice(0,count),axes:axes.map(x=>({...x,metrics:x.metrics.slice(0,count)}))};
      return '<details class="panel"><summary>Сравнение · '+count+' участника</summary>'+socialReading(data)+comparisonRadar(data)+groupComparisonMarkup(data)+'</details>';
    }).join('');
}
document.addEventListener('click',e=>{
  const curve=e.target.closest('[data-curve]');
  if(curve){
    const active=curve.getAttribute('aria-pressed')==='true';
    curve.setAttribute('aria-pressed',String(!active));
    curve.closest('figure').querySelector('polygon[id="curve-'+curve.dataset.curve+'"]').style.display=active?'none':'';
  }
  if(e.target.closest('[data-action="book-print"]')&&profile){
    const studies=portraitStudies().filter(s=>!s.private&&!catalogEntry(s).updated);
    researchPrint('Моя личная книга',[],connectionsPortrait(true)+studies.map(s=>scoringScreen(personalScoring(s),false)).join(''),true);
  }
});
function connectionCard(f,compact=false){
  const id=escape(f.friend_id);
  const info='<div data-info="'+id+'"></div>';
  const main='<div class="actions"><button type="button" class="btn primary" data-duo="'+id+'">Пространство для двоих</button>'+btn(compact?'Настроить доступ':'Что видит этот человек','close-access:'+id,'bare')+'</div>';
  return main+(compact?'<details class="friend-actions"><summary aria-label="Статистика и другие действия">•••　Статистика и действия</summary>'+
    btn('Открыть профиль','close-person:'+id,'bare')+info+'</details>':info);
}
function connectionCenter(){
  const due=catalogStudies.filter(s=>!s.private&&profile?.journal?.[s.id]?.due&&Date.parse(profile.journal[s.id].due)<=Date.now());
  return heading('Приватность и события','Разрешения на обычные исследования и обмен 18+ управляются отдельно.')+
    '<div class="actions">'+btn('Облако и сеансы','go:account')+btn('Мои данные и 18+','go:my-data')+btn('Отправленные материалы','go:friends-visibility')+btn('Демонстрация','go:demo')+'</div>'+
    (profile?'<label class="option"><input type="checkbox" data-alerts '+(profile.alerts!==false?'checked':'')+'> Показывать события и напоминания</label>':'')+
    (profile?.alerts!==false?due.map(s=>btn('Пора повторить · '+s.title,'catalog-open:'+s.id)).join(''):'')+
    '<section class="panel" id="permissions">'+(closeAvailable()?'Проверяем разрешения…':'Открой аккаунт с доступом к обмену.')+'</section>';
}
let connectionEpoch=0;
async function loadConnections(){
  const actor=accountIdentity(),epoch=++connectionEpoch;
  if(!actor||!closeAvailable())return;
  const valid=()=>epoch===connectionEpoch&&actor===accountIdentity()&&closeAvailable()&&['connections','close-people'].includes(route);
  const center=document.querySelector('#permissions');
  try{
    const people=center?await cloudRpc('list_friends'):online.friends;
    if(!valid())return;
    if(center){
      online.friends=people;
      const [events,log]=await Promise.all([profile?.alerts===false?[]:cloudRpc('close_profile_feed'),cloudRpc('my_access_events').catch(()=>null)]);
      if(!valid())return;
      const received=events.filter(r=>r.owner===r.friend&&catalogById[r.study]&&!catalogById[r.study].private);
      const common=received.filter(r=>events.some(m=>m.friend===r.friend&&m.owner===actor&&m.study===r.study));
      center.innerHTML=(profile?.alerts===false?'':'<h2>События</h2><p>Входящие запросы — '+people.filter(p=>p.incoming&&!p.accepted).length+'. Подтверждённые друзья — '+people.filter(p=>p.accepted).length+'. Открытые публикации — '+received.length+'. Из них повторные — '+received.filter(r=>r.updated).length+'. Общие темы — '+common.length+'.</p>')+
        accessLog(log,people)+'<h2>Доступ к результатам</h2>'+people.filter(f=>f.accepted).map(f=>'<article><h3>'+escape(f.display_name)+'</h3>'+connectionCard(f)+'</article>').join('')+
        '<button class="btn" data-stop-all>Закрыть обычные публикации для всех</button>';
    }
    await Promise.all([...document.querySelectorAll('[data-info]')].map(async el=>{
      const id=el.dataset.info;
      const info=await cloudRpc('connection_info',{p_friend:id}).catch(()=>null);
      if(!valid()||!el.isConnected)return;
      const g=center?await cloudRpc('profile_access',{p_friend:id}):null;
      if(!valid()||!el.isConnected)return;
      el.innerHTML=(g?'<p>'+escape(accessLabels[serverLevel(g)]||'Выборочно')+' · Новые '+(g.publish_new?'✓':'—')+' · Повторы '+(g.publish_updates?'✓':'—')+' · Сравнение '+(g.show_joint?'✓':'—')+'</p>':'')+
        (typeof info?.sharing==='boolean'?
        (info.stats?'<p>Открыто тем — '+Number(info.stats.unique)+' из '+catalogStudies.filter(ordinaryShareSupported).length+' ('+Math.round(100*info.stats.unique/catalogStudies.filter(ordinaryShareSupported).length)+'%). Сохранённых публикаций с повторами — '+Number(info.stats.attempts)+'.</p>':'')+
        '<button class="btn bare" data-stat="'+(info.history?'history-off':'history-on')+'">'+(info.history?'Закрыть историю':'Разрешить историю')+'</button>'+
        '<button class="btn bare" data-stat="'+(info.sharing?'deny':'allow')+'">'+(info.sharing?'Закрыть статистику':'Открыть статистику')+'</button><button class="btn bare" data-invite>Предложить исследование</button>'+
        (profile?.alerts!==false&&catalogById[info.invitation]&&!catalogById[info.invitation].private?'<p>Есть приглашение к исследованию.</p>'+btn('Посмотреть тему','catalog-open:'+info.invitation)+'<button class="btn" data-dismiss>Убрать</button>':''):
        '<p class="small">Статистика и приглашения недоступны на сервере.</p>');
    }));
  }catch{if(center&&valid())center.textContent='Не удалось проверить доступ.';}
}
document.addEventListener('change',e=>{
  if(profile&&e.target.matches('[data-alerts]')){profile.alerts=e.target.checked;persist();go('connections');}
});
document.addEventListener('click',async e=>{
  const button=e.target.closest('[data-stat],[data-invite],[data-dismiss],[data-stop-all],[data-duo]');
  if(!button||!closeAvailable())return;
  const actor=accountIdentity(),id=button.closest('[data-info]')?.dataset.info;
  if(!actor)return;
  if(button.dataset.duo){
    go('compare');
    const chosen=[...document.querySelectorAll('#social-compare input')].find(x=>x.value===button.dataset.duo);
    if(chosen){
      chosen.checked=true;
      const intro=document.createElement('section');intro.className='panel';
      intro.innerHTML='<h2>Пространство для двоих · '+escape(closePerson(button.dataset.duo).display_name)+'</h2><p>Общий портрет строится по взаимно открытым темам.</p><div data-info="'+button.dataset.duo+'"><button type="button" class="btn" data-invite>Предложить исследование</button></div><div data-pair-history></div>';
      chosen.form.before(intro);
      const host=intro.lastElementChild;
      duoHistory(button.dataset.duo,host);
      const clear=()=>intro.remove();
      chosen.form.addEventListener('change',clear,{once:true});
      document.addEventListener('visibilitychange',clear,{once:true});
      setTimeout(()=>{clear();document.removeEventListener('visibilitychange',clear);},60000);
      chosen.form.requestSubmit();
    }
    return;
  }
  try{
    if(button.hasAttribute('data-stop-all')){
      if(!confirm('Закрыть обычные публикации, статистику и совместные отчёты для всех друзей? Отдельные отправки и материалы 18+ сохранятся.'))return;
      for(const f of online.friends.filter(x=>x.accepted)){
        if(actor!==accountIdentity())return;
        const g=await cloudRpc('profile_access',{p_friend:f.friend_id});
        if(actor!==accountIdentity())return;
        if(actor===accountIdentity())await cloudRpc('connection_info',{p_friend:f.friend_id,p_action:'deny'}).catch(error=>{if(error.status!==404)throw error;});
        if(g.profile_key&&actor===accountIdentity())await cloudRpc('set_profile_access_v2',{p_friend:f.friend_id,p_profile:g.profile_key,p_revision:g.revision,p_materials:{},p_joint:false,p_updates:false,p_new:false});
      }
    }else if(button.hasAttribute('data-invite')){
      openModal('Предложить исследование','<p>Приглашение не открывает результаты. Оно заменит предыдущее приглашение.</p><select name="topic">'+catalogStudies.filter(ordinaryShareSupported).map(s=>'<option value="'+s.id+'">'+escape(s.title)+'</option>').join('')+'</select>'+modalActions('Отправить'),async fields=>{
        if(actor!==accountIdentity())return;
        await cloudRpc('connection_info',{p_friend:id,p_action:'invite',p_study:fields.get('topic')});
        dialog.close();say('Приглашение отправлено.');
      });return;
    }else{
      if(button.dataset.stat==='history-on'&&!confirm('Разрешить взаимное сравнение сохранённых версий открытых диаграмм, включая прежние публикации?'))return;
      if(button.dataset.stat==='allow'&&!confirm('Показать этому человеку количество открытых тем, сохранённых публикаций и время последнего завершения среди них?'))return;
      await cloudRpc('connection_info',{p_friend:id,p_action:button.dataset.stat||'dismiss'});
    }
    if(actor===accountIdentity()){say('Сервер подтвердил изменение.');if(route==='close-people')refreshCloseNetwork();else loadConnections();}
  }catch{say('Не все изменения подтверждены. Проверь доступ.');loadConnections();}
});
function networkLabel(){
  let label=document.getElementById('network-label');
  if(!label){
    label=document.createElement('div');label.id='network-label';label.role='status';
    label.style.cssText='position:fixed;top:0;left:0;right:0;background:var(--card);color:var(--ink);z-index:200;text-align:center';
    document.body.append(label);
  }
  label.hidden=navigator.onLine;
  label.textContent='Без интернета · синхронизация недоступна';
  if(!navigator.onLine){
    if(typeof clearComparison==='function')clearComparison();
    document.querySelectorAll('[data-pair-history]').forEach(node=>node.replaceChildren());
  }
}
window.addEventListener('offline',networkLabel);
window.addEventListener('online',networkLabel);
{
  networkLabel();
  if('serviceWorker' in navigator&&['https:','http:'].includes(location.protocol))
    navigator.serviceWorker.register('./sw.js').catch(()=>say('Офлайн-режим недоступен.'));
}
async function duoHistory(id,host){
  const actor=accountIdentity();
  try{
    const rows=await cloudRpc('connection_history',{p_friend:id});
    if(!host.isConnected||actor!==accountIdentity()||!closeAvailable())return;
    host.innerHTML='<h3>История общих публикаций</h3>'+([...new Set(rows.map(r=>r.study))].map(key=>{
      const study=catalogById[key];
      if(!study||study.private)return '';
      const history=rows.filter(r=>r.study===key).map(r=>({...r,research:'study-'+key,methodVersion:scoringVersion,sections:onlineSections(r.sections)}));
      return '<details><summary>'+escape(study.title)+'</summary>'+archivePicker(key,id,history)+[true,false].map(mine=>{
        const attempts=history.filter(r=>r.mine===mine);
        return '<h4>'+(mine?'Твои публикации':'Публикации друга')+'</h4>'+attempts.map(a=>'<p>'+escape(dateTimeLabel(a.date))+'</p>').join('')+
          (attempts.length>1&&changeReading(attempts[0],attempts.at(-1))||'<p>Недостаточно сопоставимых попыток.</p>');
      }).join('')+'</details>';
    }).join('')||'<p>Нужны взаимные разрешения на историю, сравнение и общие опубликованные диаграммы.</p>');
  }catch{host.textContent='История недоступна.';}
}

function sectionLinks(page){
  const sections=[['close-people','Мои близкие'],['compare','Сравнение'],['connections','Приглашения и доступ']];
  const personal=[['portrait','Портрет'],['my-research','Результаты'],['world','Мои изменения'],['insights','Графики']];
  const items=[sections,personal].find(group=>group.some(([key])=>page===key));
  return items?'<nav class="actions subpages" aria-label="В разделе">'+items.map(([id,label])=>id===page?'<strong aria-current="page">'+label+'</strong>':btn(label,'go:'+id,'bare')).join('')+'</nav>':'';
}
function historyFor(s){
  const now=currentAttempt(s);
  if(!now.methodVersion||s.private)return [];
  return [...collectionFor(savedRuns,[]).filter(r=>r.research===now.research&&r.methodVersion===now.methodVersion&&r.context===now.context),now]
    .filter(r=>Number.isFinite(Date.parse(r.date))).sort((a,b)=>Date.parse(a.date)-Date.parse(b.date));
}
function historyPanel(s,runs,print){
  const last=runs.length-1;
  const pick=(title,index)=>'<label class="field">'+title+'<select>'+runs.map((r,i)=>'<option value="'+i+'"'+(i===index?' selected':'')+'>'+escape(dateTimeLabel(r.date))+' · '+(i+1)+'</option>').join('')+'</select></label>';
  return '<section data-period="'+escape(s.id)+'">'+(print?'': '<div class="actions">'+pick('Раньше',last-1)+pick('Позже',last)+'</div>')+
    '<div data-change>'+periodText(runs[last-1],runs[last])+'</div></section>';
}
function periodText(a,b){
  const delta=changeReading(a,b);
  if(!delta)return '<p>Недостаточно сопоставимых ответов за эти даты.</p>';
  return '<p>'+escape(dateTimeLabel(a.date))+' → '+escape(dateTimeLabel(b.date))+'</p>'+delta;
}
document.addEventListener('change',e=>{
  const box=e.target.closest('[data-period]');
  if(!box||!profile||route!=='world')return;
  const s=catalogById[box.dataset.period];
  if(!s||s.private)return;
  const runs=historyFor(s);
  const [a,b]=Array.from(box.querySelectorAll('select'),sel=>Number(sel.value));
  box.querySelector('[data-change]').innerHTML=a<b&&runs[a]&&runs[b]?periodText(runs[a],runs[b]):'<p>Выбери более позднее прохождение во втором списке.</p>';
});

function accessLog(rows,people){
  const events={changed:'Изменены разрешения',closed:'Доступ закрыт',invite:'Получено приглашение',history:'История открыта','no-history':'История закрыта',stats:'Статистика открыта','no-stats':'Статистика закрыта'};
  if(!Array.isArray(rows))return '';
  return '<details><summary>История событий и разрешений</summary>'+
    (rows.length?'<ol>'+rows.slice(0,50).filter(r=>Object.hasOwn(events,r.kind)).map(r=>{
      const person=people.find(p=>p.friend_id===r.peer&&p.accepted);
      return '<li>'+escape(dateTimeLabel(r.happened))+' · '+events[r.kind]+' · '+escape(person?.display_name||'Контакт недоступен')+'</li>';
    }).join('')+'</ol>':'<p>Здесь появятся приглашения и изменения доступа.</p>')+'</details>';
}
// Never store the other person's scores. Rebuild only from a new mutual history projection.
function archivePicker(key,id,history){
  const picker=(mine,label)=>'<label class="field">'+label+'<select>'+history.filter(r=>r.mine===mine).map(r=>
    '<option value="'+escape(r.date)+'">'+escape(dateTimeLabel(r.date))+'</option>').join('')+'</select></label>';
  return '<div data-archive="'+escape(key)+'" data-peer="'+escape(id)+'"><h4>Архив сравнений</h4>'+
    picker(true,'Моя дата')+picker(false,'Дата близкого человека')+
    '<button type="button" class="btn" data-rebuild>Сравнить эти прохождения</button><div aria-live="polite"></div></div>';
}
document.addEventListener('change',e=>{
  const box=e.target.closest('[data-archive]');
  if(box)box.lastElementChild.replaceChildren();
});
document.addEventListener('click',async e=>{
  const button=e.target.closest('[data-rebuild]');
  if(!button||button.disabled)return;
  const box=button.closest('[data-archive]'),out=box.lastElementChild,actor=accountIdentity();
  const {peer,archive}=box.dataset;
  const dates=()=>Array.from(box.querySelectorAll('select'),s=>s.value);
  const selected=dates();
  const valid=()=>navigator.onLine&&box.isConnected&&accountIdentity()===actor&&closeAvailable()&&route==='compare'&&dates().every((v,i)=>v===selected[i]);
  if(!valid()||!catalogById[archive]||catalogById[archive].private)return;
  button.disabled=true;out.textContent='Проверяем доступ…';
  try{
    const rows=await cloudRpc('connection_history',{p_friend:peer});
    if(!valid())return;
    const [mine,other]=selected.map((date,i)=>{
      const matches=rows.filter(r=>r.study===archive&&r.date===date&&r.mine===(i===0));
      if(matches.length!==1)throw Error();
      return onlineSections(matches[0].sections);
    });
    const axes=groupAxes([collectPairScores(mine,other).filter(a=>a.study===archive)]);
    if(!axes.length)throw Error();
    const data={axes,names:['Мой результат',closePerson(peer).display_name]};
    out.innerHTML=socialReading(data)+comparisonRadar(data)+groupComparisonMarkup(data,false);
  }catch{if(valid())out.textContent='Нет доступа или сопоставимых результатов за эти даты.';}
  finally{button.disabled=false;}
});
