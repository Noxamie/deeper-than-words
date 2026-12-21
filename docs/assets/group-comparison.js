function groupAxes(pairs){
  if(!pairs.length)return [];
  const key=axis=>JSON.stringify([axis.study,axis.first.context,axis.first.id,axis.first.items]);
  const indexes=pairs.map(axes=>new Map(axes.map(axis=>[key(axis),axis])));
  return pairs[0].flatMap(axis=>{
    const matches=indexes.map(index=>index.get(key(axis)));
    if(matches.some(item=>!item||item.a!==axis.a||item.min!==axis.min||item.max!==axis.max))return [];
    return [{label:axis.label,first:axis.first,metrics:[axis.first,...matches.map(item=>item.second)]}];
  });
}
async function loadGroupComparison(studyId,ids,actor){
  if(!closeAvailable()||online.member?.user_id!==actor)throw new Error('Войди, чтобы проверить доступ.');
  if(!Object.hasOwn(catalogById,studyId)||catalogById[studyId].private||
    !ids.length||ids.length>7||new Set(ids).size!==ids.length||ids.some(id=>!closePerson(id)))
    throw new Error('Выбери обычное исследование и до семи близких людей.');
  const packets=await Promise.all(ids.map(friend=>cloudRpc('read_close_study',{p_friend:friend,p_study:studyId})));
  if(!closeAvailable()||online.member?.user_id!==actor||ids.some(id=>!closePerson(id)))
    throw new Error('Доступ изменился.');
  let ownVersion;const versions=[];
  const pairs=packets.map((items,index)=>{
    const mine=items.find(item=>item.owner===actor&&item.study===studyId);
    const friend=items.find(item=>item.owner===ids[index]&&item.study===studyId);
    if(!mine||!friend||mine.show_joint!==true||friend.show_joint!==true||
       (ownVersion&&mine.version!==ownVersion))throw new Error('Одно из разрешений или версия результата изменились.');
    ownVersion=mine.version;versions.push(friend.version);
    return collectPairScores(onlineSections(mine.sections),onlineSections(friend.sections))
      .filter(axis=>axis.study===studyId);
  });
  return {versions:[ownVersion,...versions],names:['Мой результат',...ids.map(id=>closePerson(id).display_name)],axes:groupAxes(pairs)};
}
function groupValueSummary(values,study){
  if(values.length<2)return 'Покажи хотя бы двух участников для сравнения.';
  const reading=study&&sharedInterpretation(study,values);
  if(reading)return reading;
  return new Set(values.map(value=>value.stats?.average??value)).size===1?'Значения выбранных участников совпали.':'Значения выбранных участников различаются.';
}
function refreshGroupValueSummary(section){
  section.querySelectorAll('figure[data-group-figure]').forEach(figure=>{
    const values=[...figure.querySelectorAll('[data-group-value]:not([hidden])')].map(row=>({
      id:figure.dataset.metric,type:figure.dataset.type,
      stats:{average:Number(row.dataset.groupValue),count:Number(row.dataset.count),level:row.dataset.level}
    }));
    figure.querySelector('[data-group-summary]').textContent=groupValueSummary(values,figure.dataset.study);
  });
}
function groupComparisonMarkup({names,axes},interactive=true){
  if(!axes.length)return '<p>Для выбранных участников пока нет общих шкал с сопоставимыми ответами и разрешениями.</p>';
  const buttons=(labels,attribute)=>labels.map((label,i)=>'<button type="button" class="btn bare" '+attribute+'="'+i+
    '" aria-pressed="true">'+escape(label)+'</button>').join('');
  const heatmap='<details class="group-heatmap"'+(interactive?'':' open')+'><summary>Тепловая карта</summary><div class="group-table"><table><caption>'+
    'Подписи показывают исходное значение каждой отдельной шкалы. Цвет отражает положение внутри её диапазона.</caption><thead><tr><th scope="col">Шкала</th>'+
    names.map((name,i)=>'<th scope="col" data-group-row="'+i+'">'+escape(name)+'</th>').join('')+'</tr></thead><tbody>'+
    axes.map((axis,k)=>'<tr data-group-figure="'+k+'"><th scope="row">'+escape(axis.label)+'</th>'+
      axis.metrics.map((metric,i)=>{
        const strength=5+Math.round(24*(metric.stats.average-metric.min)/(metric.max-metric.min));
        return '<td data-group-row="'+i+'" style="--heat-strength:'+strength+'%">'+escape(scoreValue(metric))+'</td>';
      }).join('')+'</tr>').join('')+'</tbody></table></div></details>';
  return '<div class="group-results">'+(interactive?
    '<details><summary>Показатели и участники</summary><div class="actions" aria-label="Отображаемые показатели">'+
    buttons(axes.map(axis=>axis.label),'data-group-axis')+'</div><div class="actions" aria-label="Отображаемые участники">'+
    buttons(names,'data-group-person')+'</div></details>':'')+
    axes.map((axis,k)=>'<figure class="score-figure" data-study="'+escape(axis.first.study)+'" data-type="'+escape(axis.first.type)+'" data-metric="'+escape(axis.first.id)+'" data-group-figure="'+k+'"><figcaption><strong>'+escape(axis.label)+'</strong><p>'+
      '<span data-group-summary>'+escape(groupValueSummary(axis.metrics,axis.first.study))+'</span>'+
      ' Сопоставлены одинаковые пункты и контекст.</p></figcaption><ul class="score-bars">'+axis.metrics.map((metric,i)=>{
        const value=metric.stats.average;
        const width=((value-metric.min)/(metric.max-metric.min))*100;
        return '<li data-group-row="'+i+'" data-level="'+metric.stats.level+'" data-count="'+metric.stats.count+'" data-group-value="'+value+'"><span>'+escape(names[i])+'</span><strong>'+escape(scoreValue(metric))+'</strong>'+
          '<span class="research-track" aria-hidden="true"><i style="width:'+width+'%;background:'+chartTone(i)+'"></i></span></li>';
      }).join('')+'</ul>'+(interactive?btn('Увеличить диаграмму','chart-zoom','bare chart-zoom'):'')+'</figure>').join('')+heatmap+'</div>';
}
function openGroupComparison(){
  if(!closeAvailable())return;
  const actor=online.member.user_id;
  const friends=online.friends.filter(friend=>friend.accepted);
  const studyIds=[...new Set(closeNetwork.feed.filter(row=>row.owner!==actor).map(row=>row.study))]
    .filter(id=>Object.hasOwn(catalogById,id)&&!catalogById[id].private);
  if(!friends.length||!studyIds.length){say('Сначала откройте друг другу результаты обычного исследования.');return;}
  let preview=null;
  openModal('Сравнить результаты','<p>Сравнение видно только тебе. Для каждого близкого проверяются взаимное разрешение и одинаковые показатели. Исходные ответы сюда не входят.</p>'+
    '<label class="field">Исследование<select name="study">'+studyIds.map(id=>'<option value="'+id+'">'+escape(catalogById[id].title)+'</option>').join('')+'</select></label>'+
    '<fieldset><legend>Близкие люди</legend>'+friends.map(friend=>'<label class="option"><input type="checkbox" name="participant" value="'+
      escape(friend.friend_id)+'">'+escape(friend.display_name)+'</label>').join('')+'</fieldset>'+
    '<p role="alert"></p><div class="actions"><button type="submit" class="btn primary" value="preview">Сравнить</button>'+
    '<button type="submit" class="btn" value="pdf">Сохранить PDF</button>'+btn('Закрыть','close','bare')+
    '</div><div data-group-output aria-live="polite"></div>',async(fields,submitter)=>{
      const output=dialog.querySelector('[data-group-output]');
      const selection=preview?{
        signature:preview.signature,
        axes:[...output.querySelectorAll('[data-group-axis][aria-pressed=false]')].map(button=>Number(button.dataset.groupAxis)),
        people:[...output.querySelectorAll('[data-group-person][aria-pressed=false]')].map(button=>Number(button.dataset.groupPerson))
      }:null;
      preview=null;
      output.replaceChildren();
      const studyId=fields.get('study');
      const participants=fields.getAll('participant');
      const data=await loadGroupComparison(studyId,participants,actor);
      if(!output.isConnected||!dialog.open)return;
      const current=new FormData(output.closest('form'));
      if(studyId!==current.get('study')||JSON.stringify(participants)!==JSON.stringify(current.getAll('participant')))return;
      const signature=JSON.stringify(data);
      if(submitter?.value==='pdf'&&data.axes.length){
        const matched=selection?.signature===signature;
        const names=data.names.filter((_,index)=>!matched||!selection.people.includes(index));
        const axes=data.axes.filter((_,index)=>!matched||!selection.axes.includes(index)).map(axis=>({
          ...axis,metrics:axis.metrics.filter((_,index)=>!matched||!selection.people.includes(index))
        }));
        if(names.length<2||!axes.length)throw new Error('Для PDF оставь минимум двух участников и один показатель.');
        dialog.close();
        researchPrint('Сравнение · '+catalogById[studyId].title,[],groupComparisonMarkup({names,axes},false));
      }else {
        output.innerHTML=groupComparisonMarkup(data);
        preview={studyId,participants,signature};
      }
    });
  const form=dialog.querySelector('form');
  const output=form.querySelector('[data-group-output]');
  const invalidate=()=>{preview=null;output.replaceChildren();};
  form.addEventListener('change',event=>{
    if(event.target.matches('select,input'))invalidate();
  });
  const revalidate=async()=>{
    if(!preview||!dialog.open||!output.isConnected||document.hidden)return;
    const previous=preview;
    let valid=false;
    try {
      const current=await loadGroupComparison(previous.studyId,previous.participants,actor);
      valid=JSON.stringify(current)===previous.signature;
    } catch { /* On failure do not keep displaying an unverified comparison. */ }
    if(!valid&&preview===previous&&output.isConnected){
      invalidate();
      output.textContent='Доступ или результаты изменились. Сравни ещё раз.';
    }
  };
  const timer=setInterval(revalidate,12000);
  document.addEventListener('visibilitychange',invalidate);
  dialog.addEventListener('close',()=>{clearInterval(timer);document.removeEventListener('visibilitychange',invalidate);},{once:true});
}

