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
  let ownVersion;
  const pairs=packets.map((items,index)=>{
    const mine=items.find(item=>item.owner===actor&&item.study===studyId);
    const friend=items.find(item=>item.owner===ids[index]&&item.study===studyId);
    if(!mine||!friend||mine.show_joint!==true||friend.show_joint!==true||
       (ownVersion&&mine.version!==ownVersion))throw new Error('Одно из разрешений или версия результата изменились.');
    ownVersion=mine.version;
    return collectPairScores(onlineSections(mine.sections),onlineSections(friend.sections))
      .filter(axis=>axis.study===studyId);
  });
  return {names:['Мой результат',...ids.map(id=>closePerson(id).display_name)],axes:groupAxes(pairs)};
}
function groupValueSummary(values){
  if(values.length<2)return 'Покажи хотя бы двух участников для сравнения.';
  return new Set(values).size===1?'Значения выбранных участников совпали.':'Значения выбранных участников различаются.';
}
function refreshGroupValueSummary(section){
  section.querySelectorAll('figure[data-group-figure]').forEach(figure=>{
    const values=[...figure.querySelectorAll('[data-group-value]:not([hidden])')].map(row=>row.dataset.groupValue);
    figure.querySelector('[data-group-summary]').textContent=groupValueSummary(values);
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
    axes.map((axis,k)=>'<figure class="score-figure" data-group-figure="'+k+'"><figcaption><strong>'+escape(axis.label)+'</strong><p>'+
      '<span data-group-summary>'+groupValueSummary(axis.metrics.map(metric=>metric.stats.average))+'</span>'+
      ' Сопоставлены одинаковые пункты и контекст.</p></figcaption><ul class="score-bars">'+axis.metrics.map((metric,i)=>{
        const value=metric.stats.average;
        const width=((value-metric.min)/(metric.max-metric.min))*100;
        return '<li data-group-row="'+i+'" data-group-value="'+value+'"><span>'+escape(names[i])+'</span><strong>'+escape(scoreValue(metric))+'</strong>'+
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
