const motionSystem = matchMedia('(prefers-reduced-motion: reduce)');
let motionViewKey, motionObserver, motionFrame;
const motionEnabled = () => !motionSystem.matches && document.documentElement.dataset.motion !== 'off';
function motionSetting(){
  try {document.documentElement.dataset.motion=localStorage.getItem('atlas-motion')==='off'?'off':'on';}
  catch {document.documentElement.dataset.motion='on';}
}
motionSetting();
function motionSettings(){
  return '<label class="option motion-choice"><input type="checkbox" id="atlas-motion"'+
    (document.documentElement.dataset.motion==='off'?'':' checked')+'> Анимации интерфейса</label>';
}
function motionEnter(elements, offset=0){
  if(!motionEnabled())return;
  elements.forEach((element,index)=>{
    const illustrated=element.matches('.atlas-art,.atlas-report-art,.library-hero img,.score-figure');
    const frames=illustrated?
      [{opacity:.34,clipPath:'inset(5% 0 5% 9% round 20px)'},{opacity:1,clipPath:'inset(0 0 0 0 round 0px)'}]:
      [{opacity:.62,transform:'translateX(-11px)'},{opacity:1,transform:'translateX(0)'}];
    element.animate(frames,{duration:illustrated?600:390,delay:Math.min(140,offset+index*38),
      fill:'backwards',easing:'cubic-bezier(.16,.88,.25,1)'});
  });
}
function motionAfterRender(key){
  motionObserver?.disconnect();
  const view=document.querySelector('#main .view');
  if(!view)return;
  const changed=motionViewKey!==key;
  motionViewKey=key;
  if(changed&&motionEnabled()){
    const progress=view.querySelector('#catalog-question .progress>div')??view.querySelector('.progress>div');
    if(progress)progress.animate([{transform:'scaleX(.82)'},{transform:'scaleX(1)'}],
      {duration:260,easing:'ease-out'});
  }
  if(changed&&view.dataset.view!=='home'){
    const hero=view.querySelector('.atlas-hero,.atlas-report,.library-hero,.oauth-layout');
    const question=view.querySelector('#catalog-question');
    if(question){
      // Match the preceding release byte for byte in the question transition.
      if(motionEnabled())question.animate(
        [{opacity:.12,transform:'translateY(10px)'},{opacity:1,transform:'translateY(0)'}],
        {duration:330,delay:0,fill:'backwards',easing:'cubic-bezier(.2,.7,.25,1)'});
    }else if(hero?.classList.contains('immersive-hero')){
      motionEnter([...hero.querySelector('.hero-copy').children]);
      motionEnter([hero.querySelector('.atlas-art')],72);
    }else motionEnter(hero?[...hero.children]:[...view.children].slice(0,2));
  }
  motionObserver=new IntersectionObserver(entries=>{
    for(const entry of entries){
      const element=entry.target;
      if(element.classList.contains('atlas-art')){
        element.toggleAttribute('data-in-view',entry.isIntersecting);
      }else if(entry.isIntersecting){
        if(changed)motionEnter([element]);
        if(changed&&motionEnabled()){
          for(const arc of element.querySelectorAll('circle[pathLength="100"][stroke-dasharray]')){
            const end=arc.getAttribute('stroke-dasharray').replace(/\s+/g,' ');
            arc.animate([{strokeDasharray:'0 100'},{strokeDasharray:end}],{duration:480,easing:'ease-out'});
          }
          for(const bar of element.querySelectorAll('.score-column i')){
            bar.animate([{transform:'scaleY(.04)'},{transform:'scaleY(1)'}],{duration:420,easing:'ease-out'});
          }
        }
        motionObserver.unobserve(element);
      }
    }
  },{threshold:.12});
  for(const element of view.querySelectorAll('.atlas-art,.atlas-tile,.score-figure,.score-ring,.library-entry')){
    motionObserver.observe(element);
  }
  for(const chart of view.querySelectorAll('figure.score-figure,figure.score-ring')){
    chart.tabIndex=0;
  }
  updateReadingLine();
}
function updateReadingLine(){
  const line=document.querySelector('.motion-reading-line');
  if(!line)return;
  const content=document.querySelector('.motion-article');
  const bounds=content?.getBoundingClientRect();
  if(bounds)line.style.transform='scaleX('+Math.min(1,Math.max(0,(innerHeight*.65-bounds.top)/Math.max(1,bounds.height)))+')';
}
window.addEventListener('scroll',()=>{
  if(motionFrame)return;
  motionFrame=requestAnimationFrame(()=>{motionFrame=null;updateReadingLine();});
},{passive:true});
let atlasPointerFrame=0;
document.addEventListener('pointermove',event=>{
  const art=event.target.closest('.immersive-hero')?.querySelector('.atlas-art');
  if(!art||event.pointerType!=='mouse'||!motionEnabled()||!art.hasAttribute('data-in-view'))return;
  cancelAnimationFrame(atlasPointerFrame);
  atlasPointerFrame=requestAnimationFrame(()=>{
    const bounds=art.getBoundingClientRect();
    art.style.setProperty('--orbit-x',((event.clientX-bounds.left)/bounds.width-.5)*34+'px');
    art.style.setProperty('--orbit-y',((event.clientY-bounds.top)/bounds.height-.5)*23+'px');
  });
});
document.addEventListener('pointerout',event=>{
  const hero=event.target.closest('.immersive-hero');
  if(hero&&!hero.contains(event.relatedTarget)){
    cancelAnimationFrame(atlasPointerFrame);
    const art=hero.querySelector('.atlas-art');
    art.style.removeProperty('--orbit-x');art.style.removeProperty('--orbit-y');
  }
});
document.addEventListener('visibilitychange',()=>{
  document.documentElement.toggleAttribute('data-tab-hidden',document.hidden);
});
document.addEventListener('change',event=>{
  if(event.target.id==='catalog-region')motionFilterCatalog();
  if(event.target.id!=='atlas-motion')return;
  const value=event.target.checked?'on':'off';
  try{localStorage.setItem('atlas-motion',value);}catch{}
  document.documentElement.dataset.motion=value;
  if(value==='off')document.querySelector('#main')?.getAnimations({subtree:true}).forEach(animation=>animation.cancel());
});
function motionCatalogFilters(){
  return '<div class="motion-filters" aria-label="Фильтры каталога">'+
    [['all','Все'],['favorite','Избранные'],['done','Завершённые'],['started','В процессе'],['unfinished','Не завершённые'],['adult','18+']].map(([value,label])=>
      '<button class="btn bare" type="button" data-filter="'+value+'" aria-pressed="'+(value==='all')+'">'+label+'</button>').join('')+'</div>';
}
function motionFilterCatalog(){
  const filter=document.querySelector('[data-filter][aria-pressed=true]')?.dataset.filter??'all';
  const query=document.querySelector('#search-catalog')?.value.trim().toLocaleLowerCase('ru')??'';
  const region=document.querySelector('#catalog-region')?.value??'';
  const cards=[...document.querySelectorAll('#research-catalog .module')];
  for(const card of cards){
    const match=filter==='all'||filter==='favorite'&&card.dataset.favorite==='true'||filter==='done'&&card.hasAttribute('data-completed')||
      filter==='started'&&card.dataset.started==='true'||filter==='adult'&&card.dataset.adult==='true'||filter==='unfinished'&&!card.hasAttribute('data-completed');
    card.hidden=!match||Boolean(region&&card.dataset.region!==region)||!card.textContent.toLocaleLowerCase('ru').includes(query);
  }
  const status=document.querySelector('#catalog-count');
  if(status)status.textContent=filter!=='all'||query||region?'Найдено: '+cards.filter(card=>!card.hidden).length:'';
}
document.addEventListener('click',event=>{
  const filter=event.target.closest('[data-filter]');
  if(filter){
    for(const button of filter.parentElement.querySelectorAll('[data-filter]'))button.setAttribute('aria-pressed',String(button===filter));
    motionFilterCatalog();
  }
  const slice=event.target.closest('[data-chart-slice]');
  if(slice){
    const chart=slice.closest('.score-donut');
    const wasSelected=slice.getAttribute('aria-pressed')==='true';
    for(const button of chart.querySelectorAll('[data-chart-slice]'))button.setAttribute('aria-pressed',String(!wasSelected&&button===slice));
    [...chart.querySelectorAll('circle[data-share]')].forEach((arc,index)=>{
      arc.classList.toggle('motion-muted',!wasSelected&&index!==Number(slice.dataset.chartSlice));
    });
  }
  const toggle=event.target.closest('[data-pair-series]');
  if(toggle){
    const view=toggle.closest('.view');
    view.dataset.pairFocus=toggle.dataset.pairSeries;
    for(const button of toggle.parentElement.querySelectorAll('[data-pair-series]'))button.setAttribute('aria-pressed',String(button===toggle));
  }
});
function motionPairIntro(){
  return '<header class="motion-pair"><p class="atlas-kicker">Совместный отчёт</p><h3>Два взгляда</h3>'+
    '<p>Здесь собраны шкалы, которые вы оба открыли друг другу и заполнили в сопоставимых условиях.</p>'+
    '<div class="motion-filters" aria-label="Акцент диаграммы">'+[['both','Оба результата'],['mine','Твой результат'],['friend','Результат друга']].map(([key,title])=>
      '<button class="btn bare" type="button" data-pair-series="'+key+'" aria-pressed="'+(key==='both')+'">'+title+'</button>').join('')+'</div></header>';
}

document.addEventListener('toggle',event=>{
  const details=event.target;
  if(!details.open||details.closest('#print-report')||!details.closest('.score-layout,.library-paper,.close-person'))return;
  motionEnter([...details.children].filter(element=>element.tagName!=='SUMMARY').slice(0,4));
},true);
