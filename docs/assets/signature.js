const atlasTourSteps=[
  ['Главная','Здесь можно вернуться к начатому исследованию.','home'],
  ['Исследования','Выбери тему в каталоге. В карточке можно включить отслеживание изменений.','catalog'],
  ['Два режима','В карточке исследования выбирай короткий или углублённый режим. Любой вопрос можно пропустить.','catalog','.atlas-tile'],
  ['Мои результаты','Здесь собраны завершённые исследования и персональные отчёты.','my-research'],
  ['Психологический портрет','Портрет складывается по мере завершения исследований. В «Моём внутреннем мире» доступны история и личная книга.','portrait'],
  ['Близкие люди','Отправь запрос по коду, дождись принятия и выбери «Ничего», «Кратко» или «Всё». В последнем случае друг увидит и ответы. Материалы 18+ открываются отдельно.','close-people'],
  ['Мои данные','Если облако доступно, на другом устройстве войди в тот же аккаунт и открой копию личным паролем. Защищённые локальные копии также доступны в «Моих данных».','my-data'],
  ['Оформление','Посмотри, как выглядят разные темы, и примени ту, которая подходит.',null,'.theme-trigger'],
  ['Боковое меню','На компьютере меню можно свернуть до иконок или скрыть. На телефоне оно выдвигается.',null,'.sidebar-toggle,.mobile[data-action=menu]'],
  ['Аккаунт','Через Google можно создать аккаунт. Для знакомства с сайтом аккаунт не нужен.','account']
];
function signatureTour(){
  if(document.querySelector('.signature-tour'))return;
  const opener=document.activeElement;
  const tour=document.createElement('section');
  tour.className='signature-tour';
  tour.innerHTML='<div class="signature-spot" aria-hidden="true"></div><div class="panel signature-tour-card" role="dialog" aria-modal="true" aria-labelledby="signature-tour-title"></div>';
  document.body.append(tour);
  app.inert=true;
  let step=0;
  let target;
  const card=tour.querySelector('.signature-tour-card');
  const spot=tour.querySelector('.signature-spot');
  function position(){
    const rect=target?.getBoundingClientRect();
    spot.hidden=!rect||rect.bottom<=0||rect.top>=innerHeight;
    if(rect)Object.assign(spot.style,{top:(rect.top-4)+'px',left:(rect.left-4)+'px',width:(rect.width+8)+'px',height:(rect.height+8)+'px'});
  }
  function show(){
    const [title,copy,routeName,selector]=atlasTourSteps[step];
    const query=[selector,routeName?'[data-action="go:'+routeName+'"]':'','.sidebar-toggle','.mobile[data-action=menu]','.theme-trigger'].filter(Boolean).join(',');
    const candidates=[...document.querySelectorAll(query)].filter(element=>element.getClientRects().length);
    target=candidates.find(element=>selector&&element.matches(selector))??
      candidates.find(element=>routeName&&element.dataset.action==='go:'+routeName)??candidates[0];
    target?.scrollIntoView({block:'nearest'});
    card.innerHTML='<p class="atlas-kicker">Шаг '+(step+1)+' из 10</p><h2 tabindex="-1" id="signature-tour-title">'+title+'</h2><p>'+copy+
      '</p><div class="actions">'+(step?'<button class="btn bare" data-tour="back">Назад</button>':'')+
      '<button class="btn primary" data-tour="next">'+(step===9?'Завершить':'Далее')+'</button><button class="btn bare" data-tour="skip">Пропустить</button></div>';
    card.querySelector('h2').focus();
    position();
  }
  function close(){
    window.removeEventListener('resize',position);
    window.removeEventListener('scroll',position,true);
    tour.remove();
    app.inert=false;
    try{putDisk('atlas-tour-seen','1');}catch{}
    opener?.focus();
  }
  tour.addEventListener('click',event=>{
    const action=event.target.closest('[data-tour]')?.dataset.tour;
    if(action==='skip'||action==='next'&&step===9){close();return;}
    if(action){step+=action==='back'?-1:1;show();}
  });
  tour.addEventListener('keydown',event=>{
    if(event.key==='Escape'){event.preventDefault();close();return;}
    if(event.key!=='Tab')return;
    const buttons=[...card.querySelectorAll('button')];
    const index=buttons.indexOf(document.activeElement);
    event.preventDefault();
    buttons[index<0?(event.shiftKey?buttons.length-1:0):(index+(event.shiftKey?-1:1)+buttons.length)%buttons.length].focus();
  });
  window.addEventListener('resize',position);
  window.addEventListener('scroll',position,true);
  show();
}
function signatureContact(){
  const address='insensatee@mail.ru';
  const topics=['Предложения по улучшению','Предложить исследование','Сообщения об ошибках','Сотрудничество','Партнёрство','Научные предложения','Другие вопросы'];
  openModal('Обратная связь и сотрудничество','<p><a href="mailto:'+address+'">'+address+'</a></p><ul>'+
    topics.map(topic=>'<li><a href="mailto:'+address+'?subject='+encodeURIComponent('INNER ATLAS · '+topic)+'">'+topic+'</a></li>').join('')+
    '</ul><p role="status" data-contact-feedback></p><div class="actions">'+btn('Скопировать адрес','signature-copy','primary')+
    btn('Закрыть','close','bare')+'</div>',async()=>{});
}
