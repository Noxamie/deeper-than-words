const welcomeSteps=[
  ['Добро пожаловать в INNER ATLAS','Начни с одной темы или открой пример отчёта. В примере используются вымышленные ответы.','amber-home.webp'],
  ['Исследуй себя','Выбери тему и короткий или углублённый маршрут. Можно пропустить любой вопрос или вернуться позже.','question-mobile.webp'],
  ['Твои результаты','По ответам складывается личный портрет. Открой область на карте и посмотри, на каких ответах основан вывод.','editorial-portrait.webp'],
  ['Ты решаешь, чем делиться','Добавь близкого человека по коду и выбери, что ему открыть. В гостевом режиме нужен отдельный пароль, чтобы сохранить ответы после закрытия страницы.','permissions.webp']
];
function welcomeCard(){
  return getDisk('atlas-welcome-seen')?'':'<section class="panel atlas-welcome"><h2>Добро пожаловать в INNER ATLAS</h2><p>Четыре коротких шага о том, как исследовать свои реакции, читать отчёты и делиться с близкими.</p><div class="actions">'+
    btn('Знакомство с приложением','welcome:0','primary')+btn('Экскурсия по сайту','signature-tour','bare')+btn('Пропустить','welcome-skip','bare')+'</div></section>';
}
function finishWelcome(destination){
  try{putDisk('atlas-welcome-seen','1');}catch{}
  if(dialog.open)dialog.close();
  go(destination||route);
}
function showWelcome(step){
  const [title,copy,image]=welcomeSteps[step];
  openModal(title,'<div class="welcome-step"><p class="atlas-kicker">Шаг '+(step+1)+' из 4</p><p>'+copy+
    '</p><img src="./assets/guide/'+image+'" alt="" width="420" height="210" loading="lazy" decoding="async"><div class="actions">'+
    (step?btn('Назад','welcome:'+(step-1),'bare'):'')+
    (step<3?btn('Дальше','welcome:'+(step+1),'primary'):btn('Начать исследование','welcome-finish:catalog','primary')+
      btn('Войти через Google','welcome-finish:account','bare')+btn('Попробовать без аккаунта','welcome-guest','bare'))+
    btn('Пропустить','welcome-skip','bare')+'</div></div>',async()=>{});
  dialog.querySelector('h2').setAttribute('tabindex','-1');
  dialog.querySelector('h2').focus();
}
const sidebarModes=['full','compact','hidden'];
function sidebarMode(){
  const value=getDisk('atlas-sidebar');
  return sidebarModes.includes(value)?value:'full';
}
function cycleSidebar(button){
  const layout=button.closest('.layout');
  const next=sidebarModes[(sidebarModes.indexOf(sidebarMode())+1)%sidebarModes.length];
  try{putDisk('atlas-sidebar',next);}catch{}
  layout.dataset.sidebar=next;
  button.setAttribute('aria-label',sidebarLabel(next));
  button.title=sidebarLabel(next);
}
function sidebarLabel(mode){
  return {full:'Свернуть меню до иконок',compact:'Скрыть меню',hidden:'Развернуть меню'}[mode];
}
