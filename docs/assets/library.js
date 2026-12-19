const librarySections = [
  ['about','О проекте','Зачем нужен INNER ATLAS и о чём помогают говорить исследования.'],
  ['start','Первые шаги','От первого вопроса до сохранения отчёта и обмена с близким человеком.'],
  ['features','Возможности приложения','Личный портрет, история, отчёты, темы и защищённые копии.'],
  ['topics','Психологическая библиотека','Статьи о личности, эмоциях, отношениях и памяти.'],
  ['science','Научная основа','Источники по каждому исследованию и правила подсчёта.'],
  ['reading','Как читать результаты','Интерактивный пример со шкалами и вымышленными ответами.'],
  ['friends','Близкие люди','Коды дружбы и права доступа для каждого человека.'],
  ['privacy','Конфиденциальность','Что хранится, кто видит данные и что удаляется.'],
  ['help','Справочный центр','Что произойдёт при нажатии и как вернуться к своим данным.'],
  ['faq','Частые вопросы','Короткие ответы на вопросы об аккаунте, копиях и отчётах.'],
  ['updates','Что нового','Последние изменения в приложении.'],
  ['terms','Условия использования','Назначение исследований и правила обмена результатами.']
];

const actionHelp = {
  safety:['Сделать паузу','Открывает памятку. В ней можно выйти на главную или отдельно выключить совместные режимы на устройстве.','Ответы и открытые другу публикации остаются. Если выбрать остановку совместных режимов, остановится и автоматическая синхронизация. Пауза не создаёт постоянную копию.'],
  lock:['Заблокировать личные данные','Закрывает открытые ответы на этом устройстве. Аккаунт остаётся активным.','Для повторного доступа потребуется пароль. Если постоянная локальная копия включена, приложение сначала дождётся записи. У гостя без постоянного сохранения временная копия пропадёт после закрытия вкладки. Для аккаунта при блокировке может быть создана зашифрованная локальная копия.'],
  pause:['Продолжить позже','Возвращает на главную. Открытый ответ сохраняется по текущим настройкам.','Для возвращения после закрытия браузера нужна защищённая локальная или облачная копия.'],
  'catalog-pause':['Продолжить позже','Сохраняет текущий черновик по выбранным настройкам и возвращает на главную.','После закрытия браузера черновик можно открыть из защищённой копии.'],
  'cloud-logout':['Выйти из аккаунта','Завершает сеанс на этом устройстве и закрывает ответы в текущей вкладке.','Зашифрованные копии остаются. Перед выходом проверь состояние сохранения и скачай копию, если данные нужны. Пароль аккаунта и пароль копии вводятся отдельно.'],
  'cloud-logout-others':['Выйти на других устройствах','Завершает другие сеансы. Текущее устройство остаётся в аккаунте.','Зашифрованные файлы и локальные копии с других устройств это действие не удаляет.'],
  'close-share-all':['Поделиться всем','После подтверждения друг увидит обычные результаты и ответы. Новые обычные результаты будут открываться автоматически.','Интимные исследования требуют отдельного согласия. Можно позже изменить доступ к каждому исследованию. Скачанный файл останется у получателя.'],
  'close-access':['Настроить доступ другу','Позволяет выбрать, какие результаты и ответы видит именно этот человек.','Закрой отдельное исследование или выбери «Скрыть всё от этого человека» и сохрани настройки. Другие связи сохранят свои разрешения.'],
  'cloud-revoke':['Отозвать отчёт','Друг больше не сможет открыть этот отчёт в приложении.','Ранее скачанный файл останется у получателя.'],
  'cloud-remove':['Удалить связь','Убирает близкого человека и закрывает обмен через эту связь.','Скачанные файлы останутся у обоих. Если нужно скрыть только исследования, измени доступ в разделе «Близкие люди».'],
  'cloud-sync:save':['Создать облачную копию','Обычные ответы шифруются на устройстве перед отправкой. Понадобится отдельный пароль.','Сохрани пароль копии. Сброс пароля аккаунта эту копию не откроет.'],
  'cloud-sync:load':['Восстановить на другом устройстве','Войди в тот же аккаунт, открой облачную копию и введи отдельный пароль.','Если на двух устройствах появились изменения, проверь предложенные версии перед новой записью.'],
  'cloud-sync:delete':['Удалить облачную копию','После подтверждения удаляет обычную облачную копию и её историю.','Открытые ответы, копии на устройствах и отчёты, переданные друзьям, остаются. Отдельное хранилище 18+ управляется отдельно.'],
  'cloud-auto':['Автосохранение в облако','После открытия зашифрованной копии обычные ответы могут отправляться автоматически.','Проверь последнее сохранение перед сменой устройства. При потере сети или конфликте приложение может предложить восстановить черновик.'],
  'cloud-auto-stop':['Остановить облачное автосохранение','Останавливает отправку следующих изменений. Уже сохранённая копия остаётся.','Проверь отдельно, включено ли сохранение в этом браузере.'],
  'cloud-history':['Предыдущие облачные версии','Показывает доступные версии копии. Для открытия нужен пароль.','История ограничена. Важный отчёт или состояние можно сохранить отдельным файлом.'],
  'account-cloud-restore':['Разблокировать копию','Для чтения зашифрованных ответов нужен отдельный пароль копии.','Если пароль утерян и нет другой открытой копии, восстановить эти ответы через сброс пароля аккаунта невозможно.'],
  'data-reset:device':['Удалить копию с устройства','После подтверждения удаляет копию этого браузера и закрывает профиль.','Аккаунт, другие устройства, облачная копия и доступы друзей сохраняются.'],
  'data-reset:all':['Сбросить исследования','Удаляет ответы после подтверждения. При активном облаке прочитай список копий, которые тоже будут удалены.','В «Моих данных» можно выбрать одно исследование. Его удаление может отозвать соответствующую публикацию. Просмотри предупреждение про облачную копию перед подтверждением.'],
  'cloud-delete-account':['Удалить аккаунт и данные','Удаляет аккаунт и связанные облачные данные. Требуется пароль и явное подтверждение.','Локальные копии на устройствах и скачанные файлы удаляются отдельно. Отменить удаление аккаунта после подтверждения нельзя.'],
  'catalog-result-pdf':['Скачать полный отчёт','Открывает диалог печати. Выбери «Сохранить как PDF».','Готовый файл доступен любому, кому ты его отправишь.'],
  'enable-disk':['Включить сохранение на устройстве','Создаёт зашифрованную копию в этом браузере после согласия.','Для повторного доступа потребуется пароль. Очистка данных браузера может удалить копию.'],
  'disable-disk':['Выключить сохранение на устройстве','Удаляет зашифрованную копию этого браузера после подтверждения.','Ответы останутся в открытой вкладке. Для продолжения после закрытия скачай копию или снова включи сохранение.'],
  'private-export':['Скачать зашифрованную копию','Создаёт отдельный файл с паролем.','Храни файл и пароль в безопасных местах. Для восстановления понадобятся оба.'],
  'private-import':['Открыть файл копии','Для открытия нужны файл и пароль, заданный при его создании.','Проверь, к какому профилю относится файл, прежде чем заменять открытые данные.'],
  'remove-private':['Удалить открытые ответы','Открывает подтверждение удаления личных ответов.','Прочитай предупреждение перед подтверждением. Для управления облачной копией используй раздел «Мои данные».'],
  'password-lost':['Что делать, если я потерял пароль','Пароль аккаунта можно сбросить по письму из раздела входа.','Для зашифрованной копии нужен её собственный пароль. Проверь, осталась ли открытая копия на другом устройстве, и скачай новый зашифрованный файл, пока она доступна.'],
  'browser-close':['Что останется после закрытия браузера','Записанная зашифрованная копия остаётся доступной после повторного открытия.','Проверь индикатор перед закрытием. Если ответы живут только в открытой вкладке, есть риск потерять их. Старые копии могут остаться на других устройствах.'],
  'who-sees':['Кто может видеть мои ответы','Друг видит только опубликованные для него материалы.','В «Близких людях» можно посмотреть доступ каждого друга. Обычная публикация доступна серверу в читаемом виде.'],
  'reset-study':['Как сбросить одно исследование','Выбери тему в разделе «Мои данные» и прочитай подтверждение.','При активном облаке подтверждение включает удаление общей облачной копии и её истории. Скачай резервную копию заранее. Публикация выбранного исследования может быть отозвана.'],
  theme:['Изменить тему','Посмотри одну из восьми тем или используй режим устройства.','Выбор запоминается в этом браузере и не меняет внешний вид для друзей.']
};

