// A transient scene belongs to the completed attempt, never to a stored report.
const greetings=[
 'У тебя получилось!','Мур! Исследование завершено.','Ещё один шаг к пониманию себя!',
 'Готово! Можно заглянуть в свой атлас.','Спасибо за время, которое ты уделяешь себе.',
 'Последний вопрос позади. До встречи на страницах атласа!',
 'Новая глава твоего атласа готова.','Поздравляю с завершением исследования!',
 'Ты молодец!','Вот и финиш. Теперь можно перейти к результату.',
 'Спасибо за это маленькое путешествие!','В твоём атласе появилась новая страница.',
 'Ура, маршрут пройден!','Готово! Приятного чтения.',
 'Спасибо, что заглядываешь в свой внутренний мир.','За этим поворотом — твой отчёт.'
];
const quietGreetings=[
 'Спасибо за время для себя.','На сегодня можно остановиться.',
 'Отчёт готов. Открой его, когда захочется.','Можно сделать паузу перед чтением.',
 'Спасибо за внимание к этой теме.','Ты можешь вернуться к результату позже.'
];
let activeScene=null;
function dismissScene(jump=false,fade=false){
  const scene=activeScene;
  if(!scene)return;
  clearTimeout(scene.timer);
  activeScene=null;
  const {node,target}=scene;
  if(jump||node.contains(document.activeElement)){
    target.focus({preventScroll:true});
    target.scrollIntoView({block:'start'});
  }
  node.inert=true;
  if(fade&&motionEnabled()){
    node.classList.add('leaving');
    setTimeout(()=>node.remove(),280);
  }else node.remove();
}
function celebrate(id,calm=false,final=false,preview=null){
  const pref=preview||cleanCompanion(profile?.companion);
  if(!preview&&(pref.frequency==='off'||pref.frequency==='route'&&!final))return;
  const ids=Object.keys(companions);
  const kind=pref.kind==='random'?ids[Math.floor(Math.random()*ids.length)]:pref.kind;
  const target=document.querySelector(route==='catalog'?'#atlas-result':'#main');
  if(!target||!preview&&getDisk('atlas-completion')==='off')return;
  dismissScene();
  const repeated=!preview&&profile&&collectionFor(savedRuns,[]).some(run=>run.research==='study-'+id);
  const list=calm?quietGreetings:repeated?['Ещё одно прохождение завершено.','Можно сравнить этот отчёт с прошлым.']:
    profile?.catalog?.progress?.[id]?.mode==='deep'?['Углублённое исследование завершено!','Спасибо за время, посвящённое этой теме.']:greetings;
  const message=final?'Все главы общего маршрута пройдены. Поздравляю!':list[Math.floor(Math.random()*list.length)];
  const node=document.createElement('section');
  node.className='finish-scene';
  node.dataset.mood=final?'final':calm?'quiet':'joy';
  node.setAttribute('aria-label','Завершение исследования');
  node.innerHTML=`
    ${animalArt(kind)}
    <div>${pref.name?'<small>'+escape(pref.name)+'</small>':''}<p role="status">${preview?'Привет!':message}</p><button type="button" class="btn primary" data-read>${preview?"Закрыть":"К результату"}</button></div>
    <button type="button" class="scene-close" aria-label="Пропустить поздравление">×</button>`;
  node.querySelector('[data-read]').onclick=()=>dismissScene(!preview,true);
  node.querySelector('.scene-close').onclick=()=>dismissScene(false,true);
  document.body.append(node);
  function expire(){
    if(activeScene?.node!==node)return;
    if(node.matches(':focus-within,:hover'))activeScene.timer=setTimeout(expire,750);
    else dismissScene(false,true);
  }
  activeScene={node,target,id,owner:profile,page:route,timer:setTimeout(expire,6500)};
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&activeScene)dismissScene(false,true)});
window.addEventListener('pagehide',()=>dismissScene());

