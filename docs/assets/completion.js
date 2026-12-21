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
function celebrate(id,calm=false,final=false){
  const target=document.querySelector(route==='catalog'?'#atlas-result':'#main');
  if(!target||getDisk('atlas-completion')==='off')return;
  dismissScene();
  const list=calm?quietGreetings:greetings;
  const message=final?'Все главы общего маршрута пройдены. Поздравляю!':list[Math.floor(Math.random()*list.length)];
  const node=document.createElement('section');
  node.className='finish-scene';
  node.dataset.mood=final?'final':calm?'quiet':'joy';
  node.setAttribute('aria-label','Завершение исследования');
  node.innerHTML=`
    <svg class="finish-cat" viewBox="0 0 128 110" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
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
    </svg>
    <div><p role="status">${message}</p><button type="button" class="btn primary" data-read>К результату</button></div>
    <button type="button" class="scene-close" aria-label="Пропустить поздравление">×</button>`;
  node.querySelector('[data-read]').onclick=()=>dismissScene(true,true);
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