const libraryFaq = [
  ['Могу ли я начать без регистрации?','Да. Библиотека и гостевые исследования доступны сразу. Для работы на другом устройстве и обмена понадобятся аккаунт и доступное облачное хранение.'],
  ['Что делать, если письмо не пришло?','Проверь адрес и папку со спамом. Пока почта не подтверждена, вход может быть недоступен. Возможность доставки зависит от настроек сервиса.'],
  ['Какой пароль мне нужен?','Для входа нужен пароль аккаунта. У зашифрованной копии отдельный пароль. Сброс одного не меняет другой.'],
  ['Что будет после закрытия браузера?','Когда интерфейс сообщает, что защищённая копия записана, её можно открыть снова. Ответы только в памяти вкладки могут исчезнуть.'],
  ['Появятся ли мои ответы у друга после запроса дружбы?','Нет. Сначала подтверждается дружба, затем ты выбираешь материалы отдельно для каждого друга.'],
  ['Может ли приложение поставить диагноз?','В отчёте описаны ответы на вопросы. Показатели авторские. Для диагностики требуется профессиональная оценка.'],
  ['Почему я не вижу облачную кнопку?','Облачные функции зависят от доступа аккаунта. Публичный запуск обычного облачного хранения пока ограничен. Интимные исследования доступны локально по отдельному согласию 18+.']
];