function originalCat(){return `<svg class="finish-cat" viewBox="0 0 128 110" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
      <ellipse cx="62" cy="99" rx="38" ry="4" fill="currentColor" stroke="none" opacity=".12"/>
      <g class="kitten">
        <path class="tail" d="M81 91 Q112 96 110 67 C108 52 96 56 99 65" stroke-width="8"/>
        <path class="coat" d="M37 68Q22 101 47 97H77Q99 101 82 66"/>
        <path class="coat ear" d="M34 57L29 25Q29 19 34 22L54 37"/>
        <path class="coat ear" d="M84 56L89 24Q89 19 84 22L65 37"/>
        <path class="coat" d="M36 40Q58 27 82 40Q96 51 86 69Q79 80 59 79Q27 80 29 57Q29 47 36 40Z"/>
        <path d="M34 29L38 36M84 29L80 36" stroke="var(--accent)"/>
        <g class="eyes" fill="currentColor" stroke="none">
          <ellipse cx="45" cy="55" rx="4" ry="5.8"/><ellipse cx="73" cy="55" rx="4" ry="5.8"/>
          <circle cx="46" cy="53" r="1.6" fill="var(--card)"/><circle cx="74" cy="53" r="1.6" fill="var(--card)"/>
        </g>
        <path d="M56 61h6l-3 3z" fill="currentColor"/>
        <path d="M52 65q3 5 7 0 4 5 7 0M36 62l-14-2m14 7-13 3m59-8 14-2m-14 7 13 3" stroke-width="1.7"/>
        <path d="M59 38v5m-6-4 1 4m11-4-1 4M66 91q0-9 12-4" stroke="var(--accent)"/>
        <g class="paw"><path class="coat" d="M44 94Q33 99 21 84C11 69 29 63 34 77L45 82"/><circle cx="26" cy="80" r="3" fill="var(--accent)" stroke="none"/></g>
        <path class="spark" d="M59 24C47 17 47 7 54 9q3 0 5 4 3-7 8-3 6 5-8 14Z" fill="var(--accent)" stroke="none"/>
      </g>
      <path class="rays" d="M14 35l-7-5m13-9-5-7m88 23 10-7m-17-10 5-9m10 36h10M7 48h9" stroke="var(--accent)"/>
    </svg>`;}
