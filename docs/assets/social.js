// The answer projection is removed by set_profile_access on downgrade.
const journalRow='INNER ATLAS · Индивидуальное заключение';
function publicRows(packet){
  return packet.show_answers===true?(packet.answers||[]).filter(row=>row[0]!==journalRow):[];
}
function sharedJournal(packet){
  if(packet.show_answers!==true)return '';
  return (packet.answers||[]).filter(row=>row[0]===journalRow).map(row=>'<p>'+escape(row[1])+'</p>').join('');
}
function friendPortrait(entries,person){
  return entries.length?btn('Читать общий портрет','portrait-shared:'+person.friend_id):'';
}
async function showFriendPortrait(id){
  const actor=accountIdentity();
  if(!actor||!closeAvailable()||!closePerson(id))return;
  const valid=()=>route==='close-people'&&closeNetwork.friend===id&&actor===accountIdentity()&&closeAvailable();
  try{
    const studies=closeIncoming(id).map(row=>catalogById[row.study]).filter(ordinaryShareSupported);
    const ready=[];
    const parts=await Promise.all(studies.map(async study=>{
      const packet=(await cloudRpc('read_close_study',{p_friend:id,p_study:study.id})).find(p=>p.owner===id&&p.study===study.id);
      if(!packet)return '';
      const sections=onlineSections(packet.sections);
      const metrics=sections.filter(s=>s.kind==='score-metric').map(s=>validScoreMetric(s.score)).filter(m=>m?.study===study.id&&m.stats.count>=2);
      if(metrics.length)ready.push({result:{study,metrics}});
      const short=sections.filter(s=>['profile-headline','profile-summary'].includes(s.kind)).map(s=>'<p>'+escape(scoreSentence(s.note))+'</p>').join('');
      return '<h3>'+escape(study.title)+'</h3>'+(sharedJournal(packet)||short);
    }));
    if(!valid()||document.hidden||dialog.open)return;
    openModal('Портрет · '+closePerson(id).display_name,'<p>Только открытые тебе исследования. В каждом разделе действует своё разрешение.</p>'+
      profileSynthesis(ready,true)+(parts.join('')||'Доступных результатов больше нет.')+btn('Закрыть','close'),()=>dialog.close());
    const view=dialog.firstElementChild;
    const clear=()=>{if(view.isConnected){dialog.close();dialog.replaceChildren();}};
    document.addEventListener('visibilitychange',clear,{once:true});
    const timer=setTimeout(clear,60000);
    dialog.addEventListener('close',()=>{clearTimeout(timer);document.removeEventListener('visibilitychange',clear);},{once:true});
  }catch{say('Не удалось проверить разрешения. Обнови страницу.');}
}
const accessLabels=['Ничего','Кратко','Всё'];
function serverLevel(grant){
  const modes=Object.values(grant.materials);
  if(!modes.length)return 0;
  if(!catalogStudies.filter(ordinaryShareSupported).every(s=>grant.materials[s.id]))return -1;
  return modes.every(m=>m==='charts')?1:modes.every(m=>m==='answers')?2:-1;
}
function privacyControl(friend){
  if(!closeAvailable())return '';
  const id=friend.friend_id,g=closeNetwork.grants[id];
  if(!g?.materials)return '<p>Разрешения пока не подтверждены.</p>';
  const level=serverLevel(g);
  return '<fieldset style="min-width:0;margin-block:1em"><legend>Мои результаты · '+(accessLabels[level]??'Выборочно')+'</legend>'+
    (level<0||!online.config.socialProjection?'':'<input type="range" min="0" max="2" step="1" value="'+level+'" aria-label="Доступ для '+escape(friend.display_name)+'" aria-valuetext="'+accessLabels[level]+'" data-privacy="'+id+'" style="width:100%">')+
    '<div style="display:flex;justify-content:space-between;flex-wrap:wrap">'+accessLabels.map((t,i)=>'<button class="btn bare" type="button" '+(i===1&&!online.config.socialProjection?'disabled ':'')+'data-permission="'+id+'" value="'+i+'" aria-pressed="'+(level===i)+'">'+t+'</button>').join('')+'</div>'+
    (online.config.socialProjection?'':'<p>Краткий обмен ожидает обновления сервера.</p>')+
    (level?'<small>Новые результаты — '+(g.publish_new?'да':'нет')+'. Повторные — '+(g.publish_updates?'да':'нет')+'.</small>':'')+'</fieldset>';
}
async function setSocialLevel(id,level){
  const actor=accountIdentity(),person=closePerson(id),g=closeNetwork.grants[id];
  const owner=level?profile?.id:g?.profile_key||profile?.id;
  const valid=()=>actor&&actor===accountIdentity()&&closeAvailable()&&closePerson(id)&&route==='close-people';
  if(!valid()||!g?.materials||![0,1,2].includes(level))return;
  if(level===1&&!online.config.socialProjection){say('Краткий обмен будет доступен после обновления сервера.');return;}
  if(!level&&!Object.keys(g.materials).length)return;
  if(!profileUuid.test(owner)||level&&(!profile||g.profile_key&&g.profile_key!==owner)){
    say('Сначала открой свой профиль и проверь выборочные разрешения.');return;
  }
  const studies=catalogStudies.filter(ordinaryShareSupported);
  const materials=level?Object.fromEntries(studies.map(s=>[s.id,level===2?'answers':'charts'])):{};
  const previous=serverLevel(g);
  const reduce=!level||previous===2&&level===1;
  const save=async fields=>{
    if(level===2&&!fields?.has('explicit-answers'))throw Error('Подтверди передачу ответов.');
    if(!valid()||level&&profile?.id!==owner)throw Error('Профиль изменился.');
    const flag=(name,key)=>!!level&&(reduce?g[key]===true:fields.has(name));
    const updated=await cloudRpc('set_profile_access_v2',{p_friend:id,p_profile:owner,p_revision:g.revision,p_materials:materials,
      p_new:flag('new','publish_new'),p_updates:flag('updates','publish_updates'),p_joint:flag('joint','show_joint')});
    if(!valid())return;
    if(serverLevel(updated)!==level)throw Error('Проверь разрешения ещё раз.');
    closeNetwork.grants[id]=updated;
    if(!reduce)dialog.close();
    render();
    let errors=0;
    if(!reduce)for(const study of studies){
      if(!valid()||profile?.id!==owner)break;
      try{
        const entry=profile.catalog?.progress?.[study.id];
        const snapshot=entry&&closeSnapshot(study,entry);
        if(snapshot&&!(await closePublish(snapshot,id,level===2)).includes(id))errors++;
      }catch{errors++;}
    }
    if(!valid())return;
    if(!reduce&&profile?.id===owner)persist();
    say(errors?'Доступ изменён. Не удалось опубликовать исследований: '+errors+'.':'Сервер подтвердил доступ · '+accessLabels[level]);
    refreshCloseNetwork(false);
  };
  if(reduce){
    try{await save();}catch{say('Сервер не подтвердил изменение. Проверь доступ ещё раз.');if(valid())refreshCloseNetwork();}
    return;
  }
  const titles=studies.filter(s=>profile.catalog?.progress?.[s.id]?.completed&&!profile.catalog.progress[s.id].updated);
  openModal(person.display_name+' · '+accessLabels[level],'<p>'+(level===2?
    'Полные заключения, диаграммы, портрет и исходные ответы, включая личные ситуации.':
    'Краткие выводы, основные диаграммы и портрет без ответов и подробных ситуаций.')+
    ' Материалы 18+ исключены. Уже скачанные копии останутся у друга.</p><h3>Готовые исследования</h3><ul>'+
    titles.map(s=>'<li>'+escape(s.title)+'<details data-preview-study="'+s.id+'" data-level="'+level+'"><summary>Предпросмотр</summary></details></li>').join('')+
    '</ul><p>Разрешение заменит индивидуальные настройки всех обычных исследований, включая ранее опубликованные копии.</p>'+
    (level===2?'<label class="option"><input type="checkbox" required name="explicit-answers"> Разрешаю передать этому человеку мои исходные ответы по обычным исследованиям</label>':'')+
    '<label class="option"><input type="checkbox" name="new"> Открывать будущие исследования</label>'+
    '<label class="option"><input type="checkbox" name="updates"> Обновлять при повторном прохождении</label>'+
    '<label class="option"><input type="checkbox" name="joint"> Разрешить совместный анализ при взаимном согласии</label>'+modalActions('Подтвердить доступ'),save);
}
function previewSocial(study,level){
  const snap=closeSnapshot(study,{...catalogEntry(study)});
  if(!snap)return {sections:[],answers:[]};
  return {sections:snap.p_sections.filter(s=>level===2||s.kind!=='profile-life'),show_answers:level===2,answers:level===2?snap.p_answers:[]};
}
document.addEventListener('click',e=>{
  const button=e.target.closest('[data-permission]');
  if(button)setSocialLevel(button.dataset.permission,Number(button.value));
});
document.addEventListener('change',e=>{
  const id=e.target.dataset.privacy;
  if(!id)return;
  const level=Number(e.target.value);
  e.target.value=e.target.defaultValue;
  setSocialLevel(id,level);
});