const prestigeGuide=[
 ['Что такое INNER ATLAS','Это личный атлас для самоанализа. Исследования посвящены конкретным ситуациям и помогают разобраться в собственных реакциях.'],
 ['Вход и регистрация','Открой «Аккаунт». Выбери «Продолжить через Google» или введи почту и пароль. Если кнопка регистрации по почте доступна, подтверди адрес по письму и войди.'],
 ['Первое исследование','Открой каталог, выбери интересующую тему и начни в личном пространстве или гостевом режиме.'],
 ['Короткий и углублённый режимы','Короткий даёт первое представление о теме. Углублённый задаёт больше вопросов о разных обстоятельствах. Любой вопрос можно пропустить.'],
 ['Как сохраняются ответы','В открытой вкладке ответы доступны сразу. В Моих данных можно включить защищённое хранение. Облачная копия доступна в аккаунтах с соответствующим доступом.'],
 ['Как продолжить после перерыва','Открой защищённую копию своим паролем, затем выбери начатое исследование на главной или в каталоге.'],
 ['Как читать результаты','Посмотри, какие ситуации описывают шкалы и сколько ответов использовано. Блок «Почему получился такой результат?» показывает детали.'],
 ['Как формируется портрет','Завершённые исследования появляются на карте портрета. Открой нужную тему и посмотри, из каких ответов и показателей сложился вывод.'],
 ['Как продолжить на другом устройстве','Войди в тот же аккаунт. Если к нему подключено облачное сохранение, нажми «Открыть мои данные» и введи личный пароль копии. Проверь сохранённый вопрос перед продолжением.'],
 ['Как добавить близкого','Открой «Аккаунт», скопируй свой код или введи код другого человека и отправь запрос. Получатель должен открыть список запросов в своём аккаунте и принять его.'],
 ['Три режима доступа','В «Близких людях» найди карточку друга и нажми «Доступ к моим результатам». «Ничего» закрывает обычные результаты, «Выборочно» открывает направления по выбранным разрешениям, «Всё» открывает доступные обычные результаты без исходных ответов. Чтобы включить будущие публикации, отметь это отдельно. Нажми «Сохранить доступ».'],
 ['Как посмотреть результаты друга','В разделе «Близкие люди» открой профиль друга, выбери доступное исследование и нажми «Смотреть результат».'],
 ['Как поделиться результатом 18+','При наличии пилотного допуска открой завершённый отчёт 18+ и выбери «Поделиться с партнёром 18+». Выбери человека и материалы. Передай пароль передачи отдельно. Получатель открывает отправку через «Материалы 18+» в карточке близкого. Для совместного отчёта оба разрешают сравнение диаграмм.'],
 ['Как отозвать доступ','Для обычных результатов выбери «Ничего» и сохрани доступ. Для отчётов 18+ открой «Материалы 18+» в карточке этого человека и нажми «Отозвать» рядом с отправкой. Ранее сохранённые копии останутся у получателя.'],
 ['Как повторить экскурсию','Открой «Помощь и навигация» и нажми «Открыть интерактивную экскурсию».'],

 ['Как сравнивать результаты','Выбери участников, которые открыли доступ к сопоставимым показателям, и сравни отдельные шкалы.'],
 ['Как настроить приватность','В карточке близкого выбери разрешённые материалы или отзови доступ. Уже скачанный другим человеком файл может остаться у него.'],
 ['Как скачать отчёт','Открой отчёт и перейди к экспорту. Выбери нужные разделы или сохрани диаграмму отдельно.'],
 ['Как изменить оформление','Нажми «Оформление», посмотри тему и примени её. Декоративное движение можно отключить в настройках.'],
 ['Как управлять аккаунтом','В разделе аккаунта доступны вход, имя, код дружбы и настройки безопасности в зависимости от доступных функций.'],
 ['Как удалить данные','Копии, исследование и аккаунт удаляются отдельными действиями. Для копий и исследований открой «Мои данные», для аккаунта — его настройки безопасности.'],
 ['Как связаться с разработчиком','В разделе обратной связи выбери тему письма или скопируй адрес.']
];
function prestigeGuideView(){
  return '<label class="field">Поиск по руководству<input id="atlas-guide-search" type="search"></label>'+
    '<p data-guide-count role="status"></p><div class="prestige-guide">'+prestigeGuide.map(([title,copy],index)=>
    '<details data-guide-item'+(index===0?' open':'')+'><summary>'+escape(title)+'</summary><p>'+escape(copy)+'</p></details>').join('')+'</div>';
}
function prestigeFaqView(){
  const extra=[
    ['Почему облачное сохранение недоступно?','Открой «Аккаунт» и нажми «Проверить облачный доступ». При сбое сети можно продолжать локально. Для истёкшего допуска требуется продление пилота владельцем.'],
    ['Как пропустить вопрос?','Используй кнопку «Пропустить» под вариантами ответа. Пропущенный вопрос не считается нулём.'],
    ['Можно ли сбросить пароль?','Пароль аккаунта сбрасывается через экран входа. Для защищённой копии нужен её собственный пароль или другая сохранённая копия.'],
    ['Как пройти ещё раз?','В готовом отчёте открой меню повторного прохождения. В истории можно посмотреть предыдущие попытки.'],
    ['Как отозвать доступ и удалить аккаунт?','Открой карточку близкого, чтобы поменять разрешения. Удаление аккаунта доступно в его настройках безопасности.'],
    ['Как экспортировать отчёт?','В отчёте выбери экспорт и отметь нужные разделы. Скачанный файл доступен любому, у кого есть копия.']
  ];
  return '<section class="library-paper"><label class="field">Поиск по FAQ<input id="prestige-faq-search" type="search"></label><p data-faq-count role="status"></p><div class="prestige-guide">'+
    [...libraryFaq,...extra].map(([q,a])=>'<details data-faq-item><summary>'+escape(q)+'</summary><p>'+escape(a)+'</p></details>').join('')+'</div>'+
    btn('Обратная связь и сотрудничество','signature-contact','bare')+'</section>';
}
document.addEventListener('input',event=>{
  const search={
    'prestige-faq-search':['[data-faq-item]','[data-faq-count]'],
    'atlas-guide-search':['[data-guide-item]','[data-guide-count]']
  }[event.target.id];
  if(!search)return;
  const query=event.target.value.trim().toLocaleLowerCase('ru').replaceAll('ё','е');
  const items=[...document.querySelectorAll(search[0])];
  for(const item of items)item.hidden=!item.textContent.toLocaleLowerCase('ru').replaceAll('ё','е').includes(query);
  document.querySelector(search[1]).textContent=items.some(item=>!item.hidden)?'':'По этому запросу ничего не найдено.';
});