const companions={cat:'Котик',fox:'Лисёнок',rabbit:'Кролик',owl:'Сова',bear:'Медвежонок',panda:'Панда'};
function cleanCompanion(value){
  return {kind:value?.kind==='random'||Object.hasOwn(companions,value?.kind)?value.kind:'cat',
    name:typeof value?.name==='string'?value.name.trim().slice(0,30):'',frequency:['always','route','off'].includes(value?.frequency)?value.frequency:'always'};
}
function animalArt(kind){
  if(kind==='cat')return originalCat();
  const owl=kind==='owl',fox=kind==='fox',rabbit=kind==='rabbit',panda=kind==='panda';
  const ears=fox?'M27 50Q10 1 32 19L52 37':rabbit?'M38 43C-1 0 42 -14 50 39':
    owl?'M29 49L20 21L57 36':'M30 50C4 27 39 5 49 36';
  const coat=fox?'#d88045':owl?'#9c8298':panda?'#f8f6ef':rabbit?'#e1cfc2':'#bc896d';
  const face=fox?'M22 49Q57 11 96 49L89 66L59 83L29 67Z':
    owl?'M22 55Q22 25 59 35Q95 25 96 55Q93 84 59 81Q24 84 22 55Z':
    'M24 58Q23 31 59 31Q94 31 94 58Q95 82 59 81Q22 82 24 58Z';
  return `<svg class="finish-cat animal-${kind}" viewBox="0 0 128 110" aria-hidden="true" fill="${coat}" stroke="#342933" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
    <ellipse cx="62" cy="99" rx="39" ry="4" fill="currentColor" opacity=".14" stroke="none"/>
    <g class="kitten">
    ${fox?'<path class="tail" d="M75 89Q88 83 93 66Q98 48 118 46Q100 56 113 69Q118 95 75 94Z"/><path d="M94 65Q101 48 118 46L107 62L109 68L100 61Z" fill="#fff4dd"/>':rabbit?'<circle class="tail" cx="91" cy="82" r="13" fill="#fff"/>':''}
    <ellipse cx="59" cy="79" rx="31" ry="21"/><ellipse cx="59" cy="84" rx="19" ry="15" fill="#fff3db"/>
    <g fill="${panda?'#342933':coat}"><path class="ear" d="${ears}"/><g transform="translate(118 0) scale(-1 1)"><path class="ear" d="${ears}"/></g></g>
    <path d="${face}"/>
    ${[42,76].map((x,i)=>`<ellipse cx="${x}" cy="54" rx="${owl?16:12}" ry="${owl?17:13}" transform="rotate(${i?22:-22} ${x} 54)" stroke="none" fill="${panda?'#392f38':owl||fox?'#fff4dd':coat}"/>`).join('')}
    <g class="eyes" fill="#271f2b" stroke="none">${[42,76].map(x=>`<circle cx="${x}" cy="54" r="${owl?10:6}"/><circle cx="${x+2}" cy="51" r="2" fill="white"/>`).join('')}</g>
    ${owl?'<path d="M53 62L59 70L65 62Z" fill="#ffb958"/>':'<ellipse cx="59" cy="67" rx="14" ry="10" stroke="none" fill="#ffeddc"/><path fill="#342933" d="M55 63Q59 61 63 63L59 67Z"/><path fill="none" d="M53 69q3 4 6 0q3 4 6 0"/>'}
    <g class="paw">${owl?'<path d="M34 79Q8 80 4 50Q28 52 41 86Z"/>':'<path d="M44 94Q28 101 17 81Q13 63 30 71L44 83"/><circle cx="26" cy="80" r="4" stroke="none" fill="#f3b3a5"/>'}</g>
    <ellipse cx="78" cy="90" rx="10" ry="7"/><path class="spark" fill="var(--accent)" stroke="none" d="M107 13L110 23L120 26L110 29L107 39L104 29L94 26L104 23Z"/>
    </g></svg>`;
}
function companionSettings(){
  if(!profile)return '<p>Открой личные данные, чтобы выбрать спутника.</p>';
  const pref=cleanCompanion(profile.companion);
  return '<form id="companion-choice"><div class="companion-grid">'+Object.entries({...companions,random:'Случайный'}).map(([id,title])=>
    '<label><input type="radio" name="animal" value="'+id+'" '+(pref.kind===id?'checked':'')+'>'+(id==='random'?'<span>?</span>':animalArt(id))+title+'</label>').join('')+
    '</div><label class="field">Имя спутника (по желанию)<input name="nickname" maxlength="30" autocomplete="off" value="'+escape(pref.name)+'"></label>'+
    '<label class="field">Когда показывать<select name="frequency">'+[['always','После каждого исследования'],['route','Только в конце общего маршрута'],['off','Никогда']].map(([key,title])=>'<option value="'+key+'" '+(pref.frequency===key?'selected':'')+'>'+title+'</option>').join('')+
    '</select></label><div class="actions"><button type="button" class="btn" data-rehearse>Посмотреть</button><button type="submit" class="btn primary">Применить</button></div></form>';
}
function companionFields(form){
  const data=new FormData(form);
  return cleanCompanion({kind:data.get('animal'),name:data.get('nickname'),frequency:data.get('frequency')});
}
document.addEventListener('submit',e=>{
  if(e.target.id!=='companion-choice')return;
  e.preventDefault();e.stopImmediatePropagation();
  if(!profile)return;
  profile.companion=companionFields(e.target);
  persist();say('Выбор применён.');
},true);
document.addEventListener('click',e=>{
  if(e.target.closest('[data-rehearse]'))celebrate('preview',false,false,companionFields(e.target.closest('form')));
});
