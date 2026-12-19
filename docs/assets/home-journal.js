const journalRoot=document.documentElement;
const journalArtworkPath=skin=>'./assets/home-gallery/'+skin+'.webp';

function journalArtwork(){
  return '<figure class="journal-art" aria-hidden="true"><div class="journal-depth">'+
    '<img width="768" height="512" alt="" fetchpriority="high" src="'+journalArtworkPath(journalRoot.dataset.skin??'editorial')+'">'+
    '</div><div class="journal-light"></div></figure>';
}

new MutationObserver(()=>{
  const art=document.querySelector('.journal-depth img:last-child');
  if(!art)return;
  const src=journalArtworkPath(journalRoot.dataset.skin);
  if(art.getAttribute('src')===src)return;
  const next=art.cloneNode();
  next.src=src;
  next.decode().then(()=>{
    if(!art.isConnected||src!==journalArtworkPath(journalRoot.dataset.skin))return;
    if(motionEnabled()){
      // Keep the previous frame behind the new one during the theme preview.
      const depth=art.parentElement;
      depth.append(next);
      next.animate([{opacity:0},{opacity:1}],{duration:280,easing:'ease-out'}).finished
        .catch(()=>{}).finally(()=>{if(next.isConnected)art.remove();});
    }else art.replaceWith(next);
  }).catch(()=>{});
}).observe(journalRoot,{attributeFilter:['data-skin']});

let journalFrame=0;
document.addEventListener('pointermove',event=>{
  const scene=event.target.closest('.journal-scene');
  if(!scene||event.pointerType!=='mouse'||!motionEnabled())return;
  cancelAnimationFrame(journalFrame);
  journalFrame=requestAnimationFrame(()=>{
    const box=scene.getBoundingClientRect();
    scene.style.setProperty('--journal-x',((event.clientX-box.left)/box.width-.5)*24+'px');
    scene.style.setProperty('--journal-y',((event.clientY-box.top)/box.height-.5)*16+'px');
  });
},{passive:true});
document.addEventListener('pointerout',event=>{
  const scene=event.target.closest('.journal-scene');
  if(!scene||scene.contains(event.relatedTarget))return;
  cancelAnimationFrame(journalFrame);
  scene.style.removeProperty('--journal-x');
  scene.style.removeProperty('--journal-y');
});

const journalBlocks={
  recommendations:'Рекомендации',
  activity:'Последние исследования',
  favorites:'Избранное'
};
function journalBlockVisible(block){
  return getDisk('atlas-home-'+block)!=='off';
}
function journalHomeSettings(){
  return '<section class="panel"><h2>Главная страница</h2><p>Настройки действуют в этом браузере.</p>'+
    Object.entries(journalBlocks).map(([id,label])=>
      '<label class="option"><input type="checkbox" data-journal-block="'+id+'"'+
      (journalBlockVisible(id)?' checked':'')+'> '+label+'</label>').join('')+'</section>';
}
function journalActivity(drafts,completed,progress){
  if(!journalBlockVisible('activity'))return '';
  const latest=completed[0];
  const recent=[
    ...completed.filter(study=>study!==latest).map(study=>({study,date:progress[study.id].date,done:true})),
    ...drafts.slice(1).filter(study=>!progress[study.id].completed).map(study=>({study,date:progress[study.id].modified,done:false}))
  ].sort((a,b)=>(b.date??'').localeCompare(a.date??''));
  const items=latest?[{study:latest,date:progress[latest.id].date,done:true},...recent]:recent;
  if(!items.length)return '';
  return '<section class="journal-notes"><h2>Последние исследования</h2><ul>'+items.slice(0,3).map(({study,date,done})=>'<li>'+
    btn(study.title,done&&progress[study.id].view!=='report'?'go:my-research':'catalog-open:'+study.id,'bare','arrow')+
    '<span>'+escape((study===latest?'Последнее завершённое':'')+
      (date?(study===latest?' · ':'')+dateTimeLabel(date):study===latest?'':done?'Завершено':'Черновик'))+
    '</span></li>').join('')+'</ul></section>';
}
document.addEventListener('change',event=>{
  const id=event.target.dataset.journalBlock;
  if(!Object.hasOwn(journalBlocks,id))return;
  try{putDisk('atlas-home-'+id,event.target.checked?'on':'off');}
  catch{event.target.checked=journalBlockVisible(id);say('Браузер заблокировал сохранение настройки.');}
});