function libraryLink(id,label) {
  return '<a data-library="'+escape(id)+'" href="?library='+encodeURIComponent(id)+'">'+escape(label)+'</a>';
}
function libraryFigure(file,alt) {
  return '<figure class="library-figure"><a href="./assets/guide/'+file+'"><img loading="lazy" src="./assets/guide/'+file+'" alt="'+escape(alt)+'"></a><figcaption>'+escape(alt)+'</figcaption></figure>';
}
function libraryPanel(title,body) {
  return '<section class="library-paper"><h2>'+escape(title)+'</h2>'+body+'</section>';
}
function libraryTopic([id,title,study,meaning,example,myth,source,doi,known,limit]) {
  const subject=catalogById[study];
  const sections=[['example','Как это выглядит',example],['myth','Распространённое заблуждение',myth],
    ['evidence','Что известно',known],['limits','Границы этих знаний',limit]];
  return '<article class="library-paper immersive-article"><p>'+escape(meaning)+'</p>'+
    '<nav aria-label="В этой статье">'+sections.map(([key,label])=>btn(label,'atlas-jump:article-'+key,'bare')).join('')+'</nav><dl class="library-reading">'+
    sections.map(([key,label,body])=>'<div id="atlas-article-'+key+'" tabindex="-1"><dt>'+escape(label)+'</dt><dd>'+escape(body)+'</dd></div>').join('')+
    '</dl><p>'+link('https://doi.org/'+doi,source)+'</p>'+btn(subject.title,'catalog-open:'+study,'bare','arrow')+'</article>';
}
function libraryScience() {
  return libraryPanel('Публикации и вопросы приложения',
    '<p>Научная публикация сообщает, кого и каким способом изучали. Для валидированной методики исследователи проверяют, насколько обоснованно толковать её баллы в заданных условиях. В приложении использованы авторские вопросы. BFI-2 и другие опубликованные инструменты помогают выбрать темы, а баллы приложения рассчитываются по собственным правилам.</p><p>'+link('./SCIENCE.html','Оригинальные публикации по всем направлениям')+' · '+link('https://github.com/Noxamie/deeper-than-words/blob/main/SCORING.md','Подробные правила подсчёта')+'</p>')+
    '<div class="library-paper">'+catalogStudies.map(study=>'<details><summary>'+escape(study.title)+'</summary><p>'+escape(study.focus)+'</p>'+
      '<p><strong>Авторские показатели.</strong> '+escape((scoringSpecs[study.id]??[]).map(spec=>spec[1]).join(' · '))+'</p>'+
      scoringSources(study)+'<p>Пропущенные ответы исключаются. По этим показателям не рассчитываются клинические пороги и сравнение с населением.</p></details>').join('')+'</div>';
}
function libraryChart() {
  return '<section class="library-paper"><h2>Одна средняя оценка, разные ответы</h2><p>Оба вымышленных набора дают среднее 3 из 5. Посмотри, как распределились ответы.</p>'+
    '<label class="field">Набор ответов<select id="library-sample"><option value="steady">Похожие ответы · 3, 3, 3, 3</option><option value="varied">Разные ответы · 1, 5, 1, 5</option></select></label>'+
    '<div id="library-chart" role="status">'+libraryChartBars(false)+'</div></section>';
}
function libraryChartBars(varied) {
  const values=varied?[1,5,1,5]:[3,3,3,3];
  return '<ol class="library-bars" aria-label="Четыре вымышленных ответа">'+values.map(value=>'<li><meter min="0" max="5" value="'+value+'">'+value+' из 5</meter><span>'+value+' из 5</span></li>').join('')+
    '</ol><p>'+ (varied?'В этом примере ответы на крайних значениях. Полезно выяснить, чем отличались ситуации.':'В этом примере все ответы совпадают. Среднее показывает их общий уровень.')+'</p>';
}

