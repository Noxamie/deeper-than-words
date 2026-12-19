function renaissanceObject(){
  // Cross-sections of a torus, projected into an oblique plane.
  const rings=Array.from({length:25},(_,ring)=>{
    const u=ring*Math.PI*2/25;
    const points=Array.from({length:25},(_,step)=>{
      const v=step*Math.PI*2/24;
      const radius=137+55*Math.cos(v);
      const x=Math.cos(u)*radius,y=Math.sin(u)*radius,z=55*Math.sin(v);
      return (260+x*.91+y*.34).toFixed(1)+' '+(215+y*.53-x*.32-z*.87).toFixed(1);
    });
    return '<path d="M'+points.join(' ')+'Z"/>';
  }).join('');
  return '<figure class="renaissance-object" aria-hidden="true"><div class="renaissance-object-field">'+
    '<svg viewBox="0 0 520 430" width="520" height="430" focusable="false"><defs><radialGradient id="renaissance-light"><stop stop-color="var(--atlas-glow)"/><stop offset="1" stop-color="var(--atlas-glow)" stop-opacity="0"/></radialGradient></defs>'+
    '<ellipse cx="260" cy="215" rx="240" ry="180" fill="url(#renaissance-light)"/><g class="renaissance-orbits" fill="none" stroke="currentColor"><ellipse cx="260" cy="215" rx="235" ry="152" transform="rotate(-20 260 215)"/><ellipse cx="260" cy="215" rx="216" ry="135" transform="rotate(18 260 215)"/></g>'+
    '<g class="renaissance-rings" fill="none" stroke="currentColor">'+rings+'</g><circle cx="260" cy="215" r="13" fill="currentColor"/><circle cx="260" cy="215" r="25" fill="none" stroke="currentColor"/>'+
    '</svg></div></figure>';
}
const renaissanceMotion=matchMedia('(prefers-reduced-motion: reduce)');
let renaissanceFrame=0;
document.addEventListener('pointermove',event=>{
  const hero=event.target.closest('.renaissance-hero');
  if(!hero||event.pointerType!=='mouse'||renaissanceMotion.matches||document.documentElement.dataset.motion==='off')return;
  cancelAnimationFrame(renaissanceFrame);
  renaissanceFrame=requestAnimationFrame(()=>{
    const rect=hero.getBoundingClientRect();
    hero.style.setProperty('--atlas-x',((event.clientX-rect.left)/rect.width-.5)*18+'px');
    hero.style.setProperty('--atlas-y',((event.clientY-rect.top)/rect.height-.5)*14+'px');
  });
},{passive:true});
document.addEventListener('pointerout',event=>{
  const hero=event.target.closest('.renaissance-hero');
  if(!hero||hero.contains(event.relatedTarget))return;
  cancelAnimationFrame(renaissanceFrame);
  hero.style.removeProperty('--atlas-x');
  hero.style.removeProperty('--atlas-y');
});
function renaissanceOpenStudy(id,button){
  const cardArt=button.closest('#research-catalog > button')?.querySelector('img');
  if(!cardArt||!document.startViewTransition||!motionEnabled()){
    catalogOpen(id);
    return;
  }
  cardArt.style.viewTransitionName='study-illustration';
  const transition=document.startViewTransition(()=>{
    catalogOpen(id);
    const art=document.querySelector('.renaissance-study-head img');
    if(art)art.style.viewTransitionName='study-illustration';
  });
  transition.finished.catch(()=>{}).finally(()=>{
    cardArt.style.removeProperty('view-transition-name');
    document.querySelector('.renaissance-study-head img')?.style.removeProperty('view-transition-name');
  });
}
