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