function libraryBody(id) {
  const topic=libraryTopics.find(([key])=>key===id);
  if(topic){
    const related=libraryTopics.filter(item=>item!==topic&&item[2]===topic[2]).slice(0,4);
    return '<div class="motion-reading-line" aria-hidden="true"></div><div class="motion-article">'+libraryTopic(topic)+
      '<aside aria-label="Связанные материалы">'+atlasArt(catalogById[topic[2]])+
      (related.length?'<p><strong>По этой теме</strong></p>'+related.map(([key,title])=>libraryLink(key,title)).join(''):'')+
      libraryLink('science','Научная основа')+'</aside></div>';
  }
  if(id==='topics')return '<div class="library-index">'+libraryTopics.map(([key,title,study])=>libraryLink(key,title+(catalogById[study].private?' · 18+':''))).join('')+'</div>';
  if(id==='science')return libraryScience();
  if(id==='reading')return libraryChart()+libraryPanel('Шкалы и диаграммы','<ul><li>Баллы описывают ответы в предложенных ситуациях. Низкая, умеренная и высокая выраженность относятся к диапазону этой шкалы.</li><li>Кольцо показывает значение в диапазоне, а распределение — долю среди отмеченных вариантов. Проценты не обозначают долю личности или вероятность диагноза.</li><li>В лепестковой диаграмме каждая ось имеет свой смысл. Смотри на подписи и диапазоны, а не на площадь фигуры. На совместном графике сравнивай только одноимённые показатели в сопоставимых условиях.</li><li>Пропущенные вопросы не дают нулей. Малое число ответов ограничивает выводы. Результаты могут меняться вместе с ситуацией и опытом.</li></ul>'+libraryFigure('editorial-report.webp','Пример личного отчёта на вымышленных ответах'));
  if(id==='help')return '<div class="library-paper"><p>Наведи курсор или выдели кнопку клавишей Tab. На телефоне удерживай кнопку, чтобы прочитать пояснение.</p>'+btn('Как пользоваться сайтом','signature-tour','primary')+btn('Обратная связь и сотрудничество','signature-contact','bare')+Object.entries(actionHelp).map(([key,[label,summary,body]])=>
    '<details id="help-'+escape(key)+'"><summary>'+escape(label)+'</summary><p>'+escape(summary)+'</p><p>'+escape(body)+'</p></details>').join('')+'</div>';
  if(id==='faq')return prestigeFaqView();
  if(id==='updates')return libraryPanel('Final Polish','<ul><li>На главной появились избранные исследования, недавняя активность и рекомендации по уже пройденным темам.</li><li>В настройках можно выбрать, какие блоки показывать на главной.</li><li>Каталог фильтруется по теме и статусу, а по руководству можно искать отдельно.</li></ul>');
  if(id==='terms')return libraryPanel('Как пользоваться приложением','<p>INNER ATLAS предназначен для добровольного самоанализа. Отчёты описывают ответы в предложенных ситуациях. За медицинской оценкой и поддержкой можно обратиться к специалисту.</p><p>Пользуйся собственным аккаунтом. Делись только теми материалами, которые готов(а) открыть близкому. Для сохранения или дальнейшей передачи чужого отчёта попроси согласие его автора. Исследования с отметкой 18+ доступны только совершеннолетним.</p><p>Храни пароль зашифрованной копии и резервный файл отдельно. Подробности об обработке данных доступны в <a href="./privacy.html">политике конфиденциальности</a>.</p>');
  if(id==='start')return libraryPanel('Знакомство с INNER ATLAS','<p>Посмотри, как выбрать исследование, читать отчёты и делиться с близкими.</p>'+btn('Открыть знакомство','welcome:0','primary')+btn('Как пользоваться сайтом','signature-tour','bare')+btn('Обратная связь и сотрудничество','signature-contact','bare')+prestigeGuideView());
  if(id==='features')return libraryPanel('Исследования, портрет и отчёты','<p>В каталоге 20 исследований, короткие и углублённые маршруты. Завершённые работы можно открыть отдельно или посмотреть в психологическом портрете. Диаграммы, PDF и выбранные материалы можно скачать.</p><p>В настройках есть защищённое сохранение на устройстве и выбор темы. Если для аккаунта доступно облако, туда можно сохранить зашифрованную копию обычного прогресса.</p>');
  if(id==='friends')return libraryPanel('Ты выбираешь, кто что увидит','<p>Добавь человека по коду дружбы. После подтверждения каждый самостоятельно настраивает, что доступно другому. Можно поделиться только выводом, открыть диаграммы или показать ответы.</p><p>«Поделиться всем» открывает настройки для выбранного друга. В них можно открыть обычные результаты, отдельно разрешить ответы и настроить автоматическую публикацию. Чтобы ограничить друга, открой его карточку и нажми «Настроить доступ». Совместный отчёт зависит от разрешений обеих сторон.</p>'+libraryFigure('permissions.webp','Вымышленный пример выбора доступа для одного человека'));
  if(id==='privacy')return libraryPanel('Где остаются ответы','<p>Открытая вкладка держит ответы в памяти. При включённом защищённом сохранении профиль хранится в браузере в зашифрованном виде. Обычная облачная копия тоже шифруется на устройстве отдельным паролем. Сервер хранит зашифрованную копию и её версии, сведения об аккаунте, дружбе и разрешениях.</p><p>Опубликованные обычные ответы и отчёты обрабатываются сервером в читаемом виде. Доступ друга ограничен выбранными разрешениями. При отзыве друг теряет доступ в приложении, а скачанные файлы и сделанные им копии остаются у него.</p><p>Удаление копии в браузере, удаление облачной копии и удаление аккаунта — разные действия. Резервные копии, скачанные файлы и данные на других устройствах могут существовать отдельно. Если потерян пароль зашифрованной копии, без другой доступной копии её не восстановить.</p><p>Облачные функции 18+ пока выключены. Общий обмен обычными результатами не включает интимные исследования.</p>');
  return libraryPanel('Разобраться в своём опыте','<p>Иногда проще ответить на вопрос о конкретной ситуации, чем сразу объяснить, что важно в отношениях. «глубже, чем слова» даёт время заметить свои реакции, открыть личный отчёт и выбрать слова для разговора.</p><p>Исследования опираются на научные публикации, а вопросы и показатели составлены для этого приложения. Отчёт показывает, что заметно в твоих ответах и где данных мало. Для профессиональной оценки или помощи можно обратиться к специалисту.</p><p>'+libraryLink('start','Начать знакомство')+' · '+libraryLink('science','Посмотреть научную основу')+'</p>'+btn('Обратная связь и сотрудничество','signature-contact','bare'));
}

