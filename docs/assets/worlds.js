(() => {
  const key = 'deeper-words-theme';
  const system = matchMedia('(prefers-color-scheme: dark)');
  const themes = [
    ['amber', 'Cinematic Amber', 'Янтарный свет и глубокий графит', 'dark'],
    ['editorial', 'Modern Editorial', 'Светлая бумага и терракотовые детали', 'light'],
    ['obsidian', 'Obsidian & Silver', 'Серебро и прохладный графит', 'dark'],
    ['pearl', 'Pearl', 'Жемчужные поверхности и голубой акцент', 'light'],
    ['emerald', 'Emerald Noir', 'Тёмный изумруд и нефритовый свет', 'dark'],
    ['aurora', 'Aurora Glass', 'Мятный свет на глубоком синем', 'dark'],
    ['linen', 'Soft Linen', 'Тёплый лён и медные оттенки', 'light'],
    ['cobalt', 'Cobalt Studio', 'Графит с кобальтовым акцентом', 'dark'],
    ['celestial', 'Celestial · Звёздный атлас', 'Созвездия на ночном небе', 'dark'],
    ['ink', 'Japanese Ink · Японская тушь', 'Тушь и тёплая бумага', 'light'],
    ['dreamscape', 'Dreamscape · Мир сновидений', 'Перламутровые облака', 'light'],
    ['film', 'Analog Film · Аналоговая плёнка', 'Плёночный свет и тёплое зерно', 'dark'],
    ['malachite','Malachite','Малахит и матовая латунь','dark'],
    ['ivory','Ivory Atelier','Кремовый шёлк','light'],
    ['glass','Obsidian','Чёрное стекло и серебро','dark'],
    ['velvet','Velvet Noir','Бордовый бархат','dark'],
    ['depths','Ocean Depths','Свет под водой','dark'],
    ['frost','Nordic Frost','Морозное стекло','light'],
    ['botanical','Botanical Archive','Старинный гербарий','light'],
    ['liquid','Liquid Aurora','Текучие отражения','dark']
  ];
  let stored;
  try { stored = localStorage.getItem(key); } catch {}
  stored = ({dark: 'amber', light: 'editorial'})[stored] || stored;
  let choice = themes.some(([id]) => id === stored) ? stored : 'system';
  let preview = null;
  let favorites = [];
  try {
    const saved=JSON.parse(localStorage.getItem('atlas-theme-favorites'));
    if(Array.isArray(saved))favorites=saved.filter(id=>themes.some(([key])=>key===id));
  } catch {}
  const atmospheric=new Set(['celestial','dreamscape','film','velvet','depths','liquid']);
  const resolve = value => value === 'system' ? (system.matches ? 'amber' : 'editorial') : value;

  function apply() {
    const [skin, , , scheme] = themes.find(([id]) => id === resolve(preview ?? choice));
    document.documentElement.dataset.skin = skin;
    document.documentElement.dataset.theme = scheme;
  }

  function cards() {
    return '<div class="theme-gallery">' + [...themes, ['system', 'Как на устройстве', 'Светлый или тёмный режим по настройкам системы']].map(([id, name, detail]) =>
      '<button class="theme-card" type="button" value="' + id + '" data-scheme="'+(themes.find(([key])=>key===id)?.[3]??'system')+'" aria-pressed="' + ((preview ?? choice) === id) + '">' +
      '<span class="theme-sample" data-palette="' + resolve(id) + '" aria-hidden="true"><i></i><b></b><small></small></span>' +
      '<strong>' + name + '</strong><span>' + detail + '</span>' +
      (choice === id ? '<span class="theme-current">Текущий выбор</span>' : '') + '</button>').join('') + '</div>';
  }

  function open(preferred) {
    const opener = document.activeElement;
    const dialog = document.createElement('dialog');
    dialog.id = 'theme-dialog';
    dialog.setAttribute('aria-labelledby', 'theme-title');
    document.body.append(dialog);
    preview = choice;
    dialog.classList.add('theme-dialog');
    dialog.innerHTML = '<header><h2 id="theme-title">Оформление</h2><p>Выбери тему, чтобы посмотреть её в приложении.</p></header>' +
      '<label class="field">Темы<select data-world-filter><option value="all">Все темы</option><option value="light">Светлые</option><option value="dark">Тёмные</option><option value="atmosphere">Атмосферные</option><option value="favorites">Избранное</option></select></label>'+
      cards() + '<p class="theme-feedback" role="status"></p><footer class="actions"><button type="button" class="btn bare" data-favorite>В избранное</button><button type="button" class="btn primary" data-apply>Применить</button>' +
      '<button type="button" class="btn bare" data-cancel>Отмена</button></footer>';
    const filter=dialog.querySelector('[data-world-filter]');
    const favorite=dialog.querySelector('[data-favorite]');
    function updateGallery(){
      favorite.disabled=preview==='system';
      favorite.textContent=favorites.includes(preview)?'Убрать из избранного':'В избранное';
      dialog.querySelectorAll('.theme-card').forEach(card=>{
        card.hidden=!({all:true,light:card.dataset.scheme==='light',dark:card.dataset.scheme==='dark',
          atmosphere:atmospheric.has(card.value),favorites:favorites.includes(card.value)})[filter.value];
      });
      if(filter.value==='favorites'&&!favorites.length)dialog.querySelector('.theme-feedback').textContent='Избранных тем пока нет.';
    }
    filter.addEventListener('change',()=>{
      dialog.querySelector('.theme-feedback').textContent='';
      updateGallery();
    });
    favorite.addEventListener('click',()=>{
      if(preview==='system')return;
      favorites=favorites.includes(preview)?favorites.filter(id=>id!==preview):[...favorites,preview];
      try{localStorage.setItem('atlas-theme-favorites',JSON.stringify(favorites));}catch{}
      updateGallery();
    });
    updateGallery();
    dialog.querySelector('.theme-gallery').addEventListener('click', event => {
      const button = event.target.closest('.theme-card');
      if (!button) return;
      preview = button.value;
      updateGallery();
      apply();
      dialog.querySelectorAll('.theme-card').forEach(card => card.setAttribute('aria-pressed', String(card === button)));
      dialog.querySelector('.theme-feedback').textContent = 'Предпросмотр · ' + button.querySelector('strong').textContent;
    });
    dialog.querySelector('[data-cancel]').onclick = () => dialog.close();
    dialog.querySelector('[data-apply]').onclick = () => {
      choice = preview;
      try { localStorage.setItem(key, choice); } catch {}
      dialog.close();
    };
    dialog.addEventListener('close', () => {
      preview = null;
      apply();
      const gallery = document.querySelector('.theme-settings .theme-gallery');
      if (gallery) {
        const template = document.createElement('template');
        template.innerHTML = cards();
        gallery.replaceWith(template.content);
        if (preferred) document.querySelector('.theme-settings .theme-card[value="' + preferred + '"]')?.focus();
      }
      dialog.remove();
      if (opener?.isConnected) opener.focus();
    }, {once: true});
    dialog.showModal();
    const selected = [...dialog.querySelectorAll('.theme-card')].find(card => card.value === preferred);
    if (selected) selected.click();
  }

  system.addEventListener('change', apply);
  apply();
  const url=new URL(location.href);
  if(!url.searchParams.has('library')){
    const preload=document.createElement('link');
    preload.rel='preload';
    preload.as='image';
    preload.fetchPriority='high';
    preload.href='./assets/home-gallery/'+document.documentElement.dataset.skin+'.webp';
    document.head.append(preload);
  }
  window.atlasWorlds = {cards, open};
})();