// Only validated, mutually shared metrics reach this function.
function sharedInterpretation(study,metrics){
  if(metrics.length<2||metrics.some(m=>m.stats.count<2||m.type==='tasks'))return '';
  const first=metrics[0];
  const levels=new Set(metrics.map(m=>m.stats.level));
  const spec=scoringSpecs[study]?.find(row=>row[0]===first.id);
  if(!spec)return '';
  const low=scoreSentence(spec[3]),high=scoreSentence(spec[4]);
  const prompt=narrativeProfiles[study][0]===first.id?sharedPrompts[study]:'';
  let reading='';
  if(levels.has('high')&&levels.has('low')){
    reading='У вас различается опыт в этой области. У одних это выглядит так — '+low+' Другая часть группы описывает свой опыт иначе. '+high;
    if(metrics.length===2)reading='Твои ответы. '+(first.stats.level==='high'?high:low)+' Ответы близкого человека. '+(first.stats.level==='high'?low:high);
  }else if(levels.size===1&&levels.has('high'))reading='Вас объединяет похожий опыт. '+high;
  else if(levels.size===1&&levels.has('low'))reading='У вас есть общее наблюдение. '+low;
  else if(levels.has('mixed'))reading='У кого-то из вас ответы сильно меняются от ситуации к ситуации. Среднее может скрывать разницу между тем, что даётся легко и что требует усилий.';
  else if(levels.size>1)reading='У части участников нет одного преобладающего ответа. У других заметнее следующая особенность. '+(levels.has('high')?high:low);
  else reading='Ни у кого из вас здесь не преобладает крайняя оценка. Пока трудно судить, совпадают ли ваши предпочтения в конкретной ситуации.';
  return [reading,prompt].filter(Boolean).join(' ');
}
const sharedPrompts={
 childhood:'Когда вы вспоминаете детство, одному может хотеться отклика, другому — возможности просто закончить рассказ. Как дать понять, что сейчас нужно?',
 self:'После ошибки важна разница между оценкой поступка и отношением к человеку. Какие слова помогают вам её услышать?',
 attachment:'Что для каждого означает обещание вернуться к разговору — достаточно намерения или нужен конкретный срок?',
 stress:'По каким признакам вы замечаете, что другому нужна передышка, если он ещё ничего не сказал?',
 care:'Вам может быть по-разному удобно просить и принимать помощь. В какой момент предложение воспринимается как участие, а в какой — как давление?',
 conflict:'Один может счесть паузу уходом от темы, другой — способом сохранить разговор. Как обозначить, когда вы продолжите?',
 love:'Какой знак внимания каждый из вас легко замечает, а какой может пропустить?',
 boundaries:'Можно ли у вас отказаться от предложения и при этом показать, что отношения важны?',
 resources:'Когда силы на исходе, кому помогает совместное дело, а кому нужно время в тишине?',
 jealousy:'Одна и та же задержка ответа может иметь разный эмоциональный вес. Какая договорённость даст ясность и сохранит каждому личное пространство?',
 echo:'Как сообщить о сильной реакции, сохранив подробности воспоминания личными?',
 unique:'Если встречу приходится отменить, что важнее сохранить — привычный формат, время вместе или сам знак внимания?',
 personality:'Кому легче включиться в общую беседу сразу, а кому помогает сначала поговорить с кем-то одним?',
 thinking:'Какие новые сведения каждый из вас сочтёт достаточными, чтобы вернуться к уже принятому решению?',
 perfectionism:'Где проходит ваша граница между полезной правкой и лишней проверкой общей работы?',
 'emotion-awareness':'В какой момент удобно обсудить переживание — сразу при первых признаках или чуть позже?',
 values:'Что каждый хотел бы сохранить, если два общих плана претендуют на одно время?',
 approval:'Как предложить совет так, чтобы у другого осталось право решить иначе?'
};