let libraryPage='index';
function libraryView() {
  const section=librarySections.find(([id])=>id===libraryPage);
  const topic=libraryTopics.find(([id])=>id===libraryPage);
  const title=section?.[1]??topic?.[1]??'Библиотека';
  return '<header class="library-hero"><div><p class="atlas-kicker">INNER ATLAS</p><h1>'+escape(title)+'</h1>'+
    (section?'<p>'+escape(section[2])+'</p>':topic?'':'<p>Психология простыми словами, научные источники и помощь с приложением.</p>')+
    (libraryPage==='index'?'':'<p>'+libraryLink(topic?'topics':'index',topic?'Все психологические статьи':'К разделам библиотеки')+'</p>')+
    '</div><img src="./assets/immersive-light.svg" alt=""></header>'+
    '<div class="library-search"><label class="field">Поиск по библиотеке<input type="search" id="library-search" placeholder="Например, доверие или пароль"></label>'+
    '<p id="library-count" role="status"></p><ul id="library-results" hidden></ul></div>'+
    (libraryPage==='index'?'<div class="library-index">'+librarySections.map(([id,label,description],i)=>
      '<section class="library-entry">'+libraryLink(id,label)+'<p>'+escape(description)+'</p></section>').join('')+'</div>':libraryBody(libraryPage));
}

