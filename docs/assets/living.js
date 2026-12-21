function livingHelp(){
  return '<header class="living-heading"><h1>Помощь и навигация</h1><p>Найди нужный раздел или пройди экскурсию ещё раз.</p></header>'+
    '<details class="panel"><summary>Вход, облако и личный пароль</summary><p>Открой Профиль → Вход и устройства. Выбери Google или, если регистрация по почте доступна, создай аккаунт и подтверди адрес по ссылке из письма. На общем компьютере не запоминай вход.</p><p>Вход подтверждает личность. Доступ к облаку проверяется отдельно. Для открытия зашифрованной копии нужен её пароль даже после восстановления входа. Пароль аккаунта его не заменяет. До очистки браузера проверь сохранение или скачай резервную копию.</p></details>'+
    '<details class="panel"><summary>Повторы и сравнение</summary><p>В разделе «Мой портрет» открой «Мои изменения». Выбери две даты одного исследования. Изменения могут зависеть от ситуации. В «Близких людях» настрой доступ под именем каждого человека. Уровень «Всё» включает исходные ответы обычных исследований. Уже скачанные файлы останутся у получателя.</p></details>'+
    '<details class="panel"><summary>Как доверить браузеру обычные результаты</summary><p>При входе отметь «Запомнить вход». Включи защищённое сохранение, открой «Профиль» и выбери «Доверять этому устройству». Делай это только на своём компьютере или телефоне. Для открытия нужен интернет и действующий сеанс. Пароль остаётся нужен на новом устройстве и для копии с данными 18+.</p><p>В профиле можно забыть устройство. Если оно потеряно, заверши его сеанс со своего второго устройства. Это не удалит уже скачанные файлы.</p></details>'+
    '<details class="panel"><summary>Архив и события</summary><p>В «Близких людях» оба участника разрешают историю и сравнение. Открой «Пространство для двоих», выбери общую тему и две даты. Архив использует только доступные сейчас публикации. В «Приглашениях и доступе» видны последние изменения твоих разрешений. Под групповым отчётом выбери «Сохранить ссылку в архиве». Для сохранения между сеансами включи защищённое хранение. Если состав публикаций изменился, создай новое сравнение.</p></details>'+
    '<div class="living-help-index">'+[
      ['Демонстрация','Посмотреть вымышленные профили и сравнение.','go:demo'],
      ['Интерактивная экскурсия','Десять шагов по интерфейсу.','signature-tour'],
      ['Руководство','Исследования, сохранение, отчёты и доступ.','living-library:start'],
      ['Что нового','Изменения в приложении.','living-library:updates'],
      ['Условия использования','Назначение исследований и правила обмена.','living-library:terms'],
      ['Частые вопросы','Поиск по ответам об аккаунте и данных.','living-library:faq'],
      ['Обратная связь и сотрудничество','Публичные обращения на GitHub.','signature-contact']
    ].map(([title,copy,action])=>'<section><h2>'+title+'</h2><p>'+copy+'</p>'+btn('Открыть '+title.toLocaleLowerCase('ru'),action,'bare','arrow')+'</section>').join('')+'</div>';
}
const livingRegions=[
  {id:'personality',title:'Личность',studies:['personality']},
  {id:'emotions',title:'Эмоции',studies:['emotion-awareness','jealousy']},
  {id:'relationships',title:'Отношения',studies:['conflict','unique']},
  {id:'experience',title:'Детство и опыт',studies:['childhood','echo']},
  {id:'values',title:'Ценности',studies:['values','approval']},
  {id:'self',title:'Самооценка',studies:['self','perfectionism']},
  {id:'stress',title:'Стресс',studies:['stress']},
  {id:'thinking',title:'Мышление',studies:['thinking']},
  {id:'needs',title:'Потребности',studies:['love','care']},
  {id:'boundaries',title:'Границы',studies:['boundaries']},
  {id:'trust',title:'Доверие',studies:['attachment']},
  {id:'resources',title:'Ресурсы',studies:['resources']},
  {id:'private',title:'Интимность',studies:['intimacy','intimate-history','evolution','desire','agreements']}
];

