// The public cover contains only the first-visit view. Never render it over a saved session.
(()=>{
 const root=document.querySelector('#app');
 const status=document.querySelector('#status');
 let starting,action,ready=false;
 function start(){
   if(starting)return starting;
   for(const style of document.querySelectorAll("link[data-later]"))style.media="all";
   starting=Promise.all([...document.querySelectorAll('script[data-src]')].map(tag=>new Promise((resolve,reject)=>{
     const script=document.createElement('script');
     script.async=false;script.src=tag.dataset.src;
     script.onload=resolve;script.onerror=reject;
     document.head.append(script);
   }))).then(()=>{
     if(typeof render!=='function')throw Error('load');
     ready=true;
     if(action){
       status.textContent='';
       const button=[...root.querySelectorAll('[data-action]')].find(el=>el.dataset.action===action&&el.getClientRects().length);
       button?.click();
     }
   }).catch(()=>{status.textContent='Не удалось открыть приложение. Проверь подключение и обнови страницу.';});
   return starting;
 }
 window.startAtlas=start;
 let fresh=false;
 try{fresh=!localStorage.length&&!sessionStorage.length&&!location.search&&!location.hash;}catch{}
 if(!fresh||!navigator.onLine){start();return;}
 const cover=document.querySelector('#first-visit').content.cloneNode(true);
 cover.querySelector('[data-first-art]').src='./assets/home-gallery/'+document.documentElement.dataset.skin+'.webp';
 root.replaceChildren(cover);
 const prime=()=>{ for(const tag of document.querySelectorAll("script[data-src]")){const link=document.createElement("link");link.rel="preload";link.as="script";link.href=tag.dataset.src;document.head.append(link);} };
 root.addEventListener("pointerdown",prime,{once:true});
 root.addEventListener('click',event=>{
   if(ready)return;
   const control=event.target.closest('button[data-action]');
   if(!control)return;
   event.preventDefault();event.stopImmediatePropagation();
   action=control.dataset.action;
   status.textContent='Открываем…';
   start();
 },true);
})();