async function refreshComparisonFriends(){
  const actor=accountIdentity();
  if(!actor||!closeAvailable())return;
  try{
    const friends=await cloudRpc('list_friends');
    if(route!=='compare'||actor!==accountIdentity()||!closeAvailable())return;
    if(JSON.stringify(friends)!==JSON.stringify(online.friends)){online.friends=friends;render();}
  }catch{if(route==='compare')say('Не удалось обновить список. Перед сравнением проверим доступ заново.');}
}
function comparisonPage(){
  const intro=heading('Сравнение с друзьями','Доступно только тебе. Сравниваются общие шкалы при взаимном согласии. Ответы и материалы 18+ сюда не входят.');
  if(!closeAvailable())return intro+btn(online.session?'Проверить доступ':'Войти в аккаунт','go:account');
  const friends=online.friends.filter(f=>f.accepted);
  if(!friends.length)return intro+btn('Добавить близкого по коду','go:account');
  return intro+'<form id="social-compare" class="panel"><label class="field">Что сравнить<select name="study"><option value="all">Общий психологический портрет</option>'+
    catalogStudies.filter(ordinaryShareSupported).map(s=>'<option value="'+s.id+'">'+escape(s.title)+'</option>').join('')+
    '</select></label><fieldset><legend>Выбери от одного до семи друзей</legend>'+
    friends.map(f=>'<label class="option"><input type="checkbox" name="person" value="'+escape(f.friend_id)+'">'+escape(f.display_name)+'</label>').join('')+
    '</fieldset><p role="alert"></p><div class="actions"><button type="submit" class="btn primary">Сравнить</button>'+
    '<button type="submit" value="pdf" class="btn">Скачать PDF</button><button type="submit" value="png" class="btn">Диаграммы PNG</button></div></form>'+
    '<div id="social-report" aria-live="polite"></div><div id="joint-archive">'+archiveList()+'</div>';
}
const socialContexts={
 personality:['свобода выбирать темп знакомства','включаться в разговор сразу или сначала присмотреться','принять молчание за отсутствие интереса','дать каждому время освоиться и предложить разговор один на один'],
 jealousy:['ясность в отношениях','обсуждать тревогу без обвинений','принять просьбу о близости за требование отказаться от своих планов','обозначить удобное время связи, сохранив право на личное пространство'],
 attachment:['предсказуемость контакта','договариваться о возвращении к разговору','услышать отказ в просьбе о паузе','назвать время следующего разговора'],
 stress:['возможность восстановиться','говорить о перегрузке до ссоры','спутать усталость с равнодушием','предложить передышку или помощь с конкретным делом'],
 boundaries:['право выбирать дистанцию','отказывать и принимать отказ','принять границу за отвержение','уточнить, в каком формате обоим удобно встретиться'],
 conflict:['возможность быть услышанным','обозначать паузу в споре','счесть паузу окончанием разговора','сначала пересказать услышанное своими словами'],
 love:['ощущение близости','называть важные знаки внимания','не заметить заботу в непривычной форме','обменяться примерами того, что особенно дорого'],
 care:['забота с уважением к выбору','спрашивать перед тем, как помогать','перепутать желание выговориться с просьбой о совете','сначала предложить выбор между беседой и помощью'],
 unique:['чувство особого места в жизни другого','объяснять, чем дорого общее время','увидеть в смене планов утрату интереса','сохранить важную для вас часть общего ритуала'],
 childhood:['безопасность при разговоре о прошлом','выбирать глубину рассказа','принять расспросы за давление','оставить рассказчику выбор деталей'],
 echo:['бережность к воспоминаниям','сообщать о переживании без подробностей','связать сильную реакцию только с текущим событием','дать другому возможность остановить разговор'],
 self:['уважение к себе после ошибки','отделять оценку поступка от оценки человека','услышать осуждение в совете','признать усилие, прежде чем разбирать ошибку'],
 approval:['принятие при несогласии','различать совет и ожидание','принять чужое мнение за обязательное условие','подчеркнуть право решить иначе'],
 perfectionism:['право остановиться на достаточном результате','обсуждать критерии готовности','принять дополнительную проверку за недоверие','заранее согласовать момент окончания работы'],
 resources:['возможность восстановить силы','обозначать предел нагрузки','предложить активность тому, кому нужна тишина','спросить, какой отдых сейчас подходит'],
 thinking:['время для обдумывания','обсуждать основания решения','спутать уточнения с недоверием','договориться, какие сведения нужны для выбора'],
 'emotion-awareness':['время на понимание своих чувств','говорить о первых признаках переживания','ожидать точного ответа слишком рано','разрешить вернуться к теме позже'],
 values:['уважение к личным приоритетам','объяснять смысл своего выбора','принять разные приоритеты за отсутствие общей цели','назвать то, что каждому важно сохранить']
};
function socialReading({axes,names}){
  const valid=axes.filter(a=>a.metrics.every(m=>m.stats.count>=2&&m.type!=='tasks'));
  const common=[],different=[],uncertain=[];
  const join=list=>new Intl.ListFormat('ru').format(list);
  const label=i=>i===0?'ты':names[i];
  for(const a of valid){
    const groups=new Map();
    a.metrics.forEach((m,i)=>{
      const level=m.stats.level;
      if(!groups.has(level))groups.set(level,[]);
      groups.get(level).push(label(i));
    });
    if(groups.size===1){
      if(groups.has('low')||groups.has('high'))common.push(scoreSentence(scoreReading(a.first)));
      else uncertain.push(a.label);
    }else{
      const lines=[...groups].map(([level,people])=>{
        const m=a.metrics.find(m=>m.stats.level===level);
        const description=level==='mixed'?'реакция меняется в зависимости от обстоятельств':level==='middle'?'нет явно выраженного предпочтения':scoreReading(m);
        if(a.first.id==='novel'&&names.length===2&&groups.has('high')&&groups.has('low'))return level==='high'?(people[0]==='ты'?'Ты охотнее пробуешь незнакомые занятия.':'Для тебя новизна сама по себе менее привлекательна.'):'У вас могут различаться представления о том, что сделает выходной интересным.';
        return description.charAt(0).toUpperCase()+description.slice(1).replace(/[.]$/,'')+' ('+join(people)+').';
      });
      different.push(lines.join(' '));
    }
  }
  const part=(title,body)=>'<h3>'+title+'</h3><p>'+escape(body)+'</p>';
  const stories=[];
  const trait=id=>valid.find(a=>a.first.study==='personality'&&a.first.id===id);
  const united=(id,level)=>trait(id)?.metrics.every(m=>m.stats.level===level);
  const novelty=trait('novel');
  if(novelty?.metrics.some(m=>m.stats.level==='high')&&novelty.metrics.some(m=>m.stats.level==='low')){
    const who=level=>join(names.flatMap((_,i)=>novelty.metrics[i].stats.level===level?[label(i)]:[]));
    const pair=names.length===2;
    const invitation=pair?(novelty.first.stats.level==='high'?
      'Тебя может увлечь уже сама возможность попробовать что-то новое. У другого человека в вашей паре любопытство к незнакомым занятиям выражено слабее.':
      'Твоего собеседника может увлечь уже сама возможность попробовать что-то новое. Тебе же одной новизны может быть мало.'):
      'Для части группы сама новизна привлекательна ('+who('high')+'). У других интерес к незнакомым занятиям выражен слабее ('+who('low')+').';
    stories.push('Представьте, что на выходных можно попробовать незнакомое занятие или вернуться в любимое место. '+invitation+' Сдержанная реакция на идею ещё не говорит о нежелании провести время вместе.');
    if(united('consider','high'))stories.push((pair?'При этом вам обоим':'При этом всем вам')+' важно услышать другую сторону. Это даёт возможность разделить два вопроса — хочется ли вам побыть вместе и насколько сейчас хочется экспериментировать.');
    if(united('negative','high'))stories.push('С неожиданной сменой уже согласованного плана у вас больше сходства. Даже тот, кто с интересом берётся за новое, может долго переживать из-за сорванной договорённости. Выбирать перемены и приспосабливаться к ним в последний момент — разные задачи.');
  }
  const main='<h2>Общий сравнительный портрет</h2><p>'+escape('В сравнении участвуете '+join(names.map((_,i)=>label(i)))+'. '+
    (common.length&&different.length?'В ваших ответах есть и сходство, и различия.':
      common.length?'В нескольких ответах прослеживается сходство. Оно касается только тех ситуаций, о которых вы рассказали.':
      different.length?'Заметнее всего различия в том, как вы действуете в похожих обстоятельствах.':'Пока мало оснований говорить об устойчивом сходстве или различиях.'))+'</p>';
  if(!valid.length)return main+'<p>Для содержательного вывода нужны несколько ответов по одной шкале у каждого. Ниже доступны только сопоставимые показатели.</p>';
  const ids=[...new Set(valid.map(a=>a.first.study))].sort((a,b)=>Number(!valid.some(x=>x.first.study===a&&new Set(x.metrics.map(m=>m.stats.level)).size>1))-Number(!valid.some(x=>x.first.study===b&&new Set(x.metrics.map(m=>m.stats.level)).size>1)));
  const [need,talk,risk,help]=socialContexts[ids[0]];
  const noveltyContrast=stories.length>0;
  if(!noveltyContrast){
    const focus=valid.find(a=>new Set(a.metrics.map(m=>m.stats.level)).size>1)??valid[0];
    const focusLevels=new Set(focus.metrics.map(m=>m.stats.level));
    const text=sharedInterpretation(focus.first.study,focus.metrics).replace(sharedPrompts[focus.first.study],'').trim();
    if(text)stories.push('В теме «'+focus.label+'» особенно заметно следующее. '+text);
    stories.push(focusLevels.has('mixed')?'Для части из вас многое зависит от обстоятельств. Внешне похожие ситуации могут требовать разного отклика даже у одного и того же человека.':focusLevels.size>1?
      'В такой ситуации у каждого из вас может быть своё представление о том, что само собой разумеется. Привычный для одного знак участия другой может понять иначе.':
      'Похожий способ реагировать может помогать вам замечать состояние друг друга. При этом у каждого остаётся своё представление о том, какой отклик был бы уместен.');
  }
  for(const study of ids.filter(key=>key!==(noveltyContrast?'personality':ids[0])).slice(0,3)){
    const group=valid.filter(a=>a.first.study===study);
    const contrast=group.find(a=>new Set(a.metrics.map(m=>m.stats.level)).size>1);
    const same=group.find(a=>a.metrics.every(m=>m.stats.level===a.first.stats.level)&&['low','high'].includes(a.first.stats.level));
    const axis=contrast||same;
    if(!axis)continue;
    const context=socialContexts[study];
    const reading=sharedInterpretation(study,axis.metrics)?.replace(sharedPrompts[study],'').trim();
    if(reading&&context)stories.push('«'+axis.label+'». '+reading+' '+(contrast?'Здесь легко '+context[2]+'.':'В этой ситуации общей опорой может быть '+context[0]+'.'));
  }
  const directions=[
    ['Общее направление',valid.filter(a=>a.metrics.every(m=>m.stats.level===a.first.stats.level)&&['high','low'].includes(a.first.stats.level))],
    ['Разные отклики',valid.filter(a=>new Set(a.metrics.map(m=>m.stats.level)).size>1)],
    ['Нет общей выраженной тенденции',valid.filter(a=>a.metrics.every(m=>m.stats.level===a.first.stats.level)&&['middle','mixed'].includes(a.first.stats.level))]
  ];
  const overview='<div class="shared-index">'+directions.filter(([,items])=>items.length).map(([title,items])=>
    '<section><h3>'+title+'</h3><ul>'+items.map(a=>'<li>'+escape(a.label)+'</li>').join('')+'</ul></section>').join('')+'</div>';
  return main+overview+stories.map(t=>'<p>'+escape(t)+'</p>').join('')+part('Что объединяет участников',common.join(' ')||'Пока нет общей выраженной тенденции у всех участников.')+
    part('В чём вы различаетесь',(different.join(' ')||'Явных различий в общем направлении ответов не видно.')+
      (uncertain.length?' В темах «'+uncertain.join('», «')+'» близкие оценки могут скрывать разные ситуации.':''))+
    part('Эмоциональные потребности',noveltyContrast?'При выборе общего дела одному может быть особенно дорог интерес к неизвестному, а другому — возможность заранее представить, как пройдёт день. Стоит уточнить, так ли это для вас.':'В теме «'+catalogById[ids[0]].title+'» у каждого может быть своя опора. Один из возможных ориентиров — '+need+'. Что это значит для каждого из вас, лучше уточнить в разговоре.')+
    part('Особенности общения',noveltyContrast?'Предлагая идею, можно сразу сказать, что в ней привлекает, и оставить собеседнику время подумать.':'В разговоре о ваших различиях попробуйте '+talk+'.')+
    part('Возможные недопонимания',noveltyContrast?'Одному уточняющие вопросы помогают заинтересоваться, а другому те же вопросы могут показаться критикой.':'Если опираться только на свой опыт, легко '+risk+'.')+
    part('Как поддержать друг друга',noveltyContrast?'Можно оставить привычное место встречи и вместе выбрать одну новую деталь.':'Можно '+help+'.')+
    part('Вопросы для совместного обсуждения',noveltyContrast?'Что в общем плане хочется знать заранее? А что было бы приятно оставить сюрпризом?':ids.slice(0,3).map(id=>sharedPrompts[id]).join(' '));
}
function comparisonPng({axes,names}){
  const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
  canvas.width=1280;canvas.height=120+axes.length*(62+names.length*42);
  ctx.fillStyle='#181B22';ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle='#E5EAF1';ctx.font='34px Georgia';ctx.fillText('INNER ATLAS   /   Сравнение',44,60);
  let y=112;
  for(const axis of axes){
    ctx.fillStyle='#E5EAF1';ctx.font='bold 24px system-ui';ctx.fillText(axis.label,44,y,1170);y+=40;
    axis.metrics.forEach((m,i)=>{
      ctx.fillStyle='#A5B6CE';ctx.font='22px system-ui';ctx.fillText(names[i],44,y,320);
      ctx.fillRect(385,y-16,670*(m.stats.average-m.min)/(m.max-m.min),14);
      ctx.fillText(scoreValue(m),1080,y,166);y+=42;
    });y+=22;
  }
  const a=document.createElement('a');a.download='inner-atlas.png';a.href=canvas.toDataURL();a.click();
}
let socialRequest=0;
function clearComparison(){
  socialRequest++;
  document.getElementById('social-report')?.replaceChildren();
  document.querySelector('#print-report [data-social]')?.closest('article')?.remove();
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)clearComparison();});
document.addEventListener('change',e=>{if(e.target.form?.id==='social-compare')clearComparison();});
document.addEventListener('submit',async e=>{
  const form=e.target;
  if(form.id!=='social-compare')return;
  e.preventDefault();
  clearComparison();
  const saved=form.reopen;delete form.reopen;
  const request=socialRequest,actor=accountIdentity(),fields=new FormData(form),ids=fields.getAll('person'),study=fields.get('study');
  const valid=()=>request===socialRequest&&form.isConnected&&actor&&actor===accountIdentity()&&closeAvailable();
  const output=document.getElementById('social-report'),message=form.querySelector('[role=alert]');
  message.textContent='Проверяем взаимные разрешения…';
  try{
    if(!ids.length||ids.length>7)throw Error('Выбери от одного до семи друзей.');
    const feed=await cloudRpc('close_profile_feed');
    if(!valid())return;
    const studies=catalogStudies.filter(s=>ordinaryShareSupported(s)&&(study===s.id||study==='all')&&ids.every(id=>feed.some(r=>r.friend===id&&r.owner===id&&r.study===s.id)));
    const axes=[],versions=[];
    let names;
    for(const s of studies){
      if(!valid())return;
      try{
        const data=await loadGroupComparison(s.id,ids,actor);
        names=data.names;
        if(data.axes.length)versions.push([s.id,...data.versions]);
        axes.push(...data.axes);
      }catch(error){if(study!=='all')throw error;}
    }
    if(!valid())return;
    if(saved&&JSON.stringify(saved.versions)!==JSON.stringify(versions))throw Error('Состав публикаций изменился. Можно построить новое сравнение.');
    if(!axes.length)throw Error('Нет общих показателей. Проверьте согласие на совместные отчёты, версии и открытые диаграммы.');
    message.textContent=study==='all'?'В портрет вошли только общие темы с взаимным доступом — '+new Set(axes.map(a=>a.first.study)).size+'.':'';
    const data={axes,names};
    const map=names.length===2&&study==='all'?'<details class="panel"><summary>Общая карта исследований</summary>'+
      versions.map(([id])=>'<h3>'+escape(catalogById[id].title)+'</h3><p>'+
        escape(axes.filter(a=>a.first.study===id).map(a=>a.label).join(' · '))+'</p>').join('')+'</details>':'';
    const body='<div data-social class="score-report">'+map+'<section class="panel">'+socialReading(data)+'</section>'+
      comparisonRadar(data)+groupComparisonMarkup(data,false)+names.map((name,i)=>'<details class="panel"'+(e.submitter?.value==='pdf'?' open':'')+'><summary>'+escape(name)+'</summary><div class="score-rings">'+
        axes.map(a=>scoreRing(a.metrics[i])).join('')+'</div></details>').join('')+'</div>';
    output.innerHTML=body;
    if(!saved&&profile&&profile.accountOwner===actor&&cleanComparisons([{ids,study,versions,date:new Date().toISOString()}]).length){
      const pin=document.createElement('button');pin.className='btn';pin.textContent='Сохранить ссылку в архиве';
      pin.onclick=()=>{
        if(!valid()||profile?.accountOwner!==actor)return;
        const entry={ids,study,versions,date:new Date().toISOString()};
        profile.comparisonArchive=[entry,...cleanComparisons(profile.comparisonArchive)];
        persist();pin.remove();document.querySelector('#joint-archive').innerHTML=archiveList();
      };
      output.prepend(pin);
    }
    if(e.submitter?.value==='pdf')researchPrint('Сравнение с друзьями',[],body,true);
    if(e.submitter?.value==='png')comparisonPng(data);
    const check=async()=>{
      if(!valid())return;
      try{
        const topics=[...new Set(axes.map(a=>a.first.study))];
        for(const id of topics){
          if(!valid())return;
          const fresh=await loadGroupComparison(id,ids,actor);
          if(JSON.stringify(fresh.axes)!==JSON.stringify(axes.filter(a=>a.first.study===id)))throw Error();
        }
        if(valid())setTimeout(check,30000);
      }catch{if(valid()){clearComparison();message.textContent='Доступ или результаты изменились. Повтори сравнение.';}}
    };
    setTimeout(check,30000);
  }catch(error){if(valid())message.textContent=error.message;}
});

