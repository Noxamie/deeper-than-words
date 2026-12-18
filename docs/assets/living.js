function livingHelp(){
  return '<header class="living-heading"><h1>Помощь и навигация</h1><p>Найди нужный раздел или пройди экскурсию ещё раз.</p></header>'+
    '<div class="living-help-index">'+[
      ['Интерактивная экскурсия','Десять шагов по интерфейсу.','signature-tour'],
      ['Руководство','Исследования, сохранение, отчёты и доступ.','living-library:start'],
      ['Частые вопросы','Поиск по ответам об аккаунте и данных.','living-library:faq'],
      ['Обратная связь и сотрудничество','Письмо разработчику.','signature-contact']
    ].map(([title,copy,action])=>'<section><h2>'+title+'</h2><p>'+copy+'</p>'+btn('Открыть '+title.toLocaleLowerCase('ru'),action,'bare','arrow')+'</section>').join('')+'</div>';
}
const livingRegions=[
  ['Внутренние опоры',['childhood','self','resources','perfectionism','personality']],
  ['Эмоции и опыт',['stress','emotion-awareness','echo','jealousy']],
  ['Связь с другими',['attachment','care','conflict','love','unique','intimacy','intimate-history']],
  ['Выбор и самостоятельность',['boundaries','thinking','values','approval']]
];
function livingPortrait(studies){
  const indexed=new Map(studies.map(item=>[item.result.study.id,item]));
  const available=new Set(studies.map(item=>'study-'+item.result.study.id));
  const links=allResearchObservations(studies.some(item=>item.result.study.private)).filter(item=>
    item.researches.length>1&&item.researches.every(id=>available.has(id)));
  return '<section class="living-map"><header><h3>Карта внутреннего мира</h3><p>Открой область, чтобы увидеть показатели и перейти к исследованию.</p></header>'+
    livingRegions.map(([title,ids])=>{
      const entries=ids.map(id=>indexed.get(id)).filter(Boolean);
      return entries.length?'<details><summary>'+title+' <span>'+entries.length+'</span></summary><div>'+entries.map(({result,insight})=>
        '<section><h4>'+escape(result.study.title)+'</h4>'+
        (insight.scored.length?'<ul>'+insight.scored.map(metric=>'<li>'+escape(scoreLabel(metric))+' <strong>'+escape(scoreValue(metric))+'</strong> <small>'+escape(scoreLevel(metric))+'</small></li>').join('')+'</ul>':'<p>Пока мало ответов для шкал.</p>')+
        btn('Разбор исследования','atlas-jump:portrait-'+result.study.id,'bare','arrow')+'</section>').join('')+'</div></details>':'';
    }).join('')+
    (links.length?'<h4>Связи между исследованиями</h4>'+links.map(item=>'<details><summary>'+
      escape(item.researches.map(id=>indexed.get(id.slice(6)).result.study.title).join(' · '))+'</summary><p>'+escape(item.observation)+'</p><p>'+escape(item.step)+'</p></details>').join(''):'')+
    '</section>';
}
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