function openLibrary(id, push=true) {
  const [page,help]=id.split('/');
  libraryPage=librarySections.some(([key])=>key===page)||libraryTopics.some(([key])=>key===page)?page:'index';
  if(push&&location.protocol!=='file:'){
    const url=new URL(location.href);
    url.searchParams.set('library',id);
    if(url.href!==location.href)history.pushState(null,'',url);
  }
  go('library');
  if(page==='help'&&help){
    const target=document.getElementById('help-'+help);
    if(target){target.open=true;target.querySelector('summary').focus();}
  }
}
function libraryFooter() {
  return '<footer class="atlas-footer"><div><strong>глубже, чем слова</strong><p>Исследования о себе и отношениях.</p></div>'+
    '<nav aria-label="Справочная навигация">'+[['about','О проекте'],['index','Библиотека'],['science','Научная основа'],['start','Как пользоваться'],['faq','Частые вопросы']].map(([id,label])=>libraryLink(id,label)).join('')+
    '<a href="./privacy.html">Политика конфиденциальности</a>'+libraryLink('privacy','О данных в приложении')+btn('Помощь и навигация','go:help-navigation','bare')+btn('Обратная связь и сотрудничество','signature-contact','bare')+
    '<a href="https://github.com/Noxamie/deeper-than-words"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.64-1.25-1.64-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.64 1.22 3.28.94.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.22.44-2.23 1.16-3.01-.12-.28-.5-1.42.11-2.96 0 0 .95-.3 3.1 1.15a10.7 10.7 0 0 1 5.64 0c2.15-1.45 3.09-1.15 3.09-1.15.62 1.54.23 2.68.12 2.96.72.78 1.15 1.79 1.15 3.01 0 4.32-2.63 5.28-5.14 5.55.4.36.77 1.04.77 2.1v3.07c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75"/></svg>GitHub</a></nav></footer>';
}

