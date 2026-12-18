let prestigeFocus=false;
const prestigeFavoriteCache=new Map();
function prestigeFavoriteKey(){
  return 'atlas-study-favorites:'+ (accountIdentity()??profile?.id??'guest');
}
function prestigeFavoriteSet(){
  const key=prestigeFavoriteKey();
  if(!prestigeFavoriteCache.has(key)){
    let entries=[];
    try{
      const saved=JSON.parse(localStorage.getItem(key)??'[]');
      if(Array.isArray(saved))entries=saved.filter(id=>typeof id==='string');
    }catch{}
    prestigeFavoriteCache.set(key,new Set(entries));
  }
  return prestigeFavoriteCache.get(key);
}
function prestigeTools(){
  const choices=[['Понять эмоции','emotion-awareness'],['Разобраться в отношениях','attachment'],
    ['Справляться с нагрузкой','stress'],['Уточнить приоритеты','values']];
  return '<details class="panel prestige-picker"><summary>Помочь выбрать первое исследование</summary><p>Что сейчас хочется лучше понять?</p><div class="actions">'+
    choices.map(([label,id])=>btn(label,'catalog-open:'+id,'bare')).join('')+
    '</div>'+btn('Пример психологического портрета','prestige-sample','bare')+'</details>';
}
function prestigeFavoriteButton(study){
  if(study.private)return '';
  const selected=prestigeFavoriteSet().has(study.id);
  return btn(selected?'В избранном':'В избранное','prestige-favorite:'+study.id,'bare')
    .replace('class="btn','aria-pressed="'+selected+'" class="btn');
}
function prestigeSample(){
  const studies=[
    ['Эмоциональные реакции и стресс','В двух ситуациях помогало сократить план до ближайшего шага. При неопределённом сроке тревога оставалась заметной.'],
    ['Ценности и жизненные ориентиры','Когда варианты были одинаково удобны, участник чаще выбирал время с близкими. В выборе работы главным оказался интерес к задаче.'],
    ['Конфликты и коммуникация','В споре участник выбирал паузу с оговорённым временем возвращения. При обсуждении общего расписания удобнее было предложить два варианта.']
  ];
  openModal('Пример психологического портрета','<p>Вымышленные ответы трёх завершённых исследований. Открой карточку, чтобы увидеть наблюдения.</p>'+
    studies.map(([label,note])=>'<details><summary>'+escape(label)+'</summary><p>'+escape(note)+'</p></details>').join('')+
    '<div class="actions">'+btn('Закрыть','close','bare')+'</div>',async()=>{});
}
function prestigePairChart(axes){
  const pos=(axis,value)=>(value-axis.min)/(axis.max-axis.min)*100;
  return '<figure class="score-figure prestige-pair"><figcaption><strong>Разница внутри сопоставимых шкал</strong>'+
    '<p>Круг обозначает твой ответ, ромб — ответ близкого человека. Точные значения приведены в таблице.</p></figcaption>'+
    '<table><thead><tr><th scope="col">Шкала</th><th scope="col">Ты</th><th scope="col">Близкий</th></tr></thead><tbody>'+
    axes.map(axis=>{
      const a=pos(axis,axis.a),b=pos(axis,axis.b);
      return '<tr><th scope="row">'+escape(axis.label)+'<span class="prestige-pair-track" aria-hidden="true" style="--first:'+a+'%;--second:'+b+'%;--start:'+Math.min(a,b)+'%;--span:'+Math.abs(a-b)+'%"><i></i><b></b><em></em></span></th><td>'+
        escape(scoreValue(axis.first))+'</td><td>'+escape(scoreValue(axis.second))+'</td></tr>';
    }).join('')+'</tbody></table>'+btn('Увеличить диаграмму','chart-zoom','bare chart-zoom')+'</figure>';
}
function prestigePortraitTimeline(studies){
  const chronology=studies.flatMap(study=>{
    const entry=catalogEntry(study);
    return Number.isFinite(Date.parse(entry.date))?[{study,date:entry.date}]:[];
  }).sort((a,b)=>Date.parse(b.date)-Date.parse(a.date));
  if(!chronology.length)return '';
  return '<section class="panel prestige-chronology"><h3>Хронология завершений</h3><ol>'+chronology.map(({study,date})=>
    '<li><time datetime="'+escape(date)+'">'+escape(dateTimeLabel(date))+'</time>'+
    btn(study.title,'atlas-jump:portrait-'+study.id,'bare')+'</li>').join('')+'</ol></section>';
}