document.addEventListener('toggle',event=>{
  const details=event.target;
  const study=catalogById[details.dataset?.previewStudy];
  if(!details.open||!study||study.private||!profile||!details.closest('#dialog')||details.children.length>1)return;
  const packet=previewSocial(study,Number(details.dataset.level));
  details.insertAdjacentHTML('beforeend',closePublishedReport(study,packet)+(packet.show_answers?jealousyRenderRows(publicRows(packet)):''));
},true);

// Only references to publications are retained in the owner's encrypted profile.
function cleanComparisons(input){
  if(!Array.isArray(input))return [];
  const uuid=id=>typeof id==='string'&&profileUuid.test(id);
  const ordinary=id=>typeof id==='string'&&Object.hasOwn(catalogById,id)&&!catalogById[id].private;
  return input.filter(row=>row&&Array.isArray(row.ids)&&row.ids.length>0&&row.ids.length<=7&&
    row.ids.every(uuid)&&new Set(row.ids).size===row.ids.length&&(row.study==='all'||ordinary(row.study))&&
    typeof row.date==='string'&&Number.isFinite(Date.parse(row.date))&&Array.isArray(row.versions)&&
    row.versions.length&&row.versions.every(v=>Array.isArray(v)&&v.length===2+row.ids.length&&ordinary(v[0])&&v.slice(1).every(uuid)))
    .map(({ids,study,versions,date})=>({ids,study,versions,date}));
}
function archiveList(){
  if(!profile?.accountOwner||profile.accountOwner!==accountIdentity())return '';
  const rows=cleanComparisons(profile.comparisonArchive);
  if(!rows.length)return '';
  return '<h2>Архив сравнений</h2><p>Здесь хранятся ссылки без чужих ответов. Чтобы открыть отчёт, нужны те же публикации и действующие разрешения.</p>'+
    rows.map((row,i)=>'<div class="actions"><button type="button" class="btn" data-reopen="'+i+'">'+escape(row.study==='all'?'Общий портрет':catalogById[row.study].title)+' · '+escape(dateTimeLabel(row.date))+' · Участников: '+(row.ids.length+1)+'</button><button type="button" class="btn bare" data-unpin="'+i+'">Убрать ссылку</button></div>').join('');
}
document.addEventListener('click',e=>{
  const button=e.target.closest('#joint-archive button');
  if(!button||route!=='compare'||!closeAvailable()||!profile||profile.accountOwner!==accountIdentity())return;
  const rows=cleanComparisons(profile.comparisonArchive);
  if(button.hasAttribute('data-unpin')){
    rows.splice(Number(button.dataset.unpin),1);profile.comparisonArchive=rows;persist();
    document.querySelector('#joint-archive').innerHTML=archiveList();return;
  }
  clearComparison();
  const entry=rows[Number(button.dataset.reopen)];
  const form=document.querySelector('#social-compare');
  const people=[...form.querySelectorAll('input[name=person]')];
  if(!entry||!entry.ids.every(id=>people.some(el=>el.value===id))){say('Кто-то из участников недоступен.');return;}
  form.elements.study.value=entry.study;
  for(const person of people)person.checked=entry.ids.includes(person.value);
  const order=people.filter(p=>p.checked).map(p=>p.value);
  form.reopen={versions:entry.versions.map(v=>[v[0],v[1],...order.map(id=>v[2+entry.ids.indexOf(id)])])};
  form.requestSubmit();
  form.scrollIntoView();
});