let actionHelpId=0;
function helpControl(element,key) {
  if(!actionHelp[key])return element;
  const [,description]=actionHelp[key];
  const id='action-help-'+(++actionHelpId);
  return '<span class="help-control">'+
    element.replace(/(<button|<select)/,'$1 aria-describedby="'+id+'"')+
    '<span class="help-description" role="tooltip" id="'+id+'">'+escape(description)+'</span></span>';
}
let activeHelp=null, helpTimer=null, touchHelp=null, suppressHelpClick=null;
function dismissActionHelp(){
  if(activeHelp)activeHelp.removeAttribute('data-help-open');
  activeHelp=null;
}
function showActionHelp(control){
  const panel=control.querySelector('.help-description');
  if(!panel)return;
  dismissActionHelp();
  activeHelp=control;
  control.setAttribute('data-help-open','');
  const box=control.getBoundingClientRect();
  const width=Math.min(288,window.innerWidth-24);
  panel.style.width=width+'px';
  panel.style.left=Math.max(12,Math.min(box.left,window.innerWidth-width-12))+'px';
  panel.style.top=(box.bottom+8)+'px';
  if(panel.getBoundingClientRect().bottom>window.innerHeight-12)
    panel.style.top=Math.max(12,box.top-panel.offsetHeight-8)+'px';
}
function helpTarget(event){return event.target.closest('.help-control');}
document.addEventListener('pointerover',event=>{
  if(event.pointerType!=='mouse')return;
  const control=helpTarget(event);
  if(control&&!control.contains(event.relatedTarget))showActionHelp(control);
});
document.addEventListener('pointerout',event=>{
  if(event.pointerType!=='mouse')return;
  const control=helpTarget(event);
  if(control===activeHelp&&control&&!control.contains(event.relatedTarget))dismissActionHelp();
});
document.addEventListener('focusin',event=>{
  const control=helpTarget(event);
  if(control&&event.target.matches(':focus-visible'))showActionHelp(control);
});
document.addEventListener('focusout',event=>{
  if(activeHelp&&!activeHelp.contains(event.relatedTarget))dismissActionHelp();
});
document.addEventListener('pointerdown',event=>{
  dismissActionHelp();
  suppressHelpClick=null;
  if(event.pointerType!=='touch')return;
  const control=helpTarget(event);
  if(!control||event.target.closest('select'))return;
  touchHelp={control,x:event.clientX,y:event.clientY};
  helpTimer=setTimeout(()=>{
    if(!touchHelp)return;
    suppressHelpClick=control;
    showActionHelp(control);
  },550);
});
function cancelHelpTimer(){clearTimeout(helpTimer);helpTimer=null;touchHelp=null;}
document.addEventListener('pointermove',event=>{
  if(touchHelp&&Math.hypot(event.clientX-touchHelp.x,event.clientY-touchHelp.y)>10)cancelHelpTimer();
});
document.addEventListener('pointerup',cancelHelpTimer);
document.addEventListener('pointercancel',cancelHelpTimer);
document.addEventListener('contextmenu',event=>{
  if(touchHelp&&helpTarget(event)===touchHelp.control)event.preventDefault();
});
document.addEventListener('click',event=>{
  if(suppressHelpClick&&suppressHelpClick.contains(event.target)){
    event.preventDefault();event.stopImmediatePropagation();suppressHelpClick=null;return;
  }
  dismissActionHelp();
},true);
document.addEventListener('click',event=>{
  const reference=event.target.closest('a[data-library]');
  if(reference&&event.button===0&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&!event.altKey){
    event.preventDefault();openLibrary(reference.dataset.library);
  }
});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape')dismissActionHelp();
});
window.addEventListener('scroll',dismissActionHelp,{passive:true});
window.addEventListener('resize',dismissActionHelp);
window.addEventListener('popstate',()=>{
  const id=new URL(location.href).searchParams.get('library');
  if(id)openLibrary(id,false);
  else if(route==='library')go('home');
});
document.addEventListener('input',event=>{
  if(event.target.id!=='library-search')return;
  const normalize=value=>value.toLocaleLowerCase('ru').replaceAll('ё','е');
  const words=normalize(event.target.value).trim().split(/\s+/).filter(Boolean);
  const results=document.querySelector('#library-results');
  const entries=[
    ...librarySections.map(([id,title,description])=>[id,title,description]),
    ...libraryTopics.map(([id,title,,...body])=>[id,title,body.join(' ')]),
    ...Object.entries(actionHelp).map(([id,[title,...body]])=>['help/'+id,title,body.join(' ')])
  ];
  const matched=words.length?entries.filter(([,title,body])=>words.every(word=>normalize(title+' '+body).includes(word))):[];
  results.hidden=!matched.length;
  results.innerHTML=matched.map(([id,title])=>'<li>'+libraryLink(id,title)+'</li>').join('');
  document.querySelector('#library-count').textContent=words.length?(matched.length?'Найдено: '+matched.length:'Ничего не найдено. Попробуй другое слово.'):'';
});
document.addEventListener('change',event=>{
  if(event.target.id==='library-sample'){
    document.querySelector('#library-chart').innerHTML=libraryChartBars(event.target.value==='varied');
  }
});