function livingMapEntry({result,insight}){
  const study=result.study;
  const metrics=insight.scored.filter(metric=>metric.stats&&metric.entries.length);
  const coverage=metrics.length?'<div class="map-key">Полнота ответов по шкалам</div>':'';
  const assessment=study.edition?'<p>'+escape(editionReport(study).findings[0]?.text||'Пока мало данных.')+'</p>':metrics.length?'<dl>'+metrics.map(metric=>
    '<div><dt>'+escape(scoreLabel(metric))+(metric.total?'<meter class="evidence" aria-label="Ответов по шкале" min="0" max="'+metric.total+'" value="'+metric.entries.length+'"></meter>':'')+'</dt><dd><strong>'+escape(scoreValue(metric))+'</strong><span>'+
    escape(scoreLevel(metric))+' · '+metric.entries.length+' из '+metric.total+' ответов</span>'+(metric.stats.count>=2?'<p>'+escape(scoreSentence(scoreReading(metric)))+'</p>':'')+'</dd></div>').join('')+'</dl>':
    (result.distributions.length?'<p>Есть ответы о предпочтениях. Открой разбор, чтобы посмотреть отдельные варианты.</p>':
    '<p>Исследование завершено. Для вывода по шкалам пока мало ответов.</p>');
  return '<section class="atlas-territory-study"><h5>'+escape(study.title)+'</h5>'+coverage+assessment+
    btn('Разбор исследования','atlas-jump:portrait-'+study.id,'bare','arrow')+'</section>';
}

function livingPortrait(studies){
  const indexed=new Map(studies.map(item=>[item.result.study.id,item]));
  const available=new Set(studies.map(item=>'study-'+item.result.study.id));
  const links=allResearchObservations(studies.some(item=>item.result.study.private)).filter(item=>
    item.researches.length>1&&item.researches.every(id=>available.has(id)));
  const regions=livingRegions.filter(r=>r.id!=="private"||r.studies.some(id=>indexed.has(id))).map(region=>({...region,entries:region.studies.map(id=>indexed.get(id)).filter(Boolean)}));
  const selected=regions.find(region=>region.entries.length)?.id;
  return '<section class="living-map atlas-territories" aria-labelledby="atlas-territories-title">'+
    '<header><h3 id="atlas-territories-title">Карта внутреннего мира</h3><p>Выбери область, чтобы увидеть результаты. Полоски показывают, сколько ответов собрано по каждой шкале.</p></header>'+
    '<div class="atlas-territories-layout"><div class="atlas-territories-field" role="group" aria-label="Области карты">'+
    regions.map(({id,title,entries})=>'<button type="button" class="atlas-territory" data-atlas-territory="'+id+
      '" aria-pressed="'+(id===selected)+'"'+(entries.length?' aria-controls="atlas-territory-'+id+'"':' disabled')+
      '><span>'+title+'</span><small>'+ (entries.length?'Исследований: '+entries.length:'Нет результата')+'</small></button>').join('')+
    '</div><div class="atlas-territories-inspector">'+regions.filter(region=>region.entries.length).map(({id,title,entries})=>
      '<section class="atlas-territory-panel" id="atlas-territory-'+id+'" aria-labelledby="atlas-territory-title-'+id+'"'+(id===selected?'':' hidden')+
      '><h4 id="atlas-territory-title-'+id+'">'+title+'</h4>'+entries.map(livingMapEntry).join('')+'</section>').join('')+
    '</div></div>'+
    (links.length?'<h4>Связи между исследованиями</h4>'+links.map(item=>'<details><summary>'+
      escape(item.researches.map(id=>indexed.get(id.slice(6)).result.study.title).join(' · '))+'</summary><p>'+escape(item.observation)+'</p><p>'+escape(item.step)+'</p></details>').join(''):'')+
    '</section>';
}
document.addEventListener('click', event=>{
  const button=event.target.closest('button[data-atlas-territory]');
  if(!button||button.disabled)return;
  const map=button.closest('.atlas-territories');
  const panelId=button.getAttribute('aria-controls');
  map.querySelectorAll('button[data-atlas-territory]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
  map.querySelectorAll('.atlas-territory-panel').forEach(panel=>{panel.hidden=panel.id!==panelId;});
});
async function livingFullscreen(){
  try{
    if(document.fullscreenElement){await document.exitFullscreen();return;}
    if(!document.fullscreenEnabled){say('Полноэкранный режим недоступен. Можно включить фокус-режим.');return;}
    await document.documentElement.requestFullscreen();
  }catch{say('Не удалось открыть полноэкранный режим.');}
}
document.addEventListener('fullscreenchange',()=>{
  const button=document.querySelector('[data-action="living-fullscreen"]');
  if(button)button.textContent=document.fullscreenElement?'Выйти из полноэкранного режима':'На весь экран';
});
