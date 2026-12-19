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
