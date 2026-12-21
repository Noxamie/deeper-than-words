const jealousyTitle = 'Ревность, доверие и страх потери';
const jealousyDescription = 'Разбери, когда появляется тревога за близость, что ты при этом замечаешь и какая поддержка тебе подходит.';
const jealousySources = [
  ['Pfeiffer & Wong (1989). Multidimensional Jealousy', '10.1177/026540758900600203',
    'Авторы различают мысли, эмоции и поведение при романтической ревности. Здесь дополнительно выделены желания, чтобы отличать побуждение от поступка. Оригинальная шкала и её подсчёт здесь не применяются.'],
  ['Frampton & Fox (2018). Social Media’s Role in Romantic Partners’ Retroactive Jealousy', '10.1177/2056305118800317',
    'Качественное исследование описывает, как следы прошлых отношений в соцсетях могут вызывать сравнение, неопределённость и поиск информации. Оно помогает задавать вопросы о ситуациях и не устанавливает их причину у конкретного человека.'],
  ['Muise, Christofides & Desmarais (2009). More Information than You Ever Wanted', '10.1089/cpb.2008.0263',
    'В опросе студентов пользование Facebook было связано с ревностью в этой среде. Из корреляции нельзя вывести, что соцсети вызвали ревность, или распространить результат на все платформы.'],
  ['Rempel, Holmes & Zanna (1985). Trust in Close Relationships', '10.1037/0022-3514.49.1.95',
    'Исследование доверия в близких отношениях выделяет предсказуемость, надёжность и веру в партнёра. Вопросы модуля предлагают отдельно вспомнить опыт выполнения договорённостей.'],
  ['Hazan & Shaver (1987). Romantic Love Conceptualized as an Attachment Process', '10.1037/0022-3514.52.3.511',
    'Работа рассматривает романтическую близость через теорию привязанности. Ответы в этом модуле не определяют стиль привязанности и не позволяют установить влияние конкретного детского события.'],
  ['Downey & Feldman (1996). Implications of Rejection Sensitivity for Intimate Relationships', '10.1037/0022-3514.70.6.1327',
    'Работа связывает тревожное ожидание отвержения с тем, как люди замечают и интерпретируют неоднозначные сигналы. Такая связь не позволяет считать тревогу ошибочной или исключить реальное нарушение договорённости.'],
  ['Festinger (1954). A Theory of Social Comparison Processes', '10.1177/001872675400700202',
    'Теория объясняет, почему люди обращаются к сравнению с окружающими, оценивая себя. Она помогает сформулировать вопросы о сравнении, но не оценивает самоценность человека.'],
  ['Gross (1998). The Emerging Field of Emotion Regulation', '10.1037/1089-2680.2.3.271',
    'Обзор описывает способы регулировать эмоции до и после их появления, например менять ситуацию, внимание или интерпретацию. Модуль предлагает рассмотреть несколько способов и проверить, какой подходит в конкретной ситуации.']
];

function jealousyLibrary() {
  return '<section class="panel"><h2>' + jealousyTitle + '</h2><ul>' +
    jealousySources.map(([title, doi, note]) => '<li>' + link('https://doi.org/' + doi, title) +
      '<p class="muted small">' + escape(note) + '</p></li>').join('') + '</ul></section>';
}

const jealousyGroups = {
  triggers: 'Ситуации', thoughts: 'Мысли', feelings: 'Чувства', urges: 'Желания в моменте',
  actions: 'Реальные поступки', needs: 'Доверие и потребности', history: 'Опыт и ассоциации',
  coping: 'Способы справляться'
};
const jealousyChoices = {
  triggers: ['Мне спокойно', 'Немного задевает', 'Заметно задевает', 'Сильно задевает'],
  thoughts: ['Часто мелькает', 'Иногда появляется', 'Редко приходит в голову', 'Не узнаю эту мысль'],
  feelings: ['Тревога', 'Грусть', 'Злость', 'Стыд', 'Растерянность', 'Облегчение', 'Спокойствие', 'Другое чувство'],
  urges: ['Часто хочется', 'Иногда хочется', 'Редко хочется', 'Такого желания нет'],
  actions: ['Было недавно', 'Случалось раньше', 'Не было'],
  needs: ['Очень важно', 'Скорее важно', 'Скорее второстепенно', 'Для меня это не важно'],
  history: ['Замечаю сходство', 'Возможно, есть сходство', 'Сходства не замечаю', 'Пока трудно понять'],
  coping: ['Уже помогает', 'Хочу попробовать', 'Пробовал(а), мне не подходит', 'Сейчас не хочу использовать']
};
const jealousyGeneral = {
  triggers: [
    ['friends', 'Близкий человек отменяет встречу с тобой и проводит вечер со старыми друзьями. Как тебя это задевает?'],
    ['new', 'После знакомства на работе или учёбе близкий человек часто вспоминает нового знакомого. Как тебя это задевает?'],
    ['messages', 'Во время вашей встречи близкий человек несколько раз отвлекается на оживлённую переписку. Как тебя это задевает?'],
    ['feed', 'Ты видишь в ленте много тёплых комментариев близкого человека под публикациями одного и того же человека. Как тебя это задевает?'],
    ['attention', 'В компании близкий человек уделяет много внимания одному гостю. Как тебя это задевает?'],
    ['time', 'Близкий человек проводит выходные без тебя, хотя между вами нет конфликта. Как тебя это задевает?'],
    ['silence', 'Вы договаривались созвониться вечером, но ответа нет и причина пока неизвестна. Как тебя это задевает?'],
    ['inside', 'На встрече близкий человек и другие гости вспоминают общую историю, которой ты не знаешь. Как тебя это задевает?']
  ],
  thoughts: [
    ['compare', 'Когда кто-то легко смешит близкого человека, появляется ли мысль: «Я рядом с ним менее интересен или интересна»?'],
    ['importance', 'Когда о важных новостях ты узнаёшь позже других, появляется ли мысль: «Мне отводят меньше места»?'],
    ['replace', 'Когда у близкого человека появляется новая компания, приходит ли мысль: «Меня могут заменить»?'],
    ['loss', 'После неприятного разговора приходит ли мысль: «Мы можем потерять друг друга», хотя решения отдалиться ещё не было?'],
    ['unknown', 'Когда сообщение остаётся без ответа, насколько знакома мысль: «Если я не знаю причины, значит случилось что-то плохое»?']
  ],
  feelings: [
    ['feeling-delay', 'Что первым чувствуешь, когда близкий человек тёпл в разговоре с другими, а тебе отвечает коротко?'],
    ['feeling-mix', 'Когда ты доверяешь близкому человеку, но замечаешь, что тебя задела его встреча с кем-то ещё, какие чувства бывают одновременно?'],
    ['feeling-after', 'Когда близкий человек объясняет недоразумение, что ты обычно чувствуешь после разговора?']
  ],
  urges: [
    ['urge-check', 'Когда от близкого человека долго нет ответа, хочется ли проверить, когда он был в сети, даже если ты так и не проверяешь?'],
    ['urge-control', 'Если встреча близкого человека с кем-то тебя тревожит, хочется ли попросить отменить её, даже если в итоге ты не просишь?'],
    ['urge-hide', 'Когда тревога кажется неловкой, хочется ли скрыть её и ждать, пока близкий человек сам заметит?'],
    ['urge-ask', 'Если планы меняются в последний момент, хочется ли сразу поговорить о том, что произошло?']
  ],
  actions: [
    ['act-check', 'Бывало ли, что в тревоге ты перечитываешь переписку или снова открываешь чужой публичный профиль?'],
    ['act-ask', 'Бывало ли, что ты спрашиваешь о случившемся и даёшь близкому человеку время договорить?'],
    ['act-pressure', 'Бывало ли, что ты настаиваешь на отмене встречи или просишь показать личные сообщения, хотя человек не готов?'],
    ['act-distance', 'Бывало ли, что ты перестаёшь отвечать или отменяешь свои планы, чтобы не говорить о том, что задело?']
  ],
  needs: [
    ['need-trust', 'Насколько тебе важно видеть, что договорённости выполняются или меняются после честного разговора?'],
    ['need-reassure', 'Когда ты сомневаешься в своей значимости, насколько важно услышать, что ты по-прежнему дорог или дорога этому человеку?'],
    ['need-worth', 'Насколько важно для тебя напоминать себе о своей ценности, даже если близкий человек в этот момент выбирает другую компанию?'],
    ['need-space', 'Насколько важно, чтобы и у тебя, и у близкого человека оставалось время для своих дел и встреч?'],
    ['need-clarity', 'Насколько тебе важно заранее понимать, как вы предупредите друг друга, если планы изменятся?']
  ],
  history: [
    ['history-prev', 'Если в прошлых отношениях договорённость однажды нарушили, напоминают ли тебе некоторые сегодняшние ситуации тот случай?'],
    ['history-child', 'Если в детстве внимание важного взрослого бывало непредсказуемым, напоминают ли тебе нынешние перемены планов то чувство ожидания?'],
    ['history-safe', 'Напоминает ли нынешний спокойный разговор о ком-то из прошлого, с кем тебе было безопасно задавать вопросы?']
  ],
  coping: [
    ['cope-pause', 'После резкого сообщения помогает ли тебе сделать паузу и заметить, как напряжение ощущается в теле?'],
    ['cope-facts', 'Помогает ли тебе в неопределённости выписать отдельно, что произошло и о чём ты пока только догадываешься?'],
    ['cope-talk', 'Помогает ли тебе начать разговор с «мне стало тревожно, можно уточнить?» вместо догадок о намерениях другого человека?']
  ]
};
const jealousyContext = {
  romantic: [
    ['ex-story', 'triggers', 'Партнёр с теплом рассказывает историю о своих бывших отношениях. Как тебя это задевает?'],
    ['ex-photo', 'triggers', 'Ты случайно видишь старую фотографию партнёра с бывшим партнёром. Как тебя это задевает?'],
    ['ex-contact', 'triggers', 'Бывший партнёр присылает твоему партнёру поздравление, и тот открыто о нём рассказывает. Как тебя это задевает?'],
    ['flirt', 'triggers', 'Кто-то флиртует с твоим партнёром, хотя вы ещё не обсуждали, как каждый понимает флирт. Как тебя это задевает?'],
    ['ex-compare', 'thoughts', 'Когда партнёр рассказывает о бывших отношениях, приходит ли мысль, что тебе нужно быть лучше его бывших?'],
    ['affair', 'thoughts', 'Если партнёр сближается с новым человеком, мелькает ли мысль об измене до того, как ты узнаёшь обстоятельства?'],
    ['love', 'needs', 'После неловкого разговора насколько важно услышать прямое подтверждение любви и желания быть вместе?'],
    ['boundaries', 'needs', 'Насколько тебе важно проговорить, что для каждого из вас считается верностью и где проходят ваши границы?']
  ],
  close: [
    ['new-circle', 'triggers', 'Близкий человек начинает регулярно встречаться с новой компанией, и тебя туда пока не приглашают. Как тебя это задевает?'],
    ['old-tradition', 'triggers', 'Близкий человек возобновляет старую традицию с кем-то ещё, а о вашей общей традиции давно не вспоминал. Как тебя это задевает?'],
    ['missed-invite', 'triggers', 'Ты узнаёшь о встрече друзей или родственников по фотографии на следующий день. Как тебя это задевает?'],
    ['confidence', 'triggers', 'Близкий человек делится важной новостью с кем-то другим и рассказывает тебе позже. Как тебя это задевает?'],
    ['left-out', 'thoughts', 'Когда у близкого человека появляются свои шутки с кем-то другим, мелькает ли мысль: «Для меня здесь больше нет места»?'],
    ['ritual', 'thoughts', 'Когда ваши встречи становятся реже, приходит ли мысль: «Мы больше не будем так близки»?'],
    ['belonging', 'needs', 'Насколько тебе важно получать приглашение в общую компанию, даже если иногда ты отказываешься?'],
    ['one-on-one', 'needs', 'Насколько тебе важно иногда проводить время вдвоём вне общей компании или семьи?']
  ]
};
const jealousyBranches = {
  friends: ['needs', 'Если отменённая встреча задела, насколько важно заранее понимать, когда вы увидитесь в следующий раз?'],
  new: ['feelings', 'Когда близкий человек ещё раз вспоминает нового знакомого, какие чувства ты замечаешь в первую минуту?'],
  messages: ['urges', 'Если важная для тебя встреча прерывается перепиской, хочется ли попросить отложить телефон на время разговора?'],
  feed: ['actions', 'После комментария, который задел, случалось ли тебе возвращаться к этой странице и искать новые подробности?'],
  attention: ['thoughts', 'Вспоминая тот вечер в компании, возвращаешься ли ты к мысли: «Возможно, я меньше значу»?'],
  time: ['needs', 'Когда выходные проходят отдельно, насколько важно заранее договориться о времени, которое каждый хотел бы провести вместе?'],
  silence: ['coping', 'До ответа помогает ли тебе переключиться на запланированное дело и вернуться к разговору позже?'],
  inside: ['needs', 'Если тебе не знакома общая история, насколько помогает короткое объяснение, чтобы снова включиться в разговор?'],
  'ex-story': ['feelings', 'Когда разговор о бывших заканчивается, что остаётся с тобой дольше всего?'],
  'ex-photo': ['urges', 'После старой фотографии хочется ли искать другие следы прошлых отношений?'],
  'ex-contact': ['needs', 'Если бывший написал, насколько важно знать, о каких контактах вы оба готовы рассказывать друг другу?'],
  flirt: ['coping', 'Помогает ли тебе обсудить, что каждый считает флиртом, после того как вы оба успели успокоиться?'],
  'new-circle': ['needs', 'Если ты остаёшься вне новой компании, насколько важно сохранить отдельное время для вашей встречи?'],
  'old-tradition': ['coping', 'Помогло бы предложить новую общую традицию, если старая уже не подходит?'],
  'missed-invite': ['thoughts', 'Когда ты видишь фото встречи, появляется ли мысль, что тебя решили исключить, хотя причины ты пока не знаешь?'],
  confidence: ['feelings', 'Когда разговор всё же состоялся, что ты почувствовал(а): облегчение, обиду, что-то ещё?']
};

const jealousyHelp = {
  triggers: ['В ситуациях с изменением планов, чужим вниманием или неопределённостью может быть важно понять, что изменилось и что вам известно.',
    'Назови конкретное событие. Затем проверь, есть ли нарушенная договорённость или сейчас нужно уточнить ожидания.'],
  thoughts: ['Сравнение или ожидание отвержения может появляться при неоднозначных сигналах. Мысль описывает твоё предположение о событии.',
    'Попробуй назвать одну другую возможную причину и один вопрос, который поможет прояснить ситуацию.'],
  feelings: ['Разные чувства могут сосуществовать. Тебе может быть важно, чтобы твоё переживание выслушали.',
    'Выбери одно чувство, которое легче назвать, и попробуй описать его близкому человеку, если хочется.'],
  urges: ['Желание проверить, замолчать или сразу поговорить может появиться в попытке вернуть ясность или защитить себя.',
    'Дай себе паузу между желанием и действием. Спроси, готов ли человек сейчас поговорить, и уважай его ответ.'],
  actions: ['Один поступок описывает конкретную ситуацию. Полезно заметить, как он повлиял на тебя и на отношения.',
    'При разговоре опиши свой поступок и его последствия. Сохраняйте границы личных переписок и свободу выбора.'],
  needs: ['Отмеченные предпочтения показывают, какая ясность, поддержка или свобода важна тебе в описанных ситуациях.',
    'Попроси об одном посильном действии: например, предупреждать о переносе встречи или договориться о времени вдвоём.'],
  history: ['Сходство с прошлым может подсказывать, что стоит обсудить. По ответам нельзя определить причину реакции, наличие травмы или стиль привязанности.',
    'Если хочется, запиши, что в нынешней ситуации похоже на прошлое и что по-другому. Эту тему можно оставить личной.'],
  coping: ['Твои ответы показывают, что уже помогает или что хочется попробовать.',
    'Выбери один небольшой шаг. Договорись с близким человеком, нужна ли помощь, какая именно и в какой момент.']
};
const jealousySignificant = {
  triggers: [1, 2, 3], thoughts: [0, 1], feelings: [0, 1, 2, 3, 4, 5, 6, 7],
  urges: [0, 1], actions: [0, 1], needs: [0, 1], history: [0, 1, 3], coping: [0, 1]
};
const jealousySkip = ['Не было такой ситуации', 'Не хочу отвечать'];
const jealousyFlow = {mode: null, context: null, phase: 'intro', person: 0, index: 0, answers: {}, shares: []};
const jealousyModes = [
  ['solo', 'Личное исследование', 'Поразмышляй о важных для тебя отношениях.'],
  ['romantic', 'Вдвоём с партнёром', 'Обсудите прошлые отношения, доверие и договорённости о верности.'],
  ['close', 'Вдвоём с другом или родственником', 'Обсудите общение, внимание и сохранение близости.']
];

function jealousyReset() {
  Object.assign(jealousyFlow, {mode: null, context: null, phase: 'intro', person: 0, index: 0, answers: {}, shares: []});
}
function jealousyPlan() {
  const questions = Object.entries(jealousyGeneral).flatMap(([group, entries]) =>
    entries.map(([id, prompt]) => ({id, group, prompt})));
  for (const [id, group, prompt] of jealousyContext[jealousyFlow.context]) {
    const index = questions.findLastIndex(question => question.group === group);
    questions.splice(index + 1, 0, {id, group, prompt});
  }
  return questions.flatMap(question => {
    const branch = jealousyBranches[question.id];
    const value = jealousyFlow.answers[question.id]?.[0];
    if (!branch || ![2, 3].includes(value)) return [question];
    return [question, {id: question.id + '-detail', group: branch[0], prompt: branch[1], detail: true}];
  });
}
function jealousyTile() {
  return '<button class="card module" data-action="go:jealousy"><span class="module-icon">' + icon('pair') +
    '</span><strong>' + jealousyTitle + '</strong><span class="fig-arrow">' + icon('arrow') +
    '</span><span class="desc">' + jealousyDescription + '</span></button>';
}
function jealousyView() {
  const flow = jealousyFlow;
  const intro = heading(jealousyTitle, jealousyDescription);
  if (flow.phase === 'intro') {
    return intro + '<div class="grid">' + jealousyModes.filter(([mode]) => mode === 'solo' || !safetyBlock)
      .map(([mode, label, description]) => '<section class="card"><h2>' + label + '</h2><p>' + description +
        '</p>' + btn(mode === 'solo' ? 'Выбрать отношения' : 'Начать вдвоём', 'jealousy-mode:' + mode, 'primary') +
        '</section>').join('') + '</div>' +
      '<section class="panel"><h2>Как проходит исследование</h2><p>В маршруте 43 основных вопроса и до 12 уточнений. Можно пропустить любой вопрос. ' +
      'Ответы живут во вкладке до её закрытия или перезагрузки. Вдвоём вы отвечаете по очереди на одном устройстве. После передачи устройства личные ответы первого человека удаляются из маршрута. ' +
      'Общий экран открывает только согласованные фрагменты, если каждый выбрал, чем поделиться. Можно закончить без обмена.</p>' +
      '<p class="muted">Это авторские вопросы для самоанализа. Они не дают диагноза или числовой оценки ревности.</p>' +
      btn('Публикации и ограничения', 'go:science', 'bare') + '</section>';
  }
  if (flow.phase === 'context') {
    return intro + '<section class="panel"><h2>О каких отношениях ты хочешь подумать?</h2><div class="actions">' +
      btn('О романтических', 'jealousy-context:romantic', 'primary') +
      btn('О дружеских или семейных', 'jealousy-context:close') +
      btn('Назад', 'jealousy-reset', 'bare') + '</div></section>';
  }
  if (flow.phase === 'handoff') {
    return intro + '<section class="panel"><h2>Теперь очередь второго человека</h2><p>Передай устройство. Первые личные ответы уже закрыты. ' +
      'Выбранные фрагменты появятся только после согласия обоих.</p>' + btn('Начать свою часть', 'jealousy-handoff', 'primary') +
      '</section>' + jealousyClose();
  }
  if (flow.phase === 'joint') return intro + jealousyJoint();
  if (flow.phase === 'report') return intro + jealousyReport();
  const questions = jealousyPlan();
  const question = questions[flow.index];
  const options = jealousyChoices[question.group];
  const values = flow.answers[question.id] || [];
  const multiple = question.group === 'feelings';
  const option = (label, index, name, type) => '<label class="option"><input type="' + type +
    '" name="' + name + '" value="' + index + '"' + (values.includes(index) ? ' checked' : '') + '> ' + escape(label) + '</label>';
  return intro + '<div class="narrow"><section class="panel"><p class="eyebrow">' +
    (flow.mode === 'solo' ? '' : (flow.person + 1) + '-я очередь · ') + jealousyGroups[question.group] +
    (question.detail ? ' · Уточнение' : '') + '</p><p class="muted small">Вопрос ' + (flow.index + 1) + ' из ' +
    questions.length + ' по текущему маршруту</p>' + progressBar(flow.index, questions.length) +
    (flow.mode==='solo'?bookmarkButton('jealousy',question.id):'')+'<form id="jealousy-answer"><fieldset><legend><h2>' + escape(question.prompt) + '</h2></legend>' +
    options.map((label, index) => option(label, index, 'answer', multiple ? 'checkbox' : 'radio')).join('') +
    jealousySkip.map((label, index) => option(label, index === 0 ? -1 : -2, multiple ? 'skip' : 'answer', 'radio')).join('') +
    '</fieldset><div class="actions"><button type="submit" class="btn primary">Дальше</button>' +
    (flow.index ? btn('Назад', 'jealousy-prev', 'bare') : '') + btn('Посмотреть результат', 'jealousy-report', 'bare') +
    '</div></form></section>' + jealousyClose() + '</div>';
}

function jealousyClose() {
  return btn('Закрыть и удалить ответы исследования', 'jealousy-close', 'bare');
}
function jealousyAccept(form) {
  const flow = jealousyFlow;
  const questions = jealousyPlan();
  const question = questions[flow.index];
  const fields = new FormData(form);
  const values = fields.has('skip') ? [Number(fields.get('skip'))] : fields.getAll('answer').map(Number);
  if (!values.length) {
    say('Выбери ответ или вариант пропуска.');
    return;
  }
  flow.answers[question.id] = values;
  const nextPlan = jealousyPlan();
  const visible = new Set(nextPlan.map(item => item.id));
  for (const id of Object.keys(flow.answers)) {
    if (!visible.has(id)) delete flow.answers[id];
  }
  if (++flow.index === nextPlan.length) {
    flow.index = nextPlan.length - 1;
    flow.phase = 'report';
  }
  if(flow.mode==='solo') persist();
  go('jealousy');
}
function jealousyCards() {
  const rows = new Map();
  for (const {id, group, prompt} of jealousyPlan()) {
    const values = jealousyFlow.answers[id] || [];
    if (!values.some(value => jealousySignificant[group].includes(value))) continue;
    if (!rows.has(group)) rows.set(group, []);
    rows.get(group).push([prompt, values.map(value => jealousyChoices[group][value]).join(', ')]);
  }
  return rows;
}
function jealousyRenderRows(rows) {
  return '<dl>' + rows.map(([prompt, answer]) => '<dt>' + escape(prompt) + '</dt><dd>' +
    escape(answer) + '</dd>').join('') + '</dl>';
}
function jealousyReport() {
  const flow = jealousyFlow;
  const rows = jealousyCards();
  const content = [...rows].map(([group, entries]) => '<details class="panel" open><summary>' +
    '<strong>' + jealousyGroups[group] + '</strong></summary>' + jealousyRenderRows(entries) +
    '<p>' + jealousyHelp[group][0] + '</p><p><strong>Что можно попробовать.</strong> ' + jealousyHelp[group][1] + '</p></details>').join('');
  const choices = [...rows.keys()].map(group => '<label class="option"><input type="checkbox" name="group" value="' +
    group + '"> ' + jealousyGroups[group] + '</label>').join('');
  return '<section class="panel"><h2>Личный результат</h2><p>Ниже — ответы, в которых ты отметил(а) переживание, действие, потребность или способ справиться. ' +
    'Пропуски не участвуют в выводах. Обзор не определяет, были ли измена или отвержение, и не вычисляет степень ревности.</p>' +
    '<p>Исследования различают мысли, эмоции и поведение и описывают групповые связи с неопределённостью и сравнением. ' +
    'Чтобы разобраться в отдельной ситуации, полезно сверить свои предположения с фактами и обсудить поддержку с согласия другого человека.</p>' +
    btn('Вернуться к вопросам', 'jealousy-resume') + ' ' + btn('Источники', 'go:science', 'bare') + ' ' + (flow.mode==='solo'?btn('Графики и экспорт','go:insights','bare'):'') + '</section>' +
    (content || notice('<p>Пока нет ответов, по которым можно выделить темы для размышления. Можно вернуться к вопросам или закончить здесь.</p>')) +
    '<form id="jealousy-share" class="panel"><h2>' + (flow.mode === 'solo' ? 'Сохранить выбранные разделы' : 'Выбрать, чем поделиться') +
    '</h2><p>Отметь только разделы, ответы из которых готов(а) включить. Все отметки изначально сняты.' +
    (flow.mode === 'solo' ? ' Файл будет обычным текстом.' : ' Остальные ответы будут удалены из этой сессии при переходе дальше.') + '</p>' +
    choices + '<div class="actions">' + (flow.mode === 'solo'
      ? (rows.size ? '<button class="btn primary" type="submit">Скачать выбранное</button>' : '')
      : (rows.size ? '<button class="btn primary" type="submit">Подтвердить обмен и закончить свою часть</button>' : '') +
        btn('Закончить без обмена', 'jealousy-decline', 'bare')) + '</div></form>' + jealousyClose();
}
function jealousyFinishPerson(selection) {
  const flow = jealousyFlow;
  flow.shares.push(selection);
  flow.answers = {};
  flow.index = 0;
  flow.phase = flow.person === 0 ? 'handoff' : 'joint';
  go('jealousy');
}
function jealousyShare(form) {
  const groups = new Set(new FormData(form).getAll('group'));
  const selection = [...jealousyCards()].filter(([group]) => groups.has(group));
  if (!selection.length) {
    say('Выбери хотя бы один раздел.');
    return;
  }
  if (jealousyFlow.mode !== 'solo') {
    jealousyFinishPerson(selection);
    return;
  }
  const lines = selection.flatMap(([group, entries]) => ['\n' + jealousyGroups[group],
    ...entries.map(([prompt, answer]) => prompt + '\n' + answer)]);
  download('ревность-выбранные-ответы.txt', [jealousyTitle, 'Выбранные ответы для самоанализа', ...lines].join('\n'));
}
function jealousyJoint() {
  const {shares, context} = jealousyFlow;
  if (!shares.every(selection => selection.length)) {
    shares.length = 0;
    return '<section class="panel"><h2>Исследование завершено</h2><p>Общий обзор доступен только по взаимному согласию. Личные ответы и фрагменты этой сессии удалены.</p>' +
      btn('К началу', 'jealousy-reset', 'primary') + '</section>';
  }
  const prompts = context === 'romantic'
    ? ['Какие договорённости о контакте с бывшими и о флирте вы оба готовы принять?', 'Как вы можете попросить о подтверждении близости и уважить право другого отказаться?']
    : ['Как дать понять друг другу, что каждый по-прежнему важен, когда встречи проходят отдельно?', 'Какие приглашения или общие планы помогли бы сохранять близость?'];
  return '<section class="panel"><h2>Совместный обзор</h2><p>Доступны только фрагменты, которые вы оба явно разрешили показать. ' +
    'Спросите, удобно ли сейчас обсудить один из них.</p></section><div class="grid">' +
    shares.map((selection, index) => '<section class="card"><h3>' + (index + 1) + '-я очередь</h3>' +
      selection.map(([group, rows]) => '<details><summary>' + jealousyGroups[group] +
        '</summary>' + jealousyRenderRows(rows) + '</details>').join('') + '</section>').join('') +
    '</div><section class="panel"><h2>Вопросы для разговора</h2><ul>' +
    prompts.map(prompt => '<li>' + prompt + '</li>').join('') + '</ul></section>' + jealousyClose();
}
function clearJealousyRun() {
  const personal=jealousyFlow.mode==='solo';
  const saved=profile?.catalog?.personal.jealousy;
  jealousyReset();
  if(personal&&profile?.catalog) {
    delete profile.catalog.personal.jealousy;
    for(const id of Object.keys(profile.catalog.answers)) if(id.startsWith('jealousy-')) delete profile.catalog.answers[id];
    delete profile.catalog.progress.jealousy;
  } else if(saved) Object.assign(jealousyFlow,structuredClone(saved));
  persist();
}
function jealousyAction(action, value) {
  const flow = jealousyFlow;
  switch (action) {
    case 'jealousy-mode':
      if (value !== 'solo' && safetyBlock) return;
      flow.mode = value;
      flow.context = value === 'solo' ? null : value;
      flow.phase = value === 'solo' ? 'context' : 'questions';
      break;
    case 'jealousy-context':
      flow.context = value;
      flow.phase = 'questions';
      break;
    case 'jealousy-handoff':
      flow.person = 1;
      flow.phase = 'questions';
      break;
    case 'jealousy-prev': flow.index = Math.max(0, flow.index - 1); break;
    case 'jealousy-report': flow.phase = 'report'; break;
    case 'jealousy-resume': flow.phase = 'questions'; break;
    case 'jealousy-decline': jealousyFinishPerson([]); return;
    case 'jealousy-reset':
      clearJealousyRun();break;
    case 'jealousy-close':
      openModal('Удалить ответы исследования?', '<p>Ответы и выбранные фрагменты в этой вкладке будут удалены.</p>' +
        modalActions('Удалить'), async () => {
        clearJealousyRun();
        dialog.close();
        go('jealousy');
      });
      return;
    default: return;
  }
  go('jealousy');
}

const analysisSources = {
  autonomy: ['Deci & Ryan (2000). The “What” and “Why” of Goal Pursuits', '10.1207/S15327965PLI1104_01', 'Теория самодетерминации рассматривает автономию и связь с другими как отдельные потребности.'],
  responsiveness: ['Laurenceau, Barrett & Pietromonaco (1998). Intimacy as an Interpersonal Process', '10.1037/0022-3514.74.5.1238', 'Дневниковые исследования связывают переживание близости с самораскрытием и воспринимаемой отзывчивостью.'],
  support: ['Feeney & Collins (2015). A New Look at Social Support', '10.1177/1088868314544222', 'Теоретический обзор различает поддержку в трудностях и поддержку самостоятельных целей.'],
  trust: ['Rempel, Holmes & Zanna (1985). Trust in Close Relationships', '10.1037/0022-3514.49.1.95', 'Авторы различают предсказуемость, надёжность и уверенность в отношениях. Один ответ здесь относится только к обещанию вернуться к разговору.'],
  jealousy: ['Pfeiffer & Wong (1989). Multidimensional Jealousy', '10.1177/026540758900600203', 'Работа разделяет мысли, чувства и поведение в исследованиях ревности. Приложение не применяет оригинальную шкалу.'],
  memory: ['Andersen & Chen (2002). The Relational Self', '10.1037/0033-295X.109.4.619', 'Модель описывает, как сходство с важными людьми из прошлого может активировать ожидания.'],
  regulation: ['Gross (1998). The Emerging Field of Emotion Regulation', '10.1037/1089-2680.2.3.271', 'В модели различаются изменения ситуации, внимания, интерпретации и реакции.'],
  childhood: ['Bethell et al. (2019). Positive Childhood Experiences and Adult Mental and Relational Health', '10.1001/jamapediatrics.2019.3007', 'В ретроспективном популяционном опросе положительный детский опыт был связан с показателями благополучия взрослых. Дизайн не устанавливает причинность.'],
  compassion: ['Neff (2003). Self-Compassion: An Alternative Conceptualization of a Healthy Attitude Toward Oneself', '10.1080/15298860309032', 'Концептуальная статья отличает заботливое отношение к себе, признание общечеловеческого опыта и осознанное внимание к переживаниям.']
};
const analysisRules = [
  {
    id:'support-choice', sources:['support','autonomy'],
    evidence:[['interview','3-0',v=>v.includes(1)],['interview','4-0',v=>v<=2],['interview','4-9',v=>v.includes(0)||v.includes(3)]],
    title:'Конкретная помощь подходит, когда выбор остаётся за тобой',
    observation:'В трудный момент тебе может подойти конкретная помощь. Помощь без просьбы и помощь после вопроса ты оцениваешь по-разному.',
    context:'Стресс, вмешательство без просьбы и способ предложить помощь — три разных обстоятельства.',
    needs:'Облегчение нагрузки, возможность выбирать и сохранять своё решение.',
    resource:'Ты уже обозначил(а), как предложить помощь так, чтобы было легче её принять.',
    alternative:'Реакция может зависеть от срочности, доверия к человеку и того, началось ли действие без согласия.',
    step:'«Можешь предложить конкретный вариант, но сначала спроси, нужен ли он?»'
  },
  {
    id:'cost-gift', sources:['responsiveness'],
    evidence:[['interview','6-0',v=>v.includes(5)],['interview','4-2',v=>v.some(i=>i===2||i===3||i===4)]],
    title:'Подарок важен как знак внимания, а цена может менять реакцию',
    observation:'Ты выбрал(а) подарки среди ценных знаков внимания. В ситуации дорогого подарка появились отдельные вопросы о долге, бюджете или отказе.',
    context:'Общий выбор знаков внимания и конкретная ситуация с дорогим подарком.',
    needs:'Замечать заботу, сохранять возможность отказаться и договариваться о расходах.',
    resource:'Ты отличаешь ценность самого жеста от условий, на которых его принимаешь.',
    alternative:'Неловкость может относиться к конкретной цене, обязательству или обстоятельствам, а бюджет мог измениться.',
    step:'Назови знак внимания, который порадует тебя без финансовой неопределённости.'
  },
  {
    id:'space-connection', sources:['autonomy','responsiveness'],
    evidence:[['interview','6-0',v=>v.includes(2)],['jealousy','need-space',v=>v[0]>=0&&v[0]<=1]],
    title:'Совместное время и время для себя могут быть важны одновременно',
    observation:'Среди ценных знаков внимания ты отметил(а) время вместе. В исследовании ревности выделил(а) и возможность каждого проводить время отдельно.',
    context:'Знаки близости и самостоятельное время в повседневных планах.',
    needs:'Ощущение связи и свобода заниматься своими делами.',
    resource:'В твоих ответах есть два конкретных ориентира для договорённости о времени.',
    alternative:'Нужный баланс может меняться от недели к неделе или зависеть от конкретных отношений.',
    step:'Договоритесь об одном общем плане и отдельно обозначьте время, которым каждый распоряжается сам.'
  },
  {
    id:'pause-talk', sources:['regulation','responsiveness'],
    evidence:[['interview','5-0',v=>v.includes(4)],['interview','3-3',v=>v.includes(2)]],
    title:'Пауза перед разговором и разговор после напряжения',
    observation:'Сначала тебе может помочь успокоиться, а после напряжения — поговорить. Эти ответы относятся к разным этапам разговора.',
    context:'Подготовка к разговору и восстановление после напряжения.',
    needs:'Время, чтобы прийти в себя, и возможность вернуться к контакту.',
    resource:'Ты отметил(а) конкретный способ вернуться к разговору.',
    alternative:'В некоторых ситуациях пауза может быть короче, особенно когда ответ нужен срочно.',
    step:'«Мне нужно немного времени. Давай договоримся, когда вернёмся к разговору».'
  },
  {
    id:'trust-and-jealousy', sources:['trust','jealousy'],
    evidence:[['interview','2-5',v=>v>=4],['jealousy','feeling-mix',v=>v.some(i=>[0,1,2,3,4].includes(i))]],
    title:'Доверие к обещанию и неприятные чувства могут сосуществовать',
    observation:'Тебе относительно легко верить обещанию вернуться к разговору. В другой ситуации, где встреча с кем-то ещё тебя задевает, ты отметил(а) неприятные чувства.',
    context:'Обещание возобновить разговор и внимание близкого человека к другим.',
    needs:'Надёжность договорённостей и возможность говорить о задетых чувствах.',
    resource:'Ты различаешь, чему доверяешь и какая конкретная ситуация вызывает чувство.',
    alternative:'Чувство может относиться к конкретному эпизоду, а ответы могли описывать разных близких людей.',
    step:'Назови ситуацию и чувство, затем спроси о происходящем, сохраняя различие между эмоцией и предположением.'
  },
  {
    id:'calm-across-situations', sources:['jealousy'],
    evidence:[['jealousy','new',v=>v[0]===0],['jealousy','attention',v=>v[0]===0],['jealousy','time',v=>v[0]===0]],
    title:'В трёх ситуациях с чужим вниманием тебе спокойно',
    observation:'Ты отметил(а) спокойствие при новом знакомстве близкого человека, внимании к другому гостю и выходных, проведённых отдельно.',
    context:'Три конкретные ситуации с самостоятельным общением близкого человека.',
    needs:'Твоё спокойствие может сосуществовать с потребностью в ясных договорённостях и близости.',
    resource:'В этих примерах внимание к другим и раздельное время не принесли заметного дискомфорта.',
    alternative:'При другой договорённости, изменении планов или с другим человеком реакция может отличаться.',
    step:'Спроси себя, какие условия помогли сохранять спокойствие в этих ситуациях.'
  },
  {
    id:'no-association-in-examples', sources:['memory','regulation'],
    evidence:[['echoQuestions','e1-0',v=>v===3],['echoQuestions','e2-0',v=>v===3],['echoQuestions','e3-0',v=>v===3]],
    title:'Слова, место и музыка в трёх примерах не вызвали ассоциации',
    observation:'Ты отметил(а) отсутствие ассоциации при знакомом обращении, в ситуации с рестораном и при звуке песни.',
    context:'Три разные подсказки памяти в предложенных ситуациях.',
    needs:'Можно ориентироваться на то, что происходит сейчас, не разыскивая связи с прошлым.',
    resource:'В этих примерах ты смог(ла) отдельно обозначить отсутствие ассоциации.',
    alternative:'Другие детали могут восприниматься иначе. Воспоминания также зависят от обстоятельств и внимания.',
    step:'Если захочешь вернуться к теме, достаточно отмечать ассоциации только тогда, когда они сами возникают.'
  },
  {
    id:'distinguish-memory', sources:['memory','regulation'],
    echo:'unpleasant',
    title:'Знакомая деталь задевает, хотя сейчас есть важное различие',
    observation:'Одна из ситуаций вызвала неприятную или смешанную ассоциацию. В уточнении к этой же ситуации ты указал(а), чем настоящее отличается.',
    context:'Первый выбранный эпизод и вопрос о различии между прошлым и настоящим.',
    needs:'Время на распознавание реакции и ясность о происходящем сейчас.',
    resource:'Ты уже назвал(а) наблюдаемое различие или доступное тебе действие.',
    alternative:'На реакцию могли влиять одновременно совпадение детали и то, что действительно происходило сейчас.',
    step:'Если захочешь обсудить эпизод, отдельно назови знакомую деталь и то, что теперь происходит иначе.'
  },
  {
    id:'memory-and-current-relationship', sources:['memory','regulation'],
    echo:'unpleasant',
    evidence:[['jealousy','history-prev',v=>v[0]===0]],
    title:'Сходство с прошлым отмечено в двух исследованиях',
    observation:'Ты отметил(а) знакомую эмоциональную ассоциацию, назвал(а) отличие от прошлого и отдельно указал(а), что некоторые ситуации напоминают прежнюю нарушенную договорённость.',
    context:'Ассоциации в «Отголосках» и собственное описание прошлого опыта в исследовании ревности.',
    needs:'Ясность, возможность проверить настоящее и выбирать, чем делиться.',
    resource:'Ты отделяешь описание сходства от наблюдаемого различия.',
    alternative:'Ответы могут относиться к разным эпизодам. Их нельзя использовать для установления одной причины.',
    step:'Отметь, к какому эпизоду относится каждая из реакций. Если общего эпизода нет, оставь эти ответы отдельными.'
  }
];

function analysisInput() {
  const sources = {};
  if(profile) sources.interview = Object.fromEntries(itinerary(profile.answers).filter(id=>substantive(profile.answers[id])).map(id=>[
    id,{value:profile.answers[id].value, prompt:bank[id].prompt, answer:answerText(bank[id],profile.answers[id])}
  ]));
  if(jealousyFlow.mode==='solo'&&jealousyFlow.context&&moduleOwnerMatches('jealousy')) {
    sources.jealousy=Object.fromEntries(jealousyPlan().filter(q=>jealousyFlow.answers[q.id]?.every(value=>value>=0)).map(q=>[
      q.id,{value:jealousyFlow.answers[q.id],prompt:q.prompt,answer:jealousyFlow.answers[q.id].map(i=>jealousyChoices[q.group][i]).join(', ')}
    ]));
  }
  if(moduleOwnerMatches('echo')) {
    sources.echoQuestions=Object.fromEntries(echoQuestions.filter(q=>Number.isInteger(echo.answers[q.id])&&echo.answers[q.id]<4).map(q=>[
      q.id,{research:'echo',value:echo.answers[q.id],prompt:q.text,answer:q.options[echo.answers[q.id]]}
    ]));
    const plan=echoPlan();
    const detail=plan.find(q=>q.subject&&q.id.endsWith(':detail:8'));
    if(detail&&[0,1,2].includes(echo.answers[detail.id])) {
      const first=echoQuestions.find(question=>detail.id.startsWith(question.id+':'));
      if(first) sources.echo=[
        {research:'echo', id:first.id, prompt:first.text, answer:first.options[echo.answers[first.id]]},
        {research:'echo', id:detail.id, prompt:detail.text, answer:detail.options[echo.answers[detail.id]]}
      ];
    }
  }
  return sources;
}
function analyzeEvidence(input) {
  return analysisRules.flatMap(rule=>{
    const evidence = [];
    for(const [research,id,test] of rule.evidence??[]) {
      const item=input[research]?.[id];
      if(!item||!test(item.value)) return [];
      evidence.push({...item,research:item.research??research,id});
    }
    if(rule.echo) {
      if(input.echo?.length!==2) return [];
      evidence.push(...input.echo);
    }
    return [{...rule,evidence,researches:[...new Set(evidence.map(item=>item.research))]}];
  });
}
function observationText(result) {
  return '<p>'+escape(result.observation)+'</p><dl><dt>В каких ситуациях</dt><dd>'+escape(result.context)+
    '</dd><dt>Что может быть важно</dt><dd>'+escape(result.needs)+'</dd><dt>На что можно опереться</dt><dd>'+escape(result.resource)+
    '</dd><dt>Как обсудить с близким человеком</dt><dd>'+escape(result.step)+'</dd></dl>';
}
function observationEvidence(result) {
  return '<p>Основание — '+result.evidence.length+' отдельных ответа'+
    '. Это сочетание в отмеченных ситуациях. Частота за их пределами неизвестна.</p>'+
    jealousyRenderRows(result.evidence.map(item=>[researchTitles[item.research]+': '+item.prompt,item.answer]))+
    '<p><strong>Другое возможное объяснение.</strong> '+escape(result.alternative)+'</p>';
}
function observationScience(result) {
  return '<ul>'+result.sources.map(id=>{
    const [title,doi,summary]=analysisSources[id];
    return '<li>'+link('https://doi.org/'+doi,title)+'<p class="muted small">'+escape(summary)+'</p></li>';
  }).join('')+'</ul><p>По ответам нельзя определить причину реакции, историю другого человека или клиническое состояние.</p>';
}
const reportFavorites=new Map();
function activeFavorites() {
  const owner=profile?.id??null;
  if(!reportFavorites.has(owner)) reportFavorites.set(owner,new Set());
  return reportFavorites.get(owner);
}
function analysisPanels(results, includeEmpty=true) {
  if(!results.length) return includeEmpty?notice('<p>Пока нет набора ответов, достаточного для этих наблюдений. Пропуски не участвуют в анализе.</p>'):'';
  return results.map(result=>'<section class="panel"><h3>'+escape(result.title)+'</h3>'+
    btn(activeFavorites().has(result.id)?'Убрать из избранного':'В избранное','favorite:'+result.id,'bare')+
    '<div class="stack">'+
    '<details><summary>Объяснение и поддержка</summary>'+observationText(result)+'</details>'+
    '<details><summary>Конкретные ответы и другие объяснения</summary>'+observationEvidence(result)+'</details>'+
    '<details><summary>Источники и ограничения</summary>'+observationScience(result)+'</details></div></section>').join('');
}
function bundleBackup(action) {
  const opening=action==='open';
  if(accountIdentity()&&!profile&&!opening){say('Сначала разблокируй личную копию.');return;}
  const includeOption=!opening&&hasPrivateLocalData()&&adultUnlocked()?'<label class="option"><input type="checkbox" name="include-intimate"> Включить интимные ответы в зашифрованный локальный файл</label>':'';
  openModal(opening?'Открыть личную копию':'Скачать личную копию',
    '<p>'+(opening?'Открытые личные данные будут заменены содержимым файла. Облачная копия не изменится.':
      'Файл содержит открытые данные личного профиля и собственные записи исследований. Сохрани отдельный пароль шифрования.')+'</p>'+
    (opening?'<label class="field">Файл<input name="backup" type="file" accept=".deeper" required></label>':'')+
    passwordField('Пароль копии',opening?1:12,opening?'off':'new-password')+
    (opening?'<label class="option"><input type="checkbox" required> Заменить открытые ответы</label>':includeOption)+
    modalActions(opening?'Открыть':'Скачать'),async fields=>{
    if(opening) {
      if(automaticSync?.busy) throw new Error('Дождись завершения сохранения.');
      const file=fields.get('backup');
      if(!file?.size||file.size>2000000) throw new Error('Поддерживается зашифрованный файл размером до 2 МБ.');
      const data=await unseal(await file.text(),fields.get('password'),'sync');
      stopAutomaticSync();
      onlineRestore(data,true);
    } else {
      const sealed=await seal(onlineSnapshot(fields.has('include-intimate')),fields.get('password'),'sync');
      if(new Blob([sealed]).size>2000000) throw new Error('Копия слишком большая. Сохрани дневник отдельно в конструкторе отчётов.');
      download('личная-копия.deeper',sealed);
    }
    dialog.close();go('world');
  });
}
function worldView() {
  const results=allResearchObservations();
  const links=results.filter(item=>item.researches.length>1);
  return heading('Мой внутренний мир','Посмотри, какие потребности, границы и способы поддержки связаны с отмеченными ситуациями.')+
    connectionsPortrait()+'<section class="panel"><h2>Маршрут исследований</h2><p>Можно открыть любой модуль отдельно. Чтобы связать ответы разных модулей, начни их из одного личного профиля.</p><div class="actions">'+
    btn('Общий углублённый маршрут','catalog-combined','primary')+btn('Знакомство с собой','go:interview')+btn(jealousyTitle,'go:jealousy')+btn(echoTitle,'go:echo')+btn('Графики и отчёты','go:insights')+'</div></section>'+
    '<section class="panel"><h2>Личная резервная копия</h2><p>Зашифрованный файл открывается на другом устройстве с тем же паролем.</p><div class="actions">'+
    btn('Скачать копию','world-backup:save')+btn('Открыть копию','world-backup:open')+'</div></section>'+
    catalogWorld()+'<section class="panel"><h2>Как связаны мои ответы</h2><p>Здесь появляются сочетания между исследованиями. Для вывода нужны все ответы, предусмотренные правилом.</p>'+
    (links.length?jealousyRenderRows(links.map(item=>[item.title,item.researches.map(id=>researchTitles[id]).join(' ↔ ')])):'')+'</section>'+
    analysisPanels(links)+'<h2>Наблюдения внутри исследований</h2>'+analysisPanels(results.filter(item=>item.researches.length===1))+
    (activeFavorites().size?'<h2>Избранное</h2>'+analysisPanels(results.filter(item=>activeFavorites().has(item.id))):'')+bookmarksView()+runHistoryView();
}
function analysisLibrary() {
  return '<section class="panel"><h2>Источники правил анализа</h2><ul>'+Object.values(analysisSources).map(([title,doi,summary])=>
    '<li>'+link('https://doi.org/'+doi,title)+'<p>'+escape(summary)+'</p></li>').join('')+'</ul></section>';
}
const savedRuns=new Map();
const questionBookmarks=new Map();
function collectionFor(map,fallback) {
  const owner=profile?.id??null;
  if(!map.has(owner)) map.set(owner,fallback);
  return map.get(owner);
}
function radarChart() {
  if(!profile) return '';
  const axes=[['3-2','Назвать чувство'],['4-3','Попросить о помощи'],['4-10','Отказаться от помощи'],['5-2','Сказать, что задело']]
    .filter(([id])=>profile.answers[id]?.type==='s').map(([id,label])=>({id,label,value:profile.answers[id].value}));
  if(axes.length<3) return '';
  function point(index,radius) {
    const angle=Math.PI*2*index/axes.length-Math.PI/2;
    return (140+radius*Math.cos(angle)).toFixed(1)+','+(140+radius*Math.sin(angle)).toFixed(1);
  }
  const rings=[1,2,3,4,5].map(level=>'<polygon points="'+axes.map((_,i)=>point(i,20*level)).join(' ')+'" fill="none" stroke="var(--control-border)" stroke-width="1"/>').join('');
  return '<figure class="panel"><figcaption><strong>Как легко говорить о чувствах и помощи</strong><p class="muted small">Только отвеченные вопросы с общими якорями шкалы: 1 — «Совсем нет», 5 — «В полной мере». Каждая ось показывает один ответ.</p></figcaption>'+
    '<svg class="answer-radar" viewBox="0 0 280 280" aria-hidden="true">'+rings+
    '<polygon points="'+axes.map((axis,i)=>point(i,axis.value*20)).join(' ')+'" fill="var(--accent)" fill-opacity=".26" stroke="var(--accent)" stroke-width="3"/>'+
    axes.map((_,i)=>'<text x="'+point(i,122).split(',')[0]+'" y="'+point(i,122).split(',')[1]+'" text-anchor="middle" dominant-baseline="middle" fill="var(--ink)">'+(i+1)+'</text>').join('')+
    '</svg><ol>'+axes.map(axis=>'<li>'+escape(axis.label)+' · '+axis.value+' из 5</li>').join('')+'</ol></figure>';
}
function currentRows(id) {
  if(id==='echo'&&moduleOwnerMatches('echo')) return echoPlan().filter(q=>{
    const value=echo.answers[q.id];
    return Number.isInteger(value)&&value<(q.subject?q.options.length-1:4);
  }).map(q=>[q.text,q.options[echo.answers[q.id]]]);
  if(id==='jealousy'&&moduleOwnerMatches('jealousy')&&jealousyFlow.mode==='solo'&&jealousyFlow.context)
    return jealousyPlan().filter(q=>jealousyFlow.answers[q.id]?.every(value=>value>=0)).map(q=>[
      q.prompt,jealousyFlow.answers[q.id].map(i=>jealousyChoices[q.group][i]).join(', ')
    ]);
  return researchSections(id).flatMap(section=>section.rows);
}
function archivedRunComparison(eligible){
  const comparable=eligible.filter(({run})=>run.methodVersion&&!isIntimateResearch(run.research));
  const options=comparable.filter(({run})=>comparable.some(({run:other})=>other!==run&&
    other.research===run.research&&other.methodVersion===run.methodVersion&&other.context===run.context));
  if(!options.length)return '';
  const choices='<option value="">Выбери прохождение</option>'+options.map(({run,i})=>
    '<option value="'+i+'">'+escape(researchTitles[run.research]+' · '+dateTimeLabel(run.date))+'</option>').join('');
  return '<details><summary>Сравнить две архивные попытки</summary>'+
    '<label class="field">Первое прохождение<select data-history-run="first">'+choices+'</select></label>'+
    '<label class="field">Второе прохождение<select data-history-run="second">'+choices+'</select></label>'+
    '<div id="archive-comparison" aria-live="polite"></div></details>';
}
function updateArchivedComparison(form){
  const output=form.querySelector('#archive-comparison');
  const indices=[...form.querySelectorAll('[data-history-run]')].map(control=>control.value);
  const runs=collectionFor(savedRuns,[]);
  const [first,second]=indices.map(index=>index===''?null:runs[Number(index)]);
  if(!first||!second){output.replaceChildren();return;}
  if(first===second||isIntimateResearch(first.research)||!first.methodVersion||
    first.research!==second.research||first.methodVersion!==second.methodVersion||first.context!==second.context){
    output.textContent='Выбери две разные попытки одного исследования той же версии и контекста.';
    return;
  }
  const previous=new Map(first.rows);
  const common=second.rows.filter(([prompt])=>previous.has(prompt));
  const same=common.filter(([prompt,answer])=>previous.get(prompt)===answer).length;
  output.innerHTML=changeReading(...[first,second].sort((a,b)=>Date.parse(a.date)-Date.parse(b.date)))+(common.length?'<p>Совпали '+same+' из '+common.length+' ответов на общие вопросы.</p>'+
    jealousyRenderRows(common.filter(([prompt,answer])=>previous.get(prompt)!==answer)
      .map(([prompt,answer])=>[prompt,'Первое: '+previous.get(prompt)+' / Второе: '+answer])):
    '<p>В этих прохождениях нет общих вопросов с ответами.</p>');
}
function runHistoryView() {
  const runs=collectionFor(savedRuns,[]);
  const eligible=runs.map((run,i)=>({run,i})).filter(({run})=>!isIntimateResearch(run.research)||adultUnlocked());
  if(!eligible.length)return '';
  return '<section class="panel"><h2>История прохождений</h2><p>Здесь только исследования, которые ты сам(а) сохранил(а) перед новым прохождением.</p>'+
    (eligible.some(({run})=>!isIntimateResearch(run.research))?btn('Скачать историю обычных исследований','world-export-history','bare'):'')+
    archivedRunComparison(eligible)+eligible.map(({run,i})=>{
      const study=run.research.startsWith('study-')?catalogById[run.research.slice(6)]:null;
      const entry=study&&profile?.catalog?.progress?.[study.id];
      const comparable=entry?.completed&&run.methodVersion&&entry.methodVersion===run.methodVersion&&
        (study.id!=='jealousy'||run.context===jealousyFlow.context);
      const current=new Map(comparable?currentRows(run.research):[]);
      const common=run.rows.filter(([prompt])=>current.has(prompt));
      const same=common.filter(([prompt,answer])=>current.get(prompt)===answer).length;
      const comparison=common.length?'<figure><figcaption>Сравнение с текущими ответами</figcaption><ul class="vertical-comparison">'+
        [['Совпали',same],['Изменились',common.length-same]].map(([label,count])=>
          '<li><span class="vertical-track" aria-hidden="true"><i style="height:'+(count/common.length*100)+'%"></i></span><span>'+label+' · '+count+'</span></li>').join('')+
        '</ul><p class="muted small">Сравниваются только вопросы с ответами в обоих прохождениях. Совпадение означает буквальное равенство.</p></figure>'+
        jealousyRenderRows(common.filter(([prompt,answer])=>current.get(prompt)!==answer)
          .map(([prompt,answer])=>[prompt,'Раньше: '+answer+' / Сейчас: '+current.get(prompt)])) :
        '<p>'+(comparable?'Пока нет общих вопросов с ответами.':'Для сравнения нужна завершённая попытка той же версии и, где применимо, в том же контексте.')+'</p>';
      return '<details><summary>'+escape(researchTitles[run.research])+' · '+escape(new Date(run.date).toLocaleString('ru-RU'))+'</summary>'+
        [run.note,run.journal?.sentence,run.journal?.rating,run.journal?.reason].filter(Boolean).map(t=>'<p>'+escape(t)+'</p>').join('')+(comparable&&!study.private?changeReading(run,currentAttempt(study)):'')+comparison+(run.sections?.length?'<details><summary>Отчёт прошлого прохождения</summary>'+
          run.sections.map(section=>'<section><h3>'+escape(section.title)+'</h3>'+scoreSectionView(section)+
            (section.note?'<p>'+escape(section.note)+'</p>':'')+'</section>').join('')+'</details>':'')+
        '<details><summary>Ответы прошлого прохождения</summary>'+jealousyRenderRows(run.rows)+'</details>'+btn('Убрать из истории','world-remove-run:'+i,'bare')+'</details>';
    }).join('')+'</section>';
}
function repeatResearch(id) {
  if(!['interview','echo','jealousy'].includes(id)||!currentRows(id).length) return;
  if(automaticSync?.busy){say('Дождись завершения текущего сохранения.');return;}
  openModal('Начать новое прохождение?', '<p>Текущие ответы будут очищены в выбранном исследовании. Их можно оставить в истории и сравнить с новыми. Дневник и другие исследования продолжат работать отдельно.</p>'+
    '<label class="option"><input type="checkbox" name="archive" checked> Сохранить ответы в истории</label>'+modalActions('Начать заново'),async fields=>{
    stopAutomaticSync();
    if(fields.has('archive')) {
      const runs=collectionFor(savedRuns,[]);
      runs.unshift({research:id,date:new Date().toISOString(),rows:currentRows(id).slice(0,200)});

    }
    if(id==='interview'&&profile) {
      Object.assign(profile,{answers:{},cursor:null,section:null,done:false,selection:[]});
      questionId='';questionSection=null;
      await updateProfile();
    }
    if(id==='echo') Object.assign(echo,{phase:'questions',index:0,answers:{}});
    if(id==='jealousy') {const context=jealousyFlow.context;jealousyReset();Object.assign(jealousyFlow,{context,mode:'solo',phase:'questions'});}
    dialog.close();go(id);
  });
}
function bookmarkButton(module,id) {
  const has=collectionFor(questionBookmarks,[]).some(item=>item.module===module&&item.id===id);
  return btn(has?'Убрать закладку':'В закладки','question-bookmark:'+module+'~'+id,'bare');
}
function lookupBookmark(item) {
  if(item.module==='interview'&&profile) return itinerary(profile.answers).includes(item.id)?bank[item.id]?.prompt:null;
  if(item.module==='echo') return echoPlan().find(q=>q.id===item.id)?.text;
  if(item.module==='jealousy'&&jealousyFlow.mode==='solo'&&jealousyFlow.context) return jealousyPlan().find(q=>q.id===item.id)?.prompt;
  return null;
}
function bookmarksView() {
  const marks=collectionFor(questionBookmarks,[]);
  if(!marks.length) return '';
  return '<section class="panel"><h2>Закладки</h2><ul>'+marks.map((mark,i)=>{
    const text=lookupBookmark(mark);
    return '<li>'+(text?btn(text,'world-open-bookmark:'+i):'<span class="muted">Вопрос пока отсутствует в текущем маршруте.</span>')+
      ' '+btn('Убрать','world-remove-bookmark:'+i,'bare')+'</li>';
  }).join('')+'</ul></section>';
}
function toggleBookmark(module,id) {
  if(!lookupBookmark({module,id})) return;
  const marks=collectionFor(questionBookmarks,[]);
  const i=marks.findIndex(mark=>mark.module===module&&mark.id===id);
  if(i>=0) marks.splice(i,1);
  else if(marks.length<40) marks.push({module,id});
  else {say('Сначала удали одну из старых закладок.');return;}
  const existing=document.querySelector('[data-action="question-bookmark:'+CSS.escape(module+'~'+id)+'"]');
  if(existing) existing.textContent=i>=0?'В закладки':'Убрать закладку';
  say(i>=0?'Закладка удалена.':'Закладка сохранена.');
}
function openBookmark(index) {
  const mark=collectionFor(questionBookmarks,[])[index];
  if(!mark||!lookupBookmark(mark)) return;
  if(mark.module==='interview') {questionSection=null;questionId=mark.id;}
  if(mark.module==='echo') {echo.phase='questions';echo.index=echoPlan().findIndex(q=>q.id===mark.id);}
  if(mark.module==='jealousy') {jealousyFlow.phase='questions';jealousyFlow.index=jealousyPlan().findIndex(q=>q.id===mark.id);}
  go(mark.module);
}

const moduleOwner = {echo:undefined, jealousy:undefined};
const previousModules = {echo:new Map(),jealousy:new Map()};
function moduleOwnerMatches(module) { return moduleOwner[module]===(profile?.id??null); }
function selectModuleOwner(module) {
  const next=profile?.id??null;
  const previous=moduleOwner[module];
  if(previous===next) return;
  if(module==='echo') {
    if(previous!==undefined) previousModules.echo.set(previous,echo);
    echo=previousModules.echo.get(next)??(profile?.catalog?.personal.echo?structuredClone(profile.catalog.personal.echo):null)??{phase:'intro',index:0,answers:{},journal:[]};
    previousModules.echo.delete(next);
  } else {
    if(previous!==undefined) previousModules.jealousy.set(previous,structuredClone(jealousyFlow));
    jealousyReset();
    const saved=previousModules.jealousy.get(next)??(profile?.catalog?.personal.jealousy?structuredClone(profile.catalog.personal.jealousy):null);
    if(saved) Object.assign(jealousyFlow,saved);
    previousModules.jealousy.delete(next);
  }
  moduleOwner[module]=next;
}

const echoTitle = 'Отголоски прошлого';
const echoGroups = [
  ['Внешность и предметы', [
    'На близком человеке одежда такого же цвета и фасона, как у человека из прошлого.',
    'На пляже ты замечаешь знакомый рисунок купальника.',
    'Чьё-то кольцо или цепочка похожи на украшение, которое ты когда-то подарил(а).',
    'Новая причёска близкого человека неожиданно напоминает о прежнем знакомом.',
    'В прихожей лежит аксессуар той же модели, что был у человека из прошлого.',
    'На полке стоит подарок, похожий на тот, что ты получил(а) в прошлых отношениях.'
  ]],
  ['Слова и интонации', [
    'Близкий человек случайно называет тебя знакомым ласковым прозвищем.',
    'Ты слышишь пожелание спокойной ночи, которое раньше часто получал(а) от другого человека.',
    'В признании в любви встречается фраза, связанная у тебя с прошлым.',
    'В компании кто-то повторяет шутку, которую любил человек из прошлого.',
    'В споре звучит знакомое «давай потом», хотя обстоятельства изменились.',
    'Близкий человек говорит спокойные слова, но с интонацией, которую ты узнаёшь.'
  ]],
  ['Места и события', [
    'Близкий человек предлагает встретиться в ресторане, где раньше проходили важные для тебя встречи.',
    'Вы приезжаете в город, связанный с прошлыми отношениями.',
    'На прогулке вы случайно проходите мимо места прежних свиданий.',
    'План поездки повторяет маршрут, которым ты уже ездил(а) с другим человеком.',
    'На новой фотографии ты замечаешь сходство с кадром из прошлого.',
    'Предлагают отметить праздник так же, как его отмечали в твоих прежних отношениях.'
  ]],
  ['Сенсорные детали', [
    'В общественном месте звучит песня, связанная с конкретным периодом твоей жизни.',
    'На улице ты чувствуешь запах знакомого парфюма.',
    'Незнакомый голос похож по тембру на голос важного для тебя человека из прошлого.',
    'Прикосновение к плечу неожиданно воспринимается как знакомый жест.',
    'Вечером раздаётся звук ключей, который напоминает о другом доме.',
    'Свет и цвет комнаты похожи на обстановку, которую ты давно не видел(а).'
  ]],
  ['Поступки и перемены', [
    'После разговора близкий человек надолго замолкает, не объясняя паузу.',
    'Настроение близкого человека резко меняется, и тебе вспоминается похожий момент.',
    'Встречу отменяют за час, как когда-то поступал другой человек.',
    'В споре человек повышает голос, хотя спор идёт о другой теме.',
    'После трудного разговора близкий человек неожиданно приносит чай или предлагает помощь.',
    'Тебе дают обещание, похожее на то, которое кто-то раньше не смог выполнить.'
  ]],
  ['Своё в нынешних отношениях', [
    'Вы выбираете новое общее занятие, и тебе хочется придумать собственный маленький ритуал.',
    'Близкий человек предлагает новое обращение, и оно кажется особенным именно для вас.',
    'Повторяется знакомый романтический жест, но в этот раз он воспринимается иначе.',
    'Ты замечаешь сходство между людьми из настоящего и прошлого и одновременно видишь важное различие.',
    'Вместо привычного праздника тебе хочется придумать новый способ проводить время вместе.',
    'В знакомой ситуации близкий человек спрашивает, чего тебе сейчас хочется, и учитывает ответ.'
  ]],
  ['Тепло и поддержка', [
    'Домашнее блюдо напоминает тебе о времени, когда кто-то о тебе заботился.',
    'Знакомая мелодия приносит приятную ностальгию.',
    'Тебя выслушивают до конца, как это когда-то делал важный для тебя человек.',
    'В дружбе или отношениях ты сохраняешь привычку, которую помнишь с благодарностью.',
    'Чей-то спокойный разговор о разногласиях напоминает пример, на который тебе хочется равняться.',
    'Из прошлого приходит воспоминание о поддержке, которая помогла тебе справиться с трудным периодом.'
  ]]
];
const echoOptions = ['Знакомо и приятно', 'Знакомо и неприятно', 'Вызывает смешанные чувства', 'Не вызывает ассоциации', 'Такого не было', 'Пропустить'];
const echoDetails = [
  ['Что первым напомнило о прошлом?', ['Слова или голос', 'Запах, звук или прикосновение', 'Место, предмет или внешний вид', 'Поступок или перемена', 'Трудно сказать']],
  ['К какому периоду относится ассоциация?', ['Детство или подростковый возраст', 'Предыдущие отношения', 'Дружба или семья во взрослом возрасте', 'Другой период', 'Связь неясна']],
  ['Какое чувство было заметнее всего?', ['Тревога', 'Печаль', 'Злость', 'Смущение', 'Тепло', 'Ностальгия', 'Другое чувство']],
  ['Какая мысль появилась первой?', ['Это может повториться', 'Здесь похоже, но люди другие', 'Мне хочется разобраться', 'Это дорогая мне память', 'Мысль было трудно уловить']],
  ['Что вспомнилось яснее?', ['Человек', 'Событие', 'Телесное ощущение или настроение', 'Только смутное чувство']],
  ['Что хотелось сделать?', ['Отойти или сделать паузу', 'Уточнить, что происходит', 'Проговорить переживание', 'Сохранить его при себе', 'Продолжить как обычно']],
  ['Что вызывало опасения в тот момент?', ['Отдаления', 'Повторения спора или другой неприятной ситуации', 'Что тебя не услышат', 'Ничего конкретного']],
  ['Что произошло сейчас, если смотреть только на то, что можно было заметить?', ['Договорённость действительно нарушили', 'Обстановка напомнила прошлое', 'Случившееся пока неоднозначно', 'Произошло что-то приятное']],
  ['Что заметнее всего отличало настоящее от прошлого?', ['Поведение человека', 'Я мог(ла) уточнить или остановиться', 'Мои потребности или условия изменились', 'Различия пока трудно назвать']],
  ['Как долго сохранялось переживание?', ['Несколько мгновений', 'Часть разговора или встречи', 'До конца дня', 'Возвращалось позже', 'Трудно сказать']],
  ['Что помогло справиться или почувствовать себя увереннее?', ['Пауза', 'Вопрос о том, что происходит', 'Разговор со знакомым человеком', 'Вспомнить, чем настоящее отличается', 'Пока ничего']],
  ['Хочется ли рассказать об этой ассоциации?', ['Только о том, что чувствовал(а)', 'Только о нужной поддержке', 'Хочется описать саму ситуацию', 'Предпочитаю оставить личным']],
  ['Какого отклика хотелось бы?', ['Чтобы меня выслушали', 'Чтобы помогли прояснить ситуацию', 'Чтобы дали время и пространство', 'Чтобы спросили, нужна ли помощь', 'Поддержка сейчас не нужна']]
];
const echoSources = [
 ['Berntsen (1996). Involuntary Autobiographical Memories', '10.1002/(SICI)1099-0720(199610)10:5<435::AID-ACP408>3.0.CO;2-L', 'Непроизвольное воспоминание может появляться на фоне текущих событий.'],
 ['Conway & Pleydell-Pearce (2000). The construction of autobiographical memories in the self-memory system', '10.1037/0033-295X.107.2.261', 'Автобиографическое воспоминание зависит от процесса извлечения и текущего контекста. Оно не служит проверкой точности события.'],
 ['Andersen & Chen (2002). The relational self: An interpersonal social-cognitive theory', '10.1037/0033-295X.109.4.619', 'Признаки нового знакомого могут напоминать о значимых людях. Это гипотеза о межличностных ожиданиях, а не объяснение каждого случая.'],
 ['Phelps & LeDoux (2005). Contributions of the amygdala to emotion processing', '10.1016/j.neuron.2005.09.025', 'Обзор связывает эмоциональную обработку с вниманием и памятью. Приложение не выводит нейронный механизм из ответов.'],
 ['Dunsmoor & Paz (2015). Fear Generalization and Anxiety', '10.1016/j.biopsych.2015.04.010', 'Исследования различают перенос реакции по сходству и способность различать обстоятельства. Лабораторные результаты не используют для диагноза.'],
 ['Herz & Schooler (2002). A naturalistic study of autobiographical memories evoked by olfactory and visual cues', '10.2307/1423672', 'Запахи могут служить подсказками автобиографической памяти.'],
 ['Gross (1998). The Emerging Field of Emotion Regulation', '10.1037/1089-2680.2.3.271', 'Варианты поддержки и остановки помогают обсудить выбор способов регуляции.']
];
const echoQuestions = echoGroups.flatMap(([label, questions], group) =>
  questions.map((text, index) => ({id: 'e' + group + '-' + index, group, text, options: echoOptions})));
const echoFields = [
 ['event','Что произошло'], ['cue','Какая деталь вызвала реакцию'], ['memory','О чём напомнило'],
 ['emotion','Какие эмоции возникли'], ['thought','Какая мысль появилась'], ['urge','Чего хотелось'],
 ['action','Как ты поступил(а)'], ['help','Что помогло'], ['difference','Чем настоящее отличается от прошлого'],
 ['discussion','Что хотелось бы обсудить или оставить личным']
];
const journalDraftFields=[['category',80],...echoFields.map(([key])=>[key,1000])];
function validateJournalDraft(input){
  return Object.fromEntries(journalDraftFields.flatMap(([key,size])=>typeof input?.[key]==='string'?[[key,input[key].slice(0,size)]]:[]));
}
let echo = {phase:'intro', index:0, answers:{}, journal:[]};
function echoPlan() {
  const subject = echoQuestions.find(q => [1,2].includes(echo.answers[q.id]));
  return subject ? [...echoQuestions, ...echoDetails.map(([text, options], i) =>
    ({id: subject.id + ':detail:' + i, group: subject.group, text, options:[...options, 'Пропустить'], subject:subject.text}))] : echoQuestions;
}
function echoSections() {
  const result = echoGroups.map(([title], group) => {
    const questions = echoQuestions.filter(q => q.group === group && [0,1,2].includes(echo.answers[q.id]));
    if (!questions.length) return null;
    const amounts = [0,1,2].map(value => questions.filter(q => echo.answers[q.id] === value).length);
    return {title, rows:questions.map(q => [q.text, q.options[echo.answers[q.id]]]), counts:amounts,
      note: 'Отмечено приятных ассоциаций: ' + amounts[0] + ', неприятных: ' + amounts[1] + ', смешанных: ' + amounts[2] +
        '. Сравни, что именно повторяется в этих ситуациях и что отличает их от прежнего опыта.'};
  }).filter(Boolean);
  const details = echoPlan().filter(q => q.subject && Number.isInteger(echo.answers[q.id]) && echo.answers[q.id] < q.options.length - 1);
  if (details.length) {
    const getDetail=index=>{
      const question=details.find(q=>q.id.endsWith(':detail:'+index));
      return question?.options[echo.answers[question.id]]??'';
    };
    const remarks=[
      getDetail(2)?'В этом эпизоде ты отметил(а) чувство: '+getDetail(2).toLowerCase()+'.':'',
      getDetail(3)?'Первая замеченная мысль: «'+getDetail(3)+'». Сопоставь её с тем, что действительно произошло.':'',
      getDetail(10)?'На вопрос о том, что помогает, ты выбрал(а): «'+getDetail(10)+'».':'',
      getDetail(12)?'Желаемый отклик: «'+getDetail(12)+'». Можно рассказать об этом пожелании, сохранив сам эпизод личным.':''
    ].filter(Boolean);
    result.push({title:'Одна ассоциация подробнее', rows:[[details[0].subject,'Ситуация для уточнения'],...details.map(q=>[q.text,q.options[echo.answers[q.id]]])],
      note:remarks.join(' ')||'Раздели в этом эпизоде наблюдаемое событие, знакомую деталь и реакцию на неё.'});
  }
  return result;
}
function echoTile() {
  return '<button class="card module" data-action="go:echo"><span class="module-icon">'+icon('moon')+'</span><strong>'+echoTitle+
    '</strong><span class="fig-arrow">'+icon('arrow')+'</span><span class="desc">Воспоминания, ассоциации и эмоциональные реакции.</span></button>';
}
function echoView() {
  const intro = heading(echoTitle, 'Знакомые слова, места и жесты иногда напоминают о прошлом. Исследуй, что ты замечаешь и что помогает отличить нынешнюю ситуацию.');
  if(echo.phase === 'unique') {
    const questions=echoQuestions.filter(q=>q.group===5);
    const answered=questions.filter(q=>Number.isInteger(echo.answers[q.id])&&echo.answers[q.id]<4);
    return intro+'<section class="panel"><h2>Что делает эти отношения особенными</h2><p>Здесь собраны ситуации об обращениях, традициях и знакомых жестах. Сходство с прошлым само по себе не определяет, что значит жест сейчас.</p>'+
      jealousyRenderRows(answered.map(q=>[q.text,q.options[echo.answers[q.id]]]))+
      '<ul><li>Какое место или воспоминание особенно для вас обоих?</li><li>Есть ли подарок, который ценен своим значением?</li><li>Какой знакомый жест вы хотели бы наполнить новым смыслом?</li></ul>'+btn('Открыть вопросы о традициях','echo-unique-first','primary')+
      ' '+btn('К исследованию','echo-phase:intro')+'</section>';
  }
  if(echo.phase === 'journal') {
    return intro + '<section class="panel"><h2>Мои эмоциональные ассоциации</h2><p>Заполни только то, что хочешь сохранить. Записи и черновики сохраняются по твоим настройкам защищённого хранения.</p><form id="echo-journal"><label class="field">Своя категория<input name="category" required maxlength="80" value="'+escape(echo.draft?.category)+'"></label>' +
      echoFields.map(([name,label]) => '<label class="field">'+label+'<textarea name="'+name+'" maxlength="1000">'+escape(echo.draft?.[name])+'</textarea></label>').join('') +
      '<button class="btn primary">Добавить запись</button></form></section>' + echo.journal.map((entry,i) =>
        '<details class="panel"><summary>'+escape(entry.category)+'</summary>'+jealousyRenderRows(echoFields.filter(([name])=>entry[name]).map(([name,label])=>[label, entry[name]]))+
        btn('Удалить запись','echo-remove:'+i,'bare')+'</details>').join('')+btn('К исследованию','echo-phase:intro');
  }
  if(echo.phase === 'report') {
    const sections = echoSections();
    return intro + '<h2>Личный отчёт</h2><p>Выводы опираются на отмеченные эпизоды. Вопросы о прошлом можно оставить без ответа. По ассоциациям нельзя определить причину переживания или восстановить забытое событие.</p>' +
      renderResearchSections(sections) + '<section class="panel"><h2>Если захочешь поговорить с близким человеком</h2><ul><li>Какую новую традицию нам хотелось бы создать?</li><li>Как лучше помочь, если знакомая фраза или жест вызвали сильную реакцию?</li><li>Что помогает нам почувствовать, что нынешняя ситуация отличается от прежней?</li><li>О чём хочется рассказать, а что важно оставить личным?</li></ul></section>'+
      btn('Графики и экспорт','go:insights','primary')+' '+btn('К вопросам','echo-phase:questions')+' '+btn('Научная база','go:science','bare');
  }
  if(echo.phase === 'intro') return intro + '<section class="panel"><p>42 ситуации и до 13 уточнений к первой отмеченной неприятной или смешанной ассоциации. Любой вопрос можно пропустить. Личные ответы и записи остаются в текущей вкладке, пока ты не отправишь отдельную копию.</p><div class="actions">'+
    btn('К вопросам','echo-phase:questions','primary')+btn('Мои эмоциональные ассоциации','echo-phase:journal')+
    btn('Личный отчёт','echo-phase:report')+btn('Что делает отношения особенными','echo-phase:unique')+btn('Ревность и доверие','go:jealousy','bare')+'</div></section>';
  const plan=echoPlan();
  const question=plan[echo.index];
  return intro + '<section class="panel narrow"><p class="eyebrow">'+echoGroups[question.group][0]+'</p><p>Вопрос '+(echo.index+1)+' из '+plan.length+' по текущему маршруту</p>'+progressBar(echo.index,plan.length)+
    bookmarkButton('echo',question.id)+'<form id="echo-answer"><fieldset><legend>'+escape(question.text)+'</legend>' + (question.subject ? '<p class="muted small">'+escape(question.subject)+'</p>' : '<p class="muted small">Что вызывает у тебя это сходство?</p>')+
    question.options.map((label,i)=>'<label class="option"><input type="radio" name="answer" required value="'+i+'"'+(echo.answers[question.id]===i?' checked':'')+'>'+escape(label)+'</label>').join('') +
    '</fieldset><div class="actions"><button class="btn primary">Дальше</button>'+(echo.index?btn('Назад','echo-back','bare'):'')+btn('Личный отчёт','echo-phase:report','bare')+'</div></form></section>';
}
function echoSubmit(form) {
  const data = new FormData(form);
  if(form.id === 'echo-journal') {
    if(echo.journal.length >= 100){say('Достигнут лимит в 100 записей.');return;}
    const category = data.get('category').trim();
    if(!category || !echoFields.some(([key])=>data.get(key).trim())){say('Добавь категорию и хотя бы одну деталь.');return;}
    echo.journal.push({category,...Object.fromEntries(echoFields.map(([key])=>[key,data.get(key).trim()]))});
    delete echo.draft;
  } else {
    const question=echoPlan()[echo.index];
    echo.answers[question.id]=Number(data.get('answer'));
    const next=echoPlan();
    const ids=new Set(next.map(q=>q.id));
    Object.keys(echo.answers).filter(id=>!ids.has(id)).forEach(id=>delete echo.answers[id]);
    if(echo.index+1<next.length) echo.index++;
    else echo.phase='report';
  }
  persist();
  go('echo');
}
const catalogStudies = [
 {id:'childhood',title:'Детство и семья',icon:'roots',focus:'Семейные правила, отклик взрослых и опоры, которые хочется сохранить.',
  learn:'В каких детских ситуациях было легче обратиться за помощью и какие способы поддержки пригодились позже.',
  axis:'Опоры и возможность говорить',source:'pce',
  resource:'Способность замечать, у кого и в каких обстоятельствах можно было получить поддержку.',
  alternative:'В разных семьях, с разными взрослыми и в разном возрасте опыт может отличаться. На воспоминание также влияет нынешний контекст.',
  practice:'Запиши один способ поддержки, которого тебе хотелось в конкретной ситуации, и один пример, когда он уже был доступен.',
  discuss:'Как нам отвечать друг другу, когда одному важно рассказать о неприятности, а решение пока не нужно?',
  scenarios:[
    ['Когда в детстве у тебя что-то не получалось, взрослый спрашивал, что случилось. Как это обычно воспринималось?','Отклик взрослого',
      ['Можно было рассказать и попросить помощи','Я старался(ась) сначала решить всё сам(а)','С разными взрослыми было по-разному'],
      'Какой признак подсказывал, что взрослый сейчас готов выслушать?'],
    ['Вспомни семейное правило, которое относилось к твоим чувствам. Что из него хочется сохранить сейчас?','Семейные правила',
      ['Возможность прямо говорить о чувствах','Право подумать и вернуться позже','Хочется выработать собственное правило'],
      'В какой обычной ситуации ты заметил(а), что пользуешься этим правилом?']]},
 {id:'self',title:'Восприятие себя и самооценка',icon:'spark',focus:'Самокритика, сравнение себя с другими и отношение к себе после ошибки.',
  learn:'Когда внутренняя оценка помогает исправить ошибку, а когда мешает заметить удачные шаги.',
  axis:'Оценка поступка и отношение к себе',source:'compassion',
  resource:'Различать оценку поступка и оценку себя как человека.',
  alternative:'Реакция может зависеть от последствий ошибки, тона замечания и того, насколько важна задача в этот день.',
  practice:'Опиши конкретную ошибку, её последствия и один исправимый шаг отдельными фразами.',
  discuss:'Как тебе лучше сказать, что что-то пошло не так, чтобы у тебя осталось пространство ответить?',
  scenarios:[
    ['Ты сделал(а) заметную ошибку, и близкий человек обратил на неё внимание. Какая мысль чаще появляется первой?','Что приходит на ум после ошибки',
      ['Хочу понять, что поправить','Мне трудно отделить ошибку от оценки себя','Зависит от того, как мне об этом сказали'],
      'Какая фраза помогла бы обсудить последствия ошибки без общей оценки тебя?'],
    ['Кто-то знакомый достиг цели, к которой ты тоже идёшь. Что обычно происходит с отношением к себе?','Реакция на сравнение',
      ['Это может дать идею для моего следующего шага','Становится трудно замечать собственный прогресс','Я сравниваю только то, что зависит от схожих условий'],
      'Какой показатель своего продвижения ты мог(ла) бы выбрать независимо от чужого результата?']]},
 {id:'attachment',title:'Привязанность, доверие и близость',icon:'pair',focus:'Ожидания в близких отношениях, предсказуемость и возможность открываться.',
  learn:'Какие действия дают тебе основание доверять и когда тебе помогает уточнение вместо догадки.',
  axis:'Отклик на неопределённость',source:'attachment',
  resource:'Называть конкретный признак, по которому в этой ситуации становится спокойнее.',
  alternative:'Ожидания могут относиться к конкретному человеку и меняться вслед за его поведением или условиями общения.',
  practice:'Сопоставь один наблюдаемый факт с одной догадкой и сформулируй вопрос, который их различает.',
  discuss:'Что нам помогает доверять обещанию вернуться к разговору, если сейчас нужна пауза?',
  scenarios:[
    ['Друг или партнёр отменил встречу и сразу предложил другое время. Что для тебя важнее всего?','Опора при смене планов',
      ['Конкретное новое время','Короткое объяснение причины','То, что в других ситуациях договорённости соблюдались'],
      'Как тебе хотелось бы уточнить новую договорённость?'],
    ['Ты рассказал(а) близкому человеку о личной тревоге. Он не сразу понял, какой поддержки ты ждёшь. Как тебе легче продолжить?','Когда проще открываться',
      ['Сказать словами, какой отклик нужен','Дождаться, пока он сам спросит','Пока отложить разговор и выбрать подходящий момент'],
      'Какая первая фраза или вопрос помогли бы почувствовать себя услышанным человеком?']]},
 {id:'stress',title:'Эмоциональные реакции и стресс',icon:'wave',focus:'Ранние признаки перегрузки, время реакции и доступные способы прийти в себя.',
  learn:'Что ты замечаешь до пика напряжения и какое действие подходит на разных его этапах.',
  axis:'Первые признаки и момент вмешательства',source:'regulation',
  resource:'Замечать признаки перегрузки до того, как выбирать способ справиться.',
  alternative:'Отклик может меняться при усталости, боли, дефиците времени и в зависимости от того, есть ли возможность уйти на паузу.',
  practice:'Заранее выбери небольшой шаг для первых минут и отдельный шаг для возвращения к разговору.',
  discuss:'По какому признаку тебе можно предложить паузу и как спросить об этом без давления?',
  scenarios:[
    ['За короткое время пришло несколько срочных просьб. Как ты первым делом замечаешь напряжение?','Первый сигнал перегрузки',
      ['По телу или дыханию','По скорости мыслей и трудности сосредоточиться','По тому, как меняется мой тон или движение'],
      'Какое короткое действие можно сделать прямо после этого сигнала?'],
    ['Сложный разговор уже прервали, а напряжение всё ещё держится. Что обычно больше подходит в этот момент?','Восстановление после разговора',
      ['Побыть в тишине или подвигаться','Разобрать один конкретный факт','Созвониться с человеком, который выслушает'],
      'Как ты понимаешь, что этот способ сработал и к теме можно вернуться?']]},
 {id:'care',title:'Забота, помощь и подарки',icon:'gift',focus:'Как замечать добровольную поддержку и сохранять право выбирать.',
  learn:'В каких условиях помощь ощущается как забота и в каких нужен разговор о цене или взаимности.',
  axis:'Условия поддержки и принятия',source:'support',
  resource:'Замечать конкретные условия, облегчающие принятие заботы.',
  alternative:'Можно ценить жест и оценивать его последствия отдельно. Реакция зависит от стоимости, срочности и свободы отказаться.',
  practice:'Подбери короткий вариант предложения помощи, на который удобно ответить «да», «нет» или «позже».',
  discuss:'Как мы узнаем, что помощь или подарок предложены без ожидания ответной услуги?',
  scenarios:[
    ['После тяжёлого дня знакомый предлагает забрать у тебя одну бытовую задачу. Как ему лучше начать?','Как предложить помощь',
      ['Спросить, нужна ли помощь именно сейчас','Предложить несколько небольших вариантов','Сначала выслушать и дать мне самому(ой) попросить'],
      'Как звучал бы конкретный вопрос, в котором тебе оставляют свободу выбора?'],
    ['Близкий человек хочет подарить вещь, цена которой может повлиять на ваши планы. Что важнее выяснить?','Условия дорогого подарка',
      ['Сумма и её влияние на бюджет','Можно ли отказаться или выбрать другое','Что человек хочет выразить этим подарком'],
      'Есть ли другой способ передать то же внимание при комфортных условиях?']]},
 {id:'conflict',title:'Конфликты и коммуникация',icon:'chat',focus:'Способы начать трудный разговор, взять паузу и восстановить связь.',
  learn:'В какой момент тебе легче говорить и что помогает продолжить разговор после разногласия.',
  axis:'Начало разговора и возвращение к нему',source:'conflict',
  resource:'Различать готовность обсуждать тему и готовность обсуждать её прямо сейчас.',
  alternative:'Стиль разговора зависит от срочности, безопасности и реальной возможности потом вернуться к теме.',
  practice:'Попробуй назвать одну конкретную тему и предлагаемый момент возвращения к разговору.',
  discuss:'Что каждый мог бы сказать или сделать, чтобы после паузы разговор действительно продолжился?',
  scenarios:[
    ['В переписке расходится понимание одной фразы. Как тебе легче проверить, что имелось в виду?','Прояснение недоразумения',
      ['Коротко уточнить в сообщении','Договориться о разговоре голосом','Сначала дать себе паузу и затем вернуться с вопросом'],
      'Как спросить о смысле фразы, не приписывая человеку намерение?'],
    ['После ссоры вы снова готовы говорить. Что помогает получить ощущение, что дело сдвинулось?','Признак восстановления',
      ['Кто-то признал конкретный поступок','Оба смогли пересказать, что услышали','Появилась понятная договорённость о следующем шаге'],
      'Какой небольшой знак покажет, что следующая договорённость выполнена?']]},
 {id:'love',title:'Любовь и эмоциональные потребности',icon:'moon',focus:'Какие признаки внимания и отзывчивости значимы именно для тебя.',
  learn:'Что помогает почувствовать близость в обычный день и в момент уязвимости.',
  axis:'Отклик на разные знаки внимания',source:'intimacy',
  resource:'Выражать потребность через понятное действие вместо ожидания догадки.',
  alternative:'Одни и те же слова или жесты могут восприниматься по-разному в зависимости от отношений и момента.',
  practice:'Скажи, какой знак внимания сейчас имеет значение и как его можно предложить без обязательств.',
  discuss:'Какие два небольших проявления внимания нам обоим легко предложить и принять?',
  scenarios:[
    ['Ты говоришь с близким человеком о важном переживании. Какой отклик был бы для тебя самым заметным знаком заботы?','Отклик после личного разговора',
      ['Он пересказывает, что услышал, и уточняет','Он остаётся рядом и даёт время','Он предлагает конкретное маленькое действие'],
      'Как дать человеку понять, что именно этот отклик тебе сейчас подошёл?'],
    ['В обычную занятую неделю у вас мало времени вместе. Что лучше помогает почувствовать контакт?','Близость в повседневности',
      ['Заранее запланированное время вместе','Короткие сообщения или знаки внимания','Уважение к личному времени и согласование связи'],
      'Какой вариант реалистичен даже в занятую неделю?']]},
 {id:'boundaries',title:'Личные границы и самостоятельность',icon:'shield',focus:'Кто принимает решения, когда участие приветствуется и как обозначить отказ.',
  learn:'Где проходит твоя граница между самостоятельностью, советом и совместным решением.',
  axis:'Распределение права решать',source:'autonomy',
  resource:'Различать просьбу о мнении и передачу решения другому человеку.',
  alternative:'Граница может быть разной для личных и общих решений. Важны последствия для обоих.',
  practice:'Назови часть решения, которую хочешь оставить себе, и часть, которую готов(а) обсудить.',
  discuss:'Как предупредить друг друга, что сейчас нужна консультация, а окончательный выбор остаётся личным?',
  scenarios:[
    ['Ты обсуждаешь с другом своё обучение или работу. Он начинает планировать шаги за тебя. Какой формат тебе подошёл бы?','Личное решение и совет',
      ['Хочу самостоятельно выбрать дальнейшие действия','Готов(а) услышать варианты и выбрать сам(а)','Хочу вместе обдумать следующий шаг'],
      'Какая фраза помогла бы уточнить, какого участия ты хочешь?'],
    ['У тебя просят время или вещь, которой сейчас неудобно делиться. Как проще отказать?','Форма отказа',
      ['Коротко сказать, что сейчас не могу','Объяснить только то, что готов(а) раскрыть','Предложить другой вариант, если действительно хочу'],
      'Как звучит отказ без оправдания и без обещаний, к которым ты не готов(а)?']]},
 {id:'resources',title:'Сильные стороны и внутренние ресурсы',icon:'leaf',focus:'Доступные опоры, навыки и реальные условия, в которых они помогают.',
  learn:'Какие действия ты уже использовал(а) в трудные периоды и что поможет снова к ним обратиться.',
  axis:'Опоры для посильного действия',source:'resilience',
  resource:'Распознавать уже использованные способы справляться и подходящие внешние опоры.',
  alternative:'Доступность ресурса зависит от сил, времени, денег и людей рядом. Она может меняться.',
  practice:'Выбери один небольшой доступный ресурс и придумай, как воспользоваться им в ближайшей похожей ситуации.',
  discuss:'Как ты можешь помочь мне воспользоваться тем, что у меня уже получается, не заменяя мой выбор своим?',
  scenarios:[
    ['Вспомни недавнюю трудную неделю, когда удалось сделать хотя бы небольшой шаг. Что сделало этот шаг возможным?','Источник работающего ресурса',
      ['Собственное планирование или навык','Поддержка конкретного человека','Условия, в которых появилась передышка'],
      'Какой элемент этих условий реально повторить в следующий раз?'],
    ['Ты устал(а) и заметил(а), что привычная опора сейчас недоступна. Какой следующий шаг кажется посильным?','Запасной способ справиться',
      ['Уменьшить задачу до одного небольшого действия','Попросить о конкретной помощи','Выделить время на отдых, если это возможно'],
      'Как понять, что выбранный шаг действительно посильный, а не ещё одна обязанность?']]},
 {id:'jealousy',title:'Ревность, доверие и страх потери',icon:'pair',focus:'Когда сравнение, неопределённость или угроза связи вызывают реакцию.',
  learn:'Какие ситуации задевают, какие чувства в них возникают и что помогает получить ясность.',
  axis:'Эмоции и следующий шаг при неопределённости',source:'jealousy',
  resource:'Отличать задетое чувство от следующего действия и от выводов о другом человеке.',
  alternative:'Одинаковая ситуация может задеть из-за нарушения договорённости, неопределённости или усталости.',
  practice:'Сначала назови то, что заметил(а), затем выбери вопрос о ситуации, на который близкий человек может ответить свободно.',
  discuss:'Какая договорённость помогает сохранять ясность, не ограничивая отношения и самостоятельность друг друга?',
  scenarios:[
    ['В ленте оказалось старое фото близкого человека, которое вызвало сравнение. Через несколько минут стало спокойнее. Что помогло?','Когда слабеет сравнение',
      ['Понять контекст фотографии','Переключиться на то, что происходит сейчас','Назвать чувство и дать ему время'],
      'Что помогает отличить полезное уточнение от повторного поиска подтверждений?'],
    ['Ты заметил(а), что тревога заставляет мысленно додумывать причины. Какой следующий шаг кажется приемлемым?','Реакция на неизвестность',
      ['Сформулировать один открытый вопрос','Взять паузу и вернуться к разговору','Оставить тему, если прояснять сейчас нечего'],
      'Как понять, что выбранный шаг возвращает ясность, не нарушая чьи-то границы?']]},
 {id:'echo',title:'Отголоски прошлого и эмоциональные триггеры',icon:'moon',focus:'Знакомые слова, места и детали, которые вызывают ассоциации.',
  learn:'Что напоминает тебе о прошлом и чем наблюдаемая ситуация сегодня отличается от него.',
  axis:'Признаки настоящего и способы ориентироваться',source:'memory',
  resource:'Замечать конкретную деталь и отдельно отмечать, что происходит рядом сейчас.',
  alternative:'На реакцию одновременно могут влиять знакомая деталь, нынешняя обстановка и то, как человек повёл себя сейчас.',
  practice:'Попробуй записать две строки: «что напомнило» и «что происходит сейчас».',
  discuss:'Как тебя поддержать, если деталь неожиданно вызывает ассоциацию и обсуждать само воспоминание ты не хочешь?',
  scenarios:[
    ['Знакомая фраза прозвучала спокойно, но в первый момент напомнила тебе прежний спор. Что помогает сориентироваться?','Ориентир в настоящем',
      ['Тон и слова собеседника сейчас','Возможность уточнить смысл','То, что я могу взять паузу'],
      'Какой наблюдаемый признак помог бы отличить нынешний разговор от прошлого?'],
    ['Знакомая мелодия неожиданно вызвала приятное воспоминание. Что тебе ближе сделать с этим переживанием?','Положительная ассоциация',
      ['Сохранить воспоминание для себя','Поделиться только тем, что стало тепло','Рассказать историю человеку, которому доверяю'],
      'Как лучше обозначить границу между тем, что хочется рассказать, и тем, что останется личным?']]},
 {id:'unique',title:'Уникальность отношений',icon:'spark',focus:'Традиции, значение общих жестов и возможность придумать что-то своё.',
  learn:'Что делает связь особенной для тебя и когда сходство с другими отношениями не мешает создавать новое.',
  axis:'Как формируются общие смыслы',source:'unique',
  resource:'Называть конкретные жесты или события, которые уже имеют значение для тебя.',
  alternative:'Один человек может ценить новизну ритуала, другой — повторяемость и надёжность. Смысл зависит и от согласия обоих.',
  practice:'Предложи маленький взаимно удобный ритуал, оставив возможность отказаться или изменить его.',
  discuss:'Какие существующие традиции хочется сохранить и какой новой традиции было бы место у нас?',
  scenarios:[
    ['Вам предложили повторить прогулку, которую кто-то из вас раньше часто совершал с другим близким человеком. Каким условиям ты бы отдал(а) предпочтение?','Повторение и новый смысл',
      ['Сохранить знакомый маршрут и придумать свой ритуал','Выбрать новое место, если хочется новизны','Поговорить о значении места прежде, чем решать'],
      'Какая деталь сделала бы прогулку вашей, если вы оба захотите пойти?'],
    ['У вас появилось смешное обращение, понятное только вам. Когда оно особенно приятно?','Смысл общего обращения',
      ['Когда его используют только с моего согласия','Когда оно напоминает приятный общий эпизод','Когда можно заменить его, если кому-то стало неуютно'],
      'Как лучше сказать, что обращение нравится, или попросить обойтись без него?']]}
];
const catalogSources = {
 pce:['Bethell и соавт. (2019). Positive Childhood Experiences and Adult Mental and Relational Health','10.1001/jamapediatrics.2019.3007','В ретроспективном опросе взрослых воспоминания о положительном детском опыте были связаны с доступностью эмоциональной поддержки. Это связь в группе, без вывода о причине у отдельного человека.'],
 compassion:['Breines & Chen (2012). Self-Compassion Increases Self-Improvement Motivation','10.1177/0146167212445599','В четырёх экспериментах авторы изучали, как доброжелательное отношение к себе после ошибки связано с готовностью работать над ней. Результат не измеряет самооценку участника приложения.'],
 attachment:['Bartholomew & Horowitz (1991). Attachment Styles Among Young Adults','10.1037/0022-3514.61.2.226','Исследователи рассматривали представления о себе и других в отношениях и отдельно измеряли отношения со сверстниками и семьёй. Вопросы приложения не определяют стиль привязанности.'],
 regulation:['Troy и соавт. (2010). Seeing the Silver Lining','10.1037/a0020262','В исследовании женщин, переживших стрессовые события, способность переоценивать ситуацию наблюдалась в специально организованной задаче. Связи зависели от выраженности стресса. Это не предписание применять переоценку при любой трудности.'],
 support:['Feeney & Collins (2015). A New Look at Social Support','10.1177/1088868314544222','Теоретическая модель различает поддержку в трудностях и поддержку самостоятельных возможностей. Это основание спрашивать об условиях помощи, а не утверждать эффект конкретного предложения.'],
 conflict:['Overall & McNulty (2017). What Type of Communication During Conflict Is Beneficial for Intimate Relationships?','10.1016/j.copsyc.2016.03.002','Авторы обзора показывают, что отклик зависит от серьёзности и разрешимости проблемы. Исследования не выделяют один лучший способ говорить о любом конфликте.'],
 intimacy:['Gable и соавт. (2006). Will You Be There for Me When Things Go Right?','10.1037/0022-3514.91.5.904','В наблюдении за 79 парами авторы изучали, чувствовал ли рассказчик понимание, поддержку и внимание в ответ на важные события. Работа не устанавливает один предпочтительный отклик для всех.'],
 autonomy:['Deci & Ryan (2000). The “What” and “Why” of Goal Pursuits','10.1207/S15327965PLI1104_01','Теория самодетерминации выделяет автономию, компетентность и связь с другими. Она помогает различить согласованный совет и возможность распоряжаться решением.'],
 resilience:['Masten (2001). Ordinary Magic: Resilience Processes in Development','10.1037/0003-066X.56.3.227','Обзор исследований развития связывает устойчивость с обычными ресурсами человека и среды. Вопросы предлагают назвать доступную опору. Они не измеряют уровень устойчивости.'],
 jealousy:['Frampton & Fox (2018). Social Media’s Role in Romantic Partners’ Retroactive Jealousy','10.1177/2056305118800317','В 36 интервью участники описывали сравнения, цифровые следы и неопределённость. По интервью нельзя определить, что именно стало причиной конкретной реакции.'],
 memory:['Andersen & Chen (2002). The Relational Self','10.1037/0033-295X.109.4.619','Социально-когнитивная модель описывает, как детали ситуации могут напомнить о значимом человеке и прежних ожиданиях. Модуль уточняет различия, замеченные самим пользователем.'],
 unique:['Aron и соавт. (2000). Couples’ Shared Participation in Novel and Arousing Activities','10.1037/0022-3514.78.2.273','Опросы и краткие эксперименты рассматривали совместную новизну и воспринимаемое качество связи у пар. Из этого нельзя заключить, что людям необходимо менять привычные ритуалы.']
};
const catalogCore = [
 [0,2,7,10],[0,2,5,8],[0,2,5,8],[0,1,3,7],[0,2,6,9],[0,1,2,9],[0,1,4,9],[1,2,5,9],[0,2,6,8]
];

const catalogExtraSources = {
 childhood:['Fosco & Grych (2008). Emotional, Cognitive, and Family Systems Mediators of Children’s Adjustment to Interparental Conflict','10.1037/a0013809','Работа отдельно исследовала переживание угрозы, обвинение себя и вовлечённость в спор родителей. Она не позволяет вычислить причины реакций взрослого человека по ретроспективному ответу.'],
 care:['Bolger, Zuckerman & Kessler (2000). Invisible Support and Adjustment to Stress','10.1037/0022-3514.79.6.953','Дневниковое исследование пар различало помощь и то, как её заметил получатель. Результат не оправдывает передачу решения без его согласия.'],
 boundaries:['Kluwer и соавт. (2020). Autonomy in Relatedness','10.1177/0146167219867964','В трёх исследованиях связь близости с готовностью учитывать партнёра зависела от того, насколько люди одновременно ощущали автономию. Участники приложения отмечают предпочтения, а не получают оценку автономии.'],
 jealousy:['Sharpsteen & Kirkpatrick (1997). Romantic Jealousy and Adult Romantic Attachment','10.1037/0022-3514.72.3.627','Работа рассматривает различия мыслей, эмоций и поступков при романтической ревности. По отдельной мысли или эмоции нельзя определять тип привязанности.'],
 echo:['Berntsen (2010). The Unbidden Past','10.1177/0963721410370301','Обзор рассматривает непроизвольное вспоминание как обычный способ извлечения автобиографической памяти. Появление ассоциации не устанавливает травму.']
};
function catalogSourceLinks(study) {
  return [catalogSources[study.source],catalogExtraSources[study.id]].filter(Boolean).map(([title,doi,summary])=>
    '<p>'+link('https://doi.org/'+doi,title)+'</p><p>'+escape(summary)+'</p>'
  ).join('');
}

const newScenario = (prompt,axis,options,follow) => [prompt,axis,options,follow];
const addedStudies = [
 {id:'intimacy',title:'Сексуальность и интимная близость',icon:'moon',private:true,shortLimit:3,
  focus:'Добровольное исследование для взрослых о желании, нежности, согласии и безопасности.',
  learn:'Различи интерес, готовность, удовольствие и условия разговора. Подходит и без сексуального опыта, и при отсутствии желания.',
  axis:'Условия добровольной близости', source:'sexuality',
  resource:'Способность назвать, что сейчас подходит и как остановить разговор или действие.',
  alternative:'Желание и готовность могут расходиться. Важны стресс, отношения, самочувствие, отсутствие влечения и свобода выбора.',
  practice:'Если хочешь, назови одну границу и один удобный способ услышать или дать отказ.',
  discuss:'Как нам спокойно уточнить, чего каждый хочет сейчас, и остановиться без объяснений, если желание изменится?',
  scenarios:[
   newScenario('Два взрослых человека хотят побыть ближе. Что для тебя может иметь значение в такой ситуации?','Значение близости',
    ['Нежность и эмоциональная связь','Телесное удовольствие по собственному желанию','Нежность без секса или никакой близости сейчас'],'Какой способ быть рядом соответствовал бы этому желанию?'),
   newScenario('Близкий человек предлагает интимную близость, а ты сомневаешься. Какой отклик с его стороны был бы приемлем?','Свобода передумать',
    ['Спокойно остановиться и дать мне время','Услышать моё «нет» без дополнительных вопросов','Уточнить, подойдёт ли сейчас только разговор'],'Какая фраза помогла бы сказать «нет» или «не знаю», ничего не обещая?'),
   newScenario('Ты думаешь о романтическом и сексуальном влечении. Какая формулировка описывает твой опыт лучше всего?','Виды влечения',
    ['Могу ощущать оба одновременно','Они бывают раздельно или одно из них отсутствует','Влечение отсутствует или пока не имеет значения'],'Какие слова ты бы хотел(а) использовать для описания своего опыта?'),
   newScenario('После напряжённой недели близкий человек говорит, что соскучился. Какой выбор тебе ближе?','Желание и стресс',
    ['Проверить своё желание независимо от ожиданий','Выбрать несексуальную нежность или отдых','Оставить тему открытой до другого момента'],'Что помогает отличить собственное желание от чувства обязанности?'),
   newScenario('Перед разговором о приятном прикосновении тебе неловко говорить о своём теле. Что могло бы облегчить разговор?','Тело и уязвимость',
    ['Сначала обозначить темы, которых я не хочу касаться','Спросить о готовности обоих говорить','Отложить разговор или оставить его личным'],'Как можно говорить об ощущениях без оценки внешности?'),
   newScenario('После добровольной близости или другого нежного момента люди могут хотеть разного. Что хотелось бы попросить?','После близости',
    ['Остаться рядом и немного поговорить','Побыть в тишине или отдельно','Спросить друг друга, что сейчас подходит'],'Какой запрос можно сделать, сохраняя у другого человека выбор?'),
   newScenario('Тебе хочется обсудить инициативу и предпочтения, которые могли измениться. Что было бы хорошим началом?','Инициатива и изменения',
    ['Сказать, что мне стало комфортнее или менее комфортно','Спросить, когда обоим удобно поговорить','Назвать один желаемый способ проявлять нежность'],'Как обозначить возможность передумать позже?'),
   newScenario('Как ты предпочитаешь замечать удовлетворённость интимной стороной отношений, если эта тема тебе сейчас подходит?','Собственные критерии',
    ['По ощущению безопасности и добровольности','По возможности говорить о приятном и неприятном','Для меня подходят другие критерии или тема сейчас неактуальна'],'Что твоё определение удовлетворённости не должно от тебя требовать?')]},
 {id:'intimate-history',title:'Предыдущий интимный опыт',icon:'roots',private:true,shortLimit:3,
  focus:'Добровольная рефлексия для взрослых о переменах предпочтений, ассоциациях и праве на личное.',
  learn:'Что хочется сохранить, что делать иначе и как отличать прежние обстоятельства от нынешних.',
  axis:'Что меняется и что хочется сохранить',source:'intimate-memory',
  resource:'Возможность различать прежний опыт, актуальные желания и пределы раскрытия.',
  alternative:'Ассоциации могут относиться к обстоятельствам, конкретному человеку или сегодняшнему настроению. Опыт не обязан быть.',
  practice:'Запиши без деталей одну нынешнюю границу, одну подходящую опору и один вопрос, который можно оставить открытым.',
  discuss:'Как нам говорить только о нынешних потребностях, если о прошлом рассказывать не хочется?',
  scenarios:[
   newScenario('Какая рамка для разговора о прошлой интимности подходит тебе сейчас?','Наличие опыта и выбор разговора',
    ['Есть опыт, и я хочу подумать о том, что изменилось','Опыта нет или он не имеет значения для этой темы','Предпочитаю не обсуждать своё прошлое'],'Что можно узнать о нынешних границах без рассказа о прошлом?'),
   newScenario('Если знакомый жест напомнил о прежних отношениях, что помогает ориентироваться сейчас?','Ассоциация и реальность',
    ['Отметить, чем текущая ситуация отличается','Попросить паузу без объяснения деталей','Не вижу такой связи или ситуации не было'],'Как можно сказать о комфорте сейчас, не описывая воспоминание?'),
   newScenario('Близкий человек предложил поговорить о предыдущих отношениях. Какая степень открытости тебе подходит?','Предел раскрытия',
    ['Только что для меня важно сейчас','Только общие выводы по взаимному желанию','Эту тему я оставлю личной'],'Какую границу важно назвать до начала разговора?'),
   newScenario('Если со временем изменилось отношение к нежности или инициативе, что хотелось бы сохранить?','Устойчивое и изменчивое',
    ['Сохранять возможность вовремя уточнять согласие','Сохранять привычный знак заботы, если он ещё нравится','Мне ближе пробовать новое без сравнения'],'Какой знак подскажет, что привычка больше не подходит?'),
   newScenario('Если опыт был неприятным, что ты готов(а) выбрать сегодня, не раскрывая событий?','Условия безопасности сегодня',
    ['Сказать, чего не хочу повторять','Выбрать паузу или другой способ быть рядом','Оставить этот вопрос без обсуждения'],'Какая краткая фраза обозначит границу без оправданий?'),
   newScenario('Что ты предпочитаешь делать, если всплывает сравнение нынешних и прежних отношений?','Новая история',
    ['Замечать конкретные различия','Говорить о том, что важно нам сейчас','Отложить сравнение, если оно не помогает'],'Какой совместный опыт ты хотел(а) бы создать при взаимном желании?')]},
 {id:'personality',title:'Личностные особенности и потребность в общении',icon:'spark',shortLimit:3,
  focus:'Общение, уединение, любознательность, организация и чувствительность в обычных обстоятельствах.',
  learn:'Как меняются твои предпочтения в разных ситуациях и какие условия помогают сохранить силы.',
  axis:'Выбор в общении, работе и переменах',source:'personality',
  resource:'Замечать, какие формы общения и способы работы подходят в разных условиях.',
  alternative:'Самочувствие, знакомство с людьми, нагрузка и степень свободы могут менять ответы.',
  practice:'Сравни две похожие ситуации с разным исходом и запиши, что в них отличалось.',
  discuss:'Как узнать, когда тебе хочется общения, а когда нужен перерыв?',
  scenarios:[
   newScenario('После недели с большим количеством общения появился свободный вечер. Что больше подходит?','Восстановление после общения',
    ['Побыть одному или одной','Увидеться с одним близким человеком','Выбрать активную встречу с компанией'],'Что в этом вечере помогло бы восстановиться?'),
   newScenario('В новый кружок пришли незнакомые люди. Как тебе легче включиться?','Инициатива в новой группе',
    ['Сначала понаблюдать за разговором','Познакомиться с одним человеком','Начать общий разговор'],'От чего зависит, захочется ли тебе проявить инициативу?'),
   newScenario('В свободный день тебе предлагают занятие, которого ты раньше не пробовал(а). Какой формат ближе?','Новизна и любознательность',
    ['Попробовать, чтобы понять, что это','Сначала получить ясное описание','Выбрать знакомое, если сейчас мало сил'],'Что сделало бы знакомство с новым комфортным?'),
   newScenario('До срока несколько дней, а в задаче много шагов. Как проще организовать работу?','Организация',
    ['Сделать план заранее','Наметить ближайший шаг и уточнять дальше','Попросить свериться с кем-то по ходу'],'Как проверяешь, что способ организации работает?'),
   newScenario('Неожиданно изменились планы, на которые ты рассчитывал(а). Какой реакции сейчас больше узнаёшь себя?','Гибкость и чувства',
    ['Быстро искать другой вариант','Сначала заметить разочарование и взять время','Уточнить причины, прежде чем действовать'],'Какие условия делают изменения легче?'),
   newScenario('Друг заметил, что ты расстроен(а), и мягко спросил об этом. Как тебе ближе ответить?','Эмоциональная открытость',
    ['Сказать о том, что чувствую','Сказать, что пока не готов(а) говорить','Рассказать только тогда, когда почувствую доверие'],'Как друг может отнестись к твоему выбору без давления?')]},
 {id:'thinking',title:'Особенности мышления и проверка выводов',icon:'compass',shortLimit:3,
  focus:'Практические ситуации о фактах, предположениях, неопределённости и пересмотре решений.',
  learn:'Какие данные ты считаешь достаточными и какие альтернативы замечаешь, прежде чем сделать вывод.',
  axis:'Проверка оснований решения',source:'thinking',
  resource:'Организовать проверку фактов и замечать момент, когда выводу нужна дополнительная опора.',
  alternative:'В реальной ситуации скорость решения зависит от времени, цены ошибки и возможности получить данные.',
  practice:'Перед важным решением выпиши факт, догадку и наблюдение, которое могло бы изменить вывод.',
  discuss:'Какой факт мог бы изменить мнение каждого из нас?',
  scenarios:[
   newScenario('Друг не ответил на сообщение весь вечер. Какой факт больше всего помог бы проверить вывод «меня избегают»?','Факт или предположение',
    ['Узнать, видел ли друг сообщение и мог ли ответить','Сосчитать, как долго висит уведомление','Спросить, как поступили бы другие люди'],'Назови ещё одно возможное объяснение молчания.'),
   newScenario('Два знакомых попробовали новый способ учёбы, и оценки улучшились. Что нужно для проверки вывода о причине?','Альтернативные объяснения',
    ['Сведения о предыдущих результатах и других изменениях','Ещё два одобрительных отзыва о способе','Только впечатление тех, кто изменил способ'],'Какое другое изменение тоже могло повлиять на оценки?'),
   newScenario('О вещи есть две противоречивые статьи. Какой первый шаг позволит понять, какая заслуживает доверия?','Проверяемость источника',
    ['Посмотреть, какие данные и методы приводит каждая','Выбрать ту, что написана понятнее','Выбрать ту, что подтверждает мой опыт'],'Какой признак заставил бы пересмотреть первоначальный выбор?'),
   newScenario('Во время спора тебе становится обидно. Как проверить вывод о том, что собеседник сделал это намеренно?','Эмоция и вывод',
    ['Отделить услышанные слова от догадки о намерении','Определить намерение по силе своей реакции','Выбрать объяснение, которое первым пришло в голову'],'Переформулируй ситуацию в двух строках: что услышано и что предположено.'),
   newScenario('Данные о двух вариантах пока неполные, а решение можно немного отложить. Что проверишь сначала?','Цена ошибки',
    ['Какой недостающий факт мог бы изменить выбор','Какой вариант быстрее назвать окружающим','Какой вариант популярнее сейчас'],'Что можно выбрать временно, оставляя право изменить решение?')]}
];
catalogStudies.push(...addedStudies,...signatureStudies.map(study=>({
  ...study,source:study.id,shortLimit:2,axis:study.title,
  resource:'Опорой может стать конкретный пример, в котором уже удалось поступить так, как хотелось.',
  practice:'Сравни два конкретных эпизода и выбери одно небольшое действие.',
  alternative:'Ответ может зависеть от обстановки, роли собеседника и доступного времени.',
  discuss:'Что помогает тебе поступить в соответствии со своим решением?',
  scenarios:study.situations
})));
for(const study of signatureStudies)catalogSources[study.id]=study.reference;
for(const [id,pair] of Object.entries(signatureContext)){
  const list=atlasContextStudies[id]??=[];
  if(list.length)list.push(pair);
  else atlasContextStudies[id]=[pair];
}
const deepening = {
 childhood:[
   newScenario('Когда взрослый при тебе сердился из-за ошибки, чего тебе обычно не хватало?','Критика и поддержка',['Мне хотелось услышать, что можно исправить','Мне хотелось, чтобы разговор отложили','Я помню разные реакции или не помню такой ситуации'],'Какое отличие от прошлых замечаний важно тебе сейчас?'),
   newScenario('В семье обсуждали решение, касающееся тебя. Кто мог помочь, если твоя точка зрения отличалась?','Самостоятельность и безопасный взрослый',['Взрослый, который мог выслушать отдельно','Кто-то вне семьи, кому я доверял(а)','Такой человек мог отсутствовать или я не знаю'],'Есть ли условие, при котором сегодня легче сказать о несогласии?')],
 self:[newScenario('После ошибки тебе хочется себя упрекать. Что обычно помогает проверить эту оценку?','Внутренний критик',['Проверить, какой конкретно был ущерб','Вспомнить, как я ответил(а) бы близкому','Мне пока трудно ослабить резкую оценку'],'Как бы ты описал(а) тот же поступок без оценки личности?')],
 stress:[newScenario('Привычный способ успокоиться сегодня не подошёл. Что показывает, что стоит поменять подход?','Гибкость',['Напряжение продолжает усиливаться','Появилось новое ограничение или изменилась сама ситуация','Об этом прямо говорит близкий, и я проверяю своё состояние'],'Какой небольшой запасной шаг ты мог(ла) бы выбрать?')],
 jealousy:[
   newScenario('Близкий человек встречается с другом, а тебе тревожно. Что ты обычно замечаешь в своём следующем действии?','Действие и контроль',['Сначала называю чувство и оставляю его планы ему','Мне хочется попросить изменить планы, я могу остановиться','Мне важно проверить, не пытаюсь ли я ограничивать его решение'],'Как можно попросить ясности без требования отказаться от встречи?'),
   newScenario('Если близкий человек не хочет показывать переписку, что ты считаешь допустимым следующим шагом?','Личные границы и исключительность',['Принять отказ и обсудить только договорённость, которая меня волнует','Взять паузу, если трудно пережить неопределённость','Спросить о поддержке, помня, что другой может отказаться'],'Чем просьба об отклике отличается от требования доступа к переписке?')]
};
for(const study of catalogStudies) study.scenarios.push(...(deepening[study.id]??[]));
const intimateScenarios={
  "intimacy": [
    [
      "Когда у тебя мало сил или много дел, что меняется в отношении близости?",
      "Желание и нагрузка",
      [
        "Хочется только нежности",
        "Важно сначала отдохнуть",
        "Влияние нагрузки сильно зависит от ситуации",
        "Нет такого опыта",
        "Не применимо",
        "Не хочу отвечать"
      ],
      "Что помогло бы назвать текущую потребность без обязательства продолжать?"
    ],
    [
      "Какой способ проявить инициативу для тебя удобен?",
      "Инициатива",
      [
        "Прямое приглашение с возможностью отказаться",
        "Сначала поговорить о настроении",
        "Договориться о другом способе показать интерес",
        "Нет такого опыта",
        "Не применимо",
        "Не хочу отвечать"
      ],
      "По какому признаку ты различаешь приглашение и давление?"
    ],
    [
      "Как легче сказать, что что-то перестало быть комфортным?",
      "Граница в моменте",
      [
        "Прямо попросить остановиться",
        "Дать заранее согласованный сигнал",
        "Сделать паузу и уточнить, чего хочется",
        "Нет такого опыта",
        "Не применимо",
        "Не хочу отвечать"
      ],
      "Какой ответ другого человека помог бы сохранить безопасность?"
    ],
    [
      "Что помогает спокойно услышать отказ близкого человека?",
      "Отношение к отказу",
      [
        "Уважить ответ и дать пространство",
        "Уточнить, подойдёт ли другой вид контакта",
        "Вернуться к разговору позже, если оба захотят",
        "Нет такого опыта",
        "Не применимо",
        "Не хочу отвечать"
      ],
      "Как отделить отказ от вывода о собственной ценности?"
    ],
    [
      "Что помогает чувствовать себя комфортно, когда внимание направлено на твоё тело?",
      "Восприятие тела",
      [
        "Не обсуждать внешность без приглашения",
        "Договориться, какие слова поддерживают",
        "Оставить тему на другой момент",
        "Нет такого опыта",
        "Не применимо",
        "Не хочу отвечать"
      ],
      "Как обозначить комфортный способ говорить о теле?"
    ],
    [
      "Какой отклик после близости чаще подходит?",
      "Состояние после близости",
      [
        "Тепло и спокойное присутствие",
        "Время без разговоров",
        "Возможность сразу уточнить ощущения",
        "Нет такого опыта",
        "Не применимо",
        "Не хочу отвечать"
      ],
      "Как можно говорить об этой потребности, если она меняется?"
    ],
    [
      "По чему можно заметить, что близость подходит тебе сейчас?",
      "Личные критерии удовлетворённости",
      [
        "Свободно выбирать формат",
        "Эмоциональная связь",
        "Телесный комфорт и удовольствие",
        "Нет такого опыта",
        "Не применимо",
        "Не хочу отвечать"
      ],
      "Как различить ожидание и то, что действительно было приятно тебе?"
    ]
  ],
  "intimate-history": [
    [
      "Если сравнить разные периоды жизни, что изменилось в том, чего ты ждёшь от близости?",
      "Изменение потребностей",
      [
        "Стало важнее говорить о чувствах",
        "Стало важнее выбирать темп",
        "Потребности меняются от ситуации к ситуации",
        "Нет такого опыта",
        "Не применимо",
        "Не хочу отвечать"
      ],
      "Что стало легче назвать сегодня?"
    ],
    [
      "Что может сделать знакомую обстановку более комфортной сегодня?",
      "Настоящий контекст",
      [
        "Ясная возможность остановиться",
        "Собственный выбор места или времени",
        "Спокойный отклик человека рядом",
        "Нет такого опыта",
        "Не применимо",
        "Не хочу отвечать"
      ],
      "На какой нынешний признак безопасности можно опереться?"
    ],
    [
      "Как хочется относиться к прошлому близкого человека?",
      "Прошлый опыт другого",
      [
        "Оставлять подробности ему",
        "Обсуждать только то, что влияет на настоящее",
        "Говорить подробнее лишь по взаимному желанию",
        "Нет такого опыта",
        "Не применимо",
        "Не хочу отвечать"
      ],
      "Как сформулировать вопрос без давления?"
    ],
    [
      "Что создаёт ощущение, что нынешняя близость особенная сама по себе?",
      "Уникальность",
      [
        "Свои традиции",
        "Новые способы говорить о желаниях",
        "Принятие того, что потребности различаются",
        "Нет такого опыта",
        "Не применимо",
        "Не хочу отвечать"
      ],
      "Какую вещь хочется создать с нуля?"
    ],
    [
      "Какой отклик был бы полезен, если неожиданно возникла неприятная ассоциация?",
      "Эмоциональный отклик",
      [
        "Возможность взять паузу",
        "Внимание без расспросов",
        "Спокойно сменить тему или занятие",
        "Нет такого опыта",
        "Не применимо",
        "Не хочу отвечать"
      ],
      "Что можно объяснить о поддержке, оставив события личными?"
    ],
    [
      "Какая сторона опыта сейчас ощущается иначе?",
      "Физическая и эмоциональная стороны",
      [
        "Эмоциональный отклик важнее",
        "Телесный комфорт важнее",
        "Обе стороны могут меняться независимо",
        "Нет такого опыта",
        "Не применимо",
        "Не хочу отвечать"
      ],
      "Что помогло бы обсудить различия без оценки прошлых людей?"
    ],
    [
      "Если раньше инициативу было трудно проявлять, что сейчас могло бы помочь?",
      "Инициатива сегодня",
      [
        "Обсудить приемлемые способы приглашения",
        "Назвать собственный темп",
        "Оставить возможность не предлагать близость",
        "Нет такого опыта",
        "Не применимо",
        "Не хочу отвечать"
      ],
      "Что именно важно согласовать заранее?"
    ]
  ]
};
for(const [id,items] of Object.entries(intimateScenarios))catalogStudies.find(s=>s.id===id).scenarios.push(...items);
Object.assign(catalogSources,{
 sexuality:['Štulhofer, Buško & Brouillard (2010). New Sexual Satisfaction Scale','10.1080/00224490903100561','В семи выборках Хорватии и США шкала различала личные и межличностные стороны удовлетворённости. Вопросы здесь авторские; нет балла и нормы частоты.'],
 'intimate-memory':['Meston & Buss (2007). Why Humans Have Sex','10.1007/s10508-007-9175-2','Исследование описывает разнообразие сообщаемых мотивов. Оно не оценивает ценность конкретного опыта или отсутствие желания.'],
 personality:['Soto & John (2017). The Next Big Five Inventory (BFI-2)','10.1037/pspp0000096','Исследование построило и проверило иерархическую модель черт и аспектов. Авторские ситуации здесь описывают ответы, без нормативного профиля или оценки типа.'],
 thinking:['Stanovich & Toplak (2023). Actively Open-Minded Thinking and Its Measurement','10.3390/jintelligence11020027','Обзор рассматривает поиск альтернатив, работу с противоречащими данными и готовность отложить вывод. Сценарии приложения не измеряют интеллект.']
});
Object.assign(catalogExtraSources,{
 intimacy:['Meston и соавт. (2019). Development and Psychometric Assessment of a Short Form of YSEX?','10.1080/0092623X.2019.1654581','Краткая версия для исследований мотивации содержит 28 пунктов. Она не воспроизведена в приложении и не используется для вывода о желаниях человека.'],
 'intimate-history':['Berntsen (2010). The Unbidden Past','10.1177/0963721410370301','В обзоре непроизвольное вспоминание описано как обычный способ извлечения памяти. Воспоминание не устанавливает причину нынешней реакции.'],
 personality:['Soto & John (2017). Short and Extra-Short Forms of the Big Five Inventory–2','10.1016/j.jrp.2017.02.004','Краткие формы используют отдельные правила подсчёта и компромисс между длиной и детализацией. Ни пункты, ни расчёты этих форм здесь не применяются.'],
 thinking:['Frederick (2005). Cognitive Reflection and Decision Making','10.1257/089533005775196732','В работе короткий тест исследует склонность перепроверять интуитивный ответ. Приложение использует другие, авторские задания и не вычисляет балл CRT.']
});

const adultScopes=new Set();
const portraitScopes=new Set();
function personalOwner() {return profile?.id??null;}
function adultUnlocked() {return adultScopes.has(personalOwner());}
function canDisplayStudy(study) {return Boolean(study&&(!study.private||adultUnlocked()));}
function adultConfirm(study) {
  if(!profile||!study?.private) return;
  openModal('Добровольное исследование для взрослых',
    '<p>Здесь можно отвечать без описания событий. Вопросы можно пропускать. Ответы не входят в общий маршрут, общий портрет или облачные копии автоматически.</p>'+
    '<label class="option"><input type="checkbox" required> Мне исполнилось 18 лет, и я хочу открыть это исследование</label>'+
    modalActions('Открыть'),async()=>{adultScopes.add(personalOwner());dialog.close();go('catalog');});
}
function isIntimateResearch(research) {
  return typeof research==='string'&&research.startsWith('study-')&&catalogById[research.slice(6)]?.private===true;
}
function scrubPrivateSnapshot(snapshot) {
  const clean=structuredClone(snapshot);
  const studyIds=catalogStudies.filter(study=>study.private).map(study=>study.id);
  if(clean.profile?.journal)for(const id of studyIds)delete clean.profile.journal[id];
  if(clean.profile?.catalog){
    if(studyIds.includes(clean.profile.resumeStudy))clean.profile.resumeStudy=null;
    const state=clean.profile.catalog;
    for(const id of Object.keys(state.answers)) if(studyIds.some(study=>id.startsWith(study+'-'))) delete state.answers[id];
    for(const id of studyIds){delete state.progress[id];if(state.drafts)delete state.drafts[id];}
  }
  clean.favorites=clean.favorites.filter(id=>!privateObservationIds.has(id));
  if(Array.isArray(clean.runs))clean.runs=clean.runs.filter(run=>!isIntimateResearch(run.research));
  return clean;
}
function hasPrivateLocalData() {
  return Boolean(profile?.catalog&&(catalogStudies.some(study=>study.private&&Object.keys(profile.catalog.answers).some(id=>id.startsWith(study.id+'-')))||
    collectionFor(savedRuns,[]).some(run=>isIntimateResearch(run.research))));
}
function privateLocalState() {
  if(!profile?.catalog) return null;
  const ids=catalogStudies.filter(study=>study.private).map(study=>study.id);
  const matching=id=>ids.some(study=>id.startsWith(study+'-'));
  return {owner:profile.id,journal:Object.fromEntries(Object.entries(profile.journal||{}).filter(([id])=>ids.includes(id))),
    answers:Object.fromEntries(Object.entries(profile.catalog.answers).filter(([id])=>matching(id))),
    progress:Object.fromEntries(Object.entries(profile.catalog.progress).filter(([id])=>ids.includes(id))),
    drafts:Object.fromEntries(Object.entries(profile.catalog.drafts??{}).filter(([id])=>ids.includes(id)))};
}
function explicitIntimateTransfer(run,label) {
  openModal('Подтвердить включение интимных результатов', '<p>'+escape(label)+
    ' может раскрыть личную информацию. Продолжай, только если проверил(а) выбранные разделы.</p>'+
    '<label class="option"><input type="checkbox" required> Я явно соглашаюсь включить выбранные интимные результаты</label>'+
    modalActions('Продолжить'),async()=>{dialog.close();await run();});
}
function catalogStatus(study) {
  if(!profile||!canDisplayStudy(study)||!catalogReady(study)) return null;
  const entry=profile.catalog?.progress[study.id];
  const mode=entry?.mode??'short';
  const plan=catalogPlan(study,mode);
  const answered=plan.filter(catalogAnswered).length;
  return {state:entry?.updated?'Есть обновлённые ответы':entry?.completed?'Пройдено':answered?'В процессе':'Не начато',
    answerCount:answered,total:plan.length,completed:entry?.completed,date:entry?.date??null};
}
function myResearchView(){
  const intro=heading('Мои результаты','Продолжай с сохранённого вопроса, открывай отчёт или выбирай новое направление.')+
    '<div class="actions">'+btn('Графики и экспорт','go:insights','bare')+btn('История и закладки','go:world','bare')+btn('Итог личного интервью','go:report','bare')+'</div>';
  if(!profile)return intro+profilesView('my-research');
  const studies=catalogStudies.filter(study=>canDisplayStudy(study));
  const groups=[['Завершённые',study=>catalogStatus(study)?.completed],['В процессе',study=>!catalogStatus(study)?.completed&&catalogStatus(study)?.answerCount],
    ['Ещё не начаты',study=>!(catalogStatus(study)?.completed||catalogStatus(study)?.answerCount)]];
  return intro+groups.map(([label,filter])=>{
    const matches=studies.filter(filter);
    return '<section class="panel"><h2>'+label+'</h2>'+(matches.length?'<div class="grid">'+matches.map(catalogTile).join('')+'</div>':'<p class="muted">Пока нет исследований в этой группе.</p>')+'</section>';
  }).join('')+btn('Управлять данными','go:my-data','bare');
}
function portraitStudies() {
  const include=adultUnlocked()&&portraitScopes.has(personalOwner());
  return profile?catalogStudies.filter(study=>catalogEntry(study).completed&&(!study.private||include)):[];
}
function portraitPrint(confirmed=false) {
  const studies=portraitStudies();
  if(!studies.length)return;
  if(studies.some(study=>study.private)&&!confirmed){
    explicitIntimateTransfer(()=>portraitPrint(true),'Печать психологического портрета');return;
  }
  researchPrint('Мой психологический портрет',[],scorePortrait(studies,true));
}
function portraitView(){
  const head=heading('Мой психологический портрет','Контекстные ответы, выбранные предпочтения и наблюдения из завершённых исследований. Авторский самоотчёт.');
  if(!profile)return head+profilesView('portrait');
  const include=adultUnlocked()&&portraitScopes.has(personalOwner());
  const finished=portraitStudies();
  const keys=new Set(finished.map(study=>'study-'+study.id));
  const ordinary=finished.filter(study=>!study.private).length;
  const total=catalogStudies.filter(study=>!study.private).length;
  const coverage='<p class="muted">В портрете учтено '+ordinary+' из '+total+' обычных исследований. В каждой области видно, сколько ответов использовано для показателя.</p>';
  const results=allResearchObservations(include).filter(result=>result.researches.every(id=>keys.has(id)));
  return head+coverage+(adultUnlocked()?btn(include?'Скрыть интимные результаты':'Включить интимные результаты','portrait-intimate','bare'):'')+
    (finished.length?scorePortrait(finished):notice('<p>После первого завершённого исследования здесь появится психологический портрет.</p>'))+
    analysisPanels(results)+(finished.length?btn('Сохранить портрет в PDF','portrait-pdf','primary'):'');
}
function shareObservations(research) {
  return allResearchObservations(isIntimateResearch(research)).filter(item=>research==='all'?
    !privateObservationIds.has(item.id):item.researches.includes(research));
}
function reportProjection(sections,mode,comment,observationId){
  if(mode==='observation') {
    const item=shareObservations(selectedResearch).find(result=>result.id===observationId);
    return item?[{title:item.title,rows:[],note:item.observation+' '+item.step,kind:'summary'}]:[];
  }
  if(mode==='answers') return sections.map(section=>({...section,kind:'answers'}));
  if(mode==='summary')return sections.map(section=>({title:section.title,rows:[],
    note:section.summary??('Выбранная тема содержит '+sectionCount(section)+' содержательных записей. Детали ответов остаются личными.'),kind:'summary'}));
  if(mode==='chart')return [{title:'График · число записей',kind:'chart',rows:sections.map(section=>[section.title,String(sectionCount(section))])}];
  if(mode==='done'&&selectedResearch.startsWith('study-')&&profile?.catalog?.progress[selectedResearch.slice(6)]?.completed)return [{title:'Факт прохождения',rows:[],note:'Исследование пройдено.',kind:'done'}];
  if(mode==='comment'&&comment)return [{title:'Комментарий',rows:[],note:comment,kind:'comment'}];
  return [];
}
function sharedSectionsView(sections) {
  return sections.map(section=>section.kind==='score-metric'||section.kind==='score-donut'?'<div class="score-layout">'+scoreSectionView(section)+'</div>':
    section.kind==='chart'?labeledChart(section.title,'Показаны только количества выбранных записей.',
    section.rows.filter(([,value])=>/^\d{1,4}$/.test(value)).map(([label,value])=>[label,Number(value)])):
    renderResearchSections([section])).join('');
}
function friendsVisibilityView(){
  const intro=heading('Что видят мои друзья','Точные материалы, отправленные каждому другу. Сначала можно посмотреть их в том же виде, что и получатель.');
  if(!online.session||!online.member) return intro+btn('Аккаунт и друзья','go:account','primary');
  const mine=online.reports.filter(report=>report.owner_id===online.member.user_id);
  return intro+btn('Обновить список','visibility-refresh','bare')+(mine.length?mine.map(report=>{
    const person=online.friends.find(friend=>friend.friend_id===report.recipient_id);
    return '<details class="panel"><summary>'+escape(person?.display_name??'Друг')+' · '+escape(report.title)+'</summary>'+
      sharedSectionsView(onlineSections(report.data))+btn('Отозвать доступ','cloud-revoke:'+report.id,'bare')+'</details>';
  }).join(''):'<p>Переданных материалов пока нет.</p>');
}
function intimateCloudPanel(){
  const cfg=online.config;
  if(!accountIdentity()||!cfg?.researchEnabled||(!cfg?.intimateBackup&&!cfg?.intimateSharing))return '';
  return '<section class="panel"><h2>Личные данные 18+</h2><p>Для резервной копии и выбранных материалов используются отдельные пароли. Храни пароль передачи отдельно от пароля копии.</p>'+
    (cfg.intimateBackup?btn('Сохранить отдельную копию 18+','intimate-cloud-save')+btn('Версии копий 18+','intimate-cloud-history'):'')+
    (cfg.intimateSharing?
      (partnerSharingAvailable()?btn('Поделиться с партнёром','partner-compose-all')+btn('Материалы у близких','go:close-people','bare'):
        btn('Передать выбранные разделы','intimate-cloud-share'))+
      btn(partnerSharingAvailable()?'Прежние передачи 18+':'Переданные материалы 18+','intimate-cloud-messages'):'')+
    btn('Удалить все облачные версии 18+','intimate-cloud-erase','bare')+'</section>';
}
async function intimateCloudAction(action,value){
  const actor=accountIdentity();
  if(!actor)return;
  const sameAccount=()=>{
    if(accountIdentity()!==actor)throw new Error('Войди в нужный аккаунт.');
  };
  const confirmation='<label class="option"><input type="checkbox" required> Подтверждаю это действие с данными 18+</label>';
  if(action==='intimate-cloud-erase'){
    openModal('Удалить данные 18+ из облака?',
      '<p>Будут удалены все отдельные облачные версии и твои отправленные материалы 18+. Обычные исследования и скачанные файлы сохранятся.</p>'+
      confirmation+modalActions('Удалить'),async()=>{
        sameAccount();
        await cloudRpc('intimate_erase');
        dialog.close();say('Отдельные облачные версии и отправленные материалы 18+ удалены.');
      });
    return;
  }
  if(action==='intimate-cloud-save'||action==='intimate-cloud-history'){
    if(!online.config.intimateBackup||!profile)throw new Error('Сначала открой свой профиль.');
    const history=await cloudRpc('intimate_history');
    sameAccount();
    if(action==='intimate-cloud-save'){
      if(!hasPrivateLocalData())throw new Error('В этом профиле пока нет ответов 18+.');
      openModal('Сохранить зашифрованную копию 18+',passwordField('Отдельный пароль копии 18+',12,'new-password')+
        confirmation+modalActions('Сохранить'),async fields=>{
          sameAccount();
          const data=privateLocalState();
          if(!data)throw new Error('Открой свой профиль.');
          const envelope=JSON.parse(await seal({account:actor,data},fields.get('password'),'intimate-backup'));
          sameAccount();
          await cloudRpc('intimate_save',{p_revision:history.revision,p_envelope:envelope});
          dialog.close();say('Копия 18+ сохранена.');
        });
      return;
    }
    if(!history.versions.length){say('Копий 18+ пока нет.');return;}
    openModal('Восстановить отдельную версию 18+',
      '<p>Версия заменит только открытые локальные ответы 18+.</p><label class="field">Версия<select name="version">'+
      history.versions.map(row=>'<option value="'+Number(row.revision)+'">'+escape(dateTimeLabel(row.created_at))+'</option>').join('')+
      '</select></label>'+passwordField('Пароль копии 18+')+confirmation+modalActions('Восстановить'),async fields=>{
        sameAccount();
        const restored=await cloudRpc('intimate_history',{p_version:Number(fields.get('version'))});
        if(!restored.envelope)throw new Error('Эта версия удалена.');
        const contents=await unseal(JSON.stringify(restored.envelope),fields.get('password'),'intimate-backup');
        sameAccount();
        if(contents.account!==actor||!profile||!contents.data)throw new Error('Копия не принадлежит открытому аккаунту.');
        const validated=catalogValidate(contents.data);
        const studies=catalogStudies.filter(study=>study.private);
        for(const study of studies){
          resetStudyAnswers(study);
          for(const [id,answer] of Object.entries(validated.answers))
            if(id.startsWith(study.id+'-'))catalogState().answers[id]=answer;
          if(validated.progress[study.id])catalogState().progress[study.id]=validated.progress[study.id];
          if(validated.drafts[study.id]){catalogState().drafts??={};catalogState().drafts[study.id]=validated.drafts[study.id];}
        }
        await persist();
        dialog.close();go('my-data');say('Версия 18+ восстановлена.');
      });
    return;
  }
  if(!online.config.intimateSharing)return;
  if(action==='intimate-cloud-share'){
    if(!adultUnlocked())throw new Error('Сначала открой личное исследование 18+ и подтверди возраст.');
    const friends=online.friends.filter(friend=>friend.accepted);
    const studies=catalogStudies.filter(study=>study.private&&profile?.catalog?.progress[study.id]?.completed);
    const sections=studies.flatMap(study=>{
      const result=personalScoring(study);
      const dataset=intimateDataset(study);
      const summaries=scoreSections(result,new Set(['headline','outline','conclusion','resources']));
      const detailed=dataset?intimateInterpretation(dataset).map(([title,note])=>({title,note,rows:[]})):[];
      return [...summaries,...detailed].map(section=>({...section,title:study.title+' · '+section.title}));
    });
    if(!friends.length||!sections.length)throw new Error('Нужны завершённое исследование 18+ и подтверждённый друг.');
    const status=await cloudRpc('intimate_messages');
    sameAccount();
    openModal('Выбрать материалы для передачи',
      '<label class="field">Получатель<select name="friend">'+friends.map(friend=>'<option value="'+escape(friend.friend_id)+'">'+
      escape(friend.display_name)+'</option>').join('')+'</select></label>'+
      sections.map((section,i)=>'<label class="option"><input type="checkbox" name="part" value="'+i+'">'+escape(section.title)+'</label>').join('')+
      '<p>Передай длинный пароль получателю через другой защищённый канал. Исходные ответы в эту отправку не входят.</p>'+
      passwordField('Отдельный пароль передачи',20,'new-password')+confirmation+modalActions('Зашифровать и отправить'),async fields=>{
        sameAccount();
        const friend=friends.find(item=>item.friend_id===fields.get('friend'));
        const picked=fields.getAll('part').map(part=>sections[Number(part)]).filter(Boolean);
        if(!friend||!picked.length)throw new Error('Выбери получателя и хотя бы один раздел.');
        const envelope=JSON.parse(await seal({sender:actor,recipient:friend.friend_id,sections:picked},
          fields.get('password'),'intimate-share'));
        sameAccount();
        await cloudRpc('intimate_send',{p_recipient:friend.friend_id,p_revision:status.revision,p_envelope:envelope});
        dialog.close();say('Выбранные разделы отправлены.');
      });
    return;
  }
  if(action==='intimate-cloud-messages'){
    const {messages}=await cloudRpc('intimate_messages');
    sameAccount();
    openModal('Переданные материалы 18+',(messages.length?'<ul class="stack">'+messages.map(item=>{
      const sent=item.sender===actor;
      const friend=closePerson(sent?item.recipient:item.sender);
      return '<li>'+escape((sent?'Для ':'От ')+(friend?.display_name??'близкого человека'))+' · '+
        escape(dateTimeLabel(item.created_at))+' '+btn(sent?'Отозвать':'Открыть',
          (sent?'intimate-cloud-revoke:':'intimate-cloud-open:')+item.id,'bare')+'</li>';
    }).join('')+'</ul>':'<p>Переданных материалов пока нет.</p>')+modalActions('Закрыть'),async()=>dialog.close());
    return;
  }
  if(!profileUuid.test(value))return;
  if(action==='intimate-cloud-revoke'){
    openModal('Отозвать доступ к материалам 18+?',
      '<p>Доступ на сервере закроется. Полученные ранее копии могут остаться у получателя.</p>'+modalActions('Отозвать'),async()=>{
        sameAccount();await cloudRpc('intimate_revoke',{p_id:value});dialog.close();say('Доступ отозван.');
      });
  }
  if(action==='intimate-cloud-open'){
    openModal('Открыть полученные материалы 18+',passwordField('Пароль передачи')+'<label class="option"><input type="checkbox" required> Мне исполнилось 18 лет, и я хочу прочитать эти материалы</label>'+modalActions('Открыть'),async fields=>{
      sameAccount();
      const {messages:[item]}=await cloudRpc('intimate_messages',{p_id:value});
      if(!item||item.recipient!==actor)throw new Error('Материалы уже недоступны.');
      const contents=await unseal(JSON.stringify(item.envelope),fields.get('password'),'intimate-share');
      sameAccount();
      if(contents.sender!==item.sender||contents.recipient!==actor||!Array.isArray(contents.sections))
        throw new Error('Не удалось проверить получателя.');
      openModal('Полученные материалы 18+',sharedSectionsView(onlineSections(contents.sections))+modalActions('Закрыть'),async()=>dialog.close());
    });
  }
}

function myDataView(){
  const intro=heading('Мои данные','Управляй личным прогрессом, историей, резервными копиями и отправленными результатами.');
  return intro+intimateCloudPanel()+'<div class="actions">'+btn('Скачать зашифрованную копию','world-backup:save')+
    btn('Открыть копию','world-backup:open')+btn('Что видят мои друзья','go:friends-visibility')+
    (online.session&&online.member&&online.config?.researchEnabled?btn('Удалить копии и историю из облака','cloud-sync:delete','bare'):'')+'</div>'+
    (profile?'<form id="study-reset" class="panel"><label class="field">Какое исследование сбросить?<select name="study">'+
      catalogStudies.filter(study=>!study.private||adultUnlocked()).map(study=>'<option value="'+study.id+'">'+escape(study.title)+'</option>').join('')+
      '</select></label><button class="btn">Проверить и сбросить</button></form>'+
      '<div class="actions">'+btn('Сбросить все исследования','data-reset:all','bare')+
      btn('Начать общий маршрут заново, сохранив ответы','data-reset:route','bare')+
      btn('Удалить историю прохождений','data-reset:history','bare')+btn('Удалить дневник','data-reset:journal','bare')+
      btn('Удалить копию с этого устройства','data-reset:device','bare')+
      btn('Заблокировать личные данные на этом устройстве','lock','bare')+'</div>':profilesView('my-data'))+
    (online.session&&online.member?btn('Удалить аккаунт и данные','cloud-delete-account','bare'):'')+
    '<p class="muted">Локальный сброс не отзывает переданные отчёты. Их можно отозвать отдельно.</p>';
}
function resetStudyAnswers(study){
  const position=catalogStudies.indexOf(study);
  const state=catalogState();
  for(const key of Object.keys(state.answers)) if(key.startsWith(study.id+'-')) delete state.answers[key];
  delete state.progress[study.id];
  if(state.drafts)delete state.drafts[study.id];
  if(profile.journal)delete profile.journal[study.id];
  if(position<9){
    for(const key of Object.keys(profile.answers)) if(bank[key]?.section===position) delete profile.answers[key];
    profile.selection=profile.selection.filter(id=>substantive(profile.answers[id]));
    profile.done=false;
    localWithdraw(active);
    if(questionSection===position){questionId='';questionSection=null;profile.cursor=null;profile.section=null;}
  }
  if(study.id==='jealousy') {
    delete state.personal.jealousy;
    if(jealousyFlow.mode==='solo')jealousyReset();
  }
  if(study.id==='echo'||study.id==='unique'){
    for(const key of Object.keys(echo.answers)) if(key.startsWith('e5-')===(study.id==='unique'))delete echo.answers[key];
    echo.index=0;echo.phase='intro';
    const allowed=new Set(echoPlan().map(question=>question.id));
    for(const id of Object.keys(echo.answers))if(!allowed.has(id))delete echo.answers[id];
  }
}
function repeatCatalogStudy(study) {
  if(!profile||!canDisplayStudy(study)||automaticSync?.busy)return;
  const entry=catalogEntry(study), mode=entry.mode;
  const research='study-'+study.id;
  const rows=researchSections(research).flatMap(section=>section.rows);
  if(study.private&&rows.length&&!diskEnabled){say('Включи защищённое хранение, чтобы сохранить прежнее прохождение 18+.');return;}
  const track=profile.journal?.[study.id]?.track;
  openModal('Пройти исследование заново?', '<p>Ответы этого направления будут заменяться по мере нового прохождения. Можно сохранить отдельную версию для сравнения.</p>'+
    (rows.length?'<label class="option"><input type="checkbox" name="archive"'+(study.private||track?' checked required':' checked')+'> Сохранить предыдущие ответы в истории'+(study.private?' только на этом устройстве':'')+'</label>':'')+
    modalActions('Начать заново'),async fields=>{
    if(fields.has('archive')&&rows.length){
      const runs=collectionFor(savedRuns,[]);
      const result=personalScoring(study);
      const parts=study.private?new Set(scoreExportParts(result).map(([key])=>key)):null;
      runs.unshift({research,journal:cleanJournal({[study.id]:profile.journal?.[study.id]})[study.id],note:profile.journal?.[study.id]?.note||'',date:entry.date??new Date().toISOString(),rows:rows.slice(0,200),
        sections:scoreSections(result,parts),methodVersion:entry.methodVersion??null,context:study.id==='jealousy'?jealousyFlow.context:null});

    }
    resetStudyAnswers(study);
    if(track)(profile.journal??={})[study.id]={track:true};
    dialog.close();catalogBegin(mode);
  });
}
function resetPersonalData(id) {
  if(!profile||automaticSync?.busy)return;
  if(id==='route'){
    openModal('Начать общий маршрут заново?','<p>Порядок прохождения начнётся заново. Сохранённые ответы можно повторно использовать.</p>'+
      modalActions('Сбросить маршрут'),async()=>{
        catalogState().combined=false;
        profile.cursor=null;profile.section=null;questionId='';questionSection=null;
        dialog.close();persist();go('my-data');say('Маршрут сброшен, ответы сохранены.');
      });
    return;
  }
  const study=catalogById[id];
  if(!study&&!['all','history','journal','device'].includes(id))return;
  if(study?.private&&!adultUnlocked())return;
  const canCloud=Boolean(online.session&&online.member&&online.config?.researchEnabled&&id!=='device'&&!study?.private);
  const title=study?.title??{all:'Все исследования',history:'История прохождений',journal:'Дневник',device:'Копия на этом устройстве'}[id];
  openModal('Подтвердить сброс', '<p>'+escape(title)+'. Скачай резервную копию заранее, если нужно сохранить эти данные.</p>'+
    (canCloud?'<label class="option"><input type="checkbox" name="cloud" required> Удалить также текущую облачную копию и её предыдущие версии, чтобы старые ответы не вернулись</label>':
    '<p>Действие относится к этому устройству. Существующую копию в другом браузере или облаке нужно удалить отдельно.</p>')+
    '<label class="field">Для подтверждения напиши УДАЛИТЬ<input name="confirmation" required autocomplete="off"></label>'+
    modalActions('Удалить'),async form=>{
    if(form.get('confirmation')!=='УДАЛИТЬ') throw new Error('Введи УДАЛИТЬ для подтверждения.');
    stopAutomaticSync();
    if(closeAvailable()&&profileUuid.test(profile.id)&&(id==='all'||study)){
      try{await cloudRpc('withdraw_profile_study',{p_profile:profile.id,p_study:study?.id??null});}
      catch(error){if(error.status!==404)throw error;}
    }
    if(canCloud){
      await cloudRequest('/rest/v1/research_snapshots?owner_id=eq.'+encodeURIComponent(online.member.user_id),{method:'DELETE'});
      online.version=null;
      accountCopy=null;savedCloudAt=null;
      putDisk('deeper-pending-'+online.member.user_id,null);
    }
    await saveQueue;
    if(id==='device'){
      if(diskEnabled||getDisk(profileStorageKey(active)))putDisk(profileStorageKey(active),null);
      if(!accountIdentity())sessionVault[active]=null;
      const owner=personalOwner();
      for(const module of ['echo','jealousy']) {
        previousModules[module].delete(owner);moduleOwner[module]=undefined;
      }
      echo={phase:'intro',index:0,answers:{},journal:[]};jealousyReset();
      adultScopes.delete(owner);portraitScopes.delete(owner);
      reportFavorites.delete(owner);questionBookmarks.delete(owner);savedRuns.delete(owner);
      leaveProfile();
    } else {
      selectModuleOwner('echo');selectModuleOwner('jealousy');
      if(id==='all'){
        for(const entry of catalogStudies)resetStudyAnswers(entry);
        profile.answers={};profile.selection=[];profile.guide={};profile.guideSelection=[];
        questionId='';questionSection=null;profile.cursor=null;profile.section=null;
        profile.catalog=emptyCatalog();
        savedRuns.delete(personalOwner());questionBookmarks.delete(personalOwner());reportFavorites.delete(personalOwner());
      } else if(id==='history')savedRuns.delete(personalOwner());
      else if(id==='journal')echo.journal=[];
      else resetStudyAnswers(study);
      await persist();
    }
    dialog.close();say('Выбранные данные удалены.');go('my-data');
  });
}
function clearDeletedAccount(){
  forgetAccountSession();
  if(online.member){try{putDisk('deeper-pending-'+online.member.user_id,null);}catch{}}
  clearAccountScreen();
}
function clearAccountScreen(){
  accountSessionRemembered=false;
  stopAutomaticSync();
  if(online.config?.restrictedResearch)online.config.researchEnabled=false;
  savedCloudAt=null;accountCopy=null;localSavedAt=null;closeAccessState=null;
  closePublicationStatus=null;closeReturn=null;recoveryToken=null;requestedSection=null;
  accountNavigationReset();
  Object.assign(online,{session:null,member:null,friends:[],reports:[],rounds:[],security:null,agreements:[],version:null});
  pendingMfa=null;agreementFriend=null;roundDrafts.clear();adultScopes.clear();portraitScopes.clear();reportFavorites.clear();savedRuns.clear();questionBookmarks.clear();
  for(const module of ['echo','jealousy']){previousModules[module].clear();moduleOwner[module]=undefined;}
  echo={phase:'intro',index:0,answers:{},journal:[]};jealousyReset();shared=[null,null];sharedLocal=[false,false];resetTalk();
  leaveProfile();catalogFocus=null;safetyBlock=false;
}
function confirmAccountErasure(){
  if(!online.session||!online.member||automaticSync?.busy)return;
  if(online.session.atlasGoogle){
    openModal('Подтвердить аккаунт Google','<p>Для удаления заново войди в тот же аккаунт Google. После возврата потребуется подтвердить удаление.</p>'+
      modalActions('Перейти к Google'),async()=>startGoogleAuth(null,true));
    return;
  }
  openModal('Удалить аккаунт', '<p>Будут удалены учётная запись, облачные копии и связанные материалы. '+
    'Скачанные файлы и локальные зашифрованные профили на каждом устройстве удаляются отдельно.</p>'+
    passwordField('Текущий пароль аккаунта',1,'current-password')+(online.security?.factors.length?totpField():'')+
    '<label class="field">Для подтверждения напиши УДАЛИТЬ АККАУНТ<input name="confirmation" required autocomplete="off"></label>'+
    '<label class="option"><input type="checkbox" required> Подтверждаю окончательное удаление</label>'+modalActions('Удалить аккаунт'),async fields=>{
    if(fields.get('confirmation')!=='УДАЛИТЬ АККАУНТ') throw new Error('Введи УДАЛИТЬ АККАУНТ.');
    const me=await cloudRequest('/auth/v1/user');
    if(me.id!==online.member.user_id||!me.email)throw new Error('Не удалось подтвердить текущий аккаунт.');
    const fresh=await cloudRequest('/auth/v1/token?grant_type=password',{method:'POST',token:null,
      body:{email:me.email,password:fields.get('password')}});
    if(fresh.user?.id!==me.id)throw new Error('Не удалось подтвердить текущий аккаунт.');
    stopAutomaticSync();
    const factors=verifiedFactors(me);
    const token=factors.length?(await verifyTotp(factors[0].id,fields.get('code'),fresh.access_token)).access_token:fresh.access_token;
    await cloudRequest('/rest/v1/rpc/delete_own_account',{method:'POST',body:{},token});
    // Local encrypted copies may belong to a separate local profile, so leave those under the user's device controls.
    clearDeletedAccount();dialog.close();say('Аккаунт удалён.');go('home');
  });
}

function authPageUrl() {
  return new URL('./',location.href).href;
}
let recoveryToken=null;
function consumeAuthFragment() {
  if(!location.hash.includes('access_token=')&&!location.hash.includes('error_description='))return;
  const data=new URLSearchParams(location.hash.slice(1));
  if(data.get('type')==='recovery')recoveryToken=data.get('access_token');
  history.replaceState(null,'',location.pathname);
  if(recoveryToken)go('account');
  else if(data.has('error_description'))say('Ссылка устарела или была открыта ранее. Запроси новую.');
}
async function authManagement(form) {
  const fields=new FormData(form);
  if(form.id==='cloud-recovery'){
    await cloudRequest('/auth/v1/recover?redirect_to='+encodeURIComponent(authPageUrl()),{method:'POST',
      body:{email:fields.get('email').trim()},token:null});
    form.reset();say('Если адрес зарегистрирован, придёт письмо с инструкцией.');return;
  }
  const token=recoveryToken??online.session?.access_token;
  if(!token) throw new Error('Сначала войди или открой ссылку из письма.');
  const changed=await cloudRequest('/auth/v1/user',{method:'PUT',body:{password:fields.get('password')},token});
  if(recoveryToken){forgetAccountSession(changed?.id);clearAccountScreen();}
  form.reset();say('Пароль изменён.');go('account');
}

const scoringVersion=1;
const scoringAnchors=['Совсем не про меня','Скорее не про меня','Отчасти про меня','Скорее про меня','Очень похоже на меня'];
// Each dimension lists explicit items and two contextual readings, with a follow-up for each direction.
const scoringSpecs={
 childhood:[
  ['support','Доступность поддержки',['0-1','0-11','@В детстве среди взрослых был хотя бы один человек, к которому я мог(ла) обратиться, когда было тяжело.'],
   'Делиться переживаниями и просить о помощи в детстве было трудно','В воспоминаниях есть доступная эмоциональная поддержка',
   'Выбери один нынешний безопасный контакт и подумай, какую небольшую помощь удобно попросить.','Вспомни, как тот взрослый давал понять, что готов выслушать. Этот способ можно попросить и сейчас.'],
  ['predict','Понятность семейной обстановки',['0-0','0-9'],
   'Воспоминания о правилах и обстановке скорее непредсказуемые','Правила и обстановка дома вспоминаются скорее понятными',
   'Подумай, какие правила в нынешних отношениях тебе важнее проговаривать заранее.','Отметь, какие ясные правила хочется сохранить, а какие уже не подходят.'],
  ['critique','Критика за ошибки',['@В детстве взрослые критиковали меня за ошибки.','@После ошибки взрослые дома часто говорили о моих недостатках в целом.'],
   'Критика за ошибки почти не отмечена в этих ответах','В воспоминаниях заметна критика за ошибки',
   'Отметь, как взрослые обычно помогали справиться с ошибкой.','Попробуй описать отдельно тон замечания и конкретный исправимый шаг.'],
  ['privacy','Уважение личного пространства',['0-5'],
   'Право побыть наедине в детстве редко ощущалось','В детстве обычно оставляли возможность побыть наедине',
   'Проверь, в каких нынешних ситуациях полезно заранее оговорить личное время.','Отметь, в каких ситуациях возможность побыть наедине всё ещё помогает.']
 ],
 self:[
  ['kind','Бережное отношение к себе после ошибки',['1-0','@После ошибки я обычно могу признать её и сохранить уважение к себе.','!@Из-за одной ошибки мне легко начать сомневаться в себе в целом.'],
   'После ошибки отношение к себе заметно ухудшается','Даже после ошибки удаётся сохранять уважение к себе',
   'Запиши, что именно произошло и что можно исправить, отдельно от оценки себя.','Проверь, какую формулировку помогает сохранять эта доброжелательность, когда ошибка серьёзная.'],
  ['feedback','Напряжение при замечаниях',['@Замечание об ошибке от близкого человека вызывает у меня напряжение.','@После замечания мне трудно переключить внимание на то, что можно исправить.'],
   'В этих ситуациях замечания обычно не сильно напрягают','Замечания близких заметно отзываются напряжением',
   'Отметь, какие формулировки облегчают обсуждение даже трудного замечания.','Попроси сначала сказать, что произошло, и дать время ответить.']
 ],
 attachment:[
  ['promise','Доверие обещаниям',['2-5','@Я доверяю обещанию перенести встречу, если близкий человек назвал другое время.'],
   'В описанных ситуациях доверять обещанию вернуться трудно','В описанных ситуациях легко доверять обещанию вернуться',
   'Договорись о конкретном времени и о том, как сообщить об изменении планов.','Отметь, на какие реальные действия опирается твоё доверие к обещанию.'],
  ['opening','Открытость в уязвимом разговоре',['2-1','2-10'],
   'В уязвимых разговорах открываться бывает трудно','О личном получается говорить даже при риске недопонимания',
   'Начни с вопроса, готов ли человек выслушать, и назови удобную степень откровенности.','Скажи, какой отклик помогает после первого недопонимания.'],
  ['uncertainty','Тревога при неопределённости',['2-6','@При молчании близкого человека мне трудно спокойно дождаться объяснения.'],
   'Неопределённость в описанных ситуациях обычно переносится спокойно','Неопределённость в общении заметно тревожит',
   'Заметь, когда ожидание всё же требует прямого уточнения.','Отдели то, что ты уже знаешь, от того, чего пока не знаешь. Назови один конкретный вопрос.']
 ],
 stress:[
  ['recognize','Распознавание чувств в напряжении',['3-2','@Когда напряжение растёт, я обычно понимаю, какое чувство сейчас сильнее всего.'],
   'В напряжении бывает трудно назвать чувство','В напряжении обычно получается назвать чувство',
   'Начни с телесного сигнала или одного слова и возвращайся к нему позже.','Выбери действие под названное чувство. Злость и усталость могут требовать разных шагов.'],
  ['delay','Склонность отложить выражение чувств',['3-6'],
   'Отсрочка выражения чувств отмечена редко','Есть склонность сначала переждать, а затем говорить',
   'Замечай, в каких разговорах полезно выиграть несколько минут до ответа.','Если нужна пауза, назови срок возвращения к разговору.']
 ],
 care:[
  ['request','Свобода просить о помощи',['4-3','!4-5'],
   'Просить о практической помощи в этих ситуациях бывает непросто','Практическую помощь получается просить свободно',
   'Начни с небольшой просьбы с возможностью отказаться.','Уточняй объём помощи, чтобы человек мог согласиться на посильную часть.'],
  ['unasked','Комфорт с помощью без просьбы',['4-0'],
   'Помощь без просьбы обычно вызывает дискомфорт','Помощь без просьбы в описанной ситуации обычно комфортна',
   'Заранее назови случаи, когда сначала лучше спросить.','Отметь, где внезапная помощь удобна, а где тебе всё-таки нужен выбор.']
 ],
 conflict:[
  ['voice','Готовность говорить о разногласии',['5-2','!5-5'],
   'О том, что задело, говорить бывает трудно','Есть готовность говорить о том, что задело',
   'Попробуй сначала написать одну фразу о конкретном событии и выбрать время разговора.','Выбери формулировку, которая описывает событие и оставляет собеседнику возможность ответить.'],
  ['repair','Признание своей ошибки в разговоре',['5-3'],
   'Признавать ошибку и удерживать свои потребности бывает трудно','Получается признавать ошибку, оставаясь при своих потребностях',
   'Назови свой поступок и потребность отдельными фразами.','Предложи один конкретный шаг восстановления, который посилен обоим.']
 ],
 love:[
  ['ask','Открытость просьб о нежности',['6-2','@Мне удобно сказать близкому человеку, какой знак внимания мне сейчас нужен.'],
   'О нужных знаках внимания бывает трудно попросить','О важных знаках внимания получается говорить прямо',
   'Попробуй назвать один небольшой жест, который был бы уместен сегодня.','Добавь к просьбе короткое пояснение, почему этот жест важен сейчас.']
 ],
 boundaries:[
  ['refuse','Свобода обозначить отказ',['7-1','@Я могу отказаться от просьбы близкого, даже если отказ его расстроит.'],
   'Обозначить собственный отказ бывает трудно','Отказывать близким обычно получается прямо',
   'Отрепетируй короткое «сейчас не могу» на небольшом примере.','Отметь, когда короткого отказа достаточно, а когда тебе хочется объяснить условия.'],
  ['autonomy','Потребность в самостоятельном решении',['@Даже когда слышу хорошие советы, окончательное решение о моей работе хочу принять сам(а).','@При планировании своего свободного времени мне важно иметь последнее слово.'],
   'Самостоятельное решение в этих двух темах обычно не принципиально','В личных решениях особенно важно сохранить самостоятельность',
   'Отдели ситуации, где хочется решить вместе, от ситуаций, где нужен только совет.','Проговори, какой помощи ждёшь и за кем остаётся окончательный выбор.'],
  ['hear','Принятие чужого отказа',['7-2'],
   'При важной просьбе чужой отказ бывает трудно принять','В описанной ситуации обычно удаётся принять чужой отказ',
   'После отказа попробуй спросить себя, какую часть задачи можно решить иначе.','Дай человеку понять, что его отказ принят, прежде чем обсуждать другие варианты.']
 ],
 resources:[
  ['balance','Учитывать себя и другого',['8-3','@Поддерживая близкого, я обычно замечаю, когда у меня заканчиваются силы.'],
   'Во время поддержки замечать свои силы бывает непросто','В поддержке получается помнить и о другом человеке, и о собственных силах',
   'Выбери небольшой знак, по которому будешь проверять остаток сил, прежде чем обещать помощь.','Назови, какой объём поддержки действительно можешь предложить без ущерба для себя.']
 ],
 jealousy:[
  ['react','Выраженность реакции на ситуации',['j:friends','j:new','j:messages','j:feed','j:attention','j:time','j:silence','j:inside'],
   'Описанные ситуации обычно мало задевают','Описанные ситуации заметно задевают',
   'Отметь, отличается ли реакция на реальные нарушения договорённости от реакции на неизвестность.','Проверь, какие факты известны, и сформулируй один вопрос, прежде чем решать, что произошло.'],
  ['thought','Мысли о сравнении и замене',['j:compare','j:importance','j:replace'],
   'Мысли о сравнении и замене отмечены редко','Заметны мысли о сравнении и риске быть заменённым человеком',
   'Назови факт, по которому ты замечаешь, что остаёшься важным для близкого человека.','Отдели замеченное событие от вывода о собственной ценности.'],
  ['loss','Страх потерять контакт',['j:loss','@Когда связь с близким человеком кажется неопределённой, я боюсь его потерять.'],
   'Страх потерять контакт мало заметен в этих ответах','В этих ответах заметен страх потерять контакт',
   'Заметь, какой отклик обычно помогает убедиться, что контакт сохраняется.','Скажи о страхе отдельно от просьбы и уточни, какая договорённость действительно поможет.'],
  ['control','Желание проверить или ограничить',['j:urge-check','j:urge-control'],
   'Желание проверять или ограничивать появляется редко','При тревоге заметно желание проверить или повлиять на планы',
   'Заметь, что помогает выдержать неопределённость и сохранить чужой выбор.','Остановись перед действием и проверь, можно ли вместо проверки задать открытый вопрос.'],
  ['space','Значимость личного пространства',['j:need-space'],
   'В описанной ситуации личное пространство отмечено как менее важное','В этих ответах важно сохранить личное время обоих',
   'Обсуди, как каждый сможет обозначить потребность в своём времени.','Согласуйте связь так, чтобы у обоих оставалась свобода выбора.']
 ],
 echo:[
  ['orient','Различение прошлого и настоящего',['@Если что-то напоминает о прошлом, мне обычно удаётся назвать отличие нынешней ситуации.','@При сильной ассоциации я могу отделить поведение человека сейчас от того, что вспоминаю.'],
   'При ассоциации отделять прошлое от настоящего бывает трудно','При ассоциации обычно удаётся замечать отличия настоящего',
   'Если хочется, запиши одну заметную деталь сейчас и одну деталь воспоминания.','Отметь, помогает ли различие выбрать свой следующий шаг.']
 ],
 unique:[
  ['ritual','Значимость собственных традиций',['@Мне важно, чтобы в близких отношениях был хотя бы один наш маленький ритуал.','@Общие привычки помогают мне чувствовать, что эта связь особенная.'],
   'Собственные ритуалы редко оказываются главным признаком связи','Общие привычки и ритуалы заметно поддерживают чувство особой связи',
   'Назови другой признак, по которому замечаешь, что связь имеет значение.','Выбери маленький ритуал, который нравится обоим и легко изменить при необходимости.']
 ],
 intimacy:[
  ['talk','Комфорт разговора о близости',['@Мне комфортно говорить с близким человеком о том, какие прикосновения подходят.','!@Когда предпочтения меняются, мне трудно сказать об этом прямо.'],
   'Разговор о предпочтениях в близости бывает труден','О предпочтениях в близости обычно получается говорить',
   'Если хочется обсуждать эту тему, начни с одной границы в удобной обстановке.','Уточняй, подходят ли прежние договорённости сегодня.'],
  ['tender','Значимость нежности',['@Нежность сама по себе помогает мне чувствовать близость.','@В близких отношениях мне важно, чтобы было место нежности даже без сексуального контакта.'],
   'Нежность в этих формулировках не оказалась определяющей','Нежность важна независимо от сексуального контакта',
   'Отметь, какой другой вид контакта тебе подходит, если контакт вообще хочется.','Если хочешь, назови один добровольный жест без ожидания продолжения.']
 ],
 'intimate-history':[
  ['privacy','Потребность оставить прошлое личным',['@Мне важно самому или самой решать, какие детали прошлого оставлять личными.','@При разговоре о нынешней близости я предпочитаю не раскрывать детали прежних отношений.'],
   'Закрытость деталей прошлого в этих вопросах не оказалась главным условием','В разговоре о близости заметна потребность оставить прошлое личным',
   'Определи заранее, о чём готов(а) говорить и какие пределы остаются даже при взаимной открытости.','Говори о нынешней потребности, если хочешь, сохраняя детали прошлого при себе.']
 ],
 personality:[
  ['extra','Интерес к общению',['personality-0','personality-1','@Мне хочется начать разговор с людьми, которых я пока мало знаю.'],
   'Уединение и постепенное включение в общение подходят чаще','Активное общение и инициатива в новых группах подходят чаще',
   'Дай себе возможность познакомиться с одним человеком и не планировать слишком много встреч подряд.','Проверь, какие встречи дают силы, а после каких хочется отдохнуть.'],
  ['novel','Открытость новому',['@Мне интересно пробовать незнакомые занятия, даже если результат пока непонятен.','@Мне интересно разобраться во взглядах, которые отличаются от моих.'],
   'В этих вопросах незнакомое скорее не привлекает','В этих ситуациях заметна любознательность к новому',
   'Если хочется попробовать новое, выбери небольшой опыт с понятными условиями.','Выбери один новый опыт и проверь, чем именно он заинтересовал.'],
  ['consider','Готовность учитывать другого',['@При разногласии мне хочется понять, что важно другой стороне.','@При совместном выборе я обычно готов(а) искать решение, которое учитывает интересы обоих.'],
   'В разногласии внимание к интересам другого отмечено слабее','При разногласиях заметна готовность учитывать интересы другого',
   'До своего предложения попробуй кратко проверить, какой интерес важен другому человеку.','После уточнения интересов другого назови и свою потребность.'],
  ['organize','Организация и выполнение планов',['@В многошаговой задаче я обычно заранее продумываю порядок действий.','!@Мне часто трудно довести до конца даже заранее запланированное дело.'],
   'Предварительное планирование и выполнение отмечены менее уверенно','Планирование и выполнение намеченного заметны в ответах',
   'Выбери один выполнимый шаг и удобное напоминание вместо подробного плана.','Оставь в плане место для пересмотра, если появится новая информация.'],
  ['negative','Чувствительность к сбоям планов',['@Когда планы неожиданно меняются, я ещё долго переживаю.','@Неприятность легко надолго отвлекает меня от других дел.'],
   'Переживания после сбоев планов обычно мало задерживаются','Неприятности и неожиданные перемены заметно задерживают внимание',
   'Заметь, какой способ особенно хорошо помогает возвращаться к делам.','Предусмотри небольшую паузу после перемены и определи одно действие, к которому можно вернуться.']
 ],
 thinking:[
  ['tasks','Проверка выводов в практических задачах',['thinking-0','thinking-1','thinking-2','thinking-3','thinking-4'],
   'В задачах чаще выбирались косвенные признаки','В задачах чаще выбирались способы непосредственно проверить вывод',
   'Спроси себя, какая информация действительно могла бы изменить этот вывод.','Перенеси тот же приём в недавнее бытовое решение и проверь, какие данные всё ещё нужны.'],
  ['revise','Заявленная готовность пересмотреть мнение',['@Когда нахожу убедительное противоречащее свидетельство, я обычно пересматриваю первоначальный вывод.','!@Даже при новых данных мне трудно отказаться от первого объяснения.'],
   'Пересмотр первого объяснения по новым данным бывает труден','По собственному описанию, убедительные новые данные помогают менять мнение',
   'Заранее запиши, какое наблюдение могло бы изменить вывод.','Сравни намерение в самоотчёте с тем, как ты решаешь практические задачи.']
 ]
};

for(const study of signatureStudies)scoringSpecs[study.id]=signatureMetricSpecs(study);

// Question lists here create distributions over responses or over chosen options. They are never summed with a score.
const scoringDistributions={
 childhood:[['Отклик взрослых на ошибки',['0-2'],'mentions']],
 self:[['Мысли после ошибки',['1-1'],'mentions']],
 stress:[['Первые реакции на стресс',['3-1'],'mentions'],['Способы восстановиться',['3-3'],'mentions'],['Желаемый отклик',['3-0'],'mentions']],
 care:[['Реакции на дорогой подарок',['4-2'],'mentions'],['Удобные формы помощи',['4-9'],'mentions']],
 conflict:[['Начало сложного разговора',['5-0'],'mentions'],['Восстановление контакта',['5-1'],'mentions']],
 love:[['Знаки внимания',['6-0'],'mentions']],
 boundaries:[['Что важно согласовать заранее',['7-0'],'mentions']],
 resources:[['Названные способы поддерживать контакт',['8-0'],'mentions']],
 jealousy:[['Отмеченные чувства',['feeling-delay','feeling-mix','feeling-after'],'jealousy-mentions'],['Насколько задевают разные ситуации',null,'jealousy-context'],['Что сообщено о поступках',['act-check','act-ask','act-pressure','act-distance'],'actions']],
 echo:[['Оттенки и отсутствие ассоциаций',null,'echo']],
 unique:[['Отклики на общие ритуалы и знаки',null,'echo']],
 intimacy:[['Мотив и значение близости',['intimacy-0'],'choices']],
 thinking:[['Выбор опоры в практических задачах',null,'tasks']]
};

function scoringItemMin(items) {return items.length===1?1:Math.max(2,Math.ceil(items.length/2));}
function scoringCompute(values,type,total) {
  if(values.length<scoringItemMin(Array(total)))return null;
  const sum=values.reduce((n,value)=>n+value,0);
  const average=sum/values.length;
  const mixed=type!=='tasks'&&values.some(n=>n<=2)&&values.some(n=>n>=4);
  return {average,sum,count:values.length,total,mixed,level:mixed?'mixed':average<=2?'low':average>=4?'high':'middle'};
}

function scoringQuestions(study) {
  return scoringSpecs[study.id].flatMap(([metric,,items])=>items.flatMap((item,i)=>{
    const wording=item.replace(/^!/,'');
    if(!wording.startsWith('@'))return [];
    return [{id:study.id+'-score-'+metric+'-'+i,store:'catalog',kind:'choice',prompt:wording.slice(1),options:scoringAnchors}];
  }));
}
function scoringChoice(study,metric,item,index,questions) {
  const reverse=item.startsWith('!');
  const id=item.replace(/^!/,'');
  let question, values, type='scale', min=1, max=5;
  if(id.startsWith('@')) {
    question=questions.get(study.id+'-score-'+metric+'-'+index);
    values=[1,2,3,4,5];
  } else if(id.startsWith('j:')) {
    question=questions.get(id.slice(2));
    const ordered=question?.group==='triggers'?[1,2,3,4]:[4,3,2,1];
    type='jealousy';
    max=4;
    values=ordered;
  } else if(id.startsWith('thinking-')) {
    question=questions.get(id);
    type='tasks';
    min=0;max=1;
    values=[1,0,0];
  } else if(id.startsWith('personality-')) {
    question=questions.get(id);
    // Each ordered scenario measures degree of social involvement in that particular situation.
    values=[1,3,5];
  } else {
    question=questions.get(id);
    if(question?.kind!=='s')return null;
    values=[1,2,3,4,5];
    question={...question,options:values.map(value=>value+' из 5')};
  }
  if(!question)return null;
  return {id:question.id,prompt:question.prompt,type,min,max,answers:question.options.map((label,i)=>{
    const rating=values[i];
    return [label,reverse?min+max-rating:rating];
  })};
}
function scoringData(study,source,questionPlan) {
  const questions=new Map(questionPlan.map(q=>[q.id,q]));
  const metrics=scoringSpecs[study.id].flatMap(([id,label,items,low,high,nextLow,nextHigh])=>{
    const choices=items.map((item,i)=>scoringChoice(study,id,item,i,questions)).filter(Boolean);
    const scale=choices[0];
    if(!scale)return [];
    const mixedScale=choices.some(item=>item.type!==scale.type);
    const type=mixedScale?'scale':scale.type;
    const min=mixedScale?1:scale.min,max=mixedScale?5:scale.max;
    const entries=choices.flatMap(choice=>{
      const answer=source(choice);
      const value=choice.answers.find(([label])=>answer===label)?.[1];
      if(!Number.isFinite(value))return [];
      return [{id:choice.id,prompt:choice.prompt,answer,value:mixedScale?1+4*(value-choice.min)/(choice.max-choice.min):value}];
    });
    const stats=scoringCompute(entries.map(item=>item.value),type,items.length);
    return [{id,label,type,min,max,entries,stats,total:items.length,low,high,nextLow,nextHigh}];
  });
  const distributions=[...(scoringDistributions[study.id]??[]),['Выборы в жизненных ситуациях',null,'scenarios']].flatMap(([title,ids,kind],index)=>{
    const counts=new Map();
    const add=label=>counts.set(label,(counts.get(label)??0)+1);
    let answered=0;
    for(const q of questionPlan) {
      if(ids&&!ids.includes(q.id))continue;
      if(kind==='jealousy-context'&&(q.group!=='triggers'||q.detail))continue;
      if(kind==='echo'&&(q.store!=='echo'||q.subject))continue;
      if(kind==='tasks'&&!/^thinking-[0-9]+$/.test(q.id))continue;
      if(kind==='scenarios'&&!(q.store==='catalog'&&q.axis))continue;
      const options=q.kind==='m'?bank[q.id].options:q.options;
      const values=options?.filter(option=>source(q,option))??[];
      if(!values.length)continue;
      answered++;
      for(const value of values) {
        if(kind==='tasks')add(value===q.options[0]?'Непосредственная проверка':'Косвенная опора');
        else if(kind==='scenarios')add(q.axis+' · '+value);
        else add(value);
      }
    }
    const items=[...counts].sort((a,b)=>b[1]-a[1]);
    return items.length?[{id:index,title,items,answered,unit:kind.includes('mentions')?'отмеченные варианты':'ответы'}]:[];
  });
  return {study,metrics,distributions};
}
function personalScoring(study,mode='deep') {
  const empty={study,metrics:[],distributions:[],context:null};
  if(!profile||!canDisplayStudy(study)||!catalogReady(study))return empty;
  // Include reused questions present in the deep itinerary, and only the active adaptive branch.
  const plan=catalogPlan(study,mode);
  const current=new Map(plan.map(q=>[q.id,q]));
  const source=(question,option)=>{
    const q=current.get(question.id);
    if(!q)return option===undefined?'':false;
    if(option!==undefined&&q.store==='echo'&&!q.subject&&catalogGet(q)===4)return option===q.options[4];
    if(!catalogLabel(q))return option===undefined?'':false;
    if(option===undefined)return catalogLabel(q);
    const value=catalogGet(q);
    const selected=q.store==='legacy'?value.value:value;
    const options=q.kind==='m'?bank[q.id].options:q.options;
    const index=options.indexOf(option);
    return Array.isArray(selected)?selected.includes(index):selected===index;
  };
  return {...scoringData(study,source,plan),context:study.id==='jealousy'?jealousyFlow.context:null};
}
function scoreNumber(value) {
  return new Intl.NumberFormat('ru-RU',{maximumFractionDigits:1}).format(value);
}
function scoreValue(metric) {
  const {stats,type,max}=metric;
  if(type==='tasks')return stats.sum+' из '+stats.count;
  return scoreNumber(stats.average)+' из '+max;
}
function scoreLevel(metric) {
  const {level,count,sum}=metric.stats;
  if(count===1)return 'Одна ситуация';
  if(metric.type==='tasks')return sum===count?'Уверенная проверка':sum?'Разные стратегии':'Косвенные признаки';
  return {low:'Слабая выраженность',middle:'Умеренная выраженность',high:'Выражено заметно',mixed:'Зависит от ситуации'}[level];
}
const scoreMiddle={
 react:'Напряжение может появляться в отдельных ситуациях. Его сила зависит от того, насколько понятно, что происходит.',
 thought:'Сравнение и сомнения могут возникать время от времени, особенно когда неясно, насколько ты значим(а) для другого человека.',
 loss:'Страх отдаления может усиливаться при неопределённости. В ясной ситуации он может почти не мешать общению.',
 control:'В тревоге иногда хочется узнать больше или повлиять на ситуацию. Само желание ничего не говорит о том, что ты сделаешь.',
 promise:'Доверие к обещаниям может зависеть от того, насколько понятен план и насколько близкий человек последователен.',
 opening:'Готовность делиться личным может меняться в зависимости от темы, момента и того, как собеседник тебя встречает.',
 uncertainty:'Ясность помогает чувствовать себя спокойнее. При неполной информации напряжение может появляться, но не всегда выходит на первый план.',
 extra:'Общение и время наедине могут по-разному восстанавливать силы. Роль играют компания и обстановка.',
 novel:'Интерес к новому может сочетаться с потребностью сначала понять, что тебя ждёт.',
 consider:'Внимание к чужой точке зрения может меняться в зависимости от темы и того, насколько важны собственные интересы.',
 organize:'Планирование может быть полезным в одних задачах, а в других удобнее подстраиваться по ходу.',
 negative:'После неожиданностей иногда нужно время, чтобы переключиться. Продолжительность реакции может зависеть от нагрузки.',
 autonomy:'Самостоятельность важна в некоторых решениях, а в других может быть удобно разделить выбор.',
 kind:'Отношение к себе после ошибки может зависеть от её последствий и от того, как о ней говорят.'
};
function scoreLabel(metric) {
  return {react:'Эмоциональная ревность в ситуациях',thought:'Когнитивная ревность'}[metric.id]??metric.label;
}
const scoreMixed={
  react:'Одни ситуации почти не задевают, а другие вызывают заметное напряжение.',
  thought:'В одних обстоятельствах сравнение или сомнения возникают легко, в других почти не появляются.',
  promise:'Доверие к обещаниям зависит от контекста и может заметно меняться.',
  extra:'В одних обстоятельствах больше заряжает общение, в других — время наедине.'
};
function scoreReading(metric) {
  if(!metric.stats)return 'Пока мало ответов';
  const {level,count,sum}=metric.stats;
  if(count===1)return level==='high'?metric.high:level==='low'?metric.low:
    'По этой ситуации ответ находится между крайними вариантами.';
  if(metric.type==='tasks')return sum===count?metric.high:sum===0?metric.low:
    'В одних задачах ты выбираешь прямую проверку, в других опираешься на косвенные признаки.';
  if(level==='high')return metric.high;
  if(level==='low')return metric.low;
  if(level==='mixed')return scoreMixed[metric.id]??(scoreLabel(metric)+' · выраженность заметно меняется от ситуации к ситуации');
  return scoreMiddle[metric.id]??'По этим ответам заметна умеренная выраженность. Полезно проследить, в каких условиях она проявляется сильнее.';
}
const scoringColors=['#216d9c','#a34a29','#23785d','#575a9c','#785b16','#a74765'];
const chartTone=index=>'var(--chart-'+(index%scoringColors.length+1)+','+scoringColors[index%scoringColors.length]+')';
function scoreRange(metric){
  const {stats,min,max,type}=metric;
  const ceiling=type==='tasks'?stats.count:max;
  const value=type==='tasks'?stats.sum:stats.average;
  return {min,ceiling,fraction:Math.max(0,Math.min(1,(value-min)/(ceiling-min)))};
}
function scoreRing(metric,reading=scoreReading(metric),finding=false) {
  const {min,ceiling,fraction}=scoreRange(metric);
  const title=scoreLabel(metric)+' · '+scoreValue(metric);
  const x=(10+140*fraction).toFixed(2);
  return '<figure class="score-ring renaissance-range"><svg viewBox="0 0 160 58" role="img" aria-label="'+escape(title)+'"><title>'+escape(title)+'</title>'+
    '<path d="M10 44H150" stroke="currentColor" stroke-opacity=".3" stroke-width="2"/>'+
    '<path d="M10 44H'+x+'" stroke="var(--chart-1,#216d9c)" stroke-width="3"/>'+
    '<path d="M'+x+' 37v14" stroke="var(--chart-1,#216d9c)" stroke-width="3"/>'+
    '<text x="80" y="29" text-anchor="middle" fill="currentColor" font-size="18" font-weight="680">'+escape(scoreValue(metric))+'</text></svg>'+
    '<figcaption><strong>'+escape(scoreLabel(metric))+'</strong><span class="score-level">'+escape(scoreLevel(metric))+'</span><p>'+
    escape(scoreSentence(reading))+'</p><small>'+escape('Диапазон от '+min+' до '+ceiling)+'</small>'+
    (finding?btn('Пояснение к показателю','finding-jump:'+metric.id,'bare'):'')+'</figcaption></figure>';
}
function scoreUsesBars(group) {
  return group.items.length>6||group.items.some(([label])=>label.length>65);
}
function scoreDonut(group) {
  const total=group.items.reduce((sum,[,n])=>sum+n,0);
  const pie=group.unit==='отмеченные варианты';
  const share=count=>scoreNumber(count/total*100)+'%';
  const geometry=pie?'r="30" stroke-width="60"':'r="53" stroke-width="22"';
  const caption=pie?'Количество отметок по вариантам. В одном вопросе можно было выбрать несколько.':'Количество ответов по вариантам.';
  const title='<figure class="score-figure"><figcaption><strong>'+escape(group.title)+'</strong><p>'+caption+'</p></figcaption>';
  if(scoreUsesBars(group)) {
    const max=Math.max(...group.items.map(([,value])=>value));
    return title+'<ul class="score-bars">'+group.items.map(([label,count])=>
      '<li><span>'+escape(label)+'</span><strong>'+count+' · '+share(count)+'</strong><span class="research-track" aria-hidden="true"><i style="width:'+
      (count/max*100)+'%;background:#58B8F4"></i></span></li>').join('')+'</ul><p class="muted small">Всего '+total+
      (pie?' отмеченных вариантов.':' ответов.')+'</p></figure>';
  }
  let offset=0;
  return title+'<div class="score-donut"><svg viewBox="0 0 140 140" role="img" aria-label="'+escape(group.title)+'">'+
    group.items.map(([label,count],i)=>{
      const start=offset;
      offset+=count/total*100;
      const shareValue=offset-start;
      const gap=group.items.length>1?Math.min(.85,shareValue/4):0;
      return '<circle cx="70" cy="70" '+geometry+' pathLength="100" fill="none" stroke="'+chartTone(i)+
        '" data-share="'+shareValue.toFixed(6)+'" stroke-dasharray="'+(shareValue-gap).toFixed(6)+' 100" stroke-dashoffset="'+(-start-gap/2).toFixed(6)+
        '" transform="rotate(-90 70 70)"><title>'+escape(label+' — '+count+' из '+total+' · '+share(count))+'</title></circle>';
    }).join('')+(pie?'':'<text x="70" y="71" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="23">'+total+'</text>')+
    '</svg>'+
    '<ul>'+group.items.map(([label,count],i)=>'<li><span class="score-dot" style="--swatch:'+chartTone(i)+'"></span>'+
      '<button class="score-legend-option" type="button" data-chart-slice="'+i+'" aria-pressed="false">'+escape(label)+' <b>'+count+' · '+share(count)+'</b></button></li>').join('')+'</ul></div><p class="muted small">Всего '+total+
      (pie?' отмеченных вариантов.':' ответов.')+'</p></figure>';
}
function scoreTimeline(label,points,min,max){
  const first=points[0][0], last=points.at(-1)[0];
  const coordinates=points.map(([date,value],index)=>{
    const x=28+264*(first===last?index/(points.length-1):(date-first)/(last-first));
    const y=114-90*(value-min)/(max-min);
    return [x.toFixed(2),y.toFixed(2)];
  });
  const title='Повторные прохождения · '+label;
  const previous=points.at(-2)[1],current=points.at(-1)[1];
  const change=current===previous?'так же, как при предыдущем прохождении':
    current>previous?'выше, чем в прошлый раз':'ниже, чем в прошлый раз';
  const note='Сейчас ты оцениваешь «'+label.toLocaleLowerCase('ru')+'» '+change+
    '. Это сравнение двух самоописаний. По нему нельзя установить причину изменений.';
  const dated=points.map(([date,value])=>[dateTimeLabel(new Date(date).toISOString()),scoreNumber(value)]);
  return '<figure class="score-figure"><figcaption><strong>'+escape(title)+'</strong><p>'+
    'Сравниваются прохождения, в которых даны ответы на одни и те же вопросы. Высота показывает значение внутри диапазона шкалы.</p></figcaption>'+
    '<svg class="score-timeline" viewBox="0 0 320 144" role="img" aria-label="'+escape(title)+'">'+
    '<path d="M28 24V114H292" fill="none" stroke="var(--control-border)"/>'+
    '<polyline points="'+coordinates.map(point=>point.join(',')).join(' ')+'" fill="none" stroke="var(--chart-1)" stroke-width="2.5"/>'+
    coordinates.map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="4" fill="var(--chart-1)"><title>'+
      escape(dated[i].join(' · '))+'</title></circle>').join('')+'</svg>'+
    '<ol>'+dated.map(([date,value])=>'<li>'+escape(date)+' · '+escape(value)+'</li>').join('')+
    '</ol><p>'+escape(note)+'</p>'+btn('Увеличить диаграмму','chart-zoom','bare chart-zoom')+'</figure>';
}
function scoreHistory(result) {
  if(result.study.private)return '';
  const version=profile.catalog?.progress?.[result.study.id]?.methodVersion;
  if(!version)return '';
  const runs=collectionFor(savedRuns,[]).filter(run=>run.research==='study-'+result.study.id&&run.methodVersion===version&&
    (result.study.id!=='jealousy'||run.context===result.context)).reverse();
  if(!runs.length)return '';
  const plan=catalogPlan(result.study,'deep');
  return result.metrics.filter(item=>item.stats?.count>=2).map(metric=>{
    const past=runs.flatMap(run=>{
      const map=new Map(run.rows);
      const data=scoringData(result.study,(q,option)=>option===undefined?map.get(q.prompt):false,plan);
      const earlier=data.metrics.find(m=>m.id===metric.id);
      if(!earlier?.stats||earlier.entries.map(i=>i.id).join()!==metric.entries.map(i=>i.id).join())return [];
      const time=Date.parse(run.date);
      return Number.isFinite(time)?[[time,earlier.stats.average]]:[];
    });
    const current=Date.parse(catalogEntry(result.study).date??'');
    return past.length&&Number.isFinite(current)?scoreTimeline(metric.label,
      [...past,[current,metric.stats.average]].sort(([a],[b])=>a-b),metric.min,metric.max):'';
  }).join('');
}
function scoreSentence(text) {
  return /[.!?]$/.test(text)?text:text+'.';
}
const scoreMeaning={
 react:{
   low:'Неопределённость или внимание к другим людям в описанных ситуациях обычно не выбивают тебя из равновесия.',
   high:'Когда трудно понять своё место в отношениях, эмоциональная реакция может быть сильной даже до того, как станет ясно, что произошло.'
 },
 promise:{
   low:'Тебе может быть проще опираться на ясные договорённости и опыт их выполнения. Одних заверений иногда недостаточно, чтобы снять сомнения.',
   high:'Если близкий человек ясно говорит, что собирается сделать, тебе обычно легче дать ему время и дождаться этого.'
 },
 extra:{
   low:'В новом кругу может быть комфортнее сначала освоиться. После насыщенного общения собственный ритм помогает восстановиться.',
   high:'Знакомства и участие в разговоре могут давать энергию. В новой группе тебе часто проще самому начать контакт.'
 }
};
function scoreInsight(result) {
  const {study,metrics,distributions}=result;
  const scored=metrics.filter(metric=>metric.stats);
  const focus={jealousy:'react',attachment:'promise',personality:'extra'}[study.id];
  const order=scored.filter(metric=>metric.stats.count>1).sort((a,b)=>{
    const strength=m=>m.id===focus?2:m.stats.mixed?1:Math.abs((m.stats.average-m.min)/(m.max-m.min)-.5);
    return strength(b)-strength(a);
  });
  const lead=order[0];
  const second=order[1];
  const main=lead?(lead.type==='tasks'||['low','high'].includes(lead.stats.level)?scoreReading(lead):
    scoreLabel(lead)+' · '+scoreLevel(lead).toLocaleLowerCase('ru')):
    scored.length?'Результат по отдельным ситуациям':distributions.length?'Профиль предпочтений':'Пока недостаточно ответов для результата';
  const strong=lead?.type==='tasks'?lead.stats.sum===lead.stats.count:lead?.stats.level==='high';
  const next=lead?(strong?lead.nextHigh:lead.nextLow):study.practice;
  const meaning=lead&&scoreMeaning[lead.id]?.[lead.stats.level];
  const summary=lead?[...new Set([
    meaning??(lead.type!=='tasks'&&['mixed','middle'].includes(lead.stats.level)?scoreReading(lead):study.alternative),
    second?scoreReading(second):next
  ].map(scoreSentence))].join(' '):
    scored.length||distributions.length?'Результат описывает несколько отдельных ситуаций и предпочтений. Для более общего вывода нужны дополнительные ответы.':
      'Ответь на несколько вопросов, чтобы здесь появился личный итог.';
  return {main,summary,scored,details:order,next};
}
function scoreLife(result,insight) {
  const {study}=result;
  const strength=insight.details.find(m=>m.stats.level==='high'&&['support','opening','recognize','request','voice','repair','ask','refuse','hear','balance','orient','talk','consider','organize','tasks','revise','kind','promise','finish','notice','clarity','track','clarify','tradeoff','action','own','appraise-feedback'].includes(m.id));
  const challenge=insight.details.find(m=>m.stats.mixed||m.stats.level==='high'&&['critique','feedback','uncertainty','control','loss','negative','failure','approval'].includes(m.id));
  return [
    ['На что можно опереться',strength?scoreSentence(scoreReading(strength)):study.resource],
    ['Что может задевать или создавать трудности',challenge?scoreSentence(scoreReading(challenge))+' '+study.alternative:study.alternative],
  ];
}
function scoreReportText(result,insight) {
  if(!insight.scored.length&&!result.distributions.length)return '';
  return '<section class="panel score-copy"><h3>Что это может означать в жизни</h3><dl class="score-detail-list">'+
    scoreLife(result,insight).map(([title,text])=>'<div><dt>'+escape(title)+'</dt><dd>'+escape(text)+'</dd></div>').join('')+
    '</dl></section>';
}
const interpretationContexts={
 childhood:['Дом и первые отношения','В воспоминаниях могут сосуществовать отдельные эпизоды поддержки и периоды, когда приходилось полагаться на себя. Даже в одной семье правила и возможность обратиться за помощью могут различаться в зависимости от взрослого и возраста.','Можно обсудить настоящее без подробного рассказа о детстве. Полезно назвать, что сейчас воспринимается как отклик и какие способы помощи оставляют тебе пространство.'],
 self:['Отношение к себе','Самооценка и реакция на конкретную ошибку описывают разные вещи. Напряжение после замечания может зависеть от важности дела, тона разговора и того, успел ли человек понять, что произошло.','Попробуй различить факт, свою оценку поступка и следующий посильный шаг. Если замечание звучит слишком общо, можно попросить пример.'],
 attachment:['Доверие и близость','Быть готовым к близкому разговору и быть уверенным в обещаниях — разные виды доверия. Важно, насколько последовательны действия другого человека и есть ли возможность уточнить ожидания.','Перед разговором полезно заранее распределить роли. Один может рассказать, что важно, а второй — уточнить, нужен ли отклик, идея или просто присутствие.'],
 stress:['Справляться с напряжением','Распознать переживание в моменте и рассказать о нём другому — разные задачи. Время может помочь подобрать слова, а иногда напряжение быстрее уменьшается после короткого контакта.','Согласуй простой сигнал паузы и время возвращения. После разговора полезно проверить, стало ли легче формулировать просьбы.'],
 care:['Забота и самостоятельность','Доступность помощи зависит от отношений, конкретной задачи и свободы выбора. Даже полезное предложение может почувствоваться как давление, если его трудно отклонить.','Хорошая договорённость оставляет две возможности: попросить прямо и спокойно отказаться от предложенного. Формат поддержки можно обговорить раньше, чем возникнет срочная ситуация.'],
 conflict:['Наладить контакт после разногласия','Готовность назвать разногласие и способность вернуться к разговору после него могут отличаться. Сама пауза ничего не говорит об отношении к человеку. Важнее, понятно ли обоим, что будет дальше.','Сначала обозначь тему и желаемое изменение. Если сейчас слишком трудно, предложи конкретное время продолжения и договорись, какой вопрос обсуждать первым.'],
 love:['Как становится понятно, что я важен','Признаки близости зависят от того, какие действия воспринимаются как внимание. Один и тот же жест в разных обстоятельствах может обрадовать, оставить равнодушным или добавить напряжения.','Можно назвать небольшой посильный жест, который помогает почувствовать контакт, и спросить, что подходит другому человеку. Регулярность такого действия полезнее обещания угадать все потребности.'],
 boundaries:['Право выбрать','Личные решения и общие решения требуют разного участия. Степень самостоятельности зависит от того, кто будет жить с последствиями и насколько добровольным было выслушивание совета.','До разговора можно обозначить цель: получить информацию, услышать другую точку зрения или принять решение вместе. Это снижает риск принять совет за попытку решать за тебя.'],
 resources:['Ресурсы и поддержка','Доступные опоры меняются с нагрузкой и средой. Даже привычный способ справляться может работать иначе, если мало времени, поддержки или места для отдыха.','Попробуй записать одну доступную сейчас опору и один признак, по которому можно понять, что она помогла. Затем назови человека, к которому можно обратиться с конкретной просьбой.'],
 jealousy:['Эмоция, мысль и действие','Ревность может включать эмоциональную реакцию, предположение и желание что-то сделать. Они могут иметь разную выраженность. Из переживания нельзя вывести, что сделал другой человек или произошло ли нарушение договорённости.','Сформулируй, какой факт удалось заметить и какой вопрос поможет проверить предположение. Можно просить ясности, не превращая запрос в обязанность отчитываться.'],
 echo:['Ассоциации и настоящее','Знакомая деталь способна вызвать воспоминание, даже если обстоятельства изменились. Сила отклика не показывает степень сходства прошлого и настоящего. Описанный эпизод остаётся личным опытом.','Назови один признак, который напоминает о прошлом, и один, который отличает настоящее. Затем выбери действие, которое полезно в нынешних условиях.'],
 unique:['Общие смыслы','Традиция может давать ощущение принадлежности, если участники могут менять её по договорённости. Новизна и надёжный повтор могут поддерживать близость по-разному.','Попробуйте выбрать небольшое общее действие, от которого каждый может отказаться. Позже спросите, что сделало его значимым или почему удобнее другой формат.'],
 intimacy:['Добровольность и комфорт','Желание, готовность, удовольствие и нежность могут меняться независимо. Возможность отказаться или остановиться сохраняется в любой момент. Предпочтение тишины, разговора или отсутствия близости само по себе ничего не говорит о качестве отношений.','Выбери удобное время для разговора. Полезно обсудить, как каждый обозначает интерес, неуверенность и отказ, а также какой отклик после близости действительно нужен.'],
 'intimate-history':['Прошлый опыт и нынешний выбор','Смысл отношений и предпочтения могут измениться. Воспоминание не даёт другому человеку права на детали. По сходству реакции сегодня нельзя заключать, что определённое событие произошло раньше.','Можно обсудить нынешние условия безопасности и то, что хочется сохранить, без сравнения людей и подробностей. Важна возможность закончить разговор или вернуться к нему позже.'],
 personality:['Личность в разных ситуациях','Общительность, открытость новому, организация и чувствительность к переменам описывают разные стороны повседневности. Результат говорит о выбранных ситуациях и помогает заметить контекст, в котором привычное поведение меняется.','Для полезной проверки выбери одну неделю и сравни похожие события с разной нагрузкой. Посмотри, что помогало проявлять инициативу, замечать мнение другого и планировать без лишнего напряжения.'],
 thinking:['Привычки проверять выводы','Ответы показывают конкретные способы рассуждать в предложенных задачах. Прямая проверка, пересмотр версии и готовность отложить вывод помогают в разных обстоятельствах. Итог зависит в том числе от знакомства с темой и времени.','Перед важным решением выдели, какие сведения могли бы изменить вывод. После обсуждения вернись к наиболее спорному предположению и проверь, действительно ли новые данные его подтверждают.']
};
const interpretationPairs=[
 ['jealousy','react','high','jealousy','control','low','Сильная реакция при небольшом стремлении проверять','Переживание может быть интенсивным, даже если желание вмешаться обычно невелико. Человеку рядом полезно знать, что поддержка и ясность могут помочь больше, чем дополнительные доказательства лояльности.'],
 ['love','ask','high','boundaries','autonomy','high','Близость и самостоятельный выбор','Умение назвать потребность в тепле может сочетаться с желанием сохранять право решать за себя. Полезно договариваться о близости как о приглашении, оставляя право на личное время.'],
 ['personality','novel','high','attachment','promise','low','Интерес к новому и осторожность в доверии','Открытость новому опыту не обязательно переносится на отношения. Доверие может вырасти из наблюдаемой последовательности, даже если новое занятие легко попробовать сразу.'],
 ['thinking','tasks','high','self','kind','low','Проверять доводы проще, чем бережно отнестись к своей ошибке','В заданиях часто срабатывает прямая проверка, а в ситуации собственной ошибки могут сильнее влиять переживания. Полезно проверять резкую оценку себя теми же способами, которыми проверяешь вывод о событии.'],
 ['attachment','opening','high','attachment','uncertainty','high','Открытый разговор при чувствительности к паузам','Можно охотно делиться личным и одновременно испытывать тревогу, когда неясно, как другой воспринял важную тему. Помогает согласовать время для ответа.'],
 ['intimacy','talk','low','intimacy','tender','high','Нежность важна, а начать разговор бывает трудно','О потребности в тепле иногда проще сказать через небольшой конкретный жест. Предложение можно сформулировать заранее и оставить место для взаимного выбора.'],
 ['attachment','uncertainty','high','jealousy','control','low','Тревога может оставаться внутренней','Трудно ждать ясности, но стремление проверять или ограничивать выражено слабее. Разговор может начинаться с простого уточнения о планах. Стоит спросить о том, что изменилось, оставляя право на личное время.'],
 ['conflict','voice','low','love','ask','high','О нежности проще говорить, чем о разногласиях','Просить об отклике в спокойной обстановке получается проще, чем поднимать трудную тему. Попробуй начать разногласие с той же конкретности: назови событие, потребность и удобное время для разговора.'],
 ['stress','recognize','high','attachment','opening','low','Чувства понятны тебе раньше, чем становятся понятны другому','В напряжении удаётся различить переживание, а говорить о нём бывает трудно. Можно сначала назвать степень готовности к разговору и сообщить, нужен ли отклик сейчас или позже.'],
 ['care','request','high','boundaries','autonomy','high','Просьба о помощи и право принимать решение','В ответах легко попросить о конкретной помощи и важно сохранить за собой окончательное решение. Можно сразу назвать, ищешь ли ты помощь с действием, взгляд со стороны или совместное решение.'],
 ['childhood','critique','high','self','feedback','high','Две темы, которые можно рассмотреть вместе','Отмечены воспоминания о критике и напряжение при замечаниях сегодня. Это совместное наличие двух ответов. Чтобы понять нынешнюю реакцию, полезно отдельно учитывать тон и содержание конкретного разговора.'],
 ['self','kind','high','self','feedback','high','Бережность к себе может сосуществовать с напряжением от замечания','Когда ты оцениваешь собственный поступок, в ответах заметна бережность к себе. Замечание близкого при этом может задевать. Попробуй отдельно назвать, что удалось услышать о поступке и какая часть отклика связана с тоном или моментом разговора.'],
 ['attachment','promise','high','attachment','uncertainty','high','Надёжность обещаний и спокойствие при неясности могут различаться','В описанных обстоятельствах на обещания близкого можно опереться, а при нехватке информации напряжение всё равно заметно. Если планы меняются, простой сигнал о том, когда появится ясность, даёт конкретную точку опоры.'],
 ['stress','recognize','high','conflict','voice','low','Замечать напряжение и начать трудный разговор — разные задачи','Если замечаешь напряжение до того, как разговор становится тяжёлым, можно использовать этот момент, чтобы договориться о паузе. Попробуй назвать время возвращения и одну тему, с которой вы начнёте.'],
 ['self','kind','low','care','request','high','Поддержка других может быть доступнее внутренней поддержки','Если в трудный момент легче обратиться к кому-то, чем сказать себе что-то бережное, вспомни слова, которые действительно помогли. Запиши одну фразу, которую можно использовать до встречи или звонка.'],
 ['boundaries','autonomy','high','boundaries','refuse','low','Самостоятельность важна, а сказать «нет» иногда трудно','Решать за себя важно, хотя в ответах на конкретные просьбы отказаться бывает сложнее. Если немедленный ответ неудобен, можно сначала попросить времени и вернуться с решением позже.']
];
function meaningfulLevel(metric){
  if(!metric?.stats||metric.stats.count<2)return null;
  if(metric.type==='tasks')return metric.stats.sum===metric.stats.count?'high':metric.stats.sum===0?'low':'middle';
  return metric.stats.level;
}
function interpretPairs(results) {
  const values=new Map(results.map(result=>[result.study.id,result.metrics]));
  return interpretationPairs.filter(([a,x,l,b,y,r])=>
    meaningfulLevel(values.get(a)?.find(m=>m.id===x))===l&&meaningfulLevel(values.get(b)?.find(m=>m.id===y))===r);
}
function interpretationDepth(result,insight) {
  if(!catalogEntry(result.study).completed||!insight.scored.length)return '';
  const [title]=interpretationContexts[result.study.id]??[result.study.focus];
  const metrics=result.metrics.map(metric=>{
    const level=meaningfulLevel(metric);
    const explanation=metric.stats?scoreSentence(scoreReading(metric)):'По этой шкале пока недостаточно данных. Пропущенные ответы сохраняют возможность вернуться к теме.';
    const step=level==='high'?metric.nextHigh:level==='low'?metric.nextLow:
      level==='mixed'?'Сравни обстоятельства, в которых ответы расходятся. Обрати внимание на роль собеседника и условия разговора.':
      level==='middle'?'Отметь, есть ли ситуация, в которой эта сторона становится особенно важной.':'';
    return '<div class="score-reading"><h4>'+escape(scoreLabel(metric))+'</h4>'+
      (metric.stats?'<small class="muted">Ответов по этой шкале: '+metric.stats.count+'</small>':'')+'<p>'+escape(explanation)+'</p>'+
      (step?'<p>'+escape(step)+'</p>':'')+'</div>';
  }).join('');
  const same=interpretPairs([result]);
  return '<section class="panel score-copy"><h3>Подробный разбор шкал</h3>'+
    '<p>'+escape(title)+'</p>'+metrics+same.map(([, , , , , ,name,body])=>'<h4>'+escape(name)+'</h4><p>'+escape(body)+'</p>').join('')+
    '</section>';
}
function interpretationPortrait(finished) {
  const pairs=interpretPairs(finished.filter(study=>!study.private).map(study=>personalScoring(study)));
  if(!pairs.length)return '';
  return '<section class="panel score-copy"><h3>Как сочетаются результаты разных исследований</h3>'+
    pairs.map(([, , , , , ,title,text])=>'<h4>'+escape(title)+'</h4><p>'+escape(text)+'</p>').join('')+'</section>';
}

const interpretationReferences={
  "childhood": [
    "10.1001/jamapediatrics.2019.3007",
    "Positive Childhood Experiences and Adult Mental and Relational Health in a Statewide Sample",
    "Положительный опыт детства связан с благополучием и поддержкой во взрослом возрасте; ретроспективные ответы не устанавливают причину."
  ],
  "self": [
    "10.1080/15298860309032",
    "Neff · Self-Compassion",
    "Самосострадание включает бережное отношение к себе, признание общности опыта и внимание к переживаниям; наши шкалы используют другие вопросы."
  ],
  "attachment": [
    "10.1037/0022-3514.61.2.226",
    "Attachment styles among young adults: A test of a four-category model.",
    "Исследование привязанности помогает разделять представления о себе и других. Ответы приложения не назначают человеку тип."
  ],
  "stress": [
    "10.1037/1089-2680.2.3.271",
    "Gross · The Emerging Field of Emotion Regulation",
    "Обзор различает регулирование ситуации, внимания и реакции. Польза стратегии зависит от обстоятельств, а результат приложения не оценивает клинические симптомы."
  ],
  "care": [
    "10.1177/1088868314544222",
    "A New Look at Social Support",
    "Поддержка может помочь в трудности и укреплять самостоятельность; добрые намерения и удобный для получателя формат не всегда совпадают."
  ],
  "conflict": [
    "10.1016/j.copsyc.2016.03.002",
    "Overall & McNulty · What Type of Communication During Conflict Is Beneficial?",
    "Способ обсуждения разногласий зависит от проблемы и возможности её изменить; одно предпочтение не предсказывает качество отношений."
  ],
  "love": [
    "10.1037/0022-3514.74.5.1238",
    "Intimacy as an interpersonal process: The importance of self-disclosure, partner disclosure, and perceived partner responsiveness in interpersonal exchanges.",
    "Близость связана с тем, чувствует ли человек себя понятым и принятым после разговора; шкала не измеряет качество отношений партнёра."
  ],
  "boundaries": [
    "10.1207/S15327965PLI1104_01",
    "The \"What\" and \"Why\" of Goal Pursuits: Human Needs and the Self-Determination of Behavior",
    "В теории самодетерминации самостоятельность означает добровольность выбора и может сочетаться с близостью; она не равна изоляции."
  ],
  "resources": [
    "10.1037/0003-066X.56.3.227",
    "Masten · Ordinary Magic",
    "Обзор устойчивости подчёркивает зависимость ресурсов от контекста и времени; наблюдаемая сейчас помощь не является постоянным предсказанием."
  ],
  "jealousy": [
    "10.1177/026540758900600203",
    "Multidimensional Jealousy",
    "Мысли, эмоции и поведение важно разделять. Желание проверить ситуацию не является свидетельством контроля или доказательством действий другого человека."
  ],
  "echo": [
    "10.1037/0033-295X.107.2.261",
    "The construction of autobiographical memories in the self-memory system.",
    "Память о себе зависит от настоящих целей и контекста. Ассоциации не подтверждают буквальную точность воспоминаний."
  ],
  "unique": [
    "10.1177/0146167297234003",
    "The Experimental Generation of Interpersonal Closeness: A Procedure and Some Preliminary Findings",
    "Структурированное самораскрытие исследовали как способ приблизить незнакомых людей в конкретной обстановке. Близость по одной истории сравнить нельзя."
  ],
  "intimacy": [
    "10.1080/00224490903100561",
    "Development and Bicultural Validation of the New Sexual Satisfaction Scale",
    "Авторы различают личные и межличностные стороны удовлетворённости. В нашем исследовании нет нормативов частоты или желания."
  ],
  "intimate-history": [
    "10.1007/s10508-007-9175-2",
    "Why Humans Have Sex",
    "Люди сообщают о разных мотивах близости. Воспоминание о прошлом мотиве и нынешняя потребность могут отличаться, без вывода о причине изменения."
  ],
  "personality": [
    "10.1037/pspp0000096",
    "The next Big Five Inventory (BFI-2): Developing and assessing a hierarchical model with 15 facets to enhance bandwidth, fidelity, and predictive power.",
    "BFI-2 различает пять широких измерений и их грани. Авторские шкалы приложения не переводятся в результат BFI-2 или HEXACO."
  ],
  "thinking": [
    "10.1017/S0140525X00003435",
    "Individual differences in reasoning: Implications for the rationality debate?",
    "Способ проверки доводов может зависеть от привычек мышления и контекста задачи. Результат приложения не является оценкой интеллекта."
  ]
};
function scoreEvidence(result) {
  const withAnswers=result.metrics.filter(metric=>metric.entries.length);
  const items=withAnswers.map(metric=>'<details><summary>'+escape(metric.label)+' · '+metric.entries.length+' из '+metric.total+
    '</summary>'+jealousyRenderRows(metric.entries.map(item=>[item.prompt,item.answer]))+'</details>').join('');
  return '<p>Здесь собраны вопросы показателей. Пропуски исключаются. Для нескольких вопросов итог — среднее учтённых баллов, а для практических заданий — число решений с прямой проверкой. Одна ситуация показана отдельно.</p>'+
    items+'<p>'+link('https://github.com/Noxamie/deeper-than-words/blob/main/SCORING.md','Вопросы и правила расчёта')+'</p>';
}
function scoringSources(study) {
  const extra=study.id==='jealousy'?['Pfeiffer & Wong (1989). Multidimensional Jealousy','10.1177/026540758900600203',
    'Разделяет ревнивые мысли, чувства и поведение. Текущие вопросы и расчёт авторские.']:null;
  const trust=study.id==='attachment'?['Rempel, Holmes & Zanna (1985). Trust in Close Relationships','10.1037/0022-3514.49.1.95',
    'Оригинальная работа различает предсказуемость, надёжность и веру в партнёра. В приложении оцениваются только указанные ситуации.']:null;
  const reference=interpretationReferences[study.id];
  const intimate=study.private?intimateSources.map(([title,url,note])=>'<p>'+link(url,title)+'</p><p>'+escape(note)+'</p>').join(''):'';
  return catalogSourceLinks(study)+intimate+(reference?'<p>'+link('https://doi.org/'+reference[0],reference[1])+'</p><p>'+escape(reference[2])+'</p>':'')+[extra,trust].filter(Boolean).map(([title,doi,summary])=>
    '<p>'+link('https://doi.org/'+doi,title)+'</p><p>'+escape(summary)+'</p>').join('');
}
function scoreCards(result,insight,interactive) {
  if(!result.metrics.length)return '';
  return '<section aria-label="Основные шкалы"><h3>Основные шкалы</h3><div class="score-rings">'+
    insight.scored.map(metric=>scoreRing(metric,narrativeMetricNote(result.study,metric),interactive)).join('')+
    result.metrics.filter(metric=>!metric.stats).map(metric=>'<div class="score-figure"><strong>'+escape(scoreLabel(metric))+
      '</strong><p class="muted">Пока мало ответов</p></div>').join('')+'</div></section>';
}
function scoreResponseDistribution(result){
  return result.distributions.length?'<h3>Статистика вариантов ответа</h3><div class="score-grid">'+
    result.distributions.map(group=>{
      const peak=Math.max(...group.items.map(([,count])=>count));
      const leading=group.items.filter(([,count])=>count===peak).map(([label])=>label);
      const note=peak<2?'Каждый выбранный вариант встречается по одному разу. Повторения пока не видно.':
        leading.length===group.items.length&&leading.length>1?'Все показанные варианты встречаются одинаково часто.':
        'В твоих ответах повторяется '+(leading.length===1?'вариант':'несколько вариантов')+' «'+leading.join('», «')+'». Частота выбора сама по себе не показывает силу переживания.';
      return scoreDonut(group)+'<p>'+escape(note)+'</p>';
    }).join('')+'</div>':'';
}
const reflectionPrompts={
 childhood:['В каких ситуациях сейчас проще просить помощи, чем раньше?','Как мне показать, что мне нужен отклик, даже если я ещё не готов(а) объяснять почему?'],
 self:['Чей голос слышится в твоей первой оценке своей ошибки? Как бы ты описал(а) тот же поступок у другого человека?','Если мне трудно после замечания, можешь назвать конкретный поступок и дать мне время ответить?'],
 attachment:['В чём тебе легче довериться: в выполнении обещания или в возможности говорить о сложном?','Как мы сообщаем об изменении планов, чтобы у другого было меньше поводов гадать?'],
 stress:['По какому первому признаку ты замечаешь, что нагрузка становится чрезмерной?','Как отличить просьбу о тишине от просьбы побыть рядом?'],
 care:['Какую помощь приятно получать без просьбы и о какой лучше сначала договориться?','Как предложить тебе помощь так, чтобы от неё было легко отказаться?'],
 conflict:['Что чаще помогает вернуться к разговору: время, ясная тема или ощущение, что тебя услышали?','Как нам договориться о паузе и понять, когда можно вернуться к разговору?'],
 love:['Какой небольшой жест надёжнее всего даёт тебе почувствовать внимание?','Что для каждого из нас означает отклик, когда мы рассказываем о важном?'],
 boundaries:['Когда совет помогает тебе решить, а когда появляется ощущение, что решение уже приняли за тебя?','Как мы поймём, что вопрос общий, а где выбор остаётся за каждым?'],
 resources:['Какая опора доступна даже в день, когда сил мало?','О какой конкретной помощи я могу попросить на этой неделе?'],
 jealousy:['Какой факт тебе уже известен и какую часть ты пока додумываешь?','О чём можно спросить прямо, сохранив у каждого право на личное пространство?'],
 echo:['Какая деталь напоминает о прошлом и какая показывает, что сейчас условия другие?','Как предупредить тебя о трудном отклике, если я пока не хочу обсуждать его историю?'],
 unique:['Какая ваша привычка остаётся важной, даже когда её можно свободно изменить?','Что нам приятно повторять и что хочется обновить?'],
 intimacy:['При каких условиях легче заметить, чего тебе хочется и чего не хочется?','Как мы даём друг другу понять, что можно замедлиться, остановиться или выбрать другой формат?'],
 'intimate-history':['Когда в памяти возникает человек, а когда прежде всего ощущение, место или настроение?','Можем ли мы обсудить, что помогает нам чувствовать безопасность сейчас, без обмена подробностями прошлого?'],
 personality:['В какой обстановке твой привычный способ общаться или планировать заметно меняется?','Как нам учитывать разный темп при встречах, отдыхе или общих планах?'],
 thinking:['Какие данные могли бы изменить твоё первое объяснение ситуации?','Как мы договоримся отложить вывод, если пока не хватает сведений?']
};
function reportConversation(result,insight){
  if(!insight.scored.length&&!result.distributions.length)return '';
  const [reflection,discussion]=reflectionPrompts[result.study.id]??['Когда твоё поведение отличается от сегодняшних ответов?',result.study.discuss];
  const lead=insight.details[0];
  const [,context,support]=interpretationContexts[result.study.id]??['',result.study.alternative,result.study.practice];
  const next=lead?insight.next:result.study.practice;
  const evidence=lead?scoreLabel(lead)+' · '+lead.stats.count+' из '+lead.stats.total+' ответов по шкале. '+(
    lead.stats.mixed?'Ответы расходятся, поэтому обстоятельства важнее одного среднего значения.':
    lead.type==='tasks'?'Вывод описывает решения в заданиях и зависит от их формулировок.':
    'Шкала описывает отмеченные ситуации. По ней нельзя узнать, как часто такое происходит за пределами анкеты.'):
    'Вывод опирается на отмеченные предпочтения. Данных для устойчивого обобщения пока мало.';
  const sections=[
    ['Что для тебя важно в отношениях',result.study.discuss],
    ['Как близкие могут тебя поддержать',support],
    ['Что может стоять за реакциями',context],
    ['Вопрос для размышления',reflection],
    ['Вопрос для разговора с близким',discussion],

    ['Что можно попробовать дальше',next]
  ];
  return '<section class="panel score-copy"><h3>Как применить результат</h3><dl class="score-detail-list">'+sections.map(([title,note])=>
    '<div><dt>'+escape(title)+'</dt><dd>'+escape(note)+'</dd></div>').join('')+'</dl></section>';
}

function atlasLeadGauge(metric){
  const {min,ceiling,fraction}=scoreRange(metric);
  return '<figure class="atlas-gauge renaissance-lead"><figcaption>'+escape(scoreLabel(metric))+'</figcaption><strong>'+
    escape(scoreValue(metric))+'</strong><span class="renaissance-ruler" aria-hidden="true"><i style="--measure:'+fraction*100+'%"></i></span>'+
    '<span class="living-scale-endpoints" aria-hidden="true"><small>'+scoreNumber(min)+'</small><small>'+scoreNumber(ceiling)+'</small></span></figure>';
}
function profilingIpipNote(index,average){
  if(average===null)return '';
  const readings=[
    ['Тебе чаще близка сдержанность в общении.','Ты чаще узнаёшь себя в активном участии в разговоре.'],
    ['Высказывания о вовлечённости в чужие переживания тебе реже близки.','Ты часто узнаёшь себя в интересе к состоянию других людей.'],
    ['Поддерживать порядок и следовать плану тебе удаётся не всегда.','Тебе близко заранее упорядочивать дела и доводить их до конца.'],
    ['В ответах часто встречается переживание напряжения и перемен настроения.','Ты чаще описываешь своё состояние как спокойное и ровное.'],
    ['Описания интереса к абстрактным идеям тебе реже близки.','Тебе близки занятия, где есть место воображению и сложным идеям.']
  ];
  if(average>2&&average<4)return 'Ответы близки к середине шкалы. По ним трудно выделить одну устойчивую особенность.';
  return readings[index][average>=4?1:0];
}
function atlasIpipReport(study){
  if(study.id!=='personality')return '';
  const measures=atlasIpipSummary(atlasIpipQuestions(study,'deep'),catalogState().answers);
  if(!measures.some(entry=>entry.count))return '';
  return '<figure class="panel score-figure"><figcaption><strong>Дополнительный профиль IPIP</strong><p>'+
    'Рабочий перевод открытых пунктов. Среднее показывается только при наличии хотя бы 8 ответов из 10 в области. Пропуски не входят в расчёт. '+
    'В коротком режиме отдельный профиль IPIP не рассчитывается. Здесь нет норм и процентилей.</p></figcaption><ul class="score-bars">'+
    measures.map(({label,count,average},index)=>'<li><span>'+escape(label)+'</span><strong>'+
      (average===null?'Недостаточно данных':escape(scoreNumber(average))+' из 5')+'</strong>'+
      (average===null?'':'<span class="research-track" aria-hidden="true"><i style="width:'+((average-1)*25)+'%;background:var(--chart-1)"></i></span>')+
      '<small>'+count+' из 10 ответов</small><p>'+escape(profilingIpipNote(index,average))+'</p></li>').join('')+'</ul>'+
    '<p><a href="https://ipip.ori.org/newBigFive5broadKey.htm">Английские пункты и ключ IPIP</a></p></figure>';
}
function scoreCoverage(result){
  if(!result.metrics.length)return '';
  return '<section class="panel"><h3>Полнота ответов</h3><p>Пропущенные пункты не заменяются нулём. Показатели с малым количеством ответов остаются без интерпретации.</p><ul>'+
    result.metrics.map(metric=>'<li>'+escape(metric.label)+': '+metric.entries.length+' из '+metric.total+
      (metric.stats?'':' · данных пока недостаточно')+'</li>').join('')+'</ul></section>';
}
function contextStudyReport(study){
  const results=atlasContextResults(study,catalogState().answers);
  if(!results.length)return '';
  return '<section class="panel"><h3>Как ответы меняются в разных условиях</h3>'+
    '<p>Здесь сравниваются твои собственные оценки двух ситуаций. Совпадение или различие описывает ответы; причины требуют отдельного уточнения.</p>'+
    results.map(result=>'<section><h4>'+escape(result.label)+'</h4><dl><dt>'+escape(result.first)+
      '</dt><dd>'+escape(atlasContextOptions[result.values[0]])+'</dd><dt>'+escape(result.second)+
      '</dt><dd>'+escape(atlasContextOptions[result.values[1]])+'</dd></dl><p>'+
      (result.values[0]===result.values[1]?'Оценка совпала в этих двух условиях.':'Оценки различались. Проверь, какие условия помогли или затруднили действие.')+
      ' '+escape(result.suggestion)+'</p></section>').join('')+'</section>';
}
const relatedStudySuggestions={
  childhood:'resources',self:'stress',attachment:'boundaries',stress:'resources',care:'boundaries',
  conflict:'stress',love:'attachment',boundaries:'conflict',resources:'stress',jealousy:'attachment',
  echo:'stress',unique:'love',intimacy:'boundaries','intimate-history':'echo',personality:'self',thinking:'self'
};
function relatedStudySuggestion(result){
  const next=catalogById[relatedStudySuggestions[result.study.id]];
  if(!next||profile.catalog?.progress?.[next.id]?.completed)return '';
  return '<section class="panel"><h3>Если захочешь уточнить наблюдения</h3><p>В исследовании «'+escape(next.title)+
    '» можно посмотреть на смежную тему. Этот шаг необязателен.</p>'+btn(next.title,'catalog-open:'+next.id,'bare')+'</section>';
}
function scoringScreen(result,interactive=true) {
  const insight=scoreInsight(result), study=result.study, entry=catalogEntry(study);
  const narrative=narrativeForResult(result);
  const sections=[
    ['interpretation','Индивидуальное заключение',prestigeConclusion(result,narrative,true,false)],
    ['metrics','Показатели и диаграммы',scoreCards(result,insight,interactive)+atlasIpipReport(study)+scoreHistory(result)+intimateMain(result)],
    ['advice','Рекомендации',personalAdvice(narrative)+reportConversation(result,insight)],
    ['sources','Научные источники','<div class="score-sources">'+scoringSources(study)+
      '<p>Авторские показатели описывают ответы в конкретных ситуациях. Сравнение с населением и клиническая оценка требуют отдельных методик.</p></div>']
  ];
  return '<article'+(interactive?' id="atlas-result" tabindex="-1"':'')+' class="score-report score-layout renaissance-report"><header class="score-hero atlas-report"><div class="atlas-report-copy">'+
    '<h2 class="atlas-kicker">Личный отчёт</h2><p class="score-study">'+escape(study.title)+'</p>'+
    (entry.date?'<p class="muted small">'+escape(dateTimeLabel(entry.date))+'</p>':'')+
    (entry.completed?'':'<p class="muted">Предварительный результат</p>')+
    (interactive?btn('Сохранить отчёт в PDF','catalog-result-pdf','primary'):'')+'</div>'+
    '<div class="atlas-report-art">'+atlasArt(study)+'</div></header>'+
    '<div class="renaissance-report-body">'+
    (interactive?'<nav class="atlas-toc" aria-label="Содержание">'+sections.map(([key,title])=>btn(title,'atlas-jump:'+key,'bare')).join('')+'</nav>':'')+
    '<div class="renaissance-report-chapters">'+
    sections.map(([key,title,body])=>'<section class="atlas-report-section" id="atlas-'+key+'" tabindex="-1"><h3>'+title+'</h3>'+
      (body||'<p class="muted">Для этого раздела пока недостаточно ответов.</p>')+'</section>').join('')+
    (interactive?relatedStudySuggestion(result):'')+'</div></div></article>';
}

function scoreWireMetric(result,metric) {
  return {version:scoringVersion,study:result.study.id,context:result.context,id:metric.id,
    items:metric.entries.map(item=>item.id),average:metric.stats.average,sum:metric.stats.sum,mixed:metric.stats.mixed,
    min:metric.min,max:metric.max,type:metric.type};
}
function validScoreMetric(data) {
  if(!data||data.version!==scoringVersion||!Object.hasOwn(scoringSpecs,data.study))return null;
  const spec=scoringSpecs[data.study].find(item=>item[0]===data.id);
  if(!spec||!Array.isArray(data.items))return null;
  const [id,label,items,low,high]=spec;
  const expected=items.map((item,i)=>{
    const source=item.replace(/^!/,'');
    if(source.startsWith('@'))return data.study+'-score-'+id+'-'+i;
    return source.replace(/^j:/,'');
  });
  const type=id==='tasks'?'tasks':items.every(item=>item.startsWith('j:'))?'jealousy':'scale';
  const min=type==='tasks'?0:1,max=type==='tasks'?1:type==='jealousy'?4:5;
  const count=data.items.length;
  if(data.study==='jealousy'?!['romantic','close'].includes(data.context):data.context!==null)return null;
  if(count<scoringItemMin(items)||count>items.length||new Set(data.items).size!==count||data.items.some(item=>!expected.includes(item)))return null;
  if(data.type!==type||data.min!==min||data.max!==max||!Number.isFinite(data.average)||data.average<min||data.average>max||
      !Number.isFinite(data.sum)||Math.abs(data.sum-data.average*count)>1e-8||
      (type==='tasks'&&!Number.isInteger(data.sum)))return null;
  const mixed=data.mixed===true&&type!=='tasks'&&count>=2;
  const level=mixed?'mixed':data.average<=2?'low':data.average>=4?'high':'middle';
  return {study:data.study,context:data.context,id,label,low,high,type,min,max,items:[...data.items].sort(),
    entries:[{answer:'Один из вопросов'}],stats:{average:data.average,sum:data.sum,count,total:items.length,level,mixed}};
}
function validScoreGroup(data) {
  if(!data||!['отмеченные варианты','ответы'].includes(data.unit)||typeof data.title!=='string'||data.title.length>140||
     !Array.isArray(data.items)||!data.items.length||data.items.length>50||!data.items.every(item=>
       Array.isArray(item)&&typeof item[0]==='string'&&item[0].length<=240&&Number.isInteger(item[1])&&item[1]>0&&item[1]<=100))return null;
  return {title:data.title,unit:data.unit,items:data.items};
}
function scoreSections(result,parts) {
  const {study}=result;
  const insight=scoreInsight(result);
  const intimate=study.private&&parts?intimateDataset(study):null;
  if(!insight.scored.length&&!result.distributions.length&&!intimate)return [];
  const sections=[];
  const add=(part,section)=>{
    if(!parts||parts.has(part))sections.push({rows:[],kind:'summary',...section});
  };
  if(intimate)intimateInterpretation(intimate).forEach(([title,note],index)=>add('intimate-'+index,{title,note}));
  add('headline',{title:'Главная характеристика',note:insight.main});
  add('outline',{title:'Краткое резюме',note:insight.summary});
  for(const metric of insight.scored) {
    add('metric-'+metric.id,{title:metric.label,kind:'score-metric',score:scoreWireMetric(result,metric),
      note:parts?narrativeMetricNote(study,metric):scoreSentence(scoreReading(metric))});
  }
  for(const group of result.distributions) {
    if(!parts&&group.title==='Выборы в жизненных ситуациях')continue;
    add('chart-'+group.id,{title:group.title,kind:'score-donut',chart:validScoreGroup(group),
      rows:group.items.map(([label,count])=>[label,String(count)]),note:'Единица подсчёта — '+group.unit+'.'});
  }
  if(!parts||parts.has('conclusion'))add('conclusion',{title:'Подробный личный вывод',note:parts?narrativeForResult(result).findings.map(({text})=>text).join('\n\n'):
    scoreLife(result,insight).map(([title,text])=>title+' · '+text).join('\n\n')});
  add('resources',{title:'Опоры, условия и рекомендации',note:[study.resource,study.alternative,insight.next,study.discuss].join(' ')});
  add('sources',{title:'Научные источники',kind:'score-bibliography',note:'Публикации помогают понять тему. Показатели этого приложения авторские.',
    rows:[catalogSources[study.source],catalogExtraSources[study.id]].filter(Boolean).map(([title,doi])=>[title,'https://doi.org/'+doi])});
  return sections;
}
function scoreSectionView(section) {
  if(section.kind==='score-metric') {
    const score=validScoreMetric(section.score);
    return score?'<div class="score-rings">'+scoreRing(score,section.note)+'</div>':'';
  }
  if(section.kind==='score-donut') {
    const chart=validScoreGroup(section.chart);
    return chart?scoreDonut(chart):'';
  }
  return '';
}
function scoreExportParts(result) {
  const section=key=>scoreSections(result,new Set([key]))[0];
  const known=['headline','outline',...result.metrics.filter(m=>m.stats).map(m=>'metric-'+m.id),
    ...result.distributions.map(g=>'chart-'+g.id),'conclusion','resources','sources'];
  const extra=result.study.private?intimateDataset(result.study):null;
  if(extra)known.push(...intimateInterpretation(extra).map((_,index)=>'intimate-'+index));
  return known.flatMap(key=>{
    const item=section(key);
    return item?[[key,item.title]]:[];
  });
}
function scoreVector(title,sections,card,portrait) {
  const rings=sections.flatMap(section=>{
    const metric=validScoreMetric(section.score);
    return metric?[metric]:[];
  });
  const charts=sections.flatMap(section=>{
    const chart=validScoreGroup(section.chart);
    return chart?[chart]:[];
  });
  let y=60;
  const body=[];
  const text=(message,x,width,size=21,weight=400)=>{
    const words=message.split(/\s+/).flatMap(word=>word.match(new RegExp('.{1,'+width+'}','gu'))??[]);
    const lines=words.reduce((out,word)=>{
      const last=out.at(-1);
      if(last&&(last.length+word.length+1)<=width)out[out.length-1]=last+' '+word;
      else out.push(word);
      return out;
    },[]);
    body.push(...lines.map((line,i)=>'<text x="'+x+'" y="'+(y+(i+1)*(size+8))+'" font-size="'+size+'" font-weight="'+weight+'">'+escape(line)+'</text>'));
    y+=lines.length*(size+8)+14;
  };
  text('глубже, чем слова',48,42,18);
  text(title,48,32,36,680);
  if(card) {
    text(sections.find(section=>section.note)?.note||'Личный отчёт',48,28,40,680);
    text('Самоотчёт по описанным ситуациям',48,56);
  } else {
    for(const metric of rings) {
      body.push(scoreRing(metric).match(/<svg[\s\S]*?<\/svg>/)[0]
        .replace('<svg ','<svg x="42" y="'+y+'" width="112" height="112" color="#E5EAF1" '));
      const start=y;
      text(metric.label+' · '+scoreValue(metric),180,51,24,680);
      text('Ответов '+metric.stats.count+' из '+metric.stats.total,180,52,18);
      y=Math.max(y,start+122);
    }
    for(const chart of charts) {
      text(chart.title,48,46,26,680);
      const total=chart.items.reduce((sum,[,count])=>sum+count,0);
      const legend=(label,count)=>label+' · '+count+' · '+scoreNumber(count/total*100)+'%';
      if(scoreUsesBars(chart)) {
        const max=Math.max(...chart.items.map(([,count])=>count));
        for(const [label,count] of chart.items) {
          text(legend(label,count),48,68,18);
          body.push('<rect x="48" y="'+(y-5)+'" width="'+(650*count/max)+'" height="6" rx="3" fill="#A5B6CE"/>');
          y+=8;
        }
        continue;
      }
      const start=y;
      body.push(scoreDonut(chart).match(/<svg[\s\S]*?<\/svg>/)[0]
        .replace('<svg ','<svg x="42" y="'+y+'" width="115" height="115" color="#E5EAF1" '));
      for(const [label,count] of chart.items)text(legend(label,count),180,54,18);
      y=Math.max(y,start+130);
    }
  }
  const height=Math.max(y+35,card?(portrait?1050:760):250);
  return '<svg xmlns="http://www.w3.org/2000/svg" width="760" height="'+height+'" viewBox="0 0 760 '+height+'">'+
    '<title>'+escape(title)+'</title><rect width="100%" height="100%" fill="#181B22"/>'+
    '<path d="M48 54H712" stroke="#A5B6CE"/><g fill="#E5EAF1" font-family="system-ui, sans-serif">'+body.join('')+'</g></svg>';
}
async function downloadScoreImage(title,sections,format,shape) {
  const card=format==='card';
  if(!card&&!sections.some(part=>part.score||part.chart))return false;
  const svg=scoreVector(title,sections,card,shape==='portrait');
  const save=(url,name)=>{
    const a=document.createElement('a');
    a.href=url;a.download=name;a.click();
  };
  if(format==='svg') {
    const source=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml;charset=utf-8'}));
    save(source,'график.svg');
    setTimeout(()=>URL.revokeObjectURL(source),2000);
    return true;
  }
  try {
    const img=new Image();
    img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
    await img.decode();
    const canvas=document.createElement('canvas');
    const scale=Math.min(1.5,12000/img.height);
    canvas.width=Math.round(img.width*scale);canvas.height=Math.round(img.height*scale);
    canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);
    const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
    if(!blob)throw new Error('PNG');
    const url=URL.createObjectURL(blob);
    save(url,card?'карточка.png':'график.png');
    setTimeout(()=>URL.revokeObjectURL(url),2000);
  } catch {
    say('Не удалось создать PNG. Попробуй скачать SVG.');
  }
  return true;
}

function scoreRadar(axes,second=false,caption=null) {
  if(axes.length<3)return '';
  const point=(i,r)=>{
    const angle=Math.PI*2*i/axes.length-Math.PI/2;
    return [(132+r*Math.cos(angle)).toFixed(2),(132+r*Math.sin(angle)).toFixed(2)];
  };
  const path=values=>values.map((value,i)=>point(i,100*(value-axes[i].min)/(axes[i].max-axes[i].min)).join(',')).join(' ');
  return '<figure class="score-figure"><figcaption><strong>Лепестковая диаграмма</strong><p>'+
    (caption??(second?'Общие вопросы и одинаковые границы по каждой оси. Сплошная линия — ты, пунктир — друг.':'Положение ответа в диапазоне каждого показателя. Оси показывают отдельные темы.'))+
    '</p></figcaption><svg class="answer-radar" viewBox="0 0 264 264" role="img" aria-label="Лепестковая диаграмма">'+
    [25,50,75,100].map(level=>'<polygon points="'+axes.map((_,i)=>point(i,level).join(',')).join(' ')+
      '" stroke="#90A3BE" stroke-opacity=".6" fill="none"/>').join('')+
    '<polygon points="'+path(axes.map(axis=>axis.a))+'" data-score-series="mine" stroke="var(--chart-1,#216d9c)" stroke-width="2.5" fill="var(--chart-1,#216d9c)" fill-opacity=".24"><title>Твой результат</title></polygon>'+
    (second?'<polygon points="'+path(axes.map(axis=>axis.b))+'" data-score-series="friend" stroke="var(--chart-2,#a34a29)" stroke-width="2.5" stroke-dasharray="6 4" fill="none"><title>Результат друга</title></polygon>':'')+
    axes.map((_,i)=>{
      const [x,y]=point(i,115);
      return '<text x="'+x+'" y="'+y+'" text-anchor="middle" dominant-baseline="middle" fill="currentColor">'+(i+1)+'</text>';
    }).join('')+'</svg><ol>'+axes.map(axis=>'<li>'+escape(axis.label)+' · '+scoreNumber(axis.a)+(second?' / '+scoreNumber(axis.b):'')+'</li>').join('')+ '</ol>'+
    (second?'<div class="actions chart-control"><button type="button" class="btn bare" data-radar-series="mine" aria-pressed="true">Мои показатели</button>'+
      '<button type="button" class="btn bare" data-radar-series="friend" aria-pressed="true">Показатели друга</button></div>':'')+btn('Увеличить диаграмму','chart-zoom','bare chart-zoom')+'</figure>';
}
function collectPairScores(mine,theirs) {
  const clean=sections=>sections.flatMap(section=>{
    if(section.sensitive||section.kind!=='score-metric')return [];
    const metric=validScoreMetric(section.score);
    return metric&&!catalogById[metric.study].private?[metric]:[];
  });
  const comparable=metric=>[metric.study,metric.context,metric.id,...metric.items].join('|');
  const opposite=new Map();
  for(const metric of clean(theirs)) {
    const key=comparable(metric);
    if(!opposite.has(key))opposite.set(key,metric);
  }
  const done=new Set();
  return clean(mine).flatMap(first=>{
    const key=comparable(first);
    const second=opposite.get(key);
    const label=first.study+'|'+first.id;
    if(!second||done.has(label))return [];
    done.add(label);
    return [{label:first.label,a:first.stats.average,b:second.stats.average,min:first.min,max:first.max,
      first,second,study:first.study}];
  });
}
function pairScoreSections(friendId) {
  const me=online.member?.user_id;
  if(!me||safetyBlock||!online.friends.some(friend=>friend.accepted&&friend.friend_id===friendId))return [[],[]];
  const sent=(owner,recipient)=>online.reports.filter(report=>report.owner_id===owner&&report.recipient_id===recipient)
    .flatMap(report=>onlineSections(report.data)).filter(section=>!section.sensitive);
  return [sent(me,friendId),sent(friendId,me)];
}
const pairedOptions=[
 ['conflict',0,'Один из вас предпочитает уточнить сразу, другому подходит пауза.',
  'После паузы можно вернуться к разговору в согласованное время. Тот, кто ждёт ответа, заранее знает, когда снова спросить.',[0,2]],
 ['love',1,'Обоим важно поддерживать контакт, но формы контакта разные.',
  'Попробуйте на неделю договориться об одном времени вместе и одном коротком знаке внимания в занятый день.',[0,1]],
 ['stress',1,'Восстановление после разговора может требовать разного отклика.',
  'Перед тем как помочь, спросите, человеку нужна тишина или собеседник. Оба варианта можно сменить в другой день.',[0,2]],
 ['boundaries',0,'В личном решении удобно разное участие другого человека.',
  'Перед советом уточните, нужен ли самостоятельный выбор, список вариантов или совместное обсуждение.',[0,2]],
 ['care',0,'Подходящий момент предложить помощь у вас различается.',
  'Заранее спросите, ждать ли прямой просьбы или уместно коротко предложить помощь сразу.',[0,2]]
];
function pairFindings(rows,axes) {
  const differences=[];
  const similarities=[];
  const prompts=new Map(rows.map(([prompt,...answers])=>[prompt,answers]));
  for(const [id,index,observation,step,[first,second]] of pairedOptions) {
    const [prompt,topic,choices]=catalogById[id].scenarios[index];
    const answers=prompts.get(prompt);
    if(!answers)continue;
    if(answers[0]===answers[1]&&choices.includes(answers[0])){
      similarities.push([topic,'В этой ситуации вы оба выбрали «'+answers[0]+'». Уточните, какое конкретное действие каждый имеет в виду.']);
    }
    if(answers.includes(choices[first])&&answers.includes(choices[second]))differences.push([topic,observation+' '+step]);
  }
  for(const axis of axes) {
    const spec=scoringSpecs[axis.study].find(item=>item[0]===axis.first.id);
    if(axis.first.id===narrativeProfiles[axis.study]?.[0]||axis.first.type==='tasks'||axis.first.stats.count<2||axis.first.stats.mixed||axis.second.stats.mixed)continue;
    if(axis.first.stats.level===axis.second.stats.level&&['low','high'].includes(axis.first.stats.level)) {
      similarities.push([axis.label,'У обоих это отмечено близко к одному краю вариантов. '+(axis.first.stats.level==='high'?spec[6]:spec[5])]);
    } else if(Math.abs(axis.a-axis.b)>=1.5) {
      differences.push([axis.label,'Твой результат — '+scoreValue(axis.first)+', у друга — '+scoreValue(axis.second)+'. '+spec[5]+' '+spec[6]]);
    }
  }
  const contexts=new Map();
  for(const axis of axes){
    if(axis.first.id!==narrativeProfiles[axis.study]?.[0])continue;
    const comparison=sharedInterpretation(axis.study,[axis.first,axis.second]);
    if(comparison)contexts.set(axis.study,[catalogById[axis.study].title,comparison]);
  }
  const sections=[['Совпадающие предпочтения и потребности',similarities],['Различия и как поддержать друг друга',differences],
    ['Что помогает понять друг друга',[...contexts.values()]]].filter(([,items])=>items.length);
  return sections.length?sections:[['Вопрос для разговора',[['Подход в разных условиях',
    'Спросите, при каких условиях каждый выбрал этот ответ и чего в такой ситуации ждёт от другого человека.']]]];
}
function pairScoreView(rows,mine,theirs) {
  const axes=collectPairScores(mine,theirs);
  const ownResults=(sections,label)=>{
    const rings=sections.filter(part=>part.kind==='score-metric').filter(part=>{
      const metric=validScoreMetric(part.score);
      return metric&&!catalogById[metric.study].private&&!axes.some(axis=>axis.study===metric.study&&axis.first.id===metric.id);
    }).slice(0,8).map(scoreSectionView).join('');
    const charts=sections.filter(part=>part.kind==='score-donut').slice(0,4).map(scoreSectionView).join('');
    return rings||charts?'<section class="panel score-layout"><h3>'+label+'</h3>'+
      (rings?'<div class="score-rings">'+rings+'</div>':'')+(charts?'<div class="score-grid">'+charts+'</div>':'')+'</section>':'';
  };
  const groups=new Map();
  for(const axis of axes)groups.set(axis.study,[...(groups.get(axis.study)??[]),axis]);
  return motionPairIntro()+ownResults(mine,'Твои раскрытые результаты')+ownResults(theirs,'Результаты, раскрытые другом')+
    [...groups].map(([id,items])=>'<section class="panel"><h3>'+escape(catalogById[id].title)+'</h3>'+
      '<figure class="score-figure pair-columns"><figcaption><strong>Сопоставимые показатели</strong><p>Сплошной столбец — ты, полосатый — друг. Используются одинаковые вопросы, якоря и контекст. Для заданий высота соответствует доле решений с прямой проверкой.</p></figcaption>'+
      '<div class="actions pair-chart-actions" role="group" aria-label="Выделить участника">'+
      [['both','Оба'],['first','Мои показатели'],['second','Показатели друга']].map(([mode,label])=>
        '<button type="button" class="btn bare" data-pair-emphasis="'+mode+'" aria-pressed="'+(mode==='both')+'">'+label+'</button>').join('')+'</div>'+
      '<ul class="score-columns" style="--columns:'+items.length+'">'+items.map(axis=>'<li><span class="score-column score-paired">'+
        [axis.a,axis.b].map(value=>'<i style="height:'+((value-axis.min)/(axis.max-axis.min)*100)+'%"></i>').join('')+'</span><strong>'+
        escape(scoreValue(axis.first)+' / '+scoreValue(axis.second))+'</strong><span>'+escape(axis.label)+'</span></li>').join('')+
      '</ul></figure>'+scoreRadar(items,true)+prestigePairChart(items)+'</section>').join('')+
    pairFindings(rows,axes).map(([title,items])=>'<section class="panel"><h3>'+escape(title)+'</h3>'+jealousyRenderRows(items)+'</section>').join('');
}
function criticismAcrossTime(finished) {
  if(!finished.some(study=>study.id==='childhood')||!finished.some(study=>study.id==='self'))return '';
  const past=personalScoring(catalogById.childhood).metrics.find(metric=>metric.id==='critique');
  const current=personalScoring(catalogById.self).metrics.find(metric=>metric.id==='feedback');
  return past?.stats?.level==='high'&&current?.stats?.level==='high'?
    '<section class="panel"><h3>Критика в прошлом и замечания сегодня</h3><p>В ответах о детстве ты отмечаешь критику за ошибки. В ответах о нынешних ситуациях также заметно напряжение при замечаниях близких. Эти переживания могут быть связаны. Опрос не устанавливает причину. Сегодня на реакцию могут влиять тон, содержание замечания и степень доверия.</p><details><summary>Какие ответы учтены</summary>'+
      jealousyRenderRows([...past.entries,...current.entries].map(item=>[item.prompt,item.answer]))+'</details></section>':'';
}
function portraitStudyMap(studies,print){
  if(print||!studies.length)return '';
  return livingPortrait(studies);
}
function scorePortrait(finished,print=false) {
  if(!finished.length)return '';
  const all=finished.map(study=>{
    const result=personalScoring(study);
    return {result,insight:scoreInsight(result)};
  });
  const ready=all.filter(({result,insight})=>insight.scored.length||result.distributions.length);
  const completed=new Set(finished.map(study=>'study-'+study.id));
  const links=allResearchObservations(finished.some(study=>study.private)).filter(item=>
    item.researches.length>1&&item.researches.every(id=>completed.has(id))).slice(0,3);
  const overview=profileSynthesis(ready);
  const chapters=print?'':'<nav class="immersive-portrait-nav" aria-label="Главы портрета">'+all.map(({result})=>
    btn(result.study.title,'atlas-jump:portrait-'+result.study.id,'bare')).join('')+'</nav>';
  return '<div class="score-layout"><header class="atlas-portrait-intro"><p class="atlas-kicker">INNER ATLAS</p><h2>Мой внутренний мир</h2><p>Личный атлас завершённых исследований</p></header>'+portraitStudyMap(all,print)+chapters+'<section class="panel"><h2>Главное в твоём портрете</h2><p>Портрет охватывает '+finished.length+
    ' завершённых исследований. В каждой теме свой набор вопросов и отдельные показатели.</p>'+
    overview+
    (links.length?'<h3>Что видно в нескольких исследованиях</h3>'+links.map(item=>
      '<p>'+escape(item.observation)+'</p>').join(''):'')+'<div class="score-grid">'+
    ready.map(({result,insight})=>'<section class="score-figure"><h3>'+escape(result.study.title)+'</h3><p><strong>'+
      escape(insight.main)+'</strong></p><p>'+escape(insight.summary)+'</p></section>').join('')+'</div></section>'+
    (print?"":prestigePortraitTimeline(finished))+interpretationPortrait(finished)+criticismAcrossTime(finished)+all.map(({result,insight},i)=>'<details class="panel" id="atlas-portrait-'+result.study.id+'" tabindex="-1"'+(print||i===0?' open':'')+'><summary><strong>'+
      escape(result.study.title)+'</strong></summary>'+scoreCards(result,insight)+prestigeConclusion(result,narrativeForResult(result),false)+
      (print?'':'<details><summary>Частные наблюдения</summary>'+portraitHighlights(result.study)+'</details>'+
      btn('Открыть подробный отчёт','catalog-open:'+result.study.id,'bare'))+'</details>').join('')+'</div>';
}

// Stable ids keep older stored answers readable. The new bank is deep-mode only.
const intimatePeriods = [
  ['desire','Желание','Насколько заметным для тебя было собственное сексуальное желание?'],
  ['motivation','Собственная мотивация','Насколько часто инициатива исходила из твоего собственного желания?'],
  ['pleasure','Телесное удовольствие','Насколько заметным было телесное удовольствие, когда близость была желанной?'],
  ['satisfaction','Эмоциональная удовлетворённость','Насколько ты чувствовал(а) удовлетворение от эмоционального контакта во время и после близости?'],
  ['trust','Доверие','Насколько уверенно можно было рассчитывать, что близкий человек прислушается к твоим словам?'],
  ['safety','Безопасность','Насколько безопасно было остановиться или изменить решение?'],
  ['expression','Свобода говорить о желаниях','Насколько свободно ты мог(ла) сказать, чего хочется и чего не хочется?'],
  ['initiative','Комфорт инициативы','Насколько удобно тебе было первым человеком предложить близость?'],
  ['refusal','Комфорт отказа','Насколько спокойно тебе удавалось отказаться без необходимости оправдываться?'],
  ['body','Комфорт по отношению к телу','Насколько комфортно тебе было ощущать своё тело в этот момент?'],
  ['tender','Потребность в нежности','Насколько важной для тебя была нежность независимо от того, была ли сексуальная близость?'],
  ['after','Эмоциональный комфорт после близости','Насколько часто после близости оставалось ощущение эмоционального комфорта?'],
  ['meaning','Значение секса для отношений','Насколько значимой частью отношений для тебя была сексуальная близость?']
];
const intimateAnchors=['Совсем нет','Скорее мало','Умеренно','Заметно','Очень заметно'];
const intimateNA=['Не было такого опыта','Не применимо','Не помню','Не хочу отвечать'];
const intimateFrequency=['Никогда','Редко','Иногда','Часто','Почти каждый раз'];
const intimateMotives=['Телесное удовольствие','Эмоционально сблизиться','Выразить любовь','Нежность','Любопытство','Расслабиться',
  'Почувствовать себя желанным человеком','Получить подтверждение значимости','Разделить переживание',
  'Инициировать из собственного желания','Порадовать другого по своему выбору','Давление или чувство обязательства'];
const intimateFields={
  past:['Был ли у тебя интимный опыт в более ранний жизненный период, который ты хочешь учитывать?',['Да','Нет такого опыта','Пока не хочу учитывать этот период']],
  now:['Есть ли нынешний или недавний интимный опыт, который тебе подходит взять за основу?',['Да','Нет такого опыта','Пока не хочу учитывать этот период']],
  comparePeriods:['Хочешь оценить оба периода по одинаковым шкалам?',['Да, хочу сравнить','Оставлю эту часть без сравнения']],
  recall:['Появляются ли рядом с нынешней близостью воспоминания или ассоциации с прошлым опытом?',['Не замечаю','Иногда или чаще','Не уверен(а)']],
  spontaneous:['Как часто воспоминание возникает само, когда ты его не ищешь?','frequency'],
  deliberate:['Как часто тебе хочется намеренно вернуться к воспоминанию?','frequency'],
  cue:['Какие сигналы ты замечал(а) рядом с появлением ассоциации?',['Прикосновение или жест','Слова или голос','Запах, звук или музыка','Место или обстоятельства','Настроение или телесное состояние','Ясного сигнала не было'],'multi'],
  timing:['Когда воспоминание появлялось?',['До близости','Во время','После','В другое время'],'multi'],
  length:['Как долго оно обычно удерживало внимание?',['Мгновение','Несколько минут','Заметную часть общения','Иногда сохранялось или возвращалось позже']],
  redirect:['Насколько легко тебе возвращаться вниманием к настоящему, если хочется?','scale'],
  intensity:['Насколько сильный эмоциональный отклик обычно вызывает такое воспоминание?','scale'],
  tone:['Какие оттенки тебе знакомы?',['Тёплый или приятный','Нейтральный','Неприятный','Смешанный','Оттенок меняется от случая к случаю'],'multi'],
  relive:['Когда воспоминание яркое, чем оно ощущается?',['Я ясно помню, что это прошлое','Иногда реакция тела или эмоции ощущаются очень живо','Бывает субъективное ощущение, будто прежнее событие снова происходит','По-разному']],
  interference:['Насколько воспоминание может мешать получать удовольствие от того, что происходит сейчас?','scale'],
  frequency:['Как часто ты замечаешь сравнение прошлого опыта с нынешней близостью?','frequency'],
  comparisonMode:['Как обычно начинается сравнение?',['Возникает само','Я сознательно сравниваю, чтобы понять выбор','Оба варианта']],
  target:['Что чаще оказывается в центре сравнения?',['Другие люди и их поведение','Мои ощущения и потребности в разные периоды','И люди, и мой меняющийся опыт']],
  dimensions:['Какие стороны опыта чаще сравниваются?',['Телесные ощущения','Телесное удовольствие','Эмоциональная близость','Доверие','Безопасность','Инициатива','Нежность','Взаимопонимание','Свобода говорить о желаниях'],'multi'],
  comparisonTone:['Что ты обычно чувствуешь по поводу сравнения?',['Интерес или ясность','Сожаление или грусть','Напряжение или неловкость','Спокойствие','Смешанные чувства'],'multi'],
  comparisonImpact:['Насколько сравнение сказывается на твоей нынешней удовлетворённости?','scale'],
  habits:['Что из прежнего опыта заметно в привычных реакциях сегодня?',['Жесты или слова нежности','Способ предложить близость','Ожидания отклика','Правила общения или отказа','Телесная реакция на знакомое обстоятельство','Не замечаю устойчивой привычки'],'multi'],
  pastFeeling:['Какие чувства ты отмечаешь, думая о прежнем опыте?',['Благодарность','Ностальгия','Сожаление','Неприятный отклик','Ровное отношение'],'multi'],
  nostalgia:['Насколько выражено тёплое, возможно с оттенком грусти, чувство по отношению к прошлому опыту?','scale'],
  repeat:['Если что-то хочется вернуть, к чему относится это желание?',['К ощущениям или состоянию','К способу общения или виду нежности','К контакту с конкретным человеком','К нескольким сторонам опыта','Ничего возвращать не хочется']],
  closure:['Как ты сейчас воспринимаешь тот этап?',['Как завершённый этап','Как тему, к которой иногда хочется возвращаться','Пока трудно определиться']],
  talkPast:['Насколько комфортно говорить о влиянии прошлого на настоящее без подробностей?','scale'],
  expectations:['Насколько прошлый опыт заметен в твоих нынешних ожиданиях от близости?','scale'],
  present:['Насколько легко замечать ощущения и происходящее здесь и сейчас?','scale'],
  uniqueness:['Насколько нынешняя близость ощущается самостоятельным опытом со своими смыслами?','scale'],
  novelty:['Что стало особенно ценным или появилось впервые в нынешнем опыте?',['Своя форма нежности','Доверие и право остановиться','Чувство эмоциональной связи','Свобода проявлять инициативу','Новые совместные воспоминания','Здесь пока трудно выделить что-то одно'],'multi'],
  emotional:['Насколько важна для тебя эмоциональная сторона сексуальной близости сейчас?','scale'],
  motivesPast:['Какие мотивы ты отмечал(а) в прежний период? Выбери подходящие.',intimateMotives,'multi'],
  motivesNow:['Какие мотивы ты отмечаешь в нынешней близости? Выбери подходящие.',intimateMotives,'multi'],
  pressure:['Насколько легко заметить чувство обязательства и отделить его от собственного желания?','scale'],
  memoryFocus:['Что обычно вспоминается в первую очередь?',['Человек или общение с ним','Физическое ощущение','Эмоция или настроение','Обстановка и детали','Сочетание разных сторон']],
  memoryChoice:['Если воспоминание появилось само, хочется ли продолжать о нём думать?',['Обычно да','Иногда да, иногда нет','Обычно нет','Такой выбор не возникает']],
  wanted:['Насколько тебе легко почувствовать, что тебя хотят, когда никто от тебя ничего не ожидает?','scale'],
  currentBody:['Насколько спокойно тебе бывает замечать ощущения своего тела, не думая о том, как оно выглядит?','scale'],
  afterNeed:['Что чаще всего подходит тебе после близости?',['Нежность','Спокойный разговор','Побыть рядом в тишине','Побыть одному или одной','Зависит от ситуации'],'multi'],
  talkNeeds:['Насколько свободно ты можешь сказать, чего хочется или где нужна пауза?','scale']
};
const intimateBank={
 'intimate-history':[
  'past','now','recall','spontaneous','deliberate','cue','timing','length','redirect','intensity','tone','memoryFocus','memoryChoice','relive','interference',
  'frequency','comparisonMode','target','dimensions','comparisonTone','comparisonImpact','habits','pastFeeling','nostalgia','repeat',
  'closure','talkPast','expectations','uniqueness','novelty','motivesPast','motivesNow','comparePeriods'],
 intimacy:['now','present','emotional','motivesNow','pressure','wanted','currentBody','afterNeed','talkNeeds']
};
const intimateRecallDetails=new Set(['spontaneous','deliberate','cue','timing','length','redirect','intensity','tone','memoryFocus','memoryChoice','relive','interference']);
const intimateCompareDetails=new Set(['comparisonMode','target','dimensions','comparisonTone','comparisonImpact']);
const intimatePastFields=new Set(['habits','pastFeeling','nostalgia','repeat','closure','talkPast','expectations','motivesPast']);
const intimateNowFields=new Set(['present','emotional','motivesNow','pressure','uniqueness','novelty','wanted','currentBody','afterNeed','talkNeeds']);
function intimateQuestions(study,adaptive=true){
  const fields=intimateBank[study.id];
  if(!fields)return [];
  const make=(key,prompt,labels,kind='choice',missing=intimateNA)=>({id:study.id+'-v2-'+key,key,
    prompt, options:[...labels,...missing], maxSubstantive:labels.length, kind, store:'catalog', intimate:true});
  const get=key=>catalogState().answers[study.id+'-v2-'+key];
  const past=!adaptive||get('past')===0, now=!adaptive||get('now')===0;
  const periodQuestions=adaptive&&!(past&&now&&get('comparePeriods')===0)?[]:['before','current'].flatMap(period=>
    intimatePeriods.map(([key,,prompt])=>make(period+'-'+key,(period==='before'?'Ранее':'Сейчас')+'. '+prompt,intimateAnchors)));
  const selected=fields.filter(key=>{
    if(key==='past'||key==='now')return true;
    if(intimateRecallDetails.has(key))return past&&now&&(!adaptive||get('recall')===1);
    if(intimateCompareDetails.has(key))return past&&now&&(!adaptive||[1,2,3,4].includes(get('frequency')));
    if(intimatePastFields.has(key))return past;
    if(intimateNowFields.has(key))return now;
    return past&&now;
  });
  return [...selected.map(key=>{
    const [prompt,labels,kind]=intimateFields[key];
    return make(key,prompt,labels==='scale'?intimateAnchors:labels==='frequency'?intimateFrequency:labels,kind,
      ['now','past','comparePeriods'].includes(key)?['Не хочу отвечать']:intimateNA);
  }),...(study.id==='intimate-history'?periodQuestions:[])];
}
function intimateKnown(q) {
  const raw=catalogGet(q);
  if(q.kind==='multi')return Array.isArray(raw)&&raw.length&&raw.every(i=>i<q.maxSubstantive)?raw:null;
  return Number.isInteger(raw)&&raw>=0&&raw<q.maxSubstantive?raw:null;
}
function intimateDataset(study) {
  if(!intimateBank[study.id]||!adultUnlocked())return null;
  const questions=intimateQuestions(study);
  if(!questions.some(catalogAnswered))return null;
  const ids=new Map(questions.map(q=>[q.key,q]));
  const known=Object.fromEntries(questions.map(q=>[q.key,intimateKnown(q)]));
  const pairs=intimatePeriods.flatMap(([key,label])=>{
    const past=known['before-'+key], now=known['current-'+key];
    return Number.isInteger(past)&&Number.isInteger(now)?[{key,label,past:past+1,now:now+1,difference:now-past}]:[];
  });
  return {known,pairs,ids};
}

const intimateMeasures=[
 ['spontaneous','Частота непроизвольных воспоминаний',intimateFrequency],['intensity','Эмоциональная сила воспоминаний',intimateAnchors],
 ['frequency','Частота сравнений',intimateFrequency],['nostalgia','Выраженность ностальгии',intimateAnchors],
 ['expectations','Влияние прежнего опыта на ожидания',intimateAnchors],['present','Присутствие в настоящем',intimateAnchors],
 ['uniqueness','Уникальность нынешнего опыта',intimateAnchors],['talkPast','Комфорт обсуждения прошлого',intimateAnchors],
 ['emotional','Значимость эмоциональной стороны',intimateAnchors],['pressure','Различение давления и желания',intimateAnchors]
];
function intimateNamed(d,key){
  const q=d.ids.get(key),v=d.known[key];
  return Array.isArray(v)?v.map(i=>q.options[i]):Number.isInteger(v)?[q.options[v]]:[];
}
function intimateInterpretation(d){
  const k=d.known, sections=[];
  const add=(title,text)=>sections.push([title,text]);
  const pair=key=>d.pairs.find(item=>item.key===key);
  const known=value=>Number.isInteger(value);
  const present=k.now===0, past=k.past===0;
  add('Общая характеристика опыта',present?
    'В качестве основы выбран нынешний или недавний период. Отдельно можно читать, что помогает ощущать связь, что делает близость добровольной и как меняются потребности. Эти стороны могут иметь разную выраженность. Полезно удерживать собственный критерий комфорта и помнить, что потребность в сексе может меняться с состоянием, отношениями и этапом жизни.':
    'Для нынешнего периода нет выбранной основы. Описание следует читать как размышление о значимости близости и границах. Переживания, связанные с конкретным эпизодом, остаются открытым вопросом. Потребность начать или продолжать интимный опыт не следует из результата.');
  if(k.past===1)add('История опыта',
    'Сравнение с прежним интимным опытом пропущено по твоему выбору «нет такого опыта». Для размышления о близости уже можно определить, какой темп подходит сегодня, как хочется говорить об интересе и что помогает почувствовать свободу отказаться. Можно сформулировать эти вещи заранее и пересматривать по мере появления нового опыта.');
  if(past)add('Как прежний опыт входит в настоящее',known(k.expectations)&&k.expectations>=3?
    'Прежние ситуации заметно участвуют в том, что сейчас воспринимается как ожидаемое. Это может помогать быстрее понимать знакомую обстановку. В изменившихся отношениях имеет смысл отдельно проверять, относится ли ожидание к прежней договорённости или оно уже появилось здесь. Бывает полезно назвать подходящий формат разговора или отклика вместо того, чтобы ждать, что другой человек узнает его сам.':
    'Прежний этап полезно рассматривать в его собственных условиях: кто принимал решения, какой темп был удобен, как можно было говорить о желаниях. Привычный жест может приносить тепло, а потребность, ради которой он использовался, со временем меняться. Если уверенность в связи прошлого с нынешним невелика, сравни конкретные условия или оставь вывод открытым.');
  if(k.recall===0)add('Воспоминания рядом с нынешней близостью',
    'Актуальные ассоциации в выбранной обстановке не отмечены, поэтому уточнения о них пропущены. Такой ответ описывает этот период. При смене контекста могут стать заметнее другие ощущения или мысли. Обсуждать прежний опыт имеет смысл тогда, когда это помогает понять сегодняшние потребности и остаётся добровольным.');
  if(k.recall===1){
    const frequent=known(k.spontaneous)&&k.spontaneous>=3;
    const disruptive=known(k.interference)&&k.interference>=3;
    const cue=intimateNamed(d,'cue');
    const timing=intimateNamed(d,'timing');
    add('Непроизвольные воспоминания и ассоциации',(frequent?
      'Воспоминания нередко возникают без намерения к ним возвращаться. ':
      known(k.spontaneous)?'Повторяющееся непроизвольное вспоминание не выглядит ведущим по выбранной частоте. ':
      'Частота непроизвольных воспоминаний осталась неопределённой. ')+
      (cue.length?'Среди замеченных условий есть '+cue.map(text=>text.toLocaleLowerCase('ru')).join(', ')+'. ':'')+
      (timing.length?'Отмеченные моменты и условия полезно читать вместе: у воспоминания может быть повод, но совпадение во времени само по себе не устанавливает причину. ':
      'Привычный сигнал и внезапное воспоминание могут совпасть даже без намерения сравнивать людей. ')+
      'Полезно различать появление образа, его эмоциональный оттенок и следующий выбор. Сильное или частое воспоминание само по себе не устанавливает отношения к человеку из прошлого.');
    add('Яркость и возвращение к настоящему',(k.relive===2?
      'Отмечено субъективное ощущение повторного переживания. По анкете его нельзя классифицировать; важнее собственное самочувствие и возможность остановиться. ':
      k.relive===1?'Телесный или эмоциональный отклик может быть очень живым. Смысл такой реакции полезно оценивать по обстановке. ':
      'Обычное воспоминание может быть ярким, а внимание при этом возвращается к текущему разговору или ощущениям. ')+
      (disruptive?'Иногда ассоциация существенно вмешивается в удовольствие. Можно выбрать паузу, обозначить, что сейчас подходит, и решать вопрос о продолжении отдельно. ':
      'Отдельно оцени степень вмешательства. Даже заметная ассоциация может сосуществовать с удовольствием от настоящего. ')+
      'Для восстановления контакта можно назвать текущую обстановку, проверить самочувствие или попросить время. Подробности историй рассказывать для этого необязательно.');
  }
  if(k.recall===1&&(known(k.memoryFocus)||known(k.memoryChoice))){
    const focus=[
      'Когда в памяти прежде всего появляется человек, полезно отдельно заметить, чего хочется сейчас: контакта, знакомого отклика или просто времени для мысли.',
      'Знакомое физическое ощущение может привлечь внимание даже там, где эмоциональный смысл контакта изменился. Можно отдельно назвать приятную телесную сторону и условия, в которых она подходит.',
      'Если первым вспоминается настроение, полезно заметить, что именно напоминает о нём сегодня. Один и тот же оттенок может появляться в разных отношениях.',
      'Обстановка заметна раньше смысла эпизода. Можно выяснить, какая часть контекста действительно важна, а какая просто совпала.',
      'Образ, ощущение и настроение могут появляться одновременно. Попробуй разделить их, чтобы точнее заметить, какой отклик нужен сейчас.'
    ][k.memoryFocus]??'Содержание воспоминания осталось открытым.';
    const tone=k.tone??[];
    const response=k.memoryChoice===2?
      'Воспоминание обычно нежеланно. Здесь важно, мешает ли оно оставаться в контакте и насколько доступна пауза. Само появление воспоминания не говорит о намерении его повторить.':
      tone.includes(0)&&tone.includes(2)?
      'Приятные и неприятные оттенки могут относиться к разным сторонам опыта. Оцени, что хочется сохранить в настоящем, а от чего лучше дистанцироваться.':
      'Желание вернуться к воспоминанию и его эмоциональный оттенок полезно рассматривать отдельно. Тёплая ностальгия, нейтральная память и желание встречи означают разные вещи.';
    add('Что именно возвращается в памяти',focus+' '+response);
  }
  if(known(k.wanted)&&known(k.currentBody)&&known(k.talkNeeds)){
    add('Ощущение желанности, телесный комфорт и разговор',
      (k.wanted>=3&&k.currentBody<=1?
        'В ответах легко почувствовать внимание другого человека, а ощущать своё тело спокойно бывает труднее. Это разные стороны контакта. Полезно заметить, какие условия облегчают переключение внимания на собственные ощущения. ':
        k.currentBody>=3&&k.talkNeeds<=1?
        'Телесный комфорт может сочетаться с трудностью озвучить просьбу. Можно заранее выбрать слова для паузы и спросить, удобно ли другому вернуться к теме позже. ':
        'Телесный комфорт, ощущение желанности и возможность говорить о потребностях зависят от конкретной обстановки. Полезно вспомнить, какое действие другого человека облегчает свободный выбор. ')+
      (intimateNamed(d,'afterNeed').length?'Предпочтения после близости можно обсудить отдельно. Спроси, что будет удобно вам обоим в этот раз, оставляя право передумать.':''));
  }
  if(k.frequency===0)add('Сравнения',
    'Сравнения в выбранном контексте не отмечены. В повседневных разговорах можно опираться на текущий комфорт, а изменения обсуждать через собственные предпочтения. Сопоставление людей для такого разговора необязательно. Слова о том, что сейчас важно, обычно точнее описывают потребность, чем оценка двух разных ситуаций.');
  if(known(k.frequency)&&k.frequency>0){
    const focus=[
      'В центре сравнений чаще находятся люди или их поведение. Полезно уточнить, какое действие действительно имеет значение сейчас.',
      'В центре чаще оказывается собственный опыт, меняющиеся желания и ощущения. Так можно замечать изменения без оценки людей.',
      'В сравнении могут смешиваться поведение людей и твои собственные изменения. Разделить их помогает вопрос о том, что зависит от нынешних условий.'
    ][k.target]??'Предмет сравнения остался открытым. При желании можно уточнить, насколько оно касается собственных изменений и насколько — поведения людей.';
    add('Сравнение людей и периодов',focus+' '+(k.frequency>=3?
      'Сравнение отмечается часто, поэтому полезно проверить, какую функцию оно выполняет: даёт ясность, усиливает тревогу или подсказывает невысказанную просьбу. ':
      'Эпизодическое сравнение может подсказать, какие качества общения стали важны. ')+
      (known(k.comparisonImpact)&&k.comparisonImpact>=3?
        'По твоим ответам сравнение заметно сказывается на удовлетворённости. Можно перевести его в проверяемый вопрос о сегодняшнем общении или свободе выбора.':
        'Частота сравнений и их влияние на удовлетворённость описывают разные вещи. Учитывай настроение, обстановку и свободу выбора в обоих периодах.'));
  }
  if(past&&([k.nostalgia,k.repeat,k.closure,k.talkPast].some(known)||intimateNamed(d,'pastFeeling').length)){
    const feeling=[
      'Желание вернуться к ощущению даёт повод назвать, какой элемент опыта был ценен и доступен ли он сейчас в другой форме.',
      'Желание сохранить форму общения или нежности можно рассматривать как предпочтение, которое обсуждается заново.',
      'Прямо отмечено желание контакта с человеком из прошлого. Связанные с этим чувства и решения остаются твоей темой для отдельного размышления.',
      'Важными могут оставаться несколько сторон прошлого опыта. Попробуй разделить человека, ситуацию и то, что хочется почувствовать снова.',
      'Потребность что-то возвращать не отмечена. Смысл прежнего опыта может оставаться важным и без планов его повторять.'
    ][k.repeat]??'Желание повторять какие-либо стороны прежнего опыта осталось неопределённым.';
    add('Эмоциональное отношение к прошлому',(known(k.nostalgia)&&k.nostalgia>=3?
      'Тёплый отклик на прошлое заметен. В ностальгии могут соединяться благодарность, грусть и ценность времени или состояния. ':
      'В отношении к прежнему этапу полезно разделять благодарность, неприятные ассоциации, сожаление и ощущение завершённости. Несколько оттенков могут относиться к разным эпизодам. ')+
      feeling+' Назвать ценное в опыте можно без выводов о сохранившейся любви и без необходимости кому-либо рассказывать подробности.');
  }
  if(d.pairs.length){
    const directional=d.pairs.filter(p=>p.difference).sort((a,b)=>Math.abs(b.difference)-Math.abs(a.difference));
    const largest=directional[0];
    add('Что изменилось между периодами',(largest?'Одно из наиболее заметных различий в ответах относится к теме «'+largest.label+'». В нынешнем периоде она описана как '+(largest.difference>0?'более':'менее')+' выраженная. ':
      'Во всех сопоставимых ответах выбраны одинаковые уровни. ')+
      'Сопоставление относится к двум выбранным периодам и зависит от точности воспоминаний. Условия могли отличаться по стрессу, здоровью, отношениям и свободе выбора. Удовольствие, нежность, настроение после контакта и желание полезно рассматривать по отдельности. Изменение одной стороны может сосуществовать с устойчивостью другой.');
    const safety=[pair('safety'),pair('trust'),pair('refusal')].filter(Boolean);
    if(safety.length)add('Доверие, безопасность и границы',
      (safety.some(p=>p.now>p.past)?'По крайней мере в одной из сопоставимых сторон доверия, безопасности и отказа нынешний ответ выше. ':'Важные для безопасности стороны стоит читать по отдельности. ')+
      'Уверенность в отклике, право остановиться и комфорт сказать «нет» относятся к разным условиям. В разговоре можно сначала договориться о том, как каждый обозначает паузу и что будет уважительным откликом. Возможность передумать сохраняется по ходу общения. Договорённость о паузе полезна и тогда, когда человек ещё не понимает, чего хочет.');
  }
  const old=intimateNamed(d,'motivesPast'), current=intimateNamed(d,'motivesNow');
  if(old.length||current.length)add('Мотивы и значение секса',
    (old.length&&current.length?
      'В обоих периодах отмечены мотивы. Повторяющиеся варианты помогают увидеть, что могло сохраниться, а появившиеся или исчезнувшие — какие стороны стали заметнее. ':
      'Мотивы отмечены в одном из периодов, поэтому сопоставление их состава ограничено. ')+
    'Телесное удовольствие, тепло, расслабление и желание разделить опыт могут соседствовать. Желание порадовать другого может быть свободным выбором, который можно пересмотреть. Если иногда ощущается обязательство, полезно заранее определить, как отложить предложение без негативной реакции. Поддержка и подтверждение значимости могут быть доступны и вне интимной близости.');
  if(present)add('Настоящий опыт и потребности',(known(k.uniqueness)&&k.uniqueness>=3?
    'Нынешний опыт ощущается самостоятельным. Похожие привычки могут сохраняться, а доверие, темп и общие смыслы выстраиваются в сегодняшних отношениях. ':
    'Нынешняя близость может получать собственный смысл через новые договорённости, совместные привычки или комфортное общение. ') +
    'Присутствие в настоящем проявляется по-разному. Иногда помогает тишина, иногда ясное приглашение или проверка согласия. Можно отдельно назвать, какие формы нежности помогают чувствовать связь, а какие слова и условия помогают свободно выбирать. Менять предпочтения и пересматривать договорённости допустимо.');
  if(old.length&&current.length){
    const added=current.filter(item=>!old.includes(item));
    const retained=current.filter(item=>old.includes(item));
    const left=old.filter(item=>!current.includes(item));
    add('Как поменялся отмеченный набор мотивов',
      (retained.length?'Сохранены общие мотивы: '+retained.map(x=>x.toLocaleLowerCase('ru')).join(', ')+'. ':'Общих отмеченных мотивов в этих ответах нет. ')+
      (added.length?'Только в нынешнем периоде отмечено: '+added.map(x=>x.toLocaleLowerCase('ru')).join(', ')+'. ':'')+
      (left.length?'Только в прежнем периоде отмечено: '+left.map(x=>x.toLocaleLowerCase('ru')).join(', ')+'. ':'')+
      'Выборы показывают, что сейчас проще выделить в каждом периоде. У каждого мотива могут быть разные обстоятельства и вес. Полезно поговорить о том, что изменилось в условиях, а не превращать список в требования.');
  }
  if(known(k.spontaneous)&&k.spontaneous>=3&&pair('satisfaction')?.now>=4&&known(k.frequency)&&k.frequency<=1)
    add('Сочетание, которое важно сохранить','Частые непроизвольные воспоминания сочетаются с высокой отмеченной удовлетворённостью настоящим и редкими сравнениями. Здесь полезно разделить появление воспоминания, комфорт сегодня и оценку отношений. Можно работать с неудобным контекстом, сохраняя внимание к тому, что уже подходит.');
  add('Ресурсы, возможные сложности и разговор',
    (present?'Полезная опора — возможность заметить, что подходит сейчас, и дать этому простые слова. При трудностях допустимо договориться о паузе или вернуться к разговору позже. ':
    'Можно начать с обсуждения границ и ожиданий в неинтимном контексте. В качестве опоры подойдёт возможность ответить «мне нужно подумать» и сохранить право остановить разговор. ')+
    'Выбери одно условие, которое уже помогает, и одну просьбу, которую можно сформулировать без оправданий. Спросить о потребности, предложить помощь и принять ответ другого — отдельные шаги. Если обсуждение становится неприятным, достаточно закончить его в удобный момент.');
  return sections;
}
function intimateLinks(study,d){
  if(!profile||!adultUnlocked())return [];
  const completed=id=>profile.catalog?.progress[id]?.completed;
  const level=(id,key)=>completed(id)?meaningfulLevel(personalScoring(catalogById[id]).metrics.find(m=>m.id===key)):null;
  const k=d.known;
  const now=key=>d.pairs.find(item=>item.key===key)?.now;
  const notes=[];
  if(k.interference>=3&&level('echo','orient')==='high')
    notes.push('Ассоциации иногда вмешиваются в нынешний контакт, а в другом исследовании ты отмечаешь возможность различать прошлую и текущую обстановку. Этот навык можно использовать, прежде чем решать, продолжать ли общение.');
  if(now('trust')>=4&&level('attachment','uncertainty')==='high')
    notes.push('Доверие в нынешнем интимном опыте сочетается с напряжением при неопределённости в других отношениях. Полезно проверить, какие ясные условия поддерживают уверенность именно здесь.');
  if(now('refusal')<=2&&level('boundaries','autonomy')==='high')
    notes.push('Самостоятельный выбор в других ситуациях сочетается с трудностью отказаться в интимном контексте. Можно отдельно договориться о словах для паузы и об уважительном отклике.');
  if(k.frequency>=3&&level('jealousy','thought')==='high')
    notes.push('Отмечены частые сравнения и мысли о значимости в другом исследовании. Полезно отделить конкретную просьбу о близости от догадки о том, как тебя оценивают.');
  if(now('expression')>=4&&level('attachment','opening')==='low')
    notes.push('В выбранном интимном контексте говорить о желаниях бывает проще, чем открываться в некоторых других ситуациях. Назови условия, которые здесь помогают говорить увереннее.');
  if(now('body')<=2&&level('self','kind')==='low')
    notes.push('Низкий телесный комфорт и строгая реакция на ошибки отмечены в разных исследованиях. Попробуй различить требования к себе, телесное самочувствие и текущую реакцию собеседника.');
  if(k.uniqueness>=3&&level('unique','ritual')==='high')
    notes.push('Ощущение самостоятельности нынешнего опыта сочетается с ценностью собственных традиций. Можно сохранить одну небольшую форму связи, которую оба выбирают добровольно.');
  return notes;
}
function intimateComparisons(d){
  if(!d.pairs.length)return '';
  return '<figure class="panel intimate-comparison"><figcaption><h3>Прежний и нынешний период</h3>'+
    '<p>По каждой теме используется шкала 1–5. Показаны только темы с ответами за оба периода. Полоса отражает число, а не процент или качество отношений.</p>'+
    '<p class="intimate-legend"><span>Ранее</span><span>Сейчас</span></p></figcaption><ul>'+d.pairs.map(row=>
      '<li><strong>'+escape(row.label)+'</strong><span>Ранее '+row.past+' · Сейчас '+row.now+'</span><div class="intimate-bars" aria-hidden="true">'+
      '<i style="width:'+row.past*20+'%"></i><i style="width:'+row.now*20+'%"></i></div></li>').join('')+'</ul></figure>';
}
function intimateGraphs(d){
  const distributions=[['motivesPast','Мотивы в прежнем периоде'],['motivesNow','Мотивы сейчас'],['tone','Оттенки воспоминаний'],
    ['cue','Контексты воспоминаний'],['dimensions','Стороны сравнения'],['pastFeeling','Отношение к прошлому']];
  const rings=intimateMeasures.flatMap(([key,label,levels])=>{
    const value=d.known[key];if(!Number.isInteger(value))return [];
    return [scoreRing({label,type:'scale',min:1,max:5,stats:{average:value+1,count:1,total:1,sum:value+1,level:'middle'}},levels[value])];
  });
  const distributionCharts=distributions.flatMap(([key,title])=>{
    const options=intimateNamed(d,key);
    return options.length?[scoreDonut({title,unit:'отмеченные варианты',items:options.map(label=>[label,1])})]:[];
  });
  const radar=scoreRadar(d.pairs.filter(row=>['trust','safety','expression','initiative','refusal','satisfaction'].includes(row.key))
    .map(row=>({label:row.label,a:row.past,b:row.now,min:1,max:5})),true,'Одинаковые вопросы об обоих периодах. Сплошная линия — ранее, пунктир — сейчас.');
  return (rings.length?'<section class="panel"><h3>Отдельные показатели</h3><p>Один ответ на показатель. Уровни описывают выбранные ситуации. Клинических порогов нет.</p><div class="score-rings">'+rings.join('')+'</div></section>':'')+
    intimateComparisons(d)+(radar?'<div class="panel"><p>Ранее — сплошная линия. Сейчас — пунктир.</p>'+radar+'</div>':'')+
    (distributionCharts.length?'<div class="score-grid">'+distributionCharts.join('')+'</div>':'');
}
function intimateMain(result){
  if(!result.study.private)return '';
  const d=intimateDataset(result.study);
  if(!d)return '';
  const links=intimateLinks(result.study,d);
  return '<section class="panel intimate-intro"><h2>Интимный опыт и его значение</h2><p>Личный отчёт 18+. Выводы описывают твой опыт в выбранных условиях.</p></section>'+
    '<div class="intimate-interpretation">'+intimateInterpretation(d).map(([title,note])=>
      '<section class="panel score-copy"><h3>'+escape(title)+'</h3><p>'+escape(note)+'</p></section>').join('')+
    (links.length?'<section class="panel"><h3>Связи с другими личными исследованиями</h3><ul>'+links.map(note=>'<li>'+escape(note)+'</li>').join('')+'</ul></section>':'')+
    '</div><div class="intimate-graphs">'+intimateGraphs(d)+'</div>';
}

const intimateSources = [
 ['Berntsen (2021). Involuntary autobiographical memories','https://pubmed.ncbi.nlm.nih.gov/33308074/',
  'Обзор различает обычное непроизвольное вспоминание и клинически значимые вторжения. В анкете фиксируется самоописание.'],
 ['Johannessen и Berntsen (2010). Current concerns in autobiographical memories','https://pubmed.ncbi.nlm.nih.gov/20188597/',
  'Произвольные и непроизвольные воспоминания могут отражать актуальные заботы. По знакомому сигналу нельзя установить причину реакции.'],
 ['Brewin и соавторы (2010). Intrusive images','https://pubmed.ncbi.nlm.nih.gov/20063969/',
  'Клинический обзор помогает объяснить, почему яркость воспоминания и клиническая оценка требуют различения.'],
 ['Simon и Gagnon (1986). Sexual scripts','https://pubmed.ncbi.nlm.nih.gov/3718206/',
  'Теория связывает привычные сценарии с культурой, отношениями и личным опытом. Она не устанавливает правила для конкретного человека.'],
 ['Frampton и Fox (2018). Retroactive jealousy','https://doi.org/10.1177/2056305118800317',
  'Исследование описывает сравнение и неопределённость в контексте социальных сетей. Результаты описывают этот контекст и не позволяют объяснить каждое сравнение во время близости.'],
 ['Mallory (2022). Sexual communication and satisfaction','https://pubmed.ncbi.nlm.nih.gov/34968095/',
  'Метаанализ рассматривает связь разных сторон общения с удовлетворённостью. Исследования не предсказывают итог конкретных отношений.'],
 ['Mark и Lasslo (2018). Maintaining sexual desire','https://pubmed.ncbi.nlm.nih.gov/29521522/',
  'Систематический обзор выделяет личные, межличностные и контекстные факторы желания в длительных отношениях.'],
 ['Leavitt и соавторы (2019). Sexual mindfulness','https://pubmed.ncbi.nlm.nih.gov/30714489/',
  'В опросе 194 состоящих в браке гетеросексуальных взрослых заметили связи с благополучием. Эти связи не являются нормами для всех отношений.'],
 ['Muehlenhard и соавторы (2016). The complexities of sexual consent','https://pubmed.ncbi.nlm.nih.gov/27044475/',
  'Обзор различает готовность и способы её сообщить. Нынешнее согласие нельзя выводить из прошлой близости.'],
 ['Hoffmann, Janssen и Pfaff (2004). Classical conditioning of sexual arousal','https://pubmed.ncbi.nlm.nih.gov/14739689/',
  'Лабораторный эксперимент о формировании реакций на сигналы. Его результаты не позволяют определить происхождение конкретной повседневной ассоциации.'],
 ['Andersen и Chen (2002). The relational self','https://pubmed.ncbi.nlm.nih.gov/12374322/',
  'Теория объясняет, как знакомые черты в новом контексте могут вызывать прежние ожидания. Насколько ожидание подходит к настоящему, проверяется отдельно.'],
 ['Mikulincer, Shaver и Pereg (2003). Attachment theory and affect regulation','https://adultattachment.faculty.ucdavis.edu/wp-content/uploads/sites/66/2015/09/Mikulincer_2003_Attachment-theory-and-affect-regulation.pdf',
  'Модель описывает, как сигналы безопасности и доступности поддержки связаны с регуляцией эмоций. Отдельные ответы не устанавливают стиль привязанности.'],
 ['García и соавторы (2014). Variation in orgasm occurrence','https://pubmed.ncbi.nlm.nih.gov/25131299/',
  'Самоотчёты людей разных ориентаций показывают разброс опыта. Показатели приложения не определяют ориентацию или желательную частоту.']
];
function intimateSvg(study,d){
  let y=72;
  const items=[];
  const text=(line,x,weight=400,size=17)=>{
    items.push('<text x="'+x+'" y="'+y+'" font-size="'+size+'" font-weight="'+weight+'">'+escape(line)+'</text>');
  };
  const rect=(x,top,width,height,color)=>{
    items.push('<rect x="'+x+'" y="'+top+'" width="'+width+'" height="'+height+'" rx="5" fill="'+color+'"/>');
  };
  text(study.title,36,700,25);
  if(d.pairs.length){
    y+=39;text('Ранее · голубой     Сейчас · розовый     Шкала 1–5',36,600);
    for(const row of d.pairs){
      y+=35;text(row.label,36);
      rect(430,y-16,row.past*59,6,'#58B8F4');rect(430,y-5,row.now*59,6,'#F18EBE');
      text(row.past+' / '+row.now,748,640);
    }
  }
  for(const [key,label,levels] of intimateMeasures){
    const value=d.known[key];
    if(!Number.isInteger(value))continue;
    y+=35;text(label,36);rect(430,y-12,(value+1)*59,10,'#BE9BFF');text((value+1)+' / 5',748,640);
    y+=19;text(levels[value],36,400,14);
  }
  const distribution=['motivesPast','motivesNow','tone','cue','dimensions','pastFeeling'];
  for(const key of distribution){
    const labels=intimateNamed(d,key);
    if(!labels.length)continue;
    const title={motivesPast:'Мотивы ранее',motivesNow:'Мотивы сейчас',tone:'Эмоциональные оттенки',cue:'Контексты',dimensions:'Стороны сравнения',pastFeeling:'Отношение к прошлому'}[key];
    y+=42;text(title+' · '+labels.length+' отметок',36,700);
    labels.forEach(label=>{y+=24;text('• '+label,36);});
  }
  if(y===72){y+=35;text('Пока нет ответов для диаграмм.',36);}
  return '<svg xmlns="http://www.w3.org/2000/svg" width="870" height="'+(y+48)+'" viewBox="0 0 870 '+(y+48)+'">'+
    '<title>'+escape(study.title)+'</title><rect width="100%" height="100%" fill="#181B22"/>'+
    '<g fill="#E5EAF1" font-family="system-ui, sans-serif">'+items.join('')+'</g></svg>';
}
async function downloadIntimateCharts(study,format){
  const d=intimateDataset(study);
  if(!d)return;
  const svg=intimateSvg(study,d);
  if(format==='svg'){
    const url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml;charset=utf-8'}));
    const a=document.createElement('a');a.href=url;a.download='личные-диаграммы.svg';a.click();
    setTimeout(()=>URL.revokeObjectURL(url),2000);
    return;
  }
  const img=new Image();
  img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
  await img.decode();
  const canvas=document.createElement('canvas');
  canvas.width=img.width;canvas.height=img.height;
  canvas.getContext('2d').drawImage(img,0,0);
  const a=document.createElement('a');a.href=canvas.toDataURL('image/png');a.download='личные-диаграммы.png';a.click();
}

const catalogById = Object.fromEntries(catalogStudies.map(study=>[study.id,study]));
let catalogFocus = null;
let catalogReview = false;
let catalogPendingCombined = false;

function emptyCatalog() {return {answers:{},progress:{},combined:false,personal:{}};}
function catalogState() {return profile.catalog??=emptyCatalog();}
function catalogEntry(study) {return catalogState().progress[study.id]??={mode:'short',cursor:null,view:'intro'};}
function catalogFixed(study,index) {
  const [prompt,axis,options,follow]=study.scenarios[index];
  return {id:study.id+'-'+index,store:'catalog',kind:'choice',prompt,axis,options,follow};
}
function catalogGet(q) {
  if(q.store==='legacy') return profile.answers[q.id];
  if(q.store==='echo') return echo.answers[q.id];
  if(q.store==='jealousy') return jealousyFlow.answers[q.id];
  return catalogState().answers[q.id];
}
function catalogAnswered(q) {return catalogGet(q)!==undefined;}
function catalogSkipped(q) {
  const value=catalogGet(q);
  if(q.store==='legacy') return value?.type==='skip';
  if(q.store==='jealousy') return value?.some(i=>i<0);
  if(q.store==='echo') return value===q.options.length-1||(!q.subject&&value===4);
  return value===-1;
}
function catalogLabel(q) {
  const value=catalogGet(q);
  if(value===undefined||catalogSkipped(q)) return '';
  if(q.store==='legacy') return answerText(q,value);
  if(q.kind==='open') return value;
  return Array.isArray(value)?value.map(i=>q.options[i]).join(' · '):q.options[value];
}
function catalogPlan(study,mode,historical=false) {
  const short=mode==='short';
  const position=catalogStudies.indexOf(study);
  let existing=[];
  if(position<9) {
    const core=catalogCore[position].map(index=>position+'-'+index);
    const ids=itinerary(profile.answers,position);
    if(historical)for(const id of Object.keys(profile.answers)){
      if(bank[id]?.section===position&&profile.answers[id]?.type==='o'&&!ids.includes(id))ids.push(id);
    }
    const allowed=short?new Set(core.flatMap(id=>[id,...(branchMap.get(id)??[]).map(q=>q.id)])):null;
    existing=ids.filter(id=>(historical||bank[id].kind!=='o')&&(!allowed||allowed.has(id))).map(id=>({...bank[id],store:'legacy',kind:bank[id].kind}));
  } else if(study.id==='jealousy'&&jealousyFlow.context) {
    const core=['feed','silence','feeling-mix','need-clarity','cope-talk','compare','replace','loss','urge-check','urge-control','act-ask','act-pressure','need-space'];
    existing=jealousyPlan().filter(q=>!short||core.includes(q.id.replace(/-detail$/,'')))
      .map(q=>({...q,store:'jealousy',kind:q.group==='feelings'?'multi':'choice',options:jealousyChoices[q.group]}));
  } else if(study.id==='echo'||study.id==='unique') {
    const core=study.id==='unique'?['e5-0','e5-2','e5-3','e5-5']:['e0-1','e1-0','e2-0','e3-1','e4-0','e6-2'];
    existing=echoPlan().filter(q=>{
      const root=q.id.split(':')[0];
      return (q.group===5)===(study.id==='unique')&&(!short||core.includes(root));
    }).map(q=>({...q,store:'echo',kind:'choice',prompt:q.text}));
  }
  const extra=short?[]:intimateQuestions(study);
  const pastGate=catalogState().answers[study.id+'-v2-past'];
  const noPast=!short&&study.id==='intimate-history'&&pastGate!==undefined&&pastGate!==0;
  const scenarios=(noPast&&!historical?[]:study.scenarios).slice(0,short?(study.shortLimit??1):study.scenarios.length).flatMap((_,i)=>{
    const main=catalogFixed(study,i);
    if(!historical||typeof catalogState().answers[main.id+'-follow']!=='string')return [main];
    return [main,{id:main.id+'-follow',kind:'open',store:'catalog',prompt:main.follow}];
  });
  return noPast&&!historical?extra:[...existing,...extra,...scenarios,...scoringQuestions(study).filter(q=>!short||!signatureStudyIds.has(study.id)||Number(q.id.split('-').at(-1))<5),...catalogReflectionsFor(study),...atlasIpipQuestions(study,mode),...atlasContextQuestions(study,mode,historical?null:catalogState().answers),...signatureEpisodeQuestions(study,mode,historical?null:catalogState().answers)];
}

function catalogSet(q,value) {
  if(q.store==='legacy') {
    profile.answers[q.id]=value;
    const valid=new Set(itinerary(profile.answers));
    for(const id of Object.keys(profile.answers)) if(!valid.has(id)&&profile.answers[id]?.type!=='o') delete profile.answers[id];
    profile.selection=profile.selection.filter(id=>substantive(profile.answers[id]));
    localWithdraw(active);
  } else if(q.store==='echo') {
    echo.answers[q.id]=value;
    const valid=new Set(echoPlan().map(question=>question.id));
    for(const id of Object.keys(echo.answers)) if(!valid.has(id)) delete echo.answers[id];
    echo.index=Math.min(echo.index,echoPlan().length-1);
  } else if(q.store==='jealousy') {
    jealousyFlow.answers[q.id]=value;
    const valid=new Set(jealousyPlan().map(question=>question.id));
    for(const id of Object.keys(jealousyFlow.answers)) if(!valid.has(id)) delete jealousyFlow.answers[id];
    jealousyFlow.index=Math.min(jealousyFlow.index,jealousyPlan().length-1);
  } else {
    const answers=catalogState().answers;
    answers[q.id]=value;
  }
}
function catalogCapture() {
  if(!profile) return;
  const state=catalogState();
  if(moduleOwnerMatches('echo')) state.personal.echo=structuredClone(echo);
  if(moduleOwnerMatches('jealousy')&&jealousyFlow.mode==='solo'&&jealousyFlow.context) {
    const {mode,phase,context,index,answers}=jealousyFlow;
    state.personal.jealousy=structuredClone({mode,phase,context,index,answers});
  }
}
function compatibleTextDraft(draft){
  if(typeof draft?.question!=='string'||draft.question.length>70||
     typeof draft.text!=='string'||draft.text.length>1600||
     typeof draft.custom!=='string'||draft.custom.length>400||
     !(draft.text.trim()||draft.custom.trim()))return null;
  return {question:draft.question,text:draft.text,custom:draft.custom};
}
function preserveCatalogDraft(studyId){
  const state=catalogState();
  const draft=compatibleTextDraft(state.drafts?.[studyId]);
  if(draft)state.answers[studyId+'-draft-archive']=draft;
}
function catalogDraftArchive(study){
  const state=catalogState();
  const drafts=[compatibleTextDraft(state.answers[study.id+'-draft-archive']),
    compatibleTextDraft(state.drafts?.[study.id])].filter(Boolean);
  if(!drafts.length)return '';
  const text=[...new Set(drafts.flatMap(draft=>[draft.text,draft.custom]).filter(Boolean))];
  return '<details class="panel"><summary>Личный черновик прежнего формата</summary><p>Эти записи не участвуют в расчёте и остаются личными.</p>'+
    text.map(value=>'<blockquote>'+escape(value)+'</blockquote>').join('')+'</details>';
}
function catalogValidate(input) {
  const state=emptyCatalog();
  if(!input||typeof input!=='object') return state;
  state.combined=input.combined===true;
  state.drafts={};
  for(const [id,draft] of Object.entries(input.drafts??{})){
    if(!Object.hasOwn(catalogById,id)||typeof draft?.question!=='string'||draft.question.length>70||
       typeof draft.text!=='string'||draft.text.length>1600||typeof draft.custom!=='string'||draft.custom.length>400||
       !Array.isArray(draft.options)||draft.options.length>24||draft.options.some(value=>!/^\d{1,2}$/.test(value)))continue;
    state.drafts[id]={question:draft.question,text:draft.text,custom:draft.custom,options:draft.options};
  }
  for(const study of catalogStudies) {
    const archive=compatibleTextDraft(input.answers?.[study.id+'-draft-archive']);
    if(archive)state.answers[study.id+'-draft-archive']=archive;
    const entry=input.progress?.[study.id];
    if(entry) state.progress[study.id]={
      mode:entry.mode==='deep'?'deep':'short',
      cursor:typeof entry.cursor==='string'&&/^[a-z0-9:-]{1,70}$/.test(entry.cursor)?entry.cursor:null,
      view:['context','questions','report'].includes(entry.view)?entry.view:'intro',
      completed:['short','deep'].includes(entry.completed)?entry.completed:null,
      date:typeof entry.date==='string'&&Number.isFinite(Date.parse(entry.date))?entry.date:null,updated:entry.updated===true,
      modified:typeof entry.modified==='string'&&Number.isFinite(Date.parse(entry.modified))?entry.modified:null,
      methodVersion:entry.methodVersion==='signature-1'?'signature-1':'legacy-1',
      publicationVersion:typeof entry.publicationVersion==='string'&&profileUuid.test(entry.publicationVersion)?entry.publicationVersion:null,
      publicationDate:typeof entry.publicationDate==='string'&&Number.isFinite(Date.parse(entry.publicationDate))?entry.publicationDate:null,
      publicationPending:entry.publicationPending===true
    };
    for(const question of [...scoringQuestions(study),...intimateQuestions(study,false),...catalogReflectionsFor(study),...atlasIpipQuestions(study,'deep'),...atlasContextQuestions(study,'deep'),...signatureEpisodeQuestions(study,'deep')]) {
      const value=input.answers?.[question.id];
      if(Number.isInteger(value)&&value>=-1&&value<question.options.length&&(value===-1||question.kind!=='multi'))state.answers[question.id]=value;
      else if(question.kind==='multi'&&Array.isArray(value)&&value.length>0&&value.length<=question.options.length&&
        value.every(v=>Number.isInteger(v)&&v>=0&&v<question.options.length)&&
        (value.length===1||value.every(i=>i<question.maxSubstantive)))
        state.answers[question.id]=[...new Set(value)];
    }
    study.scenarios.forEach((scenario,i)=>{
      const key=study.id+'-'+i;
      const value=input.answers?.[key], follow=input.answers?.[key+'-follow'];
      if(Number.isInteger(value)&&value>=-1&&value<scenario[2].length) {
        state.answers[key]=value;
      }
      if(follow===-1||typeof follow==='string'&&follow.length<=1600)state.answers[key+'-follow']=follow;
    });
  }
  const savedEcho=input.personal?.echo;
  if(savedEcho&&Array.isArray(savedEcho.journal)) {
    const allowed=new Map(echoQuestions.map(q=>[q.id,q.options.length]));
    const answers={};
    for(const [id,value] of Object.entries(savedEcho.answers??{})) {
      if(Number.isInteger(value)&&value>=0&&value<(allowed.get(id)??0)) answers[id]=value;
    }
    const first=echoQuestions.find(q=>[1,2].includes(answers[q.id]));
    if(first) echoDetails.forEach((item,i)=>{
      const id=first.id+':detail:'+i, value=savedEcho.answers?.[id];
      if(Number.isInteger(value)&&value>=0&&value<=item[1].length) answers[id]=value;
    });
    const journal=savedEcho.journal.slice(0,100).filter(entry=>typeof entry?.category==='string'&&entry.category.length<=80&&
      echoFields.every(([key])=>typeof entry[key]==='string'&&entry[key].length<=1000));
    const total=echoQuestions.length+(first?echoDetails.length:0);
    state.personal.echo={phase:['intro','journal','questions','report','unique'].includes(savedEcho.phase)?savedEcho.phase:'intro',
      index:Number.isInteger(savedEcho.index)?Math.min(Math.max(0,savedEcho.index),total-1):0,answers,journal,draft:validateJournalDraft(savedEcho.draft)};
  }
  const savedJealousy=input.personal?.jealousy;
  if(Object.hasOwn(jealousyContext,savedJealousy?.context??'')) {
    const questions=[...Object.entries(jealousyGeneral).flatMap(([group,items])=>items.map(([id])=>[id,group])),
      ...jealousyContext[savedJealousy.context].map(([id,group])=>[id,group])];
    const answers={};
    const copy=(id,group)=>{
      const value=savedJealousy.answers?.[id];
      if(Array.isArray(value)&&value.length&&value.length<=8&&value.every(i=>Number.isInteger(i)&&i>=-2&&i<jealousyChoices[group].length)) answers[id]=value;
    };
    questions.forEach(([id,group])=>copy(id,group));
    const branches=questions.filter(([id])=>jealousyBranches[id]&&[2,3].includes(answers[id]?.[0]));
    branches.forEach(([id])=>copy(id+'-detail',jealousyBranches[id][0]));
    state.personal.jealousy={mode:'solo',phase:savedJealousy.phase==='report'?'report':'questions',context:savedJealousy.context,
      index:Number.isInteger(savedJealousy.index)?Math.min(Math.max(0,savedJealousy.index),questions.length+branches.length-1):0,answers};
  }
  return state;
}
function catalogReady(study) {
  if(study.id==='jealousy') {
    if(jealousyFlow.mode&&jealousyFlow.mode!=='solo') return false;
    return Boolean(jealousyFlow.context);
  }
  return true;
}
function catalogTime(study) {
  if(study.private)return '8–16 мин · до 45 мин';
  if(['jealousy','echo','personality'].includes(study.id))return '10–18 мин · до 45 мин';
  return '8–16 мин · до 30 мин';
}
function atlasArt(study,className=''){
  const asset=study?'living/'+study.id+'.svg':'atlas-orbit.svg';
  return '<img class="'+className+'" src="./assets/'+escape(asset)+'" alt="" decoding="async"'+
    (className==='atlas-cover'?' loading="lazy"':'')+'>';
}
function catalogTile(study) {
  const status=catalogStatus(study);
  const mode=profile?.catalog?.progress?.[study.id]?.mode;
  const progress=status?.completed?'Посмотреть результат'+(status.date?' · '+dateTimeLabel(status.date):''):
    status?.answerCount?status.state+' · '+status.answerCount+' из '+status.total:'';
  const region=livingRegions.find(region=>region.studies.includes(study.id));
  const color=['#a88254','#6f9691','#769dbb','#b1775d','#967a51','#969f6b'][catalogStudies.indexOf(study)%6];
  return '<button class="card module atlas-tile" data-action="catalog-open:'+study.id+'" style="--tile-color:'+color+
    '" data-region="'+(region?.id??'')+'" data-favorite="'+(!study.private&&prestigeFavoriteSet().has(study.id))+'" data-adult="'+Boolean(study.private)+'" data-started="'+Boolean(['questions','context'].includes(profile?.catalog?.progress?.[study.id]?.view))+'"'+
    (status?.completed?' data-completed':'')+'>'+atlasArt(study,'atlas-cover')+
    '<span class="atlas-tile-in"><span class="atlas-meta">'+catalogTime(study)+(study.private?' · 18+':'')+'</span>'+
    '<strong>'+escape(study.title)+'</strong><span class="desc">'+escape(study.focus)+'</span>'+
    (progress?'<span class="atlas-meta atlas-status">'+escape(progress)+(mode==='deep'?' · углублённый':' · короткий')+'</span>':'')+'</span></button>';
}
function catalogGrid(){return '<div class="grid three" id="research-catalog">'+catalogStudies.map(catalogTile).join('')+'</div>';}
function catalogOpen(id) {
  if(!Object.hasOwn(catalogById,id)) return;
  catalogFocus=id;
  catalogPendingCombined=false;
  catalogReview=false;
  go('catalog');
}
const guidedSaveOffered=new Set();
function catalogBegin(mode) {
  const study=catalogById[catalogFocus];
  if(!profile||!canDisplayStudy(study)||!['short','deep'].includes(mode))return;
  const entry=catalogEntry(study);
  entry.mode=mode;
  if(!catalogReady(study)) {
    entry.view='context';
  } else {
    const plan=catalogPlan(study,mode);
    entry.cursor=plan.find(q=>!catalogAnswered(q))?.id??null;
    entry.view=entry.cursor?'questions':'report';
    if(!entry.cursor&&(!entry.completed||entry.updated||entry.completed==='short'&&mode==='deep')){catalogComplete(study,entry);return;}
  }
  persist();
  go('catalog');
  const owner=accountIdentity();
  if(owner&&!guidedSaveOffered.has(owner)&&!diskEnabled&&!encryptedAccountLocal()&&!dialog.open){
    guidedSaveOffered.add(owner);
    enableDisk('catalog',true);
  }
}
const completionMessages=[
  'Ещё один шаг к пониманию себя.',
  'Спасибо, что нашлось время для себя.',
  'Сейчас можно остановиться и выдохнуть.',
  'У тебя появилось ещё немного пространства для размышлений.',
  'Можно немного отдохнуть.',
  'Сегодня у тебя был разговор с собой.'
];
let catalogCelebration=null;
function completionCard(study){
  if(catalogCelebration?.study!==study.id||catalogCelebration.owner!==profile.id)return '';
  catalogCelebration=null;
  if(getDisk('atlas-completion')==='off')return '';
  const reaction=study.private?4:catalogStudies.indexOf(study)%completionMessages.length;
  return '<section class="atlas-completion panel" aria-labelledby="completion-title">'+
    '<svg class="atlas-cat" data-reaction="'+reaction+'" viewBox="0 0 120 90" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">'+
    '<path class="cat-tail" d="M75 73q28 4 25-15t-11-8"/><g class="cat-body">'+
    '<path d="M36 72q-7-8-4-23l-2-26 19 10q8-2 17 0l17-10-2 26q6 27-16 29H48q-7 0-12-6Z"/>'+
    '<path class="cat-eyes" d="M43 52q3-5 7 0m13 0q4-5 7 0"/><path d="M53 59q4 5 8 0m-30 0-11-3m11 9-10 1m61-7 10-3m-10 9 10 1"/>'+
    '<path class="cat-paw" d="M36 72q-9-13-15-9t5 14"/><path class="cat-heart" d="M58 25C46 18 48 9 54 11q3 0 4 4 3-7 8-3 6 5-8 13Z"/></g></svg>'+
    '<div><h2 id="completion-title">Исследование завершено</h2><p>'+completionMessages[reaction]+'</p>'+
    '<p class="muted small" data-completion-save role="status">'+escape(saveStatus().label)+'</p><div class="actions">'+
    btn('Открыть мой результат','atlas-jump:result','primary')+btn('К исследованиям','catalog-list','bare')+'</div></div></section>';
}
function catalogComplete(study,entry) {
  entry.view='report';
  entry.cursor=null;
  if(entry.completed!=='deep') entry.completed=entry.mode;
  entry.updated=false;
  entry.date=new Date().toISOString();
  entry.publicationVersion=crypto.randomUUID?.()??null;
  entry.methodVersion='signature-1';
  entry.publicationDate=entry.date;
  entry.publicationPending=ordinaryShareSupported(study);
  closePublicationStatus=null;
  catalogCelebration={study:study.id,owner:profile.id};
  persist();
  go('catalog');
  closeAutoPublish(study,entry);
}
function catalogAdvance(skip,form) {
  const study=catalogById[catalogFocus], entry=catalogEntry(study);
  const plan=catalogPlan(study,entry.mode);
  const q=plan.find(item=>item.id===entry.cursor);
  if(!q) return;
  const data=form?new FormData(form):null;
  let value;
  if(skip==='reuse'&&catalogAnswered(q)) value=catalogGet(q);
  else if(skip){
    if(q.store==='legacy') value={type:'skip',value:special[3]};
    else if(q.store==='echo') value=q.options.length-1;
    else if(q.store==='jealousy') value=[-2];
    else value=-1;
  } else {
    const choices=data.getAll('option').map(Number);
    const custom=q.store==='legacy'&&q.kind==='m'?catalogGet(q)?.custom??'':'';
    if(choices.length||custom) {
      if(q.store==='legacy') value=q.kind==='s'?{type:'s',value:choices[0]}:{type:'m',value:choices,custom};
      else if(q.store==='jealousy'||q.kind==='multi') {
        if(q.intimate&&choices.some(i=>i>=q.maxSubstantive)&&choices.length>1){
          say('Вариант пропуска выбирается отдельно.');return;
        }
        value=choices;
      } else value=choices[0];
    }
  }
  if(value===undefined){say('Выбери ответ или пропусти этот вопрос.');return;}
  preserveCatalogDraft(study.id);
  if(catalogState().drafts)delete catalogState().drafts[study.id];
  entry.modified=new Date().toISOString();
  if(JSON.stringify(value)!==JSON.stringify(catalogGet(q))) {
    if(entry.completed) entry.updated=true;
    catalogSet(q,value);
  }
  const updated=catalogPlan(study,entry.mode);
  const i=updated.findIndex(question=>question.id===q.id);
  const next=catalogReview?updated[i+1]:updated.slice(i+1).find(question=>!catalogAnswered(question))??updated.find(question=>!catalogAnswered(question));
  if(!next){catalogComplete(study,entry);return;}
  entry.cursor=next.id;
  persist();
  go('catalog');
}
function captureCatalogDraft(form) {
  if(working||!profile||route!=='catalog'||form.id!=='catalog-question')return;
  const entry=catalogEntry(catalogById[catalogFocus]);
  const data=new FormData(form);
  const draft={question:entry.cursor,text:String(data.get('text')??'').slice(0,1600),
    custom:String(data.get('custom')??'').slice(0,400),options:data.getAll('option').map(String)};
  const state=catalogState();
  preserveCatalogDraft(catalogFocus);
  (state.drafts??={})[catalogFocus]=draft;
  entry.modified=new Date().toISOString();
  clearTimeout(draftTimer);
  if(form.elements.text||form.elements.custom){
    draftTimer=setTimeout(()=>{draftTimer=null;persist();},220);
    const draftStatus=document.querySelector('#draft-status');
    if(draftStatus&&diskEnabled)draftStatus.textContent='Сохраняется на устройстве…';
    refreshSaveBadge();
  }else persist();
}
function catalogOptions(q) {
  const saved=catalogState().drafts?.[catalogFocus];
  const draft=saved?.question===q.id?saved:null;
  const answer=catalogGet(q);
  const multi=q.kind==='m'||q.kind==='multi';
  const options=q.kind==='s'?[1,2,3,4,5]:q.options;
  const selected=q.store==='legacy'?(answer?.type===q.kind?(multi?answer.value:[answer.value]):[])
    :Array.isArray(answer)?answer:[answer];
  const scale=q.kind==='s';
  const meaning=q.prompt.includes('часто')?['Никогда','Очень часто']:['Совсем нет','В полной мере'];
  const controls=options.map((label,i)=>{
    const value=scale?label:i;
    const labelText=scale&&(i===0||i===4)?' aria-label="'+value+' — '+escape(meaning[i===0?0:1])+'"':'';
    return '<label class="option"><input name="option" type="'+(multi?'checkbox':'radio')+'" value="'+value+'"'+labelText+
      ((draft?draft.options.includes(String(value)):selected.includes(value))?' checked':'')+'>'+escape(label)+'</label>';
  }).join('');
  return (scale?'<div class="scale-choices">'+controls+'</div><p class="scale-meaning"><span>1 — '+
    escape(meaning[0])+'</span><span>5 — '+escape(meaning[1])+'</span></p>':controls);

}
const narrativeRules = {
 personality:[
  [0,0,1,1,'В компании подходит контакт по одному, после общения — тишина',
    'Ты выбрал(а) восстановление наедине, а в новой группе — знакомство с одним человеком. Отдельно оценивай интерес к общению и запас сил после него.',
    'В новой группе можно запланировать одно знакомство и оставить свободное время после встречи.'],
  [0,2,1,2,'Активное общение подходит и для отдыха, и для знакомства',
    'В свободный вечер тебе подходит компания, а в новом кружке — проявить инициативу. Здесь две разные ситуации с готовностью входить в общий разговор.',
    'При знакомстве оставь себе выбор: начать разговор, а потом проверить, хочется ли продолжать.'],
  [0,0,1,2,'Общение и уединение подходят в разные моменты',
    'В новом кружке тебе подходит начать разговор, а после недели встреч — побыть наедине. Это разные условия, поэтому выборы могут хорошо сочетаться.',
    'Разделяй, что тебе интересно в момент знакомства и что помогает отдохнуть после него.']
 ],
 thinking:[
  [0,0,1,0,'Один и тот же приём заметен в двух задачах: искать недостающую информацию',
    'Для сообщения ты проверяешь, мог ли человек ответить, а для учёбы ищешь другие изменения. Оба шага проверяют альтернативы.',
    'Перед выводом о причинах спроси, какое ещё наблюдение могло бы его изменить.'],
  [0,1,2,1,'В первую очередь замечены доступные, но косвенные признаки',
    'Задержка уведомления и понятность статьи легко заметны. Эти признаки сами по себе не отвечают, видел ли человек сообщение, и не подтверждают надёжность статьи.',
    'Если вывод важен, сначала определи наиболее прямое наблюдение, затем сравни источники.']
 ],
 jealousy:[
  [0,1,1,1,'Две реакции дают время прежде, чем обсуждать догадки',
    'При сравнении тебе подходит вернуться к настоящему, а при тревоге — сделать паузу. Можно отдельно решить, что после паузы нужно прояснить.',
    'Назови конкретный вопрос или условие возвращения к разговору, оставив другому человеку свободу ответа.']
 ],
 stress:[
  [0,0,1,0,'Ты замечаешь напряжение телом и выбираешь восстановление через тишину или движение',
    'Это две части ситуации: первое замеченное изменение и действие после разговора. Полезно проверить, помогают ли они в одном и том же эпизоде.',
    'Выбери короткий способ остановиться при телесном сигнале и отметь, изменилось ли напряжение после паузы.']
 ],
 boundaries:[
  [0,1,1,0,'Для совета оставляешь место, а отказ предпочитаешь обозначать коротко',
    'В одном случае ты готов(а) выслушать варианты и выбирать сам(а). В другом удобнее прямо сказать, что сейчас не можешь.',
    'В разговоре можно сначала сказать, какое участие подходит, а затем назвать границу одним предложением.']
 ],
 care:[
  [0,1,1,0,'В помощи подходят варианты, а в дорогом подарке важна ясность о расходах',
    'Первый ответ сохраняет возможность выбрать форму помощи. Второй выделяет влияние подарка на общие планы.',
    'При обсуждении предложи несколько небольших вариантов и проговори расходы до решения.']
 ],
 echo:[
  [0,0,1,0,'В трудной ассоциации помогает отличить нынешний тон, а приятное воспоминание можно оставить личным',
    'У двух ассоциаций разные задачи. Одну ты сверяешь с настоящим, другой можешь наслаждаться без рассказа о прошлом.',
    'Если ассоциация возникает внезапно, отдельно назови себе, что заметил(а) сейчас, и реши, хочется ли делиться.']
 ]
};
function narrativeMatches(id,answers) {
  return (narrativeRules[id]??[]).filter(([a,x,b,y])=>answers[id+'-'+a]===x&&answers[id+'-'+b]===y);
}
function catalogNarrative(study) {
  if(!profile||!canDisplayStudy(study)) return [];
  const answers=catalogState().answers;
  return narrativeMatches(study.id,answers).map(([a,x,b,y,title,explanation,step])=>({
    title,note:explanation+' '+step,summary:explanation,
    rows:[[study.scenarios[a][0],study.scenarios[a][2][x]],[study.scenarios[b][0],study.scenarios[b][2][y]]]
  }));
}
function portraitHighlights(study) {
  const tailored=catalogNarrative(study);
  if(tailored.length)return '<p><strong>'+escape(tailored[0].title)+'</strong></p><p>'+escape(tailored[0].note)+'</p>';
  const plan=study.scenarios.map((_,i)=>catalogFixed(study,i)).filter(q=>catalogLabel(q)).slice(0,2);
  return plan.length?'<p class="muted small">Предпочтения прямо в отмеченных ситуациях:</p>'+jealousyRenderRows(plan.map(q=>[q.axis,catalogLabel(q)])):
    '<p class="muted small">Для отдельного вывода по ситуациям пока недостаточно ответов.</p>';
}

function catalogSections(study) {
  if(!profile||!canDisplayStudy(study)||!catalogReady(study))return [];
  const plan=catalogPlan(study,'deep',true);
  const rows=questions=>questions.filter(q=>catalogLabel(q)).map(q=>[q.prompt,catalogLabel(q)]);
  const result=[];
  const existing=rows(plan.filter(q=>q.store!=='catalog'));
  if(existing.length) {
    const ids=new Set(plan.filter(q=>q.store==='legacy').map(q=>q.id));
    const observations=patterns.filter(rule=>rule.ids.every(id=>ids.has(id))&&rule.test(rule.ids.map(id=>profile.answers[id])));
    result.push({title:'Ответы на основные и уточняющие вопросы',rows:existing,
      note:observations.map(rule=>[rule.observation,rule.explanation,rule.trial].join(' ')).join(' ')});
  }
  study.scenarios.forEach((scenario,i)=>{
    const q=catalogFixed(study,i), values=rows(plan.filter(item=>item.id===q.id||item.id===q.id+'-follow'));
    if(values.length) result.push({title:scenario[1],rows:values,
      summary:'Обсудить '+scenario[1].toLocaleLowerCase('ru-RU')+'. '+study.practice,
      note:'Для описанной ситуации выбран вариант «'+catalogLabel(q)+'». Возможные условия: '+study.alternative+
        ' Что можно попробовать: '+study.practice+' Вопрос для близкого человека: '+study.discuss+
        (study.id==='thinking'?' Проверка задания: для данного вопроса полезно «'+scenario[2][0]+'». Это опора в этой задаче; итогового балла нет.':'')});
  });
  const extension=rows(plan.filter(q=>q.intimate));
  if(extension.length)result.push({title:'Интимный опыт · ответы на дополнительные вопросы',rows:extension});
  const reflection=rows(catalogReflectionsFor(study));
  if(reflection.length)result.push({title:'Дополнительный вопрос для размышления',rows:reflection});
  const extraRatings=rows(atlasIpipQuestions(study,'deep'));
  if(extraRatings.length)result.push({title:'Дополнительные вопросы IPIP',rows:extraRatings});
  const contextual=rows(atlasContextQuestions(study,'deep'));
  if(contextual.length)result.push({title:'Контекстные вопросы',rows:contextual});
  const episodic=signatureEpisodeQuestions(study,'deep');
  const episodeAnswers=episodic.filter(q=>catalogLabel(q)).map(q=>[q.prompt,catalogLabel(q)]);
  if(episodeAnswers.length)result.push({title:'Повседневные эпизоды',rows:episodeAnswers});
  const ratings=rows(scoringQuestions(study));
  if(ratings.length)result.push({title:'Ответы на вопросы показателей',rows:ratings});
  return [...catalogNarrative(study),...result];
}
function catalogReport(study) {
  const entry=catalogEntry(study);
  const sections=catalogSections(study);
  const results=allResearchObservations(study.private).filter(item=>item.researches.includes('study-'+study.id)||
    (study.id==='jealousy'&&item.researches.includes('jealousy'))||(study.id==='echo'&&item.researches.includes('echo')));
  const context=catalogState().combined?catalogNext(study):null;

  const result=personalScoring(study);
  return completionCard(study)+scoringScreen(result)+personalJournal(study,narrativeForResult(result))+catalogDraftArchive(study)+
    '<div id="catalog-publication">'+closePublishedNotice(study.id)+'</div>'+
    '<section class="panel"><div class="actions">'+
      (sections.length?btn('Скачать карточку результата','catalog-result-card')+
        btn('Скачать или выбрать материалы для друга','catalog-export'):'')+
      (study.private&&entry.completed&&!entry.updated&&partnerSharingAvailable()?btn('Поделиться с партнёром 18+','partner-compose-study:'+study.id):'')+
      (study.private&&intimateDataset(study)?btn('Личные диаграммы PNG','catalog-intimate-chart:png')+
        btn('Личные диаграммы SVG','catalog-intimate-chart:svg'):'')+
      btn('Проверить и обновить ответы','catalog-review')+(entry.completed?btn('Пройти заново','catalog-repeat','bare'):'')+
      (entry.mode!=='deep'||study.private&&intimateQuestions(study).some(q=>!catalogAnswered(q))?
        btn('Добавить углублённые вопросы','catalog-mode:deep'):'')+
      (context?btn('Дальше по общему маршруту: '+context.title,'catalog-next:'+context.id,'primary'):'')+
      btn('Мой внутренний мир','go:world','bare')+'</div></section>'+
    (sections.length?'<details class="panel score-evidence"><summary>Как сформирован результат</summary>'+scoreCoverage(result)+profilingPatternView(narrativeForResult(result))+scoreEvidence(result)+scoreResponseDistribution(result)+
      analysisPanels(results,false)+renderResearchSections(sections)+'</details>':'');
}
function catalogChart(study) {
  if(!profile||!canDisplayStudy(study)||!catalogReady(study))return '';
  const usable=catalogPlan(study,'deep').filter(q=>catalogLabel(q));
  const scaled=usable.filter(q=>q.kind==='s').map(q=>[q.prompt,catalogGet(q).value]);
  const existingChoice=usable.filter(q=>q.store!=='catalog'&&q.kind!=='s'&&q.kind!=='o');
  const scenarios=study.scenarios.map((_,i)=>catalogFixed(study,i)).filter(q=>catalogLabel(q));
  const picks=[...scenarios,...existingChoice.slice(0,4)].map(q=>[q.axis??q.prompt,catalogLabel(q)]);
  const plot=scaled.length?labeledChart(study.title+' · Оценки по отдельным ситуациям',
    'Длина полосы соответствует ответу от 1 до 5. Шкала отдельных вопросов указана рядом с исходным ответом. Общий балл не вычисляется.',scaled,5):'';
  const specialized=study.id==='echo'?researchDetailChart('echo',echoSections().filter(section=>section.title!==echoGroups[5][0])):
    study.id==='jealousy'?researchDetailChart('jealousy',[]):'';
  const fallback=usable.length&&!plot&&!picks.length?labeledChart(study.axis,'Число содержательных текстовых ответов в теме. Длина полосы показывает охват темы, а не выраженность реакции.',[['Текстовые ответы',usable.length]]):'';
  return picks.length?specialized+plot+'<figure class="panel"><figcaption><strong>'+escape(study.axis)+'</strong><p class="muted small">Точки — разные выбранные ответы. Положение точки не означает силу реакции.</p></figcaption><ul class="catalog-picks">'+
    picks.map(([label,value])=>'<li><span aria-hidden="true">●</span><div><strong>'+escape(label)+'</strong><br>'+escape(value)+'</div></li>').join('')+
    '</ul></figure>':specialized+plot+fallback;
}
function catalogNext(study) {
  const index=catalogStudies.indexOf(study);
  return catalogStudies.slice(index+1).find(item=>!item.private&&catalogEntry(item).completed!=='deep');
}
function catalogView() {
  const study=catalogById[catalogFocus];
  if(!study) return '<div class="renaissance-catalog">'+heading('Каталог исследований','Выбери самостоятельное исследование или пройди общий маршрут.')+
    '<div class="renaissance-catalog-layout"><aside aria-label="Поиск и маршруты"><label class="field">Найти исследование<input type="search" id="search-catalog" placeholder="Например, близость"></label>'+
    motionCatalogFilters()+'<label class="field">Тема исследования<select id="catalog-region"><option value="">Все темы</option>'+
    livingRegions.map(region=>'<option value="'+region.id+'">'+escape(region.title)+'</option>').join('')+
    '</select></label><p class="muted small" id="catalog-count" role="status"></p>'+prestigeTools()+catalogControls()+
    '</aside>'+catalogGrid()+'</div></div>';
  const brief='<header class="renaissance-study-head"><div>'+heading(study.title,study.focus)+
    '<div class="actions">'+btn('К каталогу','catalog-list','bare')+prestigeFavoriteButton(study)+'</div></div>'+atlasArt(study)+'</header>';
  const intro=brief;
  const full=(study.id==='jealousy'||study.id==='echo')?btn(study.id==='echo'?'Открыть дневник и исходный маршрут':'Открыть исходный маршрут и парный обзор','go:'+study.id,'bare'):'';
  const pairs=study.id==='jealousy'&&(!jealousyFlow.mode||jealousyFlow.mode==='solo')?
    btn('Совместно: романтические отношения','catalog-paired:romantic','bare')+
    btn('Совместно: дружба или семья','catalog-paired:close','bare'):'';
  if(!profile) return intro+'<section class="panel"><h2>Что можно узнать</h2><p>'+escape(study.learn)+'</p><p>'+catalogTime(study)+'</p>'+
    '<p>Открой личный профиль, чтобы продолжить и использовать сохранённые ответы этой версии.</p></section>'+profilesView('catalog')+full+pairs;
  if(!canDisplayStudy(study)) return intro+'<section class="panel"><h2>Исследование 18+</h2><p>'+
    escape(study.learn)+'</p>'+btn('Открыть добровольное исследование','catalog-adult','primary')+'</section>';
  const entry=catalogEntry(study);
  if(entry.view==='context') {
    if(jealousyFlow.mode&&jealousyFlow.mode!=='solo') return intro+notice('<p>Во вкладке открыт совместный маршрут ревности. Его ответы останутся отдельно. Закончи или закрой его перед началом личной части.</p>')+full;
    return intro+'<section class="panel"><h2>О каких отношениях идёт речь?</h2>'+
      btn('О романтических','catalog-context:romantic','primary')+btn('О дружеских или семейных','catalog-context:close')+'</section>';
  }
  if(entry.view==='report')return intro+catalogReport(study);
  if(entry.view==='questions'&&catalogReady(study)) {
    const plan=catalogPlan(study,entry.mode);
    let q=plan.find(item=>item.id===entry.cursor);
    if(!q){
      const previous=catalogPlan(study,entry.mode,true);
      const oldIndex=previous.findIndex(item=>item.id===entry.cursor);
      const anchor=entry.cursor?.endsWith('-follow')?entry.cursor.slice(0,-7):null;
      const after=anchor?plan.slice(plan.findIndex(item=>item.id===anchor)+1):
        previous.slice(oldIndex+1).filter(item=>plan.some(activeQuestion=>activeQuestion.id===item.id));
      q=after.find(item=>!catalogAnswered(item))??plan.find(item=>!catalogAnswered(item));
      if(!q)return intro+catalogReport(study);
      entry.cursor=q.id;
    }
    if(q) return '<div class="renaissance-interview'+(prestigeFocus?' is-focused':'')+'"><aside class="catalog-question-heading">'+
      '<h1>'+escape(study.title)+'</h1><p class="muted">'+(entry.mode==='deep'?'Углублённый режим':'Короткий режим')+'</p>'+
      '<div class="question-meta"><p class="atlas-kicker" aria-label="Вопрос '+(plan.indexOf(q)+1)+' из '+plan.length+'">'+
      (plan.indexOf(q)+1)+' / '+plan.length+'</p>'+progressBar(plan.filter(catalogAnswered).length,plan.length)+'</div>'+
      '<div class="actions">'+btn('Продолжить позже','catalog-pause','bare')+btn('К каталогу','catalog-list','bare')+'</div></aside>'+
      '<section class="panel atlas-question"'+(prestigeFocus?' data-prestige-focus':'')+'><span id="draft-status" aria-hidden="true"></span>'+
      '<div class="living-question-tools">'+btn(prestigeFocus?'Выйти из фокус-режима':'Фокус-режим','prestige-focus','bare')+btn(document.fullscreenElement?'Выйти из полноэкранного режима':'На весь экран','living-fullscreen','bare')+'</div>'+
      (catalogAnswered(q)?'<p class="muted">Сохранённый ответ. Можно оставить его или обновить.</p>':'')+
      '<form id="catalog-question"><fieldset><legend>'+escape(q.prompt)+'</legend>'+
      (q.subject?'<p class="muted small">'+escape(q.subject)+'</p>':'')+
      catalogOptions(q)+'</fieldset><div class="actions">'+
      '<button class="btn primary">Дальше</button>'+btn('Пропустить','catalog-skip','bare')+
      (catalogAnswered(q)?btn('Оставить сохранённый ответ','catalog-reuse','bare'):'')+
      (plan[0].id!==q.id?btn('Предыдущий вопрос','catalog-back','bare'):'')+btn('Посмотреть отчёт','catalog-report','bare')+
      '</div></form>'+(closeAvailable()&&ordinaryShareSupported(study)&&online.friends.some(friend=>friend.accepted)?
        '<p class="muted small">После завершения действуют твои настройки публикации.</p>'+btn('Изменить доступ до завершения','close-before','bare'):'')+'</section></div>';
  }
  return intro+tracking(study)+'<section class="panel"><h2>Что можно узнать</h2><p>'+escape(study.learn)+'</p><p>'+catalogTime(study)+'</p>'+
    '<p>Короткий режим знакомит с темой. Углублённый рассматривает больше ситуаций'+
    (catalogReady(study)?' · сейчас '+catalogPlan(study,'short').length+' и '+catalogPlan(study,'deep').length+' вопросов соответственно.':'.')+
    ' Уточняющие вопросы зависят от ответов. Любой вопрос можно пропустить.</p><div class="actions">'+
    (!diskEnabled&&!accountIdentity()?btn('Настроить сохранение','save-setup','bare'):'')+btn('Короткий режим','catalog-mode:short','primary')+btn('Углублённый режим','catalog-mode:deep')+btn('Открыть отчёт','catalog-report','bare')+
    full+pairs+'</div></section>';
}
function catalogControls(){
  return '<section class="panel"><h2>Общий углублённый маршрут</h2><p>Все общедоступные направления по порядку. Уже сохранённые ответы используются повторно. Добровольные темы 18+ открываются отдельно. Можно остановиться после любой темы.</p>'+
    btn('Продолжить общий маршрут','catalog-combined','primary')+'</section>';
}
function catalogAction(action,value) {
  if(action==='catalog-open'){catalogOpen(value);return;}
  if(action==='catalog-pause'){
    persist().then(saved=>{
      if(saved){go('home');say(diskEnabled?'Прогресс сохранён на устройстве.':'Прогресс доступен в этой вкладке.');}
    });
    return;
  }
  if(action==='catalog-list'){catalogFocus=null;catalogReview=false;catalogPendingCombined=false;go('catalog');return;}
  if(action==='catalog-combined') {
    if(!profile){catalogPendingCombined=true;catalogFocus=catalogStudies[0].id;go('catalog');return;}
    catalogState().combined=true;
    const next=catalogStudies.find(item=>!item.private&&catalogEntry(item).completed!=='deep');
    if(!next){go('world');return;}
    catalogFocus=next.id;catalogReview=false;catalogBegin('deep');return;
  }
  if(action==='catalog-paired'&&catalogFocus==='jealousy'&&Object.hasOwn(jealousyContext,value)&&!safetyBlock&&(!jealousyFlow.mode||jealousyFlow.mode==='solo')){
    if(profile) catalogCapture();
    jealousyReset();Object.assign(jealousyFlow,{mode:value,context:value,phase:'questions'});go('jealousy');return;
  }
  if(!profile||!catalogFocus) return;
  const study=catalogById[catalogFocus],entry=catalogEntry(study);
  if(action==='catalog-adult'){adultConfirm(study);return;}
  if(!canDisplayStudy(study))return;
  if(action==='catalog-next'){
    if(!Object.hasOwn(catalogById,value))return;
    catalogFocus=value;catalogReview=false;catalogBegin('deep');return;
  }
  if(action==='catalog-mode'){catalogReview=false;catalogBegin(value);return;}
  if(action==='catalog-report'){entry.view='report';persist();go('catalog');return;}
  if(action==='catalog-skip'){catalogAdvance(true);return;}
  if(action==='catalog-reuse'){catalogAdvance('reuse');return;}
  if(action==='catalog-back'){
    const plan=catalogPlan(study,entry.mode);
    const previous=plan[plan.findIndex(q=>q.id===entry.cursor)-1];
    if(previous){entry.cursor=previous.id;catalogReview=true;persist();go('catalog');}
    return;
  }
  if(action==='catalog-export'){selectedResearch='study-'+study.id;go('insights');return;}
  if(action==='catalog-intimate-chart'&&study.private&&['png','svg'].includes(value)){
    explicitIntimateTransfer(()=>downloadIntimateCharts(study,value),'Сохранить личные диаграммы');
    return;
  }
  if(action==='catalog-result-pdf'||action==='catalog-result-card'){
    const run=()=>{
      const result=personalScoring(study);
      if(action==='catalog-result-pdf')researchPrint(study.title,[],scoringScreen(result,false),true,{date:entry.date,version:entry.methodVersion});
      else downloadScoreImage(study.title,scoreSections(result,new Set(['headline'])),'card','square');
    };
    if(study.private)explicitIntimateTransfer(run,'Сохранение интимного результата');else run();
    return;
  }
  if(action==='catalog-repeat'){repeatCatalogStudy(study);return;}
  if(action==='catalog-review'&&catalogReady(study)) {
    catalogReview=true;entry.cursor=catalogPlan(study,entry.mode)[0]?.id;entry.view='questions';persist();go('catalog');
  }
  if(action==='catalog-context'&&study.id==='jealousy'&&!jealousyFlow.mode&&Object.hasOwn(jealousyContext,value)) {
    Object.assign(jealousyFlow,{mode:'solo',phase:'questions',context:value});catalogBegin(entry.mode);
  } else if(action==='catalog-context'&&study.id==='jealousy'&&jealousyFlow.mode==='solo'&&Object.hasOwn(jealousyContext,value)) {
    jealousyFlow.context=value;catalogBegin(entry.mode);
  }
}
function catalogLibrary() {
  return '<section class="panel"><h2>Публикации по направлениям</h2>'+catalogStudies.map(study=>{
    return '<details><summary>'+escape(study.title)+'</summary>'+catalogSourceLinks(study)+'</details>';
  }).join('')+'</section>';
}

const catalogBridgeRules = [
 ['family-resources','childhood',0,0,'resources',0,1,'В двух разных периодах ты выделяешь возможность получить поддержку',
  'В детской ситуации можно было попросить помощи. В недавней трудной неделе шагу помог конкретный человек. Ответы показывают две описанные опоры.',
  'Какая часть сегодняшней поддержки напоминает полезный отклик из прошлого, а какая появилась позже?'],
 ['stress-conflict','stress',1,0,'conflict',0,2,'Тишина после напряжения и пауза перед прояснением',
  'После прерванного разговора тебе подходит тишина или движение. В переписке перед уточнением ты тоже выбираешь паузу.',
  'Как обозначить паузу так, чтобы было понятно, когда разговор можно продолжить?'],
 ['attachment-jealousy','attachment',0,0,'jealousy',1,0,'В двух ситуациях ты выбираешь договариваться о ясности',
  'При переносе встречи ты выделяешь конкретное время. При догадках о причинах тебе подходит открытый вопрос. Это разные способы сделать ситуацию понятнее.',
  'Как спросить о времени или фактах, не предполагая заранее намерения другого человека?'],
 ['care-boundaries','care',0,1,'boundaries',0,1,'Поддержка через варианты и самостоятельный выбор',
  'Когда предлагают помощь, тебе подходят несколько небольших вариантов. Обсуждая личное решение, ты тоже готов(а) выслушать варианты и выбирать самостоятельно.',
  'Какая фраза поможет попросить варианты, сохранив право отказаться от всех?'],
 ['self-conflict','self',0,0,'conflict',1,2,'После ошибки и спора ты ищешь конкретный следующий шаг',
  'В ответе об ошибке ты хочешь понять, что поправить. После ссоры признаком сдвига для тебя служит понятная договорённость.',
  'Что можно исправить одной посильной договорённостью и когда вы сможете проверить её?'],
 ['love-boundaries','love',1,2,'boundaries',0,0,'Контакт в занятую неделю и право на личное решение',
  'Для сохранения контакта в занятую неделю ты выделяешь уважение личного времени. В вопросе о работе или обучении выбираешь решать дальнейшие шаги самостоятельно.',
  'О чём нужно договариваться вместе, а какие решения каждому удобно оставить себе?'],
 ['echo-unique','echo',0,0,'unique',0,0,'Знакомому можно придать новый смысл, замечая настоящее',
  'В разговоре, напоминающем прошлый спор, тебя ориентирует нынешний тон. В вопросе о знакомом маршруте ты допускаешь собственный ритуал.',
  'Что в нынешнем эпизоде прямо сейчас отличается от прошлого и чего вам хотелось бы добавить?'],
 ['love-resources','love',0,1,'resources',1,2,'В сложный момент может подойти присутствие без спешки',
  'После личного разговора ты выбираешь присутствие и время. Когда привычная опора недоступна, посильным шагом считаешь отдых, если он возможен.',
  'Как попросить побыть рядом, оставив возможность отдохнуть и ответить позже?']
];
const expandedRules=[
 ['thought-conflict','thinking',0,0,'conflict',0,0,'Проверка факта перед прояснением недоразумения',
  'В задаче о молчании ты ищешь сведения о сообщении. В ситуации с фразой в переписке выбираешь короткое уточнение.',
  'Что мы знаем о сообщении и какой один вопрос прояснит остальное?'],
 ['personality-support','personality',5,0,'love',0,0,'Готовность назвать чувство и услышать ответ',
  'В ситуации с вопросом друга ты готов(а) назвать чувство. После личного разговора для тебя полезно, когда человек проверяет, правильно ли услышал.',
  'Как мне коротко пересказать услышанное, чтобы у тебя была возможность уточнить?'],
 ['criticism-present','childhood',2,0,'self',0,1,'Тогда хотелось конкретики, сейчас замечание может задевать оценку себя',
  'В ответе о семейной ситуации ты назвал(а) потребность услышать, что можно исправить. В нынешней ситуации с ошибкой бывает трудно отделить поступок от оценки себя.',
  'Как назвать исправимый шаг, не делая выводов о личности?'],
 ['boundaries-intimacy','boundaries',0,1,'intimacy',1,0,'В двух разных ситуациях важна возможность выбирать без спешки',
  'В личном решении тебе подходит услышать варианты и выбирать самостоятельно. В вопросе о добровольной близости при сомнении подходит пауза.',
  'Как спросить, хочется ли продолжить, оставив возможность спокойно отказать?'],
 ['memory-intimate-history','echo',0,0,'intimate-history',1,0,'Ориентиры настоящего при знакомых ассоциациях',
  'При знакомой фразе ты выделяешь нынешний тон. При знакомом жесте отмечаешь различия между настоящей и прошлой ситуациями.',
  'Какой признак помогает заметить, что происходит сейчас, если прошлое остаётся личным?']
];
catalogBridgeRules.push(...expandedRules);
const privateObservationIds = new Set(catalogBridgeRules.filter(([,a,, ,b])=>catalogById[a]?.private||catalogById[b]?.private).map(rule=>rule[0]));

function catalogBridgeEvidence(answers) {
  return catalogBridgeRules.filter(([,a,i,x,b,j,y])=>answers[a+'-'+i]===x&&answers[b+'-'+j]===y);
}
function catalogBridgeObservations(allowIntimate=false) {
  if(!profile)return [];
  return catalogBridgeEvidence(catalogState().answers).filter(rule=>allowIntimate||!privateObservationIds.has(rule[0])).map(([id,a,i,x,b,j,y,title,observation,step])=>{
    const first=catalogById[a],second=catalogById[b];
    return {id,title,observation,step,context:first.axis+' и '+second.axis,
      needs:first.focus+' '+second.focus,
      resource:'В обеих ситуациях ты указал(а) понятный вариант действия или желаемого отклика.',
      alternative:'Ситуации могут относиться к разным людям или периодам. '+first.alternative,
      researches:['study-'+a,'study-'+b],sources:['catalog-'+first.source,'catalog-'+second.source],
      evidence:[[first,i,x],[second,j,y]].map(([study,index,choice])=>({
        research:'study-'+study.id,id:study.id+'-'+index,prompt:study.scenarios[index][0],answer:study.scenarios[index][2][choice]
      }))};
  });
}
function allResearchObservations(allowIntimate=false) {
  return [...analyzeEvidence(analysisInput()),...catalogBridgeObservations(allowIntimate&&adultUnlocked())];
}
function catalogWorld() {
  if(!profile)return '';
  const done=catalogStudies.filter(study=>!study.private&&catalogEntry(study).completed);
  if(!done.length)return '';
  return '<section class="panel"><h2>Завершённые исследования</h2><ul>'+done.map(study=>
    '<li>'+btn(study.title,'catalog-open:'+study.id,'bare')+' · '+(catalogEntry(study).completed==='deep'?'углублённый':'короткий')+'</li>'
  ).join('')+'</ul></section>';
}
Object.assign(analysisSources,Object.fromEntries(Object.entries(catalogSources).map(([id,entry])=>['catalog-'+id,entry])));

const researchTitles = {...Object.fromEntries(catalogStudies.map(study=>['study-'+study.id,study.title])),all:'Все исследования',interview:'Знакомство с собой',jealousy:jealousyTitle,echo:echoTitle,journal:'Мои эмоциональные ассоциации'};
let selectedResearch = 'interview';
function researchSections(research) {
  if(research==='all') return (profile?Object.keys(researchTitles).filter(id=>(id.startsWith('study-')&&!isIntimateResearch(id))||id==='journal'):['jealousy','echo','journal']).flatMap(id=>
    researchSections(id).map(section=>({...section,title:researchTitles[id]+' / '+section.title, research:id})));
  if(research.startsWith('study-')) {
    const study=catalogById[research.slice(6)];
    return study?catalogSections(study):[];
  }
  if(research === 'echo') return moduleOwnerMatches('echo')?echoSections():[];
  if(research === 'journal') return (moduleOwnerMatches('echo')?echo.journal:[]).map((entry,i)=>({
    title:entry.category + ' · запись ' + (i+1), rows:echoFields.filter(([id])=>entry[id]).map(([id,label])=>[label,entry[id]])
  }));
  if(research === 'jealousy') return moduleOwnerMatches('jealousy') && jealousyFlow.mode === 'solo' ? [...jealousyCards()].map(([group,rows])=>({
    title:jealousyGroups[group], rows, note:jealousyHelp[group].join(' ')
  })) : [];
  if(!profile) return [];
  const records = itinerary(profile.answers).filter(id=>substantive(profile.answers[id]));
  return chapters.flatMap((chapter,section)=>{
    const ids=records.filter(id=>bank[id].section===section);
    if(!ids.length) return [];
    const matching=patterns.filter(pattern=>bank[pattern.ids[0]].section===section&&pattern.test(pattern.ids.map(id=>profile.answers[id])));
    return [{title:chapter.title, rows:ids.map(id=>[bank[id].prompt,answerText(bank[id],profile.answers[id])]),
      note:matching.length ? matching.map(p=>[p.observation,p.explanation,p.trial].join(' ')).join(' ') :
        [lenses[section][1],lenses[section][3],lenses[section][4]].join(' ')}];
  });
}
function renderResearchSections(sections) {
  if(!sections.length) return notice('<p>Чтобы увидеть отчёт, отметь несколько ситуаций в исследовании.</p>');
  return sections.map(({title,rows,note})=>'<details class="panel"><summary><strong>'+escape(title)+'</strong></summary>'+
    (note?'<p>'+escape(note)+'</p>':'')+jealousyRenderRows(rows)+'</details>').join('');
}
function labeledChart(title, description, entries, ceiling=0) {
  const max=Math.max(1,ceiling,...entries.map(([,value])=>value));
  return '<figure class="panel research-chart"><figcaption><strong>'+escape(title)+'</strong><p class="muted small">'+
    escape(description)+'</p></figcaption><ul>'+entries.map(([label,value])=>
      '<li><span>'+escape(label)+' · '+value+'</span><span class="research-track" aria-hidden="true"><i style="width:'+
      (100*value/max)+'%"></i></span></li>').join('')+'</ul></figure>';
}
function researchChart(sections) {
  return labeledChart('Ответы по темам','Количество записей в отчёте. Длина полосы показывает число ответов, а не выраженность психологического признака.',
    sections.map(section=>[section.title,sectionCount(section)]));
}
function researchDetailChart(research, sections) {
  if(research.startsWith('study-')) return catalogChart(catalogById[research.slice(6)]);
  if(research==='echo') {
    const labels=['Приятные','Неприятные','Смешанные'];
    if(!sections.some(section=>section.counts)) return '';
    const rows=sections.filter(section=>section.counts);
    const max=Math.max(1,...rows.flatMap(section=>section.counts));
    const chart=labeledChart('Характер ассоциаций','Число выбранных реакций в основных ситуациях. Уточнения и дневник не учитываются.',
      labels.map((label,i)=>[label,rows.reduce((sum,section)=>sum+section.counts[i],0)]));
    return chart+'<figure class="panel"><figcaption><strong>Карта эмоциональных ассоциаций</strong><p class="muted small">По строкам — темы с отмеченной ассоциацией. Более насыщенная ячейка означает больше отмеченных ситуаций.</p></figcaption>'+
      '<div class="table-scroll"><table class="heatmap"><thead><tr><th scope="col">Тема</th>'+labels.map(label=>'<th scope="col">'+label+'</th>').join('')+
      '</tr></thead><tbody>'+rows.map(section=>'<tr><th scope="row">'+escape(section.title)+'</th>'+
        section.counts.map(count=>'<td style="--heat:'+Math.round(30*count/max)+'%">'+count+'</td>').join('')+'</tr>').join('')+
      '</tbody></table></div></figure>';
  }
  if(research==='jealousy') {
    const counts=new Map();
    for(const answer of jealousyPlan().filter(q=>q.group==='feelings').flatMap(q=>jealousyFlow.answers[q.id]??[])) {
      if(answer>=0) counts.set(answer,(counts.get(answer)??0)+1);
    }
    return counts.size ? labeledChart('Отмеченные чувства','В одном вопросе можно было выбрать несколько чувств. График считает упоминания, а не силу эмоции.',
      [...counts].sort((a,b)=>b[1]-a[1]).map(([id,count])=>[jealousyChoices.feelings[id],count])) : '';
  }
  return '';
}
function insightsView() {
  const sections=researchSections(selectedResearch);
  const study=selectedResearch.startsWith('study-')?catalogById[selectedResearch.slice(6)]:null;
  const result=study?personalScoring(study):null;
  const parts=result?scoreExportParts(result):[];
  const resultFields=parts.length?'<fieldset><legend>Рассчитанный результат</legend>'+parts.map(([key,label])=>
    '<label class="option"><input type="checkbox" name="score-part" value="'+escape(key)+'">'+escape(label)+'</label>').join('')+'</fieldset>':'';
  const singleAnswers=result?'<details><summary>Выбрать отдельные исходные ответы</summary>'+sections.map((section,i)=>
    section.rows.map(([prompt],j)=>'<label class="option"><input type="checkbox" name="score-answer" value="'+i+':'+j+'">'+
      escape(prompt)+'</label>').join('')).join('')+'</details>':'';
  const related=allResearchObservations(isIntimateResearch(selectedResearch)).filter(result=>selectedResearch==='all'||result.researches.includes(selectedResearch));
  const intro=heading('Графики и отчёты','Выбери исследование, открой подробности и собери отчёт из нужных разделов.');
  const selector='<form id="research-select" class="panel"><label class="field">Исследование<select name="research">'+Object.entries(researchTitles).map(([id,title])=>
    '<option value="'+id+'"'+(id===selectedResearch?' selected':'')+'>'+title+'</option>').join('')+
    '</select></label><button class="btn">Открыть отчёт</button></form>';
  if(!sections.length&&!parts.length) return intro+selector+notice('<p>Нет доступных ответов для выбранного исследования.</p>')+
    (['interview','echo','jealousy'].includes(selectedResearch)&&currentRows(selectedResearch).length?btn('Пройти заново','research-repeat:'+selectedResearch,'bare'):'');
  const filter='<label class="field">Поиск по результатам<input id="search-results" type="search" placeholder="Например, поддержка"></label><p class="muted small" id="search-result-count" role="status"></p>';
  const repeat=['interview','echo','jealousy'].includes(selectedResearch)?btn('Пройти заново','research-repeat:'+selectedResearch,'bare'):'';
  const records=(related.length?'<h2>Что можно заметить</h2>'+analysisPanels(related):'')+renderResearchSections(sections);
  return intro+selector+(result?'':filter)+repeat+(selectedResearch==='interview'?radarChart():'')+
    (result?scoringScreen(result)+'<details class="panel"><summary>Исходные ответы и дополнительные наблюдения</summary>'+records+'</details>':
      researchChart(sections)+researchDetailChart(selectedResearch,sections)+records)+
    '<form id="research-export" class="panel"><h2>Собрать отчёт</h2><p>Выбери разделы. Только они попадут в файл или будут отправлены выбранному другу.</p>'+
    resultFields+'<fieldset><legend>Исходные ответы</legend>'+sections.map((section,i)=>'<label class="option"><input type="checkbox" name="section" value="'+i+'">'+escape(section.title)+' · '+section.rows.length+'</label>').join('')+'</fieldset>'+
    singleAnswers+'<label class="option"><input type="checkbox" name="anonymous"> Анонимный обзор: убрать исходные тексты, названия заметок и комментарии</label>'+
    '<label class="field">Своё наблюдение для анонимного отчёта<textarea name="anon-note" maxlength="1600"></textarea></label>'+
    '<label class="option"><input type="checkbox" name="review-anon"> Я проверил(а), что добавленный текст не раскрывает личность</label>'+
    '<label class="field">Формат карточки<select name="card-shape"><option value="square">Квадратная</option><option value="portrait">Вертикальная</option></select></label>'+
    '<div class="actions"><button name="format" value="preview" class="btn">Предпросмотр</button><button name="format" value="svg" class="btn">График SVG</button><button name="format" value="pdf" class="btn primary">Печать / сохранить PDF</button><button name="format" value="chart" class="btn">График PNG</button>'+
    '<button name="format" value="card" class="btn">Карточка PNG</button><button name="format" value="txt" class="btn">Текст</button></div>'+
    onlineShareFields()+'</form>';
}
function researchPrint(title,sections,visuals='',compact=false,method=null) {
  document.getElementById('print-report')?.remove();
  const report=document.createElement('article');
  report.id='print-report';
  const date=method?.date?dateTimeLabel(method.date):new Intl.DateTimeFormat('ru-RU').format(new Date());
  const version=method?' · Методика '+(method.version==='signature-1'?'Signature':'предыдущей версии'):'';
  const sectionList=title==='Моя личная книга'?['Твой портрет','История изменений и связи',...portraitStudies().filter(s=>!s.private&&!catalogEntry(s).updated).map(s=>s.title),'Источники и ограничения']:sections.length?sections.map(section=>section.title):visuals.includes('data-social')?['Общий сравнительный портрет','Общие и индивидуальные диаграммы']:['Индивидуальное заключение','Показатели и диаграммы','Рекомендации','Научные источники'];
  report.innerHTML=('<header class="report-cover"><p class="atlas-kicker">INNER ATLAS · глубже, чем слова</p><h1>'+escape(title)+'</h1><p>'+
      escape(profile?.name??'Личный отчёт')+' · '+escape(date+version)+'</p><img src="./assets/refined-print.svg" alt=""></header>')+
    '<section><h2>Содержание</h2><ol>'+sectionList.map(title=>'<li>'+escape(title)+'</li>').join('')+'</ol></section>'+
    (visuals||(!sections.some(section=>section.score||section.chart)&&sections.length?researchChart(sections):''))+sections.map(section=>'<section><h2>'+escape(section.title)+'</h2>'+scoreSectionView(section)+
      (section.kind==='score-bibliography'?'<ul>'+section.rows.map(([label,doi])=>
        '<li>'+(/^https:\/\/doi\.org\//.test(doi)?link(doi,label):escape(label))+'</li>').join('')+'</ul>':'')+
      (section.note&&section.kind!=='score-metric'?'<p class="score-text">'+escape(section.note)+'</p>':'')+
    (section.rows.length&&!['score-bibliography','score-donut'].includes(section.kind)?jealousyRenderRows(section.rows):section.count!==undefined?'<p>Записей в разделе: '+section.count+'</p>':'')+'</section>').join('')+
    '<section><h2>Источники и ограничения</h2><p>Авторские вопросы предназначены для самоанализа. По ним нельзя установить диагноз, причину реакции или степень совместимости.</p>'+
    '<p>Список публикаций и правила анализа: '+link('https://github.com/Noxamie/deeper-than-words/blob/main/docs/SOURCES.md','Научная библиотека')+'</p></section>';
  document.body.append(report);
  window.addEventListener('afterprint',()=>report.remove(),{once:true});
  window.print();
}
function researchPng(title,sections,isChart,shape) {
  const canvas=document.createElement('canvas');
  const ctx=canvas.getContext('2d');
  if(!ctx){say('В этом браузере недоступна сборка PNG.');return;}
  canvas.width=1000;
  canvas.height=isChart?200+sections.length*72:(shape==='portrait'?1400:1000);
  ctx.fillStyle='#181B22';
  ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle='#E5EAF1';
  ctx.font='34px Georgia';
  ctx.fillText(title,48,80,900);
  ctx.font='22px system-ui';
  ctx.fillStyle='#A5B6CE';
  ctx.fillText(isChart?'Количество включённых записей по темам':'Карточка выбранного раздела',48,120);
  if(isChart){
    const max=Math.max(1,...sections.map(sectionCount));
    sections.forEach((s,i)=>{
      const y=170+i*72;
      ctx.fillStyle='#E5EAF1';
      ctx.fillText(s.title+' · '+sectionCount(s),48,y,900);
      ctx.fillStyle='#363E4B';ctx.fillRect(48,y+12,900,14);
      ctx.fillStyle='#A5B6CE';ctx.fillRect(48,y+12,900*sectionCount(s)/max,14);
    });
  }else{
    ctx.fillStyle='#E5EAF1';
    const section=sections[0];
    ctx.fillText(section.title,48,178,900);
    const snippets=section.rows.slice(0,3).map(row=>row.join(' — '));
    if(section.note) snippets.unshift(section.note);
    const text=snippets.length?snippets.join('  •  '):'Записей в разделе: '+section.count;
    const lines=[];
    let line='';
    for(const word of text.split(/\s+/)){
      if(line&&ctx.measureText(line+' '+word).width>870){lines.push(line);line='';}
      line+=(line?' ':'')+word;
    }
    if(line) lines.push(line);
    const limit=Math.floor((canvas.height-340)/34);
    lines.slice(0,limit).forEach((value,i)=>ctx.fillText(value+(i===limit-1&&lines.length>limit?'…':''),48,230+i*34,900));
    ctx.fillStyle='#A5B6CE';ctx.fillText('глубже, чем слова',48,canvas.height-60,900);
  }
  canvas.toBlob(blob=>{
    if(!blob){say('Не удалось создать PNG.');return;}
    const url=URL.createObjectURL(blob);
    const anchor=document.createElement('a');
    anchor.href=url;anchor.download=isChart?'график.png':'карточка.png';anchor.click();
    setTimeout(()=>URL.revokeObjectURL(url),2000);
  },'image/png');
}
function sectionCount(section) {return section.count??section.rows.length;}
function researchSvg(title,sections) {
  const max=Math.max(1,...sections.map(sectionCount));
  const xml=s=>escape(s).replaceAll('&#39;','&apos;');
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="'+(130+60*sections.length)+'" role="img" aria-labelledby="graph-title">'+
    '<title id="graph-title">'+xml(title)+' — количество записей</title><rect width="100%" height="100%" fill="#181B22"/>'+
    '<g fill="#E5EAF1" font-family="system-ui"><text x="40" y="52" font-size="29">'+xml(title)+'</text>'+
    sections.map((section,i)=>{
      const y=100+60*i;
      return '<text x="40" y="'+y+'" font-size="18">'+xml(section.title)+' · '+sectionCount(section)+'</text>'+
        '<rect x="40" y="'+(y+12)+'" width="'+(900*sectionCount(section)/max)+'" height="12" rx="4" fill="#A5B6CE"/>';
    }).join('')+'</g></svg>';
  const url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));
  const anchor=document.createElement('a');
  anchor.href=url;anchor.download='график.svg';anchor.click();
  setTimeout(()=>URL.revokeObjectURL(url),2000);
}
function reportSelection(fields) {
  const picked=new Set(fields.getAll('section').map(Number));
  const sections=researchSections(selectedResearch).filter((_,i)=>picked.has(i));
  if(!fields.has('anonymous')) return sections;
  const anonymous=sections.map((section,index)=>({title:'Раздел '+(index+1),count:section.rows.length,rows:[]}));
  const checked=fields.has('review-anon');
  const comment=fields.get('anon-note')?.trim();
  if(checked&&comment) anonymous.push({title:'Проверенное наблюдение',note:comment,rows:[]});
  return anonymous;
}
async function researchExport(form,format,privateConfirmed=false) {
  const fields=new FormData(form);
  let sections=reportSelection(fields);
  const title=researchTitles[selectedResearch];
  const sensitive=isIntimateResearch(selectedResearch);
  if(sensitive&&!adultUnlocked()) return;
  if(sensitive&&format==='share'){
    say('Для интимных материалов используй отдельное меню 18+ в разделе «Мои данные» или сохрани локальный файл.');return;
  }
  if(sensitive&&format!=='preview'&&!privateConfirmed){
    const research=selectedResearch;
    explicitIntimateTransfer(()=>{if(selectedResearch===research)return researchExport(form,format,true);},'Выбранное действие');return;
  }
  const study=selectedResearch.startsWith('study-')?catalogById[selectedResearch.slice(6)]:null;
  const result=study?personalScoring(study):null;
  const parts=new Set(fields.getAll('score-part'));
  const original=researchSections(selectedResearch);
  const exact=fields.has('anonymous')?[]:fields.getAll('score-answer').flatMap(key=>{
    if(!/^\d+:\d+$/.test(key))return [];
    const [i,j]=key.split(':').map(Number);
    const row=original[i]?.rows[j];
    return row?[{title:'Выбранный ответ',rows:[row],kind:'answers'}]:[];
  });
  const mode=fields.get('share-mode')??'answers';
  if(result&&!fields.has('anonymous')) {
    if(format==='share'&&mode==='score-full')sections=scoreSections(result);
    else if(format==='share'&&mode==='score-pick')sections=[...scoreSections(result,parts),...exact,...sections.flatMap(section=>
      section.rows.map(row=>({title:'Выбранный ответ',rows:[row],kind:'answers'})))];
    else if(format!=='share')sections=[...scoreSections(result,parts),...exact,...sections];
  }
  if(format==='share'&&(!result||!['score-full','score-pick'].includes(mode))) {
    sections=reportProjection(sections,mode,fields.get('share-comment')?.trim()??'',fields.get('share-observation'));
  }
  if(!sections.length&&!(result&&format==='card'&&!fields.has('anonymous'))){say('Выбери разделы с подходящими материалами.');return;}
  if(format==='pdf') researchPrint(title,sections);
  if(format==='preview') {
    openModal('Предпросмотр выбранных разделов',sharedSectionsView(sections)+
      '<div class="actions">'+btn('Закрыть','close','bare')+'</div>',async()=>{dialog.close();});
  }
  if(result&&['svg','chart','card'].includes(format)&&!fields.has('anonymous')) {
    const visuals=format==='card'?scoreSections(result,new Set(['headline'])):sections;
    if(await downloadScoreImage(title,visuals,format,fields.get('card-shape')))return;
  }
  if(format==='svg') {
    if(sections.length>50){say('Для одного графика выбери не более 50 разделов.');return;}
    researchSvg(title,sections);
  }
  if(format==='chart' || format==='card'){
    if(format==='card'&&sections.length!==1){say('Для карточки выбери один раздел.');return;}
    if(sections.length>50){say('Для одного графика выбери не более 50 разделов.');return;}
    researchPng(title,sections,format==='chart',fields.get('card-shape'));
  }
  if(format==='txt') download('выбранные-результаты.txt',[title,...sections.flatMap(s=>['\n'+s.title,s.note||'',...(s.count===undefined?[]:['Записей: '+s.count]),...s.rows.map(r=>r.join(' — '))])].join('\n'));
  if(format==='share') {
    if(fields.has('anonymous')){say('Анонимный обзор можно сохранить на устройстве. Для передачи выбери обычные разделы.');return;}
    await onlinePublish(fields.get('recipient'),title,sections,sensitive);
  }
}
let automaticSync = null;
let syncStatus = 'Автосохранение выключено.';
let syncTimer;
let savedCloudAt=null;
let resumeCloudStudy=null;
function queueCloudSave(){
  if(!automaticSync)return;
  clearTimeout(syncTimer);
  const sync=automaticSync;
  syncTimer=setTimeout(()=>automaticSyncTick(sync),450);
}
window.addEventListener('online',()=>{refreshSaveBadge();queueCloudSave();});
window.addEventListener('offline',refreshSaveBadge);
document.addEventListener('visibilitychange',()=>{
  if(document.hidden&&draftTimer)persist();
  if(document.hidden&&automaticSync)automaticSyncTick(automaticSync);
  else queueCloudSave();
});
function setSyncStatus(text) {
  syncStatus=text;
  refreshSaveBadge();
  document.querySelectorAll('#sync-status,#home-sync-status').forEach(status=>{status.textContent=text;});
}
function stopAutomaticSync(text='Автосохранение выключено.') {
  clearTimeout(syncTimer);
  if(automaticSync) clearInterval(automaticSync.timer);
  automaticSync=null;cloudWritePending=false;
  setSyncStatus(text);
}
function syncScope() {return profile?.id??null;}
function canonicalSnapshot(snapshot) {
  function ordered(data) {
    if(Array.isArray(data)) return data.map(ordered);
    if(data&&typeof data==='object') return Object.fromEntries(Object.keys(data).sort().map(key=>[key,ordered(data[key])]));
    return data;
  }
  return JSON.stringify(ordered({...snapshot,echo:{...snapshot.echo,phase:'intro'}}));
}
function serializedSnapshot() {
  const snapshot=onlineSnapshot();
  return canonicalSnapshot(snapshot);
}
async function automaticSyncTick(sync) {
  if(sync!==automaticSync||sync.busy||online.saveBusy||dialog.open||!online.session) return;
  if(sync.owner!==syncScope()){stopAutomaticSync('Профиль сменился. Включи автосохранение снова для нужного профиля.');return;}
  sync.busy=true;
  try {
    const local=serializedSnapshot();
    if(local!==sync.saved&&local!==sync.recovered){
      const backup=await seal({actor:sync.actor,version:online.version,data:JSON.parse(local)},sync.password,'pending-sync',sync.key);
      if(sync!==automaticSync)return;
      putDisk('deeper-pending-'+sync.actor,backup);
      sync.recovered=local;
    }
    if(!navigator.onLine){cloudSaveError=false;setSyncStatus('Нет сети. Изменения зашифрованы на этом устройстве.');return;}
    const remote=(await cloudRequest('/rest/v1/research_snapshots?select=version,saved_at,data'))[0];
    if(sync!==automaticSync) return;
    if((remote?.version??null)!==online.version) {
      if(local!==sync.saved||!remote) {
        cloudSaveError=true;
        stopAutomaticSync('На другом устройстве есть новая версия. Твой черновик сохранён на этом устройстве. Открой копию, чтобы выбрать версию.');
        return;
      }
      if(route!=='account'||document.activeElement?.matches('input,textarea,select')) {
        setSyncStatus('Есть новая копия с другого устройства. Открой «Аккаунт и друзья», чтобы принять её.');
        return;
      }
      const restored=await unseal(JSON.stringify(remote.data),sync.password,'sync');
      if(sync!==automaticSync||route!=='account'||serializedSnapshot()!==local||dialog.open) return;
      if(hasLegacyCloudArchive(restored)){cloudSaveError=true;stopAutomaticSync(legacyCloudArchiveMessage);return;}
      onlineRestore(restored);
      online.version=remote.version;
      savedCloudAt=remote.saved_at??null;
      sync.owner=syncScope();
      sync.saved=serializedSnapshot();
      setSyncStatus('Восстановлена свежая копия с другого устройства.');
      return;
    }
    if(local===sync.saved) return;
    if(sync.saved===null&&remote){
      const opened=await unseal(JSON.stringify(remote.data),sync.password,'sync');
      if(hasLegacyCloudArchive(opened)){cloudSaveError=true;stopAutomaticSync(legacyCloudArchiveMessage);return;}
      if(canonicalSnapshot(opened)===local){
        if(sync!==automaticSync)return;
        sync.saved=local;savedCloudAt=remote.saved_at;cloudSaveError=false;
        putDisk('deeper-pending-'+sync.actor,null);
        setSyncStatus('Сохранено в облаке · '+dateTimeLabel(savedCloudAt));
        return;
      }
    }
    cloudWritePending=true;cloudSaveError=false;
    setSyncStatus('Шифруем и сохраняем обновления…');
    const encrypted=JSON.parse(await seal(JSON.parse(local),sync.password,'sync',sync.key));
    if(sync!==automaticSync||sync.owner!==syncScope()||dialog.open) return;
    const version=await cloudRpc('save_snapshot',{p_version:online.version??0,p_data:encrypted});
    if(sync!==automaticSync) return;
    if(!Number.isInteger(version)||version<1)throw new Error('Сервер не подтвердил версию.');
    online.version=version;
    sync.saved=local;cloudWritePending=false;cloudSaveError=false;
    savedCloudAt=new Date().toISOString();
    accountCopy={version,saved_at:savedCloudAt};
    putDisk('deeper-pending-'+sync.actor,null);
    setSyncStatus('Сохранено в облаке · '+dateTimeLabel(savedCloudAt));
    if(deviceCloudEnabled&&diskEnabled)persist();
    if(serializedSnapshot()!==local)queueCloudSave();
  } catch(error) {
    if(sync!==automaticSync) return;
    cloudSaveError=true;cloudWritePending=false;
    if(error.message.includes('На другом устройстве')) {
      stopAutomaticSync('На другом устройстве есть изменения. Выбери, с какими ответами продолжить.');
    } else {
      setSyncStatus('Облако не подтвердило запись. Проверь локальное сохранение или повтори попытку.');
    }
  } finally {sync.busy=false;if(sync===automaticSync){cloudWritePending=false;refreshSaveBadge();}}
}
function enableCloudAutosave(password,saved,cleanRestore=false){
  stopAutomaticSync();
  const salt=crypto.getRandomValues(new Uint8Array(16));
  const sync={password,owner:syncScope(),actor:online.member.user_id,saved,busy:false,timer:null,key:{salt,key:keyFor(password,salt)}};
  sync.timer=setInterval(()=>automaticSyncTick(sync),10000);
  automaticSync=sync;
  if(cleanRestore)sync.saved=serializedSnapshot();
  setSyncStatus(savedCloudAt?'Сохранено в облаке · '+dateTimeLabel(savedCloudAt):'Автосохранение включено.');
  queueCloudSave();
}
function startAutomaticSync() {
  if(!online.session||!online.config?.researchEnabled||safetyBlock) return;
  if(!profile){say('Сначала разблокируй личную копию.');return;}
  openModal('Включить автосохранение', '<p>Изменения будут шифроваться на этом устройстве и отправляться в твой аккаунт, пока эта вкладка открыта и видна. '+
    'Пароль хранится только до закрытия вкладки или выхода. При конфликте изменения остаются здесь.</p>'+
    passwordField('Личный пароль',12,'off')+
    '<label class="option"><input type="checkbox" required> Разрешаю автоматически хранить зашифрованные ответы</label>'+modalActions('Включить'),async fields=>{
    const password=fields.get('password');
    const remote=(await cloudRequest('/rest/v1/research_snapshots?select=version,data'))[0];
    if(remote&&online.version!==remote.version) throw new Error('Сначала открой текущую облачную копию.');
    const opened=remote?await unseal(JSON.stringify(remote.data),password,'sync'):null;
    if(hasLegacyCloudArchive(opened))throw new Error(legacyCloudArchiveMessage);
    enableCloudAutosave(password,opened?canonicalSnapshot(opened):null);
    dialog.close();
    go('account');
  });
}
async function showSnapshotHistory() {
  if(!online.session||!online.config?.researchEnabled) return;
  const rows=await cloudRequest('/rest/v1/research_snapshot_history?select=version,saved_at&order=version.desc&limit=10');
  if(!rows.length){say('Предыдущих версий пока нет.');return;}
  openModal('Предыдущие версии', '<p>Ты откроешь выбранную версию в этой вкладке. Если нужно сохранить текущие ответы, сначала сделай резервную копию.</p>'+
    '<label class="field">Версия<select name="version">'+rows.map(row=>'<option value="'+Number(row.version)+'">'+
      escape(new Date(row.saved_at).toLocaleString('ru-RU'))+' · версия '+Number(row.version)+'</option>').join('')+'</select></label>'+
    passwordField('Пароль выбранной копии',1,'off')+
    '<label class="option"><input type="checkbox" required> Заменить открытые ответы этой версией</label>'+modalActions('Открыть'),async fields=>{
    stopAutomaticSync();
    const version=Number(fields.get('version'));
    if(!rows.some(row=>row.version===version)) throw new Error('Выбери версию из списка.');
    const saved=(await cloudRequest('/rest/v1/research_snapshot_history?select=data&version=eq.'+version))[0];
    if(!saved) throw new Error('Этой версии больше нет.');
    onlineRestore(await unseal(JSON.stringify(saved.data),fields.get('password'),'sync'));
    dialog.close();go('account');say('Версия открыта локально. Текущая облачная копия не изменена.');
  });
}

const roundDrafts = new Map();
const onlineTopics = {
  support:'Какая поддержка подошла бы тебе на этой неделе?',
  space:'Как другому человеку понять, что тебе нужно время для себя?',
  romantic:'Какую традицию вам хотелось бы создать только для ваших отношений?',
  friends:'Что помогает тебе чувствовать, что дружба сохраняется, даже когда вы заняты?',
  family:'Как тебе хотелось бы договариваться о помощи в семье?'
};
function onlineRoundsView(onlyFriend=null) {
  if(safetyBlock||online.config?.restrictedResearch) return '';
  const friends=online.friends.filter(friend=>friend.accepted&&(!onlyFriend||friend.friend_id===onlyFriend));
  return '<section class="panel"><h2>Вопросы для двоих онлайн</h2><p>Каждый отвечает со своего устройства. Ответ второго человека виден только после разрешения с обеих сторон. '+
    'Закрытый черновик остаётся в этой вкладке. Можно отложить вопрос или пропустить его.</p>'+
    (friends.length?'<form id="cloud-round"><label class="field">Кого пригласить<select name="friend">'+friends.map(friend=>
      '<option value="'+escape(friend.friend_id)+'">'+escape(friend.display_name)+'</option>').join('')+
      '</select></label><label class="field">Вопрос<select name="topic">'+Object.entries(onlineTopics).map(([id,title])=>
        '<option value="'+id+'">'+escape(title)+'</option>').join('')+'</select></label><button class="btn primary">Пригласить</button></form>':'')+
    (online.rounds||[]).map(round=>{
      const friend=friends.find(item=>item.friend_id===round.friend_id);
      if(!friend||!Object.hasOwn(onlineTopics,round.topic)) return '';
      return '<details class="panel"><summary>'+escape(friend.display_name)+' · '+escape(onlineTopics[round.topic])+'</summary>'+
        (round.accepted?'<form class="cloud-round-answer" data-round="'+escape(round.id)+'">'+
          '<label class="field">Твой ответ<textarea name="answer" maxlength="2000">'+escape(roundDrafts.get(round.id)??round.my_answer??'')+'</textarea></label>'+
          (round.my_choice==='share'?'<p>Ты разрешил(а) показать ответ. Чтобы отозвать разрешение, сохрани его закрытым.</p>':'')+
          '<div class="actions"><button name="choice" value="private" class="btn">Сохранить закрытым</button>'+
          '<button name="choice" value="share" class="btn primary">Разрешить показать</button>'+
          '<button name="choice" value="defer" class="btn bare">Отложить</button><button name="choice" value="skip" class="btn bare">Пропустить</button></div></form>'+
          (round.shared_answer!==null?'<h3>Ответ друга</h3><blockquote>'+escape(round.shared_answer)+'</blockquote>'+
            '<p>По желанию обсудите, в чём ваши предпочтения похожи и какие условия важно уточнить.</p>':'') :
          (round.incoming?btn('Принять приглашение','cloud-round-accept:'+round.id):'<p>Приглашение отправлено.</p>'))+
        btn('Закрыть совместный вопрос','cloud-round-close:'+round.id,'bare')+'</details>';
    }).join('')+btn('Обновить вопросы','cloud-refresh','bare')+'</section>';
}
async function onlineRoundSubmit(form,event) {
  if(safetyBlock||!online.config?.researchEnabled) return;
  const data=new FormData(form);
  if(form.id==='cloud-round') {
    await cloudRpc('open_shared_round',{p_friend:data.get('friend'),p_topic:data.get('topic')});
  } else {
    const choice=event.submitter?.value??'private';
    const answer=data.get('answer').trim();
    if(choice==='share') {
      if(!answer){say('Добавь ответ или выбери пропуск.');return;}
      openModal('Разрешить раскрытие ответа?', '<p>Друг сможет прочитать этот ответ после своего согласия. Можно отозвать доступ, сохранив ответ закрытым.</p>'+modalActions('Разрешить'),async()=>{
        await cloudRpc('save_shared_round_answer',{p_round:form.dataset.round,p_choice:choice,p_answer:answer});
        roundDrafts.delete(form.dataset.round);
        await onlineRefresh();dialog.close();go('account');
      });
      return;
    }
    await cloudRpc('save_shared_round_answer',{p_round:form.dataset.round,p_choice:choice,p_answer:''});
    if(choice==='private') roundDrafts.set(form.dataset.round,answer);
    else roundDrafts.delete(form.dataset.round);
  }
  await onlineRefresh();go('account');
}

let pendingMfa = null;
const dateTimeLabel = value => Number.isFinite(Date.parse(value)) ? new Date(value).toLocaleString('ru-RU') : 'Время недоступно';
function verifiedFactors(user) {
  return (user?.factors??[]).filter(factor=>factor.status==='verified'&&factor.factor_type==='totp');
}
async function accountFactors(token) {
  return verifiedFactors(await cloudRequest('/auth/v1/user',{token}));
}
async function verifyTotp(factor,code,token) {
  const section='/auth/v1/factors/'+encodeURIComponent(factor);
  const challenge=await cloudRequest(section+'/challenge',{method:'POST',body:{},token});
  return cloudRequest(section+'/verify',{method:'POST',body:{challenge_id:challenge.id,code},token});
}
function totpField() {
  return '<label class="field">Шестизначный код<input name="code" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" maxlength="6" required></label>';
}
async function onlineFinishLogin(session,{restoring=false,remember=true}={}) {
  // Save the guest's pending encrypted write before changing the storage namespace.
  if(profile&&!accountIdentity()){
    await saveQueue;
    guestInMemory=structuredClone(onlineSnapshot(true));
  }
  clearAccountScreen();
  online.session=session;online.version=null;savedCloudAt=null;pendingMfa=null;
  try {
    await onlineRefresh();
    await discoverSessionSecurity();
    if(!online.member){
      await cloudRpc('save_member',{p_name:'Участник'});
      await onlineRefresh();
    }
    const owner=accountIdentity();
    if(!owner)throw new Error('Профиль аккаунта недоступен.');
    if(online.config.researchEnabled){
      try {
        const [copy]=await cloudRequest('/rest/v1/research_snapshots?select=version,saved_at&limit=1');
        accountCopy=copy??null;
      } catch {
        accountCopy=undefined;
      }
    }else accountCopy=null;
    if(!encryptedAccountLocal()&&!pendingAccountDraft()&&accountCopy===null)
      openAccountRecord(freshAccount());
    if(!restoring&&remember)online.session=await rememberAccountSession(session);
    accountSessionRemembered=sameAccountSession(storedAccountSession(),online.session);
    if(!restoring||route!=='library')go('home');
  } catch(error) {
    clearAccountScreen();
    throw error;
  }
}
async function onlineSignInMfa(form) {
  const pending=pendingMfa;
  if(!pending) return;
  const data=new FormData(form);
  const factor=data.get('factor');
  if(!pending.factors.some(item=>item.id===factor))throw new Error('Выбери свой способ подтверждения.');
  const result=await verifyTotp(factor,data.get('code'),pending.session.access_token);
  await onlineFinishLogin({...pending.session,...result},{remember:pending.remember});
  if(pending.erase)confirmGoogleErasure();
}
function mfaLoginView(){
  return '<form id="cloud-mfa-login" class="panel narrow"><h2>Подтверждение входа</h2><p>Открой приложение аутентификации и введи код.</p>'+
    '<label class="field">Аутентификатор<select name="factor">'+pendingMfa.factors.map((factor,i)=>
      '<option value="'+escape(factor.id)+'">'+escape(factor.friendly_name??'Аутентификатор '+(i+1))+'</option>').join('')+'</select></label>'+
    totpField()+'<div class="actions"><button type="submit" class="btn primary">Подтвердить вход</button>'+
    btn('Вернуться к входу','cloud-mfa-cancel','bare')+'</div></form>';
}
function sessionDevice(agent) {
  const device=/iPad|iPhone/.test(agent)?'iPhone или iPad':/Android/.test(agent)?'Android':/Windows/.test(agent)?'Windows':/Macintosh/.test(agent)?'macOS':/Linux/.test(agent)?'Linux':'Устройство';
  const browser=/Edg\//.test(agent)?'Edge':/Firefox\//.test(agent)?'Firefox':/Chrom(e|ium)\//.test(agent)?'Chromium':/Safari\//.test(agent)?'Safari':'браузер';
  return device+' · '+browser;
}
async function refreshSessionSecurity() {
  const [sessions,factors]=await Promise.all([cloudRpc('list_my_app_sessions'),accountFactors()]);
  online.security={sessions,factors};
}
async function discoverSessionSecurity() {
  try{await refreshSessionSecurity();}
  catch(error) {
    online.security=null;
    if(error.status!==404) throw error;
  }
}
function sessionControls() {
  const security=online.security;
  if(!security) return '<p class="muted">Управление устройствами и настройка двухфакторного входа станут доступны после установки миграции 006.</p>';
  const list=security.sessions;
  return '<h3>Двухфакторный вход</h3>'+
    (security.factors.length?'<p>Подтверждение через приложение включено.</p><ul>'+security.factors.map((factor,i)=>
      '<li>'+escape(factor.friendly_name??'Аутентификатор '+(i+1))+' '+btn('Удалить аутентификатор','cloud-mfa-remove:'+factor.id,'bare')+'</li>').join('')+'</ul>':
      btn('Подключить аутентификатор','cloud-mfa-enroll','primary'))+
    '<h3>Устройства и сеансы</h3><p>'+(accountSessionRemembered?'Этот браузер запоминает вход, пока сеанс действует.':'Вход открыт в этой вкладке.')+
    ' Личный пароль для ответов хранится только до блокировки или закрытия страницы.</p>'+
    btn('Забыть вход на этом устройстве','cloud-logout','bare')+'<ul>'+list.map(session=>'<li><strong>'+escape(sessionDevice(session.user_agent??''))+'</strong>'+
      (session.is_current?' · текущий':'')+'<p class="muted small">Создан: '+escape(dateTimeLabel(session.created_at))+
      ' · активность: '+escape(dateTimeLabel(session.last_seen_at))+'</p>'+
      (session.is_current?'':btn('Завершить сеанс','cloud-session-revoke:'+session.session_id,'bare'))+'</li>').join('')+
    '</ul>'+btn('Обновить список сеансов','cloud-session-refresh','bare');
}
async function setupTotp(){
  if(!online.security||!online.session)return;
  const token=online.session.access_token;
  const previous=await cloudRequest('/auth/v1/user',{token});
  for(const factor of previous.factors??[]) {
    if(factor.status==='unverified'&&factor.factor_type==='totp'&&factor.friendly_name==='глубже, чем слова'){
      await cloudRequest('/auth/v1/factors/'+encodeURIComponent(factor.id),{method:'DELETE',token});
    }
  }
  const enrolled=await cloudRequest('/auth/v1/factors',{method:'POST',body:{factor_type:'totp',friendly_name:'глубже, чем слова'},token});
  openModal('Подключить аутентификатор','<p>Добавь новый аккаунт с ключом ниже в приложение для одноразовых кодов. Затем введи первый код.</p>'+
    '<p><code class="word select-all">'+escape(enrolled.totp.secret)+'</code></p>'+totpField()+modalActions('Подтвердить'),async fields=>{
    const verified=await verifyTotp(enrolled.id,fields.get('code'),token);
    const updated={...online.session,...verified};
    online.session=storedAccountSession()?await rememberAccountSession(updated):updated;
    await refreshSessionSecurity();dialog.close();say('Двухфакторный вход включён.');go('account');
  });
}
function syncSessionControls() {
  const section=document.querySelector('#session-controls');
  if(section)section.innerHTML=sessionControls();
}
function securityAction(action,value){
  if(action==='cloud-mfa-cancel'){pendingMfa=null;go('account');return true;}
  if(!online.session)return false;
  if(action==='cloud-mfa-enroll'){
    setupTotp().catch(error=>say(error.message));return true;
  }
  if(action==='cloud-session-refresh'){
    refreshSessionSecurity().then(syncSessionControls).catch(error=>say(error.message));return true;
  }
  if(action==='cloud-session-revoke'){
    if(!online.security?.sessions.some(session=>session.session_id===value&&!session.is_current))return true;
    openModal('Завершить сеанс?','<p>Это устройство потеряет доступ к данным приложения. Текущий сеанс останется активным.</p>'+
      modalActions('Завершить'),async()=>{
      await cloudRpc('revoke_my_app_session',{p_session:value});
      await refreshSessionSecurity();dialog.close();syncSessionControls();
    });
    return true;
  }
  if(action==='cloud-mfa-remove'){
    if(!online.security?.factors.some(factor=>factor.id===value)) return true;
    openModal('Удалить аутентификатор?','<p>Подтверди действие кодом. Другие сеансы будут завершены.</p>'+totpField()+modalActions('Удалить'),async fields=>{
      const verified=await verifyTotp(value,fields.get('code'),online.session.access_token);
      const updated={...online.session,...verified};
      online.session=storedAccountSession()?await rememberAccountSession(updated):updated;
      await cloudRequest('/auth/v1/logout?scope=others',{method:'POST'});
      await cloudRequest('/auth/v1/factors/'+encodeURIComponent(value),{method:'DELETE'});
      await refreshSessionSecurity();dialog.close();go('account');
    });
    return true;
  }
  return false;
}

let agreementFriend=null;
function agreementPortalAvailable(){
  return Boolean(online.config?.researchEnabled&&!online.config.restrictedResearch&&online.security&&!safetyBlock);
}
function agreementFriendId(row) {
  return row.lower_id===online.member?.user_id?row.upper_id:row.lower_id;
}
async function refreshAgreements(){
  online.agreements=await cloudRequest('/rest/v1/friend_agreements?select=id,lower_id,upper_id,proposed_by,wording,state,revision,updated_at&order=updated_at.desc');
}
async function openAgreements(friend){
  if(!agreementPortalAvailable()||!online.friends.some(entry=>entry.accepted&&entry.friend_id===friend))return;
  agreementFriend=friend;
  await refreshAgreements();go('agreements');
}
function agreementsView(){
  const friend=online.friends.find(entry=>entry.accepted&&entry.friend_id===agreementFriend);
  const intro=heading('Совместные договорённости','Предложи формулировку, которую другая сторона сможет принять или изменить.');
  if(!friend||!agreementPortalAvailable())return intro+btn('Аккаунт и друзья','go:account','bare');
  const rows=(online.agreements??[]).filter(item=>agreementFriendId(item)===friend.friend_id);
  const field=(wording='')=>'<label class="field">Текст договора<textarea name="wording" required maxlength="2000">'+escape(wording)+'</textarea></label>';
  return intro+'<p><strong>'+escape(friend.display_name)+'</strong></p><div class="actions">'+btn('К списку друзей','go:account','bare')+
    btn('Обновить','agreement-refresh','bare')+'</div><form id="cloud-agreement" class="panel"><h2>Новое предложение</h2>'+field()+
    '<button class="btn primary">Проверить предложение</button></form>'+
    rows.map(item=>'<section class="panel"><h3>'+
      (item.state==='accepted'?'Принято обоими':item.proposed_by===online.member.user_id?'Ожидает ответа друга':'Предложено другом')+'</h3>'+
      '<blockquote class="word">'+escape(item.wording)+'</blockquote>'+
      '<p class="muted small">Версия '+item.revision+' · '+escape(dateTimeLabel(item.updated_at))+'</p>'+
      '<div class="actions">'+(item.state==='proposed'&&item.proposed_by!==online.member.user_id?btn('Принять эту версию','agreement-accept:'+item.id,'primary'):'')+
      btn('Отозвать договорённость','agreement-withdraw:'+item.id,'bare')+'</div>'+
      '<details><summary>Предложить новую редакцию</summary><form class="cloud-agreement-edit" data-agreement="'+escape(item.id)+'">'+field(item.wording)+
      '<button class="btn">Проверить редакцию</button></form></details></section>').join('');
}
function proposeAgreement(form){
  if(!agreementPortalAvailable())return;
  const wording=new FormData(form).get('wording').trim();
  if(!wording){say('Добавь текст предложения.');return;}
  const friend=online.friends.find(entry=>entry.accepted&&entry.friend_id===agreementFriend);
  if(!friend)return;
  const item=form.dataset.agreement?online.agreements.find(row=>row.id===form.dataset.agreement&&agreementFriendId(row)===friend.friend_id):null;
  if(form.dataset.agreement&&!item)return;
  openModal('Подтвердить отправку', '<p>Предложение увидит '+escape(friend.display_name)+
    '. Для согласия другу нужно принять эту версию. Новая редакция снимает прежнее согласие.</p><blockquote class="word">'+escape(wording)+'</blockquote>'+
    modalActions('Отправить предложение'),async()=>{
    await cloudRpc('propose_agreement',{p_friend:friend.friend_id,p_wording:wording,p_agreement:item?.id??null,p_revision:item?.revision??null});
    await refreshAgreements();dialog.close();go('agreements');
  });
}
function decideAgreement(action,value){
  if(!agreementPortalAvailable())return;
  const row=online.agreements.find(item=>item.id===value&&agreementFriendId(item)===agreementFriend);
  if(!row)return;
  const accept=action==='agreement-accept';
  openModal(accept?'Принять эту версию?':'Отозвать договорённость?',accept?'<blockquote class="word">'+escape(row.wording)+'</blockquote>'+
    modalActions('Принять'):'<p>Текст исчезнет у обоих участников приложения.</p>'+modalActions('Отозвать'),async()=>{
    await cloudRpc('decide_agreement',{p_agreement:row.id,p_revision:row.revision,p_accept:accept});
    await refreshAgreements();dialog.close();go('agreements');
  });
}

const online = {rounds:[],security:null,agreements:[],config:null, checked:false, session:null, member:null, friends:[], reports:[], version:null, saveBusy:false};
function isPublicCloudKey(key) {
  if(typeof key!=='string') return false;
  if(/^sb_publishable_[A-Za-z0-9_-]+$/.test(key)) return true;
  try {
    const payload=key.split('.')[1].replace(/-/g,'+').replace(/_/g,'/');
    return JSON.parse(atob(payload)).role==='anon';
  } catch {return false;}
}
async function configureOnline() {
  if(online.checked) return;
  online.checked=true;
  try {
    const response=await fetch('./cloud-config.json',{cache:'no-store'});
    if(!response.ok) return;
    const config=await response.json();
    if(/^https:\/\/[a-z\d]+\.supabase\.co$/.test(config.url) &&
      isPublicCloudKey(config.key)) online.config=config.restrictedResearch===true?
        {...config,researchEnabled:false}:config;
  } catch { /* Local HTML can run without cloud configuration. */ }
}
async function cloudRequest(path,{method='GET',body,token}={}) {
  if(!online.config) throw new Error('Облачный проект не подключён.');
  const headers={apikey:online.config.key};
  if(token===undefined)token=await accountRequestToken();
  if(token) headers.Authorization='Bearer '+token;
  if(body!==undefined) headers['Content-Type']='application/json';
  const reply=await fetch(online.config.url+path,{method,headers,cache:'no-store',body:body===undefined?undefined:JSON.stringify(body)});
  const text=await reply.text();
  let payload;
  if(text) {try{payload=JSON.parse(text);}catch{payload=null;}}
  if(!reply.ok) {
    if(reply.status===403&&payload?.message==='RECENT_PASSWORD_REQUIRED') throw new Error('Для удаления требуется свежий вход с паролем.');
    if(reply.status===409 && payload?.message==='SYNC_CONFLICT') throw new Error('На другом устройстве появилась новая копия. Скачай её перед новой записью.');
    if(reply.status===401||reply.status===403&&payload?.message==='APP_SESSION_REQUIRED'){
      const expired=new Error(reply.status===401?'Сеанс больше не действует. Войди снова.':'Этот сеанс завершён или требует второго фактора. Войди снова.');
      expired.status=reply.status;
      expired.code=payload?.message;
      if(!accountSessionChecking&&token&&token===online.session?.access_token){
        forgetAccountSession();
        endAccountView();
      }
      throw expired;
    }
    if(payload?.message==='INVALID_FRIEND_CODE') throw new Error('Проверь код. Собственный код использовать нельзя.');
    if(reply.status===409&&payload?.message==='AGREEMENT_CHANGED') throw new Error('Версия изменилась или действие недоступно. Обнови договорённости.');
    const error=new Error('Операция не выполнена (HTTP '+reply.status+'). Проверь подключение и настройки проекта.');
    error.status=reply.status;
    throw error;
  }
  return payload;
}
function accountNavigationReset(){
  partnerClearRead();
  clearInterval(closeLoadingTimer);
  Object.assign(closeNetwork,{friend:null,study:null,tab:'result',feed:[],packets:[],loading:false,error:'',sequence:closeNetwork.sequence+1});
  catalogPendingCombined=false;catalogReview=false;
}
function clearAccountPlaintext(){
  stopAutomaticSync();
  adultScopes.clear();portraitScopes.clear();reportFavorites.clear();savedRuns.clear();questionBookmarks.clear();
  for(const module of ['echo','jealousy']){previousModules[module].clear();moduleOwner[module]=undefined;}
  echo={phase:'intro',index:0,answers:{},journal:[]};jealousyReset();
  shared=[null,null];sharedLocal=[false,false];resetTalk();
}
function cloudRpc(name, body={}) {
  return cloudRequest('/rest/v1/rpc/'+name,{method:'POST',body});
}
const researchAccessMessages={
  expired:'Срок доступа к облаку закончился. Локальные исследования доступны.',
  denied:'Для этого аккаунта нет действующего облачного разрешения. Локальные исследования доступны.',
  network:'Не удалось проверить доступ к облаку. Проверь соединение и обнови список. Локальные исследования доступны.'
};
async function refreshResearchAccess(){
  const session=online.session;
  const config=online.config;
  if(!session||!config?.restrictedResearch)return config?.researchEnabled===true;
  let state,extendedOrdinary=false,socialProjection=false;
  try {
    try{
      const answer=await cloudRpc('research_access_status');
      state=answer?.state;
      extendedOrdinary=answer?.extendedOrdinary===true;
      socialProjection=answer?.socialProjection===true;
    }
    catch(error){
      if(error.status!==404)throw error;
      let allowed;
      try{allowed=await cloudRpc('research_available');}
      catch(legacy){if(legacy.status!==404)throw legacy;allowed=await cloudRpc('research_pilot_ready');}
      state=allowed===true?'allowed':'denied';
    }
    if(!['allowed','expired','denied'].includes(state))state='network';
  }catch(error){
    if(!sameAccountSession(online.session,session))return false;
    state=error.status===403?'denied':'network';
  }
  if(config!==online.config||!sameAccountSession(online.session,session))return false;
  config.researchAccess=state;
  config.socialProjection=state==='allowed'&&socialProjection;
  config.extendedOrdinary=state==='allowed'&&extendedOrdinary;
  config.researchEnabled=state==='allowed';
  return config.researchEnabled;
}
function researchAccessMessage(){
  return researchAccessMessages[online.config?.researchAccess]??'Облачное хранение исследований отключено. Аккаунт и дружба не передают ответы.';
}
async function onlineRefresh() {
  const session=online.session;
  await refreshResearchAccess();
  if(!sameAccountSession(online.session,session))return;
  const [members,friends,reports,rounds]=await Promise.all([
    cloudRequest('/rest/v1/member_profiles?select=user_id,display_name,friend_code'),
    cloudRpc('list_friends'),
    online.config.researchEnabled ? cloudRequest('/rest/v1/research_shares?select=id,owner_id,recipient_id,title,created_at,data&order=created_at.desc') : [],
    online.config.researchEnabled ? cloudRpc('list_shared_rounds') : []
  ]);
  if(!sameAccountSession(online.session,session))return;
  online.member=members.find(member=>member.user_id===session?.user?.id)??null;
  online.friends=friends;
  online.reports=reports;online.rounds=rounds;
}
function onlineShareFields() {
  const eligible=online.friends.filter(friend=>friend.accepted);
  if(!online.session || !online.config?.researchEnabled || online.config.restrictedResearch || safetyBlock || !eligible.length) return '';
  return '<label class="field">Получатель<select name="recipient"><option value="">Выбери друга</option>'+eligible.map(friend=>
    '<option value="'+escape(friend.friend_id)+'">'+escape(friend.display_name)+'</option>').join('')+
    '</select></label><label class="field">Материалы<select name="share-mode"><option value="answers">Выбранные ответы и пояснения</option>'+
    '<option value="summary">Только краткий вывод по выбранной теме</option><option value="chart">Только график</option>'+
    '<option value="done">Только факт прохождения</option><option value="observation">Только одно наблюдение</option><option value="comment">Только мой комментарий</option>'+
    (selectedResearch.startsWith('study-')?'<option value="score-pick">Выбранные показатели, диаграммы и ответы</option><option value="score-full">Полный рассчитанный отчёт</option>':'')+'</select></label>'+
    '<label class="field">Какое наблюдение, если выбран этот формат<select name="share-observation"><option value="">Не выбрано</option>'+
    shareObservations(selectedResearch).map(item=>'<option value="'+escape(item.id)+'">'+escape(item.title)+'</option>').join('')+'</select></label>'+
    '<label class="field">Комментарий для передачи<textarea name="share-comment" maxlength="1600"></textarea></label>'+
    '<button name="format" value="share" class="btn">Поделиться выбранным с другом</button>';
}
const onlineSections = data => Array.isArray(data) ? data.filter(s=>typeof s?.title==='string' && Array.isArray(s.rows))
  .map(s=>({title:s.title,kind:s.kind,score:s.score,chart:s.chart,sensitive:s.sensitive===true,note:typeof s.note==='string'?s.note:'',rows:s.rows.filter(r=>Array.isArray(r)&&r.length===2&&r.every(x=>typeof x==='string'))})) : [];
async function onlinePublish(recipient,title,sections,sensitive=false) {
  if(sensitive||sections.some(section=>section.sensitive)){
    say('Материалы 18+ можно передать только через отдельный защищённый обмен.');return;
  }
  if(!online.config?.researchEnabled || online.config.restrictedResearch || safetyBlock || !online.friends.some(friend=>friend.accepted&&friend.friend_id===recipient)) {
    say('Выбери друга, который уже принял запрос.');return;
  }
  const person=online.friends.find(friend=>friend.friend_id===recipient);
  openModal('Подтвердить передачу', '<p>Получатель: <strong>'+escape(person.display_name)+'</strong>. Получатель увидит только выбранные разделы. '+
    'Эти разделы будут доступны серверу. Получатель может сохранить их копию даже после отзыва доступа.</p>'+
    sharedSectionsView(sections)+modalActions('Отправить'),async()=>{
    await cloudRpc('send_research',{p_recipient:recipient,p_title:title,p_sections:sections.map(({title,rows,note,kind,score,chart})=>({title,rows,note:note||'',kind:kind??'answers',score,chart,sensitive}))});
    dialog.close();
    say('Выбранные разделы отправлены.');
  });
}
function displayedFriendCode(code) { return code.match(/.{1,4}/g).join('-'); }
function pairedAnswers(friendId) {
  const me=online.member?.user_id;
  if(!me||safetyBlock||!online.friends.some(friend=>friend.accepted&&friend.friend_id===friendId))return [];
  const reportRows=(owner,recipient)=>{
    const rows=new Map();
    for(const report of online.reports) {
      if(report.owner_id!==owner||report.recipient_id!==recipient) continue;
      for(const section of onlineSections(report.data)) {
        if(section.sensitive||section.kind&&section.kind!=='answers') continue;
        for(const [question,answer] of section.rows) if(!rows.has(question)) rows.set(question,answer);
      }
    }
    return rows;
  };
  const mine=reportRows(me,friendId),theirs=reportRows(friendId,me);
  return [...mine].filter(([question])=>theirs.has(question)).map(([question,answer])=>[question,answer,theirs.get(question)]);
}
async function pairPrint(friendId) {
  await onlineRefresh();
  const data=pairedAnswers(friendId);
  const [ours,theirs]=pairScoreSections(friendId);
  if(!data.length&&!ours.length&&!theirs.length){say('Больше нет раскрытых материалов для отчёта.');return;}
  researchPrint('Совместный отчёт',data.map(([question,mine,other])=>({title:question,rows:[['Мой ответ',mine],['Ответ друга',other]]})),
    '<div class="pair-report">'+pairScoreView(data,ours,theirs)+(data.length?sharedRadar(data)+sharedHeatmap(data):'')+'</div>');
}
function comparablePairAxes(rows) {
  return rows.flatMap(([label,mine,theirs])=>{
    const a=mine.match(/^([1-5]) из 5$/),b=theirs.match(/^([1-5]) из 5$/);
    return label.startsWith('Насколько легко')&&a&&b?[{label,a:Number(a[1]),b:Number(b[1])}]:[];
  }).slice(0,8);
}
function sharedRadar(rows) {
  const axes=comparablePairAxes(rows);
  if(axes.length<3)return '';
  const point=(i,r)=>{
    const angle=Math.PI*2*i/axes.length-Math.PI/2;
    return [(132+r*Math.cos(angle)).toFixed(1),(132+r*Math.sin(angle)).toFixed(1)];
  };
  const path=key=>axes.map((axis,i)=>point(i,axis[key]*19).join(',')).join(' ');
  return '<figure class="panel"><figcaption><strong>Как легко говорить о чувствах и просьбах</strong>'+
    '<p class="muted small">Только взаимно раскрытые вопросы с одинаковой шкалой 1–5. Сплошная линия — твой ответ, пунктир — ответ друга.</p></figcaption>'+
    '<svg class="answer-radar" viewBox="0 0 264 264" aria-hidden="true">'+[1,2,3,4,5].map(level=>'<polygon points="'+
      axes.map((_,i)=>point(i,level*19).join(',')).join(' ')+'" fill="none" stroke="var(--control-border)"/>').join('')+
    '<polygon points="'+path('a')+'" fill="var(--accent)" fill-opacity=".16" stroke="var(--accent)" stroke-width="2"/>'+
    '<polygon points="'+path('b')+'" fill="none" stroke="var(--ink)" stroke-width="2" stroke-dasharray="7 4"/>'+
    axes.map((_,i)=>{
      const [x,y]=point(i,116);
      return '<text x="'+x+'" y="'+y+'" text-anchor="middle" dominant-baseline="middle" fill="var(--ink)">'+(i+1)+'</text>';
    }).join('')+'</svg><ol>'+axes.map(axis=>'<li>'+escape(axis.label)+' — ты: '+axis.a+'; друг: '+axis.b+'</li>').join('')+'</ol></figure>';
}
function sharedHeatmap(rows) {
  return '<figure class="panel"><figcaption><strong>Общие формулировки и различия</strong>'+
    '<p class="muted small">Таблица сравнивает только текст ответов на те же вопросы. Сходство слов не показывает степень близости.</p></figcaption>'+
    '<div class="table-scroll"><table class="heatmap"><thead><tr><th scope="col">Вопрос</th><th scope="col">Твой ответ</th><th scope="col">Ответ друга</th></tr></thead><tbody>'+
    rows.map(([question,mine,other])=>'<tr><th scope="row">'+escape(question)+'</th>'+
      '<td style="--heat:'+(mine===other?'23%':'0%')+'">'+escape(mine)+'</td>'+
      '<td style="--heat:'+(mine===other?'23%':'0%')+'">'+escape(other)+'</td></tr>').join('')+'</tbody></table></div></figure>';
}

function pairOverviews() {
  if(!online.member||safetyBlock) return '';
  const comparisons=online.friends.filter(friend=>friend.accepted).flatMap(friend=>{
    const intersection=pairedAnswers(friend.friend_id);
    const [mine,theirs]=pairScoreSections(friend.friend_id);
    if(!intersection.length&&![...mine,...theirs].some(part=>['score-metric','score-donut'].includes(part.kind)))return [];
    const matching=intersection.filter(([,answer,other])=>other===answer).length;
    return ['<details class="panel"><summary>'+escape(friend.display_name)+'</summary>'+
      labeledChart('Ответы на общие вопросы','Учитываются только одинаковые формулировки в отчётах, которыми вы обменялись. Совпадение означает буквальное равенство ответов.',[
        ['Одинаковая формулировка ответа',matching],['Разные формулировки ответа',intersection.length-matching]
      ])+pairScoreView(intersection,mine,theirs)+(intersection.length?sharedRadar(intersection)+sharedHeatmap(intersection):'')+
      '<p>Если формулировки различаются, уточните, при каких условиях каждый выбрал этот ответ. Даже одинаковые слова могут обозначать разные потребности.</p>'+btn('Сохранить совместный PDF','pair-pdf:'+friend.friend_id,'bare')+'</details>'];
  });
  return comparisons.length?'<section class="panel"><h2>Совместные обзоры</h2>'+comparisons.join('')+'</section>':'';
}
const closeNetwork={grants:{},friend:null,study:null,tab:'result',feed:[],packets:[],loading:false,error:'',sequence:0};
const profileUuid=/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;
const ordinaryShareSupported=study=>!study.private&&(!signatureStudyIds.has(study.id)||online.config?.extendedOrdinary===true);
const closeAvailable=()=>Boolean(online.session&&online.member&&online.config?.researchEnabled&&!safetyBlock);
const closePerson=id=>online.friends.find(friend=>friend.accepted&&friend.friend_id===id);
const closeEntries=id=>closeNetwork.feed.filter(entry=>entry.friend===id);
const closeIncoming=id=>closeEntries(id).filter(entry=>entry.owner===id);
let closeReturn=null;
let closeLoadingTimer=null;

function closeCards() {
  const members=online.friends.filter(friend=>friend.accepted);
  return '<div class="grid">'+members.map(friend=>{
    const incoming=closeIncoming(friend.friend_id);
    const outgoing=closeEntries(friend.friend_id).filter(item=>item.owner===accountIdentity()).length;
    const mutual=incoming.filter(item=>closeEntries(friend.friend_id).some(other=>other.owner!==friend.friend_id&&other.study===item.study));
    return '<article class="card close-person"><div class="avatar" aria-hidden="true">'+escape(friend.display_name.slice(0,1).toLocaleUpperCase('ru'))+
      '</div><div><h2>'+escape(friend.display_name)+'</h2>'+privacyControl(friend)+'<p class="muted">Доступно: '+incoming.length+' · Общих: '+mutual.length+(closeAvailable()?' · Виден твой результат: '+outgoing:'')+'</p>'+
      (incoming.length?'<p>'+escape(catalogById[incoming[0].study].title)+' · '+escape(dateTimeLabel(incoming[0].published_at))+'</p>':'<p>Пока нет доступных исследований.</p>')+
      connectionCard(friend)+'<div class="actions">'+btn('Открыть профиль','close-person:'+friend.friend_id,'primary')+
      (closeAvailable()?btn('Доступ к моим результатам','close-access:'+friend.friend_id):'')+'</div></div></article>';
  }).join('')+'</div>';
}
function closeFeed() {
  const updates=closeNetwork.feed.filter(item=>item.friend===item.owner).slice(0,20);
  if(!updates.length)return '';
  return '<section class="panel"><h2>Обновления</h2><ul class="stack">'+updates.map(item=>{
    const person=closePerson(item.friend);
    if(!person)return '';
    const mutual=closeEntries(item.friend).some(other=>other.owner!==item.friend&&other.study===item.study);
    return '<li><strong>'+escape(person.display_name)+'</strong> · '+escape(catalogById[item.study].title)+
      '<br><span class="muted">'+(item.updated?'Обновлённый результат · ':'Опубликовано · ')+escape(dateTimeLabel(item.published_at))+(mutual?' · Доступен совместный обзор':'')+'</span> '+
      btn('Открыть','close-feed-study:'+item.friend+'|'+item.study,'bare')+'</li>';
  }).join('')+'</ul></section>';
}
function canBuildClosePair(own,received){
  const hasMetric=packet=>packet.sections.some(section=>['score-metric','score-donut'].includes(section.kind));
  return own.show_joint!==false&&received.show_joint!==false&&(own.show_answers&&received.show_answers||hasMetric(own)&&hasMetric(received));
}
function closeStudyView(friend) {
  const study=catalogById[closeNetwork.study];
  const received=closeNetwork.packets.find(item=>item.owner===friend.friend_id);
  const own=closeNetwork.packets.find(item=>item.owner===online.member.user_id);
  const base=btn('К профилю','close-person:'+friend.friend_id,'bare')+
    heading(escape(study.title),escape(friend.display_name));
  if(!received)return base+notice('<p>Исследование сейчас недоступно.</p>');
  const tabs='<div class="actions close-tabs" aria-label="Разделы исследования">'+
    btn('Результат','close-tab:result',closeNetwork.tab==='result'?'primary':'')+
    (received.show_answers?btn('Ответы на вопросы','close-tab:answers',closeNetwork.tab==='answers'?'primary':''):'')+
    (own&&!study.private&&canBuildClosePair(own,received)?btn('Совместный отчёт','close-tab:pair',closeNetwork.tab==='pair'?'primary':''):'')+'</div>';
  if(closeNetwork.tab==='answers'&&received.show_answers)return base+tabs+
    '<section class="panel"><h2>Ответы на вопросы</h2>'+jealousyRenderRows(publicRows(received))+'</section>';
  if(closeNetwork.tab==='pair'&&own&&!study.private&&canBuildClosePair(own,received)) {
    const theirs=new Map(publicRows(received));
    const overlap=publicRows(own).filter(([text,answer])=>answer!=='Пропущено'&&theirs.has(text)&&theirs.get(text)!=='Пропущено')
      .map(([text,answer])=>[text,answer,theirs.get(text)]);
    return base+tabs+pairScoreView(overlap,onlineSections(own.sections),onlineSections(received.sections));
  }
  return base+tabs+closePublishedReport(study,received);
}
function closePublishedReport(study,received){
  const sections=onlineSections(received.sections).filter(s=>received.show_answers===true||s.kind!=='score-donut'&&(s.kind!=='score-metric'||s.score?.items?.length>=2));
  const text=kind=>sections.find(section=>section.kind===kind)?.note??'';
  const cards=sections.filter(section=>section.kind==='score-metric').map(scoreSectionView).join('');
  const charts=sections.filter(section=>section.kind==='score-donut').map(scoreSectionView).join('');
  const axes=sections.flatMap(section=>{
    const metric=validScoreMetric(section.score);
    return metric?.type==='scale'&&metric.stats.count>=2?
      [{label:scoreLabel(metric),a:metric.stats.average,min:metric.min,max:metric.max}]:[];
  });
  return '<article class="score-report score-layout"><header class="score-hero"><h2>Опубликованный результат</h2>'+
    '<p class="score-headline">'+escape(text('profile-headline'))+'</p><p class="score-summary">'+escape(text('profile-summary'))+'</p></header>'+
    sharedJournal(received)+
    (cards?'<h3>Основные шкалы</h3><div class="score-rings">'+cards+'</div>':'')+
    (charts?'<div class="score-grid">'+charts+'</div>':'')+scoreRadar(axes)+
    (!sharedJournal(received)&&text('profile-life')?'<section class="panel score-copy"><h3>Что это может означать в жизни</h3><p class="score-text">'+escape(text('profile-life'))+'</p></section>':'')+
    '<details class="panel"><summary>Научные источники и ограничения</summary>'+scoringSources(study)+
    '<p>Авторские показатели описывают ответы в конкретных ситуациях.</p></details></article>';
}
function closeNetworkView() {
  const intro=heading('Близкие люди','Профили открываются только по разрешению владельца.');
  if(!online.session)return intro+btn('Войти в аккаунт','go:account','primary');
  if(!closeAvailable()){
    const person=closePerson(closeNetwork.friend);
    const unavailable=notice('<p>'+escape(researchAccessMessage())+'</p>')+btn('Проверить доступ','close-refresh','bare');
    return person?btn('Все близкие люди','close-list','bare')+heading(escape(person.display_name),'Внутренний мир')+unavailable:
      intro+closeCards()+unavailable+btn('Добавить близкого по коду','go:account');
  }
  if(closeNetwork.loading)return intro+'<p role="status">Проверяем доступ…</p>';
  if(closeNetwork.error)return intro+notice('<p>'+escape(closeNetwork.error)+'</p>')+btn('Повторить','close-refresh');
  const person=closePerson(closeNetwork.friend);
  if(!person)return intro+'<div class="actions">'+btn('Добавить близкого по коду','go:account','primary')+
    btn('Обновить','close-refresh','bare')+btn('Сравнить результаты','close-group','bare')+'</div>'+closeCards()+closeFeed();
  if(closeNetwork.study)return closeStudyView(person);
  const entries=closeIncoming(person.friend_id);
  return btn('Все близкие люди','close-list','bare')+heading(escape(person.display_name),'Внутренний мир')+
    '<div class="actions">'+btn('Настроить мой доступ для этого человека','close-access-page:'+person.friend_id)+
    (profile?btn('Открыть ранее завершённое исследование','close-publish:'+person.friend_id,'bare'):'')+
    (agreementPortalAvailable()?btn('Договорённости','cloud-agreements:'+person.friend_id):'')+
    (partnerSharingAvailable()?btn('Материалы 18+','partner-inbox:'+person.friend_id,'bare'):'')+'</div>'+
    '<section class="panel"><h2>Психологический портрет</h2>'+friendPortrait(entries,person)+'<p>Здесь собраны опубликованные для тебя направления. Выводы и показатели доступны внутри каждого исследования.</p>'+
    (entries.length?'<div class="grid">'+entries.map(item=>{
      const mutual=closeEntries(person.friend_id).some(other=>other.owner!==person.friend_id&&other.study===item.study);
      return '<article class="card"><h3>'+escape(catalogById[item.study].title)+'</h3>'+
        (item.headline?'<p>'+escape(item.headline)+'</p>':'')+'<p class="muted">'+
        escape(dateTimeLabel(item.published_at))+(mutual?' · Общее исследование':'')+'</p>'+
        btn('Смотреть результат','close-study:'+item.study,'primary')+'</article>';
    }).join('')+'</div>':'<p>Пока нет доступных исследований.</p>')+'</section>'+onlineRoundsView(person.friend_id);
}

async function refreshCloseNetwork(showLoading=true) {
  if(route!=='close-people'||!online.member||!online.session||safetyBlock)return;
  const sequence=++closeNetwork.sequence;
  const actor=online.member.user_id;
  const previouslyAvailable=closeAvailable();
  const previousStatus=online.config?.researchAccess;
  if(showLoading){
    Object.assign(closeNetwork,{loading:true,error:'',feed:[],packets:[]});
    render();
  }
  const same=()=>sequence===closeNetwork.sequence&&route==='close-people'&&online.member?.user_id===actor;
  try {
    await refreshResearchAccess();
    if(!same())return;
    if(!closeAvailable()){
      const friends=await cloudRpc('list_friends');
      if(!same())return;
      const changed=showLoading||previouslyAvailable||previousStatus!==online.config?.researchAccess||JSON.stringify(online.friends)!==JSON.stringify(friends);
      online.friends=friends;
      Object.assign(closeNetwork,{loading:false,error:'',feed:[],packets:[]});
      if(changed)render();
      return;
    }
    const [feed,friends]=await Promise.all([cloudRpc('close_profile_feed'),cloudRpc('list_friends')]);
    if(!same())return;
    online.friends=friends;
    const clean=feed.filter(item=>Object.hasOwn(catalogById,item.study)&&!catalogById[item.study].private&&closePerson(item.friend));
    const grants=Object.fromEntries(await Promise.all(friends.filter(f=>f.accepted).map(async f=>
      [f.friend_id,await cloudRpc('profile_access',{p_friend:f.friend_id}).catch(()=>null)])));
    if(!same())return;
    const {friend,study}=closeNetwork;
    const packets=friend&&study&&catalogById[study]&&!catalogById[study].private&&closePerson(friend)?await cloudRpc('read_close_study',{p_friend:friend,p_study:study}):[];
    if(!same())return;
    const changed=showLoading||JSON.stringify(grants)!==JSON.stringify(closeNetwork.grants)||!previouslyAvailable||JSON.stringify(clean)!==JSON.stringify(closeNetwork.feed)||JSON.stringify(packets)!==JSON.stringify(closeNetwork.packets);
    Object.assign(closeNetwork,{loading:false,error:'',grants,feed:clean,packets});
    if(changed){render();loadConnections();}
  } catch(error) {
    if(!same())return;
    Object.assign(closeNetwork,{loading:false,error:error.status===404?'Для профилей требуется миграция 008.':error.message,feed:[],packets:[]});
    render();
  }
}
function closeRouteLifecycle(next) {
  clearInterval(closeLoadingTimer);
  if(next!=='close-people'){
    Object.assign(closeNetwork,{grants:{},feed:[],packets:[],loading:false,error:'',sequence:closeNetwork.sequence+1});
    return;
  }
  refreshCloseNetwork();
  closeLoadingTimer=setInterval(()=>{
    if(!document.hidden&&!dialog.open)refreshCloseNetwork(false);
  },12000);
}
document.addEventListener('visibilitychange',()=>{
  if(!document.hidden&&route==='close-people'&&!dialog.open)refreshCloseNetwork();
});

function closeSnapshot(study,entry) {
  if(!ordinaryShareSupported(study)||!profileUuid.test(profile.id)||!entry.completed||entry.updated||!catalogReady(study))return null;
  const plan=catalogPlan(study,entry.completed,true).filter(catalogAnswered);
  if(!plan.length)return null;
  const result=personalScoring(study,entry.completed);
  const interpretation=scoreInsight(result);
  if(!interpretation.scored.length&&!result.distributions.length)return null;
  const narrative=interpretation.scored.filter(metric=>metric.stats.count>=2).map(metric=>scoreSentence(scoreReading(metric)));
  const sections=[
    {title:'Главная характеристика',note:interpretation.main,kind:'profile-headline',rows:[]},
    {title:'Краткая интерпретация',note:interpretation.summary,kind:'profile-summary',rows:[]},
    {title:'Что это может означать в жизни',note:narrative.join('\n\n'),kind:'profile-life',rows:[]},
    ...scoreSections(result).filter(section=>section.kind==='score-metric'&&(online.config?.socialProjection||section.score.items.length>=2)||online.config?.socialProjection&&section.kind==='score-donut').map(section=>({...section,rows:[]}))
  ];
  const answers=plan.map(q=>[q.prompt,catalogSkipped(q)?'Пропущено':catalogLabel(q)||'Без ответа']);
  // Full prose uses the answer-only channel. A downgrade purges both together.
  const allowed=new Set(plan.map(q=>q.id));
  const paragraphs=narrativeForResult(result).findings.filter(f=>f.questions.every(id=>allowed.has(id)));
  for(const {text} of paragraphs)answers.push([journalRow,text]);
  entry.publicationVersion??=crypto.randomUUID();
  entry.publicationDate??=entry.date??new Date().toISOString();
  return {p_profile:profile.id,p_study:study.id,p_version:entry.publicationVersion,p_completed:entry.publicationDate,p_sections:sections,p_answers:answers};
}
function closePublish(snapshot,friend,answers,intimate=false) {
  return cloudRpc('publish_profile_study',{...snapshot,p_answers:answers?snapshot.p_answers:[],p_friend:friend,p_intimate:intimate});
}
let closePublicationStatus=null;
const closePublishing=new Set();
function flushClosePublications(){
  if(!profile||!closeAvailable())return;
  for(const study of catalogStudies){
    const entry=profile.catalog?.progress[study.id];
    if(entry?.publicationPending&&!entry.updated)closeAutoPublish(study,entry);
  }
}
window.addEventListener('online',flushClosePublications);
function closePublishedNotice(studyId){
  if(!closePublicationStatus||closePublicationStatus.owner!==profile?.id||closePublicationStatus.study!==studyId)return '';
  const names=closePublicationStatus.names;
  return notice('<p>'+(names.length?'Исследование доступно: '+escape(names.join(', '))+'.':'Доступ к публикациям не изменился.')+'</p>'+
    btn('Управлять доступом','go:close-people','bare'));
}
async function closeAutoPublish(study,entry) {
  if(!closeAvailable()||study.private)return;
  const actor=online.member.user_id;
  const identity=profile.id;
  const snapshot=closeSnapshot(study,entry);
  if(!snapshot||closePublishing.has(snapshot.p_version))return;
  closePublishing.add(snapshot.p_version);
  const same=()=>actor===online.member?.user_id&&profile?.id===identity&&
    profile.catalog?.progress[study.id]===entry&&entry.publicationVersion===snapshot.p_version&&!entry.updated;
  try {
    const accepted=(await cloudRpc('list_friends')).filter(friend=>friend.accepted);
    const grants=await Promise.allSettled(accepted.map(friend=>cloudRpc('profile_access',{p_friend:friend.friend_id})));
    const allowed=accepted.flatMap((friend,i)=>{
      const grant=grants[i].value;
      return grant?.profile_key===identity&&(grant.publish_new||grant.publish_updates)&&grant.materials[study.id]?
        [{friend,mode:grant.materials[study.id]}]:[];
    });
    if(!same())return;
    if(!allowed.length){
      if(grants.every(item=>item.status==='fulfilled')){entry.publicationPending=false;persist();}
      return;
    }
    const result=await closePublish(snapshot,null,allowed.some(item=>item.mode==='answers'));
    if(!same())return;
    entry.publicationPending=grants.some(item=>item.status==='rejected');
    persist();
    const names=accepted.filter(friend=>result.includes(friend.friend_id)).map(friend=>friend.display_name);
    closePublicationStatus={owner:identity,study:study.id,names};
    if(route==='catalog'&&catalogFocus===study.id) {
      const slot=document.getElementById('catalog-publication');
      if(slot)slot.innerHTML=closePublishedNotice(study.id);
      say(names.length?'Исследование доступно: '+names.join(', ')+'.':'Доступ к публикациям не изменился.');
    }
  } catch(error) {
    if(error.status!==404&&same())say('Публикация будет проверена при следующем подключении.');
  } finally {closePublishing.delete(snapshot.p_version);}
}
let closeAccessState=null;
function closeAccessView(){
  const state=closeAccessState;
  if(!closeAvailable()||!state||state.actor!==online.member?.user_id)
    return heading('Доступ','Настройки доступны после входа.')+btn('К близким людям','go:close-people');
  return heading(escape(state.title),'Эти разрешения действуют только для этого человека.')+
    '<form class="panel narrow" id="close-access-form">'+state.markup+'</form>'+btn('К близким людям','go:close-people','bare');
}
async function closeAccessSubmit(form){
  if(form.dataset.busy||!closeAccessState)return;
  form.dataset.busy='1';
  const button=form.querySelector('button[type=submit]');
  button.disabled=true;
  try {await closeAccessState.submit(new FormData(form));}
  catch(error){form.querySelector('[role=alert]').textContent=error.message;}
  finally {button.disabled=false;delete form.dataset.busy;}
}
async function closeAccess(friendId,inline=false) {
  const person=closePerson(friendId);
  if(!person||!closeAvailable())return;
  const actor=accountIdentity();
  const grant=await cloudRpc('profile_access',{p_friend:friendId});
  if(!closePerson(friendId)||actor!==accountIdentity())return;
  const owner=profile?.id??grant.profile_key;
  const same=grant.profile_key===owner;
  const valid=owner&&profileUuid.test(owner);
  if(!valid){say('Открой свой личный профиль, чтобы настроить публикацию для этого друга.');return;}
  const existing=grant.materials;
  const projection=await cloudRpc('preview_close_study',{p_friend:friendId,p_study:'childhood'}).then(()=>true,error=>{
    if(error.status===404)return false;
    throw error;
  });
  const levels=projection?['summary',...(online.config.socialProjection||Object.values(existing).includes('charts')?['charts']:[]),'detail','results','answers']:['results','answers'];
  const labels={summary:'Только общий вывод',charts:'Вывод и диаграммы',detail:'Вывод и подробный разбор',
    results:'Полный результат без моих ответов',answers:'Полный результат и мои ответы'};
  const fields=catalogStudies.filter(ordinaryShareSupported).map(study=>{
    const mode=same?existing[study.id]??'':'';
    const blocked=study.private;
    return '<label class="field">'+escape(study.title)+(study.private?' · вручную, с отдельным согласием':'')+
      '<select name="permission-'+study.id+'"'+(blocked?' disabled':'')+'><option value="">Закрыто</option>'+
      levels.map(level=>'<option value="'+level+'"'+(mode===level?' selected':'')+'>'+labels[level]+'</option>').join('')+'</select></label>';
  }).join('');
  const feed=await cloudRpc('close_profile_feed');
  if(accountIdentity()!==actor)return;
  const current=feed.filter(item=>item.friend===friendId&&item.owner===actor);
  const preview=current.filter(item=>catalogById[item.study]&&existing[item.study]).map(item=>
    '<li>'+escape(catalogById[item.study].title)+' · '+escape(labels[existing[item.study]]??'')+
      (projection?btn('Посмотреть опубликованный результат','close-preview:'+friendId+'|'+item.study,'bare'):'')+'</li>').join('');
  const title='Что '+person.display_name+' может видеть обо мне';
  const allOrdinary=same&&catalogStudies.filter(study=>ordinaryShareSupported(study)).every(study=>existing[study.id]);
  const accessMode=!same||!Object.keys(existing).length?'closed':
    allOrdinary&&Object.values(existing).every(level=>level==='results')?'results':'selected';
  const markup='<p>Доступ действует только для этого человека. Материалы 18+ открываются отдельно. Ранее скачанные копии останутся у получателя.</p>'+
    (!same&&grant.profile_key?'<p><strong>Сохранение заменит доступ к прежнему профилю.</strong></p>':'')+
    '<fieldset class="access-presets"><legend>Доступ к обычным исследованиям</legend>'+
    [['closed','Ничего'],['selected','Выборочно'],['results','Все результаты без ответов']].map(([value,label])=>
      '<label class="option"><input type="radio" name="preset" value="'+value+'"'+(accessMode===value?' checked':'')+'> '+label+'</label>').join('')+
    '</fieldset><label class="option" data-access-confirm><input type="checkbox" name="confirm-all"> Подтверждаю открытие всех доступных обычных результатов. Исходные ответы останутся закрыты.</label>'+
    '<label class="option" data-access-confirm data-confirm-future><input type="checkbox" name="confirm-future"> Подтверждаю открытие будущих обычных результатов без исходных ответов.</label>'+
    '<p class="muted small">'+(online.config?.extendedOrdinary?'':'Четыре исследования Signature доступны в личном профиле и файлах до обновления сервера. ')+
    'Будущие результаты открываются только при отдельном выборе ниже.</p>'+
    '<label class="option"><input type="checkbox" name="publish-new"'+(same&&grant.publish_new?' checked':'')+'> Автоматически делиться новыми результатами</label>'+
    (projection?'<label class="option"><input type="checkbox" name="show-joint"'+(same&&grant.show_joint?' checked':'')+'> Разрешить совместные отчёты, если друг согласен и открыты сопоставимые материалы</label>':'')+
    '<label class="option"><input type="checkbox" name="publish-updates"'+(same&&grant.publish_updates?' checked':'')+'> Автоматически заменять результат при повторном прохождении</label>'+
    (profile?'<label class="option"><input type="checkbox" name="publish-existing"> Открыть уже завершённые обычные исследования по этим разрешениям</label>':'')+
    '<details class="panel" data-access-directions><summary>Разрешения по направлениям</summary>'+fields+'</details>'+
    '<details class="panel"><summary>Что этот человек видит сейчас</summary>'+
    (preview?'<ul>'+preview+'</ul>':'<p>Пока публикаций нет.</p>')+'</details>'+
    (inline?'<p role="alert"></p><button class="btn primary" type="submit">Сохранить доступ</button>':modalActions('Сохранить доступ'));
  const submit=async form=>{
      if(accountIdentity()!==actor)throw new Error('Войди в нужный аккаунт и снова открой разрешения.');
      const preset=form.get('preset');
      if(preset==='results'&&!form.has('confirm-all'))throw new Error('Подтверди открытие всех обычных результатов.');
      if(preset==='results'&&form.has('publish-new')&&!form.has('confirm-future'))throw new Error('Отдельно подтверди открытие будущих результатов.');
      const p_materials={};
      for(const study of catalogStudies){
        if(preset==='closed')break;
        if(!ordinaryShareSupported(study))continue;
        const mode=preset==='selected'?form.get('permission-'+study.id):preset;
        if(mode==='charts'&&!online.config.socialProjection&&existing[study.id]!=='charts')throw Error('Для краткого обмена требуется обновление сервера.');
        if(levels.includes(mode))p_materials[study.id]=mode;
      }
      const expands=Object.entries(p_materials).filter(([id,m])=>!same||!existing[id]||existing[id]!==m&&m!=='summary'&&existing[id]!=='answers');
      if(preset!=='closed'&&(expands.length||form.has('publish-existing')||form.has('publish-new')&&!grant.publish_new||form.has('publish-updates')&&!grant.publish_updates||form.has('show-joint')&&!grant.show_joint)){
        const list=Object.entries(p_materials).map(([id,m])=>catalogById[id].title+' — '+labels[m]).join('\n');
        if(!confirm(person.display_name+' получит доступ к следующим материалам.\n'+list+'\nНовые результаты — '+(form.has('publish-new')?'да':'нет')+'. Повторные прохождения — '+(form.has('publish-updates')?'да':'нет')+'. Разрешить?'))return;
      }
      if(actor!==accountIdentity())return;
      await cloudRpc(projection?'set_profile_access_v2':'set_profile_access',{p_friend:friendId,p_profile:owner,p_revision:grant.revision,p_materials,
        p_new:preset!=='closed'&&form.has('publish-new'),p_updates:preset!=='closed'&&form.has('publish-updates'),
        ...(projection?{p_joint:preset!=='closed'&&form.has('show-joint')}:{})});
      let failed=0,published=0;
      const publishExisting=preset!=='closed'&&(preset!=='selected'||form.has('publish-existing'));
      if(profile?.id===owner&&publishExisting){
        for(const study of catalogStudies.filter(study=>!study.private&&p_materials[study.id])){
          if(accountIdentity()!==actor||profile?.id!==owner)break;
          const snapshot=closeSnapshot(study,catalogEntry(study));
          if(!snapshot)continue;
          try {
            const delivered=await closePublish(snapshot,friendId,p_materials[study.id]==='answers');
            if(delivered.includes(friendId))published++;else failed++;
          } catch {failed++;}
        }
        persist();
      }
      dialog.close();
      say('Доступ сохранён.'+(publishExisting?' Открыто исследований: '+published+'.':'')+
        (failed?' Не удалось обновить: '+failed+'.':''));
      if(closeReturn){
        const id=closeReturn;closeReturn=null;catalogOpen(id);
      }else if(inline)go('close-people');
      else if(route==='close-people')refreshCloseNetwork();
  };
  if(inline){
    closeAccessState={title,markup,submit,actor};
    go('close-access-page');
  }else openModal(title,markup,submit);
}
async function closePublishManual(friendId) {
  const person=closePerson(friendId);
  if(!profile||!person||!closeAvailable())return;
  const grant=await cloudRpc('profile_access',{p_friend:friendId});
  if(grant.profile_key!==profile?.id){say('Сначала настрой доступ из своего открытого профиля.');return;}
  const options=catalogStudies.filter(study=>grant.materials[study.id]&&catalogEntry(study).completed&&
    canDisplayStudy(study)&&!study.private);
  openModal('Открыть сохранённое исследование',options.length?
    '<p>Обновление получит '+escape(person.display_name)+'. Действующие разрешения на разделы и ответы сохранятся.</p>'+
    '<label class="field">Исследование<select name="study">'+options.map(study=>'<option value="'+study.id+'">'+escape(study.title)+'</option>').join('')+'</select></label>'+
    modalActions('Открыть исследование'):'<p>Нет готовых результатов, на которые у этого человека настроено разрешение.</p>'+modalActions('Закрыть'),async form=>{
      if(!options.length){dialog.close();return;}
      const study=options.find(item=>item.id===form.get('study'));
      if(!study||study.private)throw new Error('Выбери обычное исследование.');
      const snapshot=closeSnapshot(study,catalogEntry(study));
      if(!snapshot)throw new Error('Сначала заверши прохождение или закончи проверку обновлённых ответов.');
      const delivered=await closePublish(snapshot,friendId,grant.materials[study.id]==='answers',study.private);
      if(!delivered.includes(friendId))throw new Error('Публикация недоступна. Проверь разрешение и версию результата.');
      persist();dialog.close();say('Исследование опубликовано.');refreshCloseNetwork();
    });
}
function closeNetworkAction(action,value) {
  const handle=fn=>fn.catch(error=>say(error.status===409?'Разрешения изменились. Открой настройки ещё раз.':error.message));
  if(action==='close-group'){openGroupComparison();return;}
  if(action==='close-share-all'){handle(closeAccess(value));return;}
  if(action==='close-access'||action==='close-access-page'){handle(closeAccess(value,action==='close-access-page'));return;}
  if(action==='close-publish'){handle(closePublishManual(value));return;}
  if(action==='close-preview'){
    const [friend,id]=value.split('|');
    const study=catalogById[id];
    if(!study||study.private||!closePerson(friend))return;
    handle(cloudRpc('preview_close_study',{p_friend:friend,p_study:id}).then(rows=>{
      const packet=rows.find(item=>item.owner===online.member?.user_id);
      if(!packet){say('У этого человека сейчас нет доступа к результату.');return;}
      openModal('Так выглядит опубликованный результат',closePublishedReport(study,packet)+
        (packet.show_answers?'<h3>Видимые ответы</h3>'+jealousyRenderRows(publicRows(packet)):'')+modalActions('Закрыть'),async()=>dialog.close());
    }));
    return;
  }
  if(action==='close-before'){
    closeReturn=catalogFocus;
    const friends=online.friends.filter(item=>item.accepted);
    openModal('Доступ к исследованиям','<p>После завершения действуют ранее сохранённые разрешения.</p><div class="actions">'+
      friends.map(friend=>btn(friend.display_name,'close-access:'+friend.friend_id)).join('')+'</div>'+modalActions('Продолжить'),async()=>{dialog.close();closeReturn=null;});
    return;
  }
  if(action==='close-tab'){closeNetwork.tab=value;render();return;}
  if(action==='close-list'||action==='close-person'||action==='close-study'||action==='close-feed-study'){
    if(action==='close-list')closeNetwork.friend=null;
    if(action==='close-person')closeNetwork.friend=value;
    if(action==='close-feed-study')[closeNetwork.friend,value]=value.split('|');
    closeNetwork.study=['close-study','close-feed-study'].includes(action)&&Object.hasOwn(catalogById,value)?value:null;
    closeNetwork.tab='result';
  }
  if(online.session&&online.member)refreshCloseNetwork();else render();
}

function avatarKey(){
  return 'atlas-avatar:'+online.config.url+':'+accountIdentity();
}
function googleAvatar(){
  if(!online.session?.atlasGoogle)return '';
  const metadata=online.session.user?.user_metadata;
  try{
    const url=new URL(metadata?.picture??metadata?.avatar_url);
    return url.origin==='https://lh3.googleusercontent.com'?url.href:'';
  }catch{return '';}
}
function accountAvatar(member){
  const stored=accountIdentity()?getDisk(avatarKey()):'';
  const picture=stored==='google'?googleAvatar():/^data:image\/webp;base64,/.test(stored??'')?stored:'';
  return '<div class="avatar" aria-hidden="true">'+(picture?
    '<img class="atlas-profile-image" alt="" referrerpolicy="no-referrer" src="'+escape(picture)+'">':
    escape((member?.display_name??'У').slice(0,1).toLocaleUpperCase('ru')))+'</div>';
}
async function setLocalAvatar(file){
  const owner=accountIdentity();
  if(!owner||!file)return;
  if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>3000000)
    throw new Error('Выбери PNG, JPEG или WebP размером до 3 МБ.');
  const bitmap=await createImageBitmap(file,{resizeWidth:128,resizeHeight:128});
  const canvas=document.createElement('canvas');
  canvas.width=128;canvas.height=128;
  try{canvas.getContext('2d').drawImage(bitmap,0,0,128,128);}
  finally{bitmap.close();}
  if(accountIdentity()!==owner)return;
  const image=canvas.toDataURL('image/webp',.84);
  if(!image.startsWith('data:image/webp;base64,'))throw new Error('Этот браузер не смог сохранить изображение.');
  putDisk(avatarKey(),image);
  render();
}
function accountView() {
  const intro=heading('Аккаунт и друзья','Доступ с разных устройств, коды дружбы и результаты, которыми ты решил(а) поделиться.')+
    (!online.member?btn('Гостевой режим','go:home','bare'):'');
  if(accountSessionUnavailable)return intro+'<section class="panel"><h2>Проверка сеанса отложена</h2><p>Проверь подключение. Если сохранённый сеанс действителен, входить заново не потребуется.</p>'+btn('Проверить снова','account-session-retry','primary')+'</section>';
  if(!online.config) return intro+notice('<p>Облачный проект пока не настроен. Исследования и экспорт доступны в локальном режиме. '+
    'Порядок подключения описан в <a href="./SETUP.html">инструкции</a>.</p>');
  if(recoveryToken) return intro+'<form id="cloud-password" class="panel"><h2>Задать новый пароль</h2>'+
    passwordField('Новый пароль',12,'new-password')+'<button class="btn primary">Сохранить пароль</button></form>';
  if(pendingMfa)return intro+mfaLoginView();
  if(!online.session) return intro+googleAccountLayout('<form class="panel narrow" id="cloud-auth"><h2>Вход по электронной почте</h2><label class="field">Email<input type="email" name="email" required autocomplete="email"></label>'+
    '<label class="field">Пароль<input type="password" name="password" minlength="12" required autocomplete="current-password"></label><div class="actions">'+
    '<button name="mode" value="signin" class="btn primary">Войти</button>'+
    (online.config.emailRegistration===false?'':'<button name="mode" value="signup" class="btn">Создать аккаунт</button>')+'</div></form>'+
    (online.config.emailRegistration===false?'<p class="muted small">Для нового аккаунта выбери Google.</p>':
    '<details class="panel"><summary>Восстановить пароль</summary><form id="cloud-recovery"><label class="field">Адрес для восстановления<input type="email" name="email" required></label><button class="btn">Отправить ссылку</button></form></details>'));
  const member=online.member;
  const joined=online.session.user?.created_at;
  const completed=catalogStudies.filter(study=>canDisplayStudy(study)&&profile?.catalog?.progress?.[study.id]?.completed).length;
  const googleName=online.session.atlasGoogle&&online.session.user?.user_metadata?.full_name;
  const settings='<section class="panel"><div class="profile">'+accountAvatar(member)+'<div><h2>'+
    escape(member?.display_name??'Личный аккаунт')+'</h2><p class="muted small">'+escape(saveStatus().label)+
    (joined&&Number.isFinite(Date.parse(joined))?' · Участие с '+escape(new Date(joined).toLocaleDateString('ru-RU')):'')+
    (profile?' · Завершено исследований: '+completed:'')+'</p></div></div>'+
    '<form id="cloud-name">'+(member?'<p>Код дружбы <code class="word">'+escape(displayedFriendCode(member.friend_code))+
      '</code></p>'+btn('Скопировать код','cloud-copy-code','bare'):'')+
    (!profile?btn('Открыть мои данные','save-resume','primary'):'')+
    '<label class="field">Имя, которое увидят друзья<input name="name" maxlength="60" required value="'+
    escape(member?.display_name??'')+'"></label><div class="actions">'+
    (typeof googleName==='string'&&googleName.trim()&&googleName.trim()!==member?.display_name?
      '<button class="btn bare" type="button" data-action="use-google-name">Вставить имя из Google</button>':'')+
    '<button type="submit" class="btn primary">Сохранить имя</button>'+btn('Выйти из аккаунта','cloud-logout','bare')+
    (member?btn('Заменить код','cloud-rotate-code','bare'):'')+'</div></form></section>';
  if(!member) return intro+settings;
  const avatarControls='<details class="panel"><summary>Аватар на этом устройстве</summary>'+
    '<label class="field">Выбрать изображение<input type="file" id="account-avatar-file" accept="image/png,image/jpeg,image/webp"></label>'+
    '<div class="actions">'+(googleAvatar()?btn('Использовать аватар Google','use-google-avatar','bare'):'')+
    (getDisk(avatarKey())?btn('Вернуться к инициалу','clear-account-avatar','bare'):'')+'</div></details>';
  const authControls='<details class="panel" id="account-security"><summary>Безопасность аккаунта</summary>'+
    (online.session.atlasGoogle?'<p>Вход выполнен через Google.</p>':'<form id="cloud-password">'+
    passwordField('Новый пароль',12,'new-password')+'<button class="btn">Изменить пароль</button></form>')+
    btn('Выйти на других устройствах','cloud-logout-others','bare')+
    btn('Удалить аккаунт и данные','cloud-delete-account','bare')+'<div id="session-controls">'+sessionControls()+'</div></details>';
  const friends='<section class="panel"><h2>Друзья</h2><form id="cloud-friend"><label class="field">Код друга<input name="code" required maxlength="45" autocapitalize="off" spellcheck="false"></label><button class="btn primary">Отправить запрос</button></form>'+
    (online.friends.length?'<ul class="stack">'+online.friends.map(friend=>'<li><strong>'+escape(friend.display_name)+'</strong> · '+
      (friend.accepted?'Друг':friend.incoming?'Входящий запрос':'Ожидает подтверждения')+' <span class="actions">'+
      (!friend.accepted&&friend.incoming?btn('Принять','cloud-accept:'+friend.friend_id):'')+
      (friend.accepted&&agreementPortalAvailable()?btn('Договорённости','cloud-agreements:'+friend.friend_id,'bare'):'')+
      btn(friend.accepted?'Удалить друга':'Удалить запрос','cloud-remove:'+friend.friend_id,'bare')+'</span></li>').join('')+'</ul>':'')+
    btn('Обновить список','cloud-refresh','bare')+'</section>';
  if(!online.config.researchEnabled) return intro+settings+avatarControls+authControls+friends+notice('<p>'+escape(researchAccessMessage())+'</p>')+btn('Проверить облачный доступ','cloud-refresh','bare');
  const sync='<details class="panel"><summary>Копии и история сохранения</summary><p>На другом телефоне войди в тот же аккаунт и открой копию тем же отдельным паролем. '+
    'После открытия копии изменения обычных исследований сохраняются автоматически, пока копия открыта. На новом устройстве её нужно открыть своим паролем. Интимные исследования остаются на устройстве без отдельного согласия.</p>'+
    (resumeCloudStudy&&profile?btn('Продолжить с сохранённого вопроса','catalog-open:'+resumeCloudStudy,'primary'):'')+'<div class="actions">'+
    btn('Отправить копию','cloud-sync:save','primary')+btn('Открыть копию','cloud-sync:load')+
    btn('Удалить копию из облака','cloud-sync:delete','bare')+'</div><p id="sync-status" class="muted" role="status">'+escape(syncStatus)+'</p><div class="actions">'+
    (automaticSync?btn('Выключить автосохранение','cloud-auto-stop'):btn('Включить автосохранение','cloud-auto'))+
    btn('Предыдущие версии','cloud-history','bare')+'</div></details>';
  const reports='<section class="panel"><h2>Обмен результатами</h2><p>Отправить разделы можно в «Графиках и отчётах».</p>'+
    (online.reports.length?online.reports.map(report=>{
      const sent=report.owner_id===member.user_id;
      const friend=online.friends.find(item=>item.friend_id===(sent?report.recipient_id:report.owner_id));
      return '<details><summary>'+escape(report.title)+' · '+(sent?'отправлено':'получено')+
        (friend?' · '+escape(friend.display_name):'')+'</summary>'+sharedSectionsView(onlineSections(report.data))+
        (sent?btn('Отозвать доступ','cloud-revoke:'+report.id,'bare'):'')+'</details>';
    }).join(''):'<p class="muted">Пока нет отправленных или полученных отчётов.</p>')+'</section>';
  return intro+settings+avatarControls+authControls+friends+sync+reports+pairOverviews()+onlineRoundsView();
}
async function onlineAuth(form, mode) {
  const data=new FormData(form);
  const credentials={email:data.get('email').trim(),password:data.get('password')};
  if(mode==='signup') {
    if(online.config.emailRegistration===false)throw new Error('Создай аккаунт через Google.');
    await cloudRequest('/auth/v1/signup?redirect_to='+encodeURIComponent(authPageUrl()),{method:'POST',body:credentials,token:null});
    form.reset();
    say('Проверь почту, подтверди адрес и затем войди.');
    return;
  }
  const remember=rememberDeviceChoice();
  const session=await cloudRequest('/auth/v1/token?grant_type=password',{method:'POST',body:credentials,token:null});
  const factors=await accountFactors(session.access_token);
  if(factors.length){pendingMfa={session,factors,remember};form.reset();go('account');return;}
  await onlineFinishLogin(session,{remember});
}
function onlineSnapshot(local=false) {
  selectModuleOwner('echo');selectModuleOwner('jealousy');
  catalogCapture();
  const currentStudy=route==='catalog'&&catalogById[catalogFocus]&&!catalogById[catalogFocus].private?catalogFocus:resumeCloudStudy;
  const snapshot={resumeStudy:currentStudy??null,profile,echo,favorites:[...activeFavorites()],runs:collectionFor(savedRuns,[]),bookmarks:collectionFor(questionBookmarks,[]),jealousy:jealousyFlow.mode==='solo'?{context:jealousyFlow.context,answers:jealousyFlow.answers,index:jealousyFlow.index}:null};
  return local?snapshot:scrubPrivateSnapshot(snapshot);
}
function validatedSavedRuns(runs,allowPrivate=false){
  return Array.isArray(runs)?runs.filter(run=>run&&(['interview','echo','jealousy'].includes(run.research)||typeof run.research==='string'&&run.research.startsWith('study-')&&Object.hasOwn(researchTitles,run.research)&&(allowPrivate||!isIntimateResearch(run.research)))&&
    typeof run.date==='string'&&Number.isFinite(Date.parse(run.date))&&Array.isArray(run.rows)&&run.rows.length<=200&&
    run.rows.every(row=>Array.isArray(row)&&row.length===2&&row.every(value=>typeof value==='string'&&value.length<=5000))).map(run=>({
      research:run.research,date:run.date,journal:cleanJournal({[run.research.slice(6)]:run.journal})[run.research.slice(6)],note:typeof run.note==="string"?run.note.slice(0,2000):"",rows:run.rows,context:run.context??null,
      methodVersion:['signature-1','legacy-1'].includes(run.methodVersion)?run.methodVersion:null,
      sections:onlineSections(run.sections).slice(0,50).filter(section=>section.title.length<=180&&section.note.length<=6000)
    })):[];
}
function onlineRestore(data,local=false) {
  const intimate=local?null:privateLocalState();
  const localRuns=local?[]:collectionFor(savedRuns,[]).filter(run=>isIntimateResearch(run.research));
  const nextProfile=data.profile?validateProfile(data.profile):null;
  const account=accountIdentity();
  if(nextProfile?.accountOwner&&nextProfile.accountOwner!==account)
    throw new Error('Эта копия связана с другим аккаунтом.');
  if(nextProfile&&account){
    nextProfile.accountOwner=account;
    nextProfile.name=online.member.display_name;
  }
  const restoredStudy=Object.hasOwn(catalogById,data.resumeStudy)&&!catalogById[data.resumeStudy].private?data.resumeStudy:null;
  if(intimate&&nextProfile&&(nextProfile.id===intimate.owner||account&&profile?.accountOwner===account)){
    Object.assign(nextProfile.catalog.answers,intimate.answers);
    Object.assign(nextProfile.catalog.progress,intimate.progress);
    Object.assign(nextProfile.journal,intimate.journal);
    Object.assign(nextProfile.catalog.drafts??={},intimate.drafts);
  }
  const nextEcho=data.echo;
  const nextJealousy=data.jealousy??nextProfile?.catalog?.personal.jealousy??null;
  const plain=value=>value!==null&&typeof value==='object'&&!Array.isArray(value);
  if(!plain(nextEcho)||!plain(nextEcho.answers)||!Array.isArray(nextEcho.journal)||
    nextEcho.journal.length>100||nextEcho.journal.some(entry=>!plain(entry)||typeof entry.category!=='string'||
      entry.category.length>80||echoFields.some(([key])=>typeof entry[key]!=='string'||entry[key].length>1000))) throw new Error('Формат записей не поддерживается.');
  if(nextJealousy!==null&&(!plain(nextJealousy)||!['romantic','close',null].includes(nextJealousy.context)||!plain(nextJealousy.answers))) throw new Error('Формат ответов не поддерживается.');
  const oldSlot=active;
  const localPassword=account&&diskEnabled?storagePassword:'';
  const localOptions={enabled:deviceCloudEnabled,savedAt:localSavedAt};
  leaveProfile();
  if(localPassword){diskEnabled=true;storagePassword=localPassword;deviceCloudEnabled=localOptions.enabled;localSavedAt=localOptions.savedAt;}
  resumeCloudStudy=restoredStudy;
  if(oldSlot!==null) localWithdraw(oldSlot);
  if(nextProfile) {
    profile=nextProfile;active=oldSlot??0;questionId=profile.cursor??'';questionSection=profile.section;
    safetyBlock ||= profile.unsafe;
    if(safetyBlock){shared=[null,null];sharedLocal=[false,false];resetTalk();}
  }
  selectModuleOwner('echo');selectModuleOwner('jealousy');
  const owner=profile?.id??null;
  const runs=validatedSavedRuns(data.runs,local);
  savedRuns.set(owner,intimate?.owner===owner?[...localRuns,...runs]:runs);
  questionBookmarks.set(owner,Array.isArray(data.bookmarks)?data.bookmarks.slice(0,40).filter(mark=>mark&&
    ['interview','echo','jealousy'].includes(mark.module)&&typeof mark.id==='string'&&/^[a-z0-9:-]{1,80}$/.test(mark.id)):[]);
  reportFavorites.set(owner,new Set(Array.isArray(data.favorites)?data.favorites.filter(id=>(analysisRules.some(rule=>rule.id===id)||catalogBridgeRules.some(rule=>rule[0]===id))):[]));
  echo={phase:'intro',index:0,answers:{},draft:validateJournalDraft(nextEcho.draft),journal:nextEcho.journal.map(entry=>Object.fromEntries(['category',...echoFields.map(([key])=>key)].map(key=>[key,entry[key]])))};
  for(const q of echoQuestions) {
    const value=nextEcho.answers[q.id];
    if(Number.isInteger(value)&&value>=0&&value<q.options.length) echo.answers[q.id]=value;
  }
  for(const q of echoPlan().filter(q=>q.subject)) {
    const value=nextEcho.answers[q.id];
    if(Number.isInteger(value)&&value>=0&&value<q.options.length) echo.answers[q.id]=value;
  }
  echo.index=Number.isInteger(nextEcho.index)?Math.max(0,Math.min(nextEcho.index,echoPlan().length-1)):0;
  jealousyReset();
  if(nextJealousy?.context) {
    Object.assign(jealousyFlow,{mode:'solo',context:nextJealousy.context,phase:'questions'});
    const assign=q=>{
      const value=nextJealousy.answers[q.id];
      if(Array.isArray(value)&&value.length&&value.length<=8&&value.every(n=>Number.isInteger(n)&&n>=-2&&n<jealousyChoices[q.group].length))
        jealousyFlow.answers[q.id]=value;
    };
    jealousyPlan().forEach(assign);
    jealousyPlan().filter(q=>q.detail).forEach(assign);
    jealousyFlow.index=Number.isInteger(nextJealousy.index)?Math.max(0,Math.min(nextJealousy.index,jealousyPlan().length-1)):0;
  }
}
function onlineSync(action,resume=false) {
  if(!online.config?.researchEnabled) return;
  const title={load:resume?'Открыть мои данные':'Открыть данные из облака',save:'Отправить облачную копию',delete:'Удалить облачную копию'}[action];
  if(!title) return;
  const description={
    load:resume?'':'Выбери, где продолжить, и введи личный пароль.',
    save:'Отдельный пароль шифрует ответы до отправки. Сохрани его, иначе открыть копию будет невозможно. Отправляется только открытый личный профиль, личный маршрут ревности и записи «Отголосков».',
    delete:'Обычная облачная копия и её история будут удалены. Открытые ответы, копии на устройствах и отчёты, отправленные друзьям, останутся.'
  }[action];
  const fields=action==='delete'?'':passwordField('Личный пароль',action==='save'?12:1,action==='save'?'new-password':'off');
  const localChoice=action==='load'&&getDisk('deeper-pending-'+online.member.user_id)?
    '<label class="option"><input type="checkbox" name="local-draft" checked> Продолжить с ответами на этом устройстве</label>'+
      '<label class="option"><input type="checkbox" name="discard-draft"> При открытии данных из облака удалить ожидающие изменения на этом устройстве</label>':'';
  openModal(title,(description?'<p>'+description+'</p>':'')+fields+localChoice+(resume&&action==='load'?'<details><summary>На личном устройстве</summary><label class="option"><input type="checkbox" name="protect-device"> Сохранять ответы и на этом устройстве</label><p>После закрытия браузера снова понадобится пароль.</p></details>':'<label class="option"><input type="checkbox" required> Подтверждаю действие</label>')+modalActions(resume?'Продолжить':'Подтвердить'),async form=>{
    if(action==='delete') {
      await cloudRequest('/rest/v1/research_snapshots?owner_id=eq.'+encodeURIComponent(online.member.user_id),{method:'DELETE'});
      online.version=null;
      savedCloudAt=null;
      putDisk('deeper-pending-'+online.member.user_id,null);
    } else {
      let current=null,reachable=navigator.onLine;
      if(reachable){
        try {
          current=(await cloudRequest('/rest/v1/research_snapshots?select=version,saved_at,data'))[0];
        } catch(error) {
          if(action!=='load'||!form.has('local-draft')||(error.status&&error.status<500))throw error;
          reachable=false;
        }
      }
      if(!reachable&&action==='save')throw new Error('Для первой отправки нужно подключение к интернету.');
      if(action==='load') {
        const password=form.get('password');
        const actor=online.member.user_id;
        const draft=form.has('local-draft')?await unseal(getDisk('deeper-pending-'+actor),password,'pending-sync'):null;
        if(!draft&&pendingAccountDraft()&&!form.has('discard-draft'))throw new Error('Чтобы заменить локальный черновик, подтверди его удаление.');
        let remote=null;
        if(current&&(!draft||draft.version===current.version))remote=await unseal(JSON.stringify(current.data),password,'sync');
        if(!remote&&!draft)throw new Error('Копия пока недоступна. Проверь подключение или выбери черновик.');
        if(draft&&draft.actor!==actor)throw new Error('Этот черновик принадлежит другому аккаунту.');
        const restored=draft?.data??remote;
        onlineRestore(restored);
        online.version=draft?draft.version:current?.version??null;
        if(!draft)putDisk('deeper-pending-'+actor,null);
        accountCopy=current??null;
        savedCloudAt=current?.saved_at??null;
        if(hasLegacyCloudArchive(remote)){
          cloudSaveError=true;setSyncStatus(legacyCloudArchiveMessage);
        }else if(!reachable||!draft||draft.version===(current?.version??null)){
          enableCloudAutosave(password,remote?canonicalSnapshot(remote):null,!draft);
        }else {cloudSaveError=true;setSyncStatus('Открыт локальный черновик. Есть другая облачная версия. Скачай нужные ответы перед заменой.');}
        if(form.has('protect-device')&&!encryptedAccountLocal()){
          storagePassword=password;diskEnabled=true;deviceCloudEnabled=Boolean(automaticSync);
          await persist();
        }
      } else {
        if(current&&online.version!==current.version) throw new Error('Сначала открой текущую облачную копию. Это защищает данные на другом устройстве от перезаписи.');
        const password=form.get('password');
        const snapshot=onlineSnapshot();
        if(current&&hasLegacyCloudArchive(await unseal(JSON.stringify(current.data),password,'sync')))throw new Error(legacyCloudArchiveMessage);

        if(!snapshot.profile)throw new Error('Сначала разблокируй личный профиль.');
        const encrypted=JSON.parse(await seal(snapshot,password,'sync'));
        const version=await cloudRpc('save_snapshot',{p_version:online.version??0,p_data:encrypted});
        if(!Number.isInteger(version)||version<1)throw new Error('Сервер не подтвердил версию.');
        online.version=version;
        savedCloudAt=new Date().toISOString();
        accountCopy={version:online.version,saved_at:savedCloudAt};
        enableCloudAutosave(password,canonicalSnapshot(snapshot));
      }
    }
    dialog.close();
    say('Готово.');
    if(resume&&action==='load')resumeSavedStudy();else go('account');
  });
}
function onlineAction(action,value) {
  if(securityAction(action,value)) return;
  if(!online.session) return;
  if(action==='cloud-agreements'){openAgreements(value).catch(error=>say(error.message));return;}
  if(action==='cloud-delete-account'){confirmAccountErasure();return;}
  if(action==='cloud-logout-others'){
    openModal('Завершить другие сеансы?', '<p>Текущая вкладка останется открытой. Другие устройства потеряют возможность обновить сеанс.</p>'+
      modalActions('Завершить'), async()=>{
        await cloudRequest('/auth/v1/logout?scope=others',{method:'POST'});
        if(online.security)await refreshSessionSecurity();
        dialog.close();go('account');say('Другие сеансы завершены.');
      });
    return;
  }
  if(automaticSync?.busy&&['cloud-sync','cloud-history','cloud-logout'].includes(action)){say('Дождись завершения текущего сохранения.');return;}
  if(action==='cloud-auto'){startAutomaticSync();return;}
  if(action==='cloud-auto-stop'){deviceCloudEnabled=false;stopAutomaticSync();persist();go('account');return;}
  if(action==='cloud-history'){showSnapshotHistory().catch(error=>say(error.message));return;}
  if(['cloud-round-accept','cloud-round-close'].includes(action)) {
    const accept=action==='cloud-round-accept';
    const apply=async()=>{
      await cloudRpc('manage_shared_round',{p_round:value,p_accept:accept});
      if(!accept) roundDrafts.delete(value);
      await onlineRefresh();if(dialog.open) dialog.close();go('account');
    };
    if(accept) apply().catch(error=>say(error.message));
    else openModal('Закрыть совместный вопрос?','<p>Вопрос и оба ответа будут удалены из этой беседы.</p>'+modalActions('Закрыть вопрос'),apply);
    return;
  }
  if(action==='cloud-sync'){stopAutomaticSync();onlineSync(value);return;}
  if(action==='cloud-copy-code'&&online.member) {
    navigator.clipboard.writeText(displayedFriendCode(online.member.friend_code)).then(()=>say('Код скопирован.')).catch(()=>say('Выдели код над кнопкой и скопируй его.'));
    return;
  }
  if(action==='cloud-rotate-code'&&online.member) {
    openModal('Заменить код дружбы?', '<p>Старый код перестанет принимать новые запросы. Действующие связи и отчёты сохранятся.</p>'+modalActions('Заменить'),async()=>{
      const next=await cloudRpc('rotate_friend_code');
      if(next==='limited') throw new Error('Лимит замен кода исчерпан. Попробуй через сутки.');
      if(next==='missing') throw new Error('Сначала сохрани имя.');
      await onlineRefresh();dialog.close();go('account');say('Код заменён.');
    });
    return;
  }
  if(action==='cloud-refresh') {onlineRefresh().then(()=>go('account')).catch(error=>say(error.message));return;}
  const labels={'cloud-remove':'Удалить связь и отозвать обмен', 'cloud-revoke':'Отозвать доступ к отчёту', 'cloud-logout':'Выйти из аккаунта'};
  const perform=async()=>{
    if(action==='cloud-accept'||action==='cloud-remove') await cloudRpc('manage_friend',{p_friend:value,p_accept:action==='cloud-accept'});
    if(action==='cloud-revoke') await cloudRequest('/rest/v1/research_shares?id=eq.'+encodeURIComponent(value),{method:'DELETE'});
    if(action==='cloud-logout') {
      if(draftTimer)await persist();
      await saveQueue;
      if(automaticSync&&profile){
        const local=serializedSnapshot();
        if(local!==automaticSync.saved&&local!==automaticSync.recovered){
          const {actor,password,key}=automaticSync;
          putDisk('deeper-pending-'+actor,await seal({actor,version:online.version,data:JSON.parse(local)},password,'pending-sync',key));
        }
      }
      stopAutomaticSync();
      try {await cloudRequest('/auth/v1/logout?scope=local',{method:'POST'});} catch { /* Always clear this device. */ }
      forgetAccountSession();
      clearAccountScreen();
    } else await onlineRefresh();
    if(dialog.open) dialog.close();
    go('account');
  };
  if(labels[action]) openModal(labels[action],
    '<p>'+({ 'cloud-remove':'Связь будет удалена. Все отчёты, которыми вы обменялись через сервис, перестанут быть доступны.',
      'cloud-revoke':'Друг больше не сможет открыть этот отчёт в приложении.',
      'cloud-logout':'Открытые ответы и записи этой вкладки будут очищены. Сохрани нужное перед выходом.'})[action]+'</p>'+modalActions('Подтвердить'),perform);
  else if(action==='cloud-accept') perform().catch(error=>say(error.message));
}
async function onlineSubmit(form,event) {
  if(online.saveBusy) return;
  online.saveBusy=true;
  try {
    if(form.id==='cloud-auth') await onlineAuth(form,event.submitter?.value||'signin');
    if(form.id==='cloud-mfa-login')await onlineSignInMfa(form);
    if(form.id==='cloud-recovery'||form.id==='cloud-password')await authManagement(form);
    if(form.id==='cloud-round'||form.classList.contains('cloud-round-answer')) await onlineRoundSubmit(form,event);
    if(form.id==='cloud-name') {
      await cloudRpc('save_member',{p_name:new FormData(form).get('name')});
      await onlineRefresh();
      if(profile&&accountIdentity()){profile.name=online.member.display_name;persist();}
      go('account');
    }
    if(form.id==='cloud-friend') {
      const result=await cloudRpc('request_friend',{p_code:new FormData(form).get('code')});
      if(result==='limited') throw new Error('Слишком много попыток. Попробуй через 15 минут.');
      if(result==='invalid') throw new Error('Код не найден или это твой собственный код.');
      if(result!=='requested') throw new Error('На сервере требуется обновление кодов дружбы.');
      await onlineRefresh();go('account');say('Запрос отправлен.');
    }
  } catch(error) {say(error.message);}
  finally {online.saveBusy=false;}
}

const chapters = [{"title": "Детство и семья", "description": "Воспоминания, атмосфера дома и люди, рядом с которыми было спокойно.", "items": [["s", "Насколько предсказуемой ты помнишь атмосферу дома?"], ["s", "Насколько свободно ты мог(ла) показывать огорчение взрослым?"], ["m", "Как взрослые обычно реагировали на твои ошибки?", "Помогали разобраться", "Давали время", "Ругали", "Сравнивали с другими", "Реагировали по-разному"], ["s", "Насколько часто тебе казалось, что одобрение нужно заслужить?"], ["o", "Какие обязанности в детстве казались тебе посильными, а какие занимали слишком много сил?"], ["s", "Насколько взрослые уважали твоё желание побыть наедине с собой?"], ["o", "К кому ты могла обратиться за поддержкой? Можно описать качества человека без имени."], ["o", "Какое обычное воспоминание из детства до сих пор даёт тебе ощущение опоры?"], ["o", "Какие способы заботы из твоей семьи ты хотела бы сохранить?"], ["s", "Насколько понятными тебе казались правила дома?"], ["o", "Есть ли реакция сегодня, которую ты сама связываешь с прошлым? Что ещё могло на неё повлиять?"], ["s", "Насколько безопасно было дома просить помощи?"]]}, {"title": "Восприятие себя", "description": "Отношение к себе, ошибкам и собственным потребностям.", "items": [["s", "Насколько легко тебе сохранять хорошее отношение к себе после ошибки?"], ["m", "Какие мысли возникают, когда ты замечаешь ошибку?", "Можно исправить", "Все ошибаются", "Нужно срочно всё исправить", "Мне стыдно", "Я думаю о последствиях"], ["s", "Насколько легко тебе принимать комплименты?"], ["s", "Насколько свободно ты просишь помощи, когда она тебе нужна?"], ["o", "По чему ты замечаешь разницу между виной за поступок и стыдом за себя?"], ["s", "Как часто тебе трудно остановиться, когда результат уже достаточно хорош?"], ["o", "Какая потребность у тебя особенно легко отодвигается на потом?"], ["o", "За что ты ценишь себя вне работы, учёбы и отношений?"], ["s", "Насколько легко поверить, что отношение близкого человека к тебе сохранилось после твоей ошибки?"], ["o", "Что ты сказала бы подруге в ситуации, где к себе бываешь строга?"], ["o", "Когда требовательность к себе тебе помогает?"]]}, {"title": "Привязанность и близость", "description": "Доверие, уязвимость и право на собственный ритм.", "items": [["m", "Если после сложного разговора близкий человек просит побыть наедине с собой, что ты замечаешь у себя?", "Хочется уточнить, когда мы вернёмся к разговору", "Мне тоже нужна пауза", "Тревожусь о контакте", "Мне спокойно", "Зависит от того, как она об этом говорит"], ["s", "Насколько комфортно тебе говорить в паре о том, в чём ты особенно уязвим(а)?"], ["s", "Как часто тебе хочется услышать подтверждение, что между вами всё в порядке?"], ["s", "Насколько легко тебе сохранять свои планы, когда у партнёра или партнёрши свои дела?"], ["o", "Как ты отличаешь приятную самостоятельность от одиночества?"], ["s", "Насколько легко доверять обещанию вернуться к разговору позже?"], ["s", "Как часто неопределённость вызывает у тебя страх отвержения или потери контакта?"], ["o", "В какие моменты эмоциональная близость тебе особенно приятна?"], ["o", "По каким действиям ты понимаешь, что партнёрше можно доверять?"], ["o", "Как ты предпочитаешь договариваться о связи, когда вы проводите время порознь?"], ["s", "Насколько легко открыться после того, как тебя неправильно поняли?"]]}, {"title": "Эмоциональные реакции", "description": "Что происходит в стрессе и как возвращается равновесие.", "items": [["m", "Когда тебе тяжело, какой отклик близкого человека помогает?", "Выслушать", "Предложить конкретную помощь", "Уточнить, как я себя чувствую", "Побыть рядом молча", "Дать мне время одной"], ["m", "Что ты обычно замечаешь в себе в первые минуты стресса?", "Замолкаю", "Хочу немедленно решить вопрос", "Сильнее чувствую тело", "Хочу поговорить", "Медленнее соображаю"], ["s", "Насколько легко назвать своё чувство, пока оно сильное?"], ["m", "Что помогает прийти в себя после напряжения?", "Прогулка или движение", "Тишина", "Разговор", "Письменные заметки", "Сон или еда", "Решение конкретной задачи"], ["o", "Как повышенный голос влияет на твою способность продолжать разговор?"], ["o", "Какая обратная связь воспринимается легче и почему?"], ["s", "Насколько часто ты откладываешь выражение чувств до более удобного момента?"], ["o", "Как ты сообщаешь партнёрше, что у тебя мало сил?"], ["o", "Что помогает выдерживать неопределённость, пока решения ещё нет?"], ["o", "Какие признаки говорят тебе, что лучше отложить сложный разговор?"], ["o", "Когда молчание даёт тебе время собраться?"], ["o", "Как ты предпочитаешь возвращаться к разговору после паузы?"]]}, {"title": "Забота, помощь и подарки", "description": "Поддержка, деньги и возможность самой решать, что тебе подходит.", "items": [["s", "Насколько комфортно тебе принимать помощь, которую предлагают без твоей просьбы?"], ["m", "Если в паре тебе предлагают решить твою проблему без твоей просьбы, какое чувство появляется первым?", "Облегчение", "Радость", "Неловкость", "Раздражение", "Тревогу", "Любопытство к её предложению"], ["m", "Что может появиться, когда близкий человек дарит дорогой подарок?", "Радость", "Неловкость", "Ощущение долга", "Тревога о бюджете", "Сомнение, можно ли отказаться", "Желание обсудить условия"], ["s", "Насколько легко тебе напрямую попросить о практической помощи в паре?"], ["o", "В чём для тебя разница между подарком и финансовой помощью?"], ["s", "Как часто при просьбе о помощи ты переживаешь, что можешь стать обузой?"], ["o", "Какие задачи тебе нравится решать самой, даже если доступна помощь?"], ["s", "Насколько часто ты соглашаешься помогать, когда у тебя самой мало сил?"], ["o", "По чему ты узнаёшь, что забота стала слишком настойчивой?"], ["m", "Как тебе комфортнее получать предложение помощи?", "Прямой вопрос перед действием", "Два-три варианта на выбор", "Предложение без ожидания ответа сразу", "Помощь после моей просьбы", "Сначала просто выслушать"], ["s", "Насколько легко сказать, что помощь сейчас не нужна?"], ["o", "Что помогает тебе поверить, что за подарок от тебя ничего не ждут?"], ["o", "О каких расходах или подарках ты хотела бы договариваться заранее?"], ["o", "Как тебе самой нравится заботиться о партнёрше?"], ["o", "Когда небольшая помощь для тебя ценнее большого жеста?"], ["o", "Что тебе важно услышать, если ты отказываешься от помощи?"]]}, {"title": "Конфликты и коммуникация", "description": "Разногласия, паузы и восстановление разговора.", "items": [["m", "Что помогает начать сложный разговор?", "Коротко назвать тему заранее", "Обсудить сразу", "Договориться о времени", "Начать с сообщения", "Сначала успокоиться"], ["m", "Что помогает восстановить контакт после ссоры?", "Признать конкретный поступок", "Услышать, что меня поняли", "Побыть рядом", "Согласовать следующий шаг", "Дать друг другу немного времени"], ["s", "Насколько легко тебе сказать в паре, что тебя что-то задело?"], ["s", "Насколько легко признать свою ошибку, оставаясь при своих потребностях?"], ["o", "Как ты обычно понимаешь, что партнёрша хочет услышать тебя, даже если не согласна?"], ["s", "Как часто ты откладываешь разговор из опасения её обидеть?"], ["o", "В каких ситуациях тебе легче обсудить всё сразу?"], ["o", "Что делает паузу в ссоре понятной и спокойной?"], ["o", "Как ты отличаешь желание помириться от готовности извиниться за конкретный поступок?"], ["o", "Как тебе комфортнее выражать недовольство?"], ["o", "Как вы замечаете, что разговор снова стал безопасным для обеих?"]]}, {"title": "Любовь и потребности", "description": "Нежность, внимание и ощущение, что тебя слышат.", "items": [["m", "Какие знаки внимания особенно ценны для тебя сейчас?", "Нежность по согласию", "Тёплые слова", "Совместное время", "Помощь в делах", "Внимание к деталям", "Подарки", "Уважение личного времени"], ["o", "В каких ситуациях тебе важнее, чтобы тебя выслушали, чем предложили решение?"], ["s", "Насколько свободно ты говоришь, какой нежности тебе хочется сейчас?"], ["o", "Что помогает тебе чувствовать эмоциональную доступность партнёрши?"], ["o", "От какого небольшого знака внимания тебе тепло?"], ["o", "Как тебе удобнее просить о совместном времени?"], ["o", "Что делает слова поддержки убедительными для тебя?"], ["o", "Как меняются твои потребности в загруженные дни?"], ["o", "В какой обстановке тебе легче говорить о важном для тебя?"], ["o", "Как ты замечаешь, что партнёрша тебя услышала?"]]}, {"title": "Границы и самостоятельность", "description": "Право на отказ, личное время и совместные решения.", "items": [["m", "Какие решения тебе важно согласовывать заранее?", "Крупные траты", "Совместные планы", "Визиты и гости", "Публичность отношений", "Использование личных вещей", "Общие обязательства"], ["s", "Насколько свободно ты говоришь «нет» в отношениях?"], ["s", "Насколько легко тебе принять отказ, когда тебе очень хотелось согласия?"], ["o", "Что помогает тебе попросить о личном времени?"], ["o", "Какой финансовый вопрос ты хотела бы заранее обсудить?"], ["o", "В каких повседневных решениях тебе важна самостоятельность?"], ["o", "Как ты предпочитаешь договариваться о публичности ваших отношений в разных местах?"], ["o", "Как партнёрша может уважительно уточнить твою границу?"], ["o", "Какие обстоятельства вне пары влияют на ощущение безопасности рядом с другими людьми?"], ["o", "Какого участия ты хочешь от партнёрши в решениях, которые касаются только тебя?"]]}, {"title": "Сильные стороны и ресурсы", "description": "Навыки, люди и опыт, на которые ты можешь опираться.", "items": [["m", "Какие качества помогают тебе поддерживать контакт?", "Сочувствие", "Чувство юмора", "Готовность слушать", "Самостоятельность", "Гибкость", "Умение уважать границы", "Готовность восстановить контакт"], ["o", "Вспомни недавний момент взаимной поддержки. Что помогло?"], ["o", "На кого или на что ты можешь опереться в трудный день?"], ["s", "Насколько тебе удаётся замечать чувства другого человека в паре и помнить о своих?"], ["o", "Как вы находите новые способы договариваться, когда старые перестают работать?"], ["o", "В каких ситуациях юмор помогает вам сблизиться?"], ["o", "Когда тебе удалось защитить важную для тебя границу?"], ["o", "Каким своим способом справляться с напряжением ты довольна?"], ["o", "Какое качество ваших отношений ты хотела бы сохранить?"], ["o", "Какую тему ты сама хотела бы изучить глубже?"]]}];
const refs = [
 ["WHO · ACE-IQ","https://www.who.int/publications/m/item/adverse-childhood-experiences-international-questionnaire-(ace-iq)"],
 ["Hughes и соавт. · Неблагоприятный детский опыт","https://pubmed.ncbi.nlm.nih.gov/29253477/"],
 ["Baldwin и соавт. · Ретроспективные и проспективные оценки","https://pubmed.ncbi.nlm.nih.gov/30892562/"],
 ["Hofmann и соавт. · Обзор метаанализов КПТ","https://pubmed.ncbi.nlm.nih.gov/23459093/"],
 ["Fraley и соавт. · ECR-RS","https://labs.psychology.illinois.edu/~rcfraley/measures/relstructures.htm"],
 ["Gross · Регуляция эмоций","https://doi.org/10.1080/1047840X.2014.940781"],
 ["Laurenceau и соавт. · Близость и отзывчивость","https://pubmed.ncbi.nlm.nih.gov/9599440/"],
 ["Rathgeber и соавт. · Метаанализ парной терапии","https://pubmed.ncbi.nlm.nih.gov/29781200/"],
 ["Gottman и соавт. · Исследование однополых пар","https://pubmed.ncbi.nlm.nih.gov/14567652/"],
 ["Cao и соавт. · Стресс меньшинств и отношения","https://pubmed.ncbi.nlm.nih.gov/28989184/"],
 ["Rempel и соавт. · Доверие в близких отношениях","https://doi.org/10.1037/0022-3514.49.1.95"]
];
const branches = [
 ['4-0','low','В каких обстоятельствах помощь без просьбы особенно неудобна? Влияют ли человек, объём помощи или возможность отказаться?'],
 ['4-0','low','Появляется ли ожидание ответной услуги или опасение потерять свободу выбора? Что в конкретной ситуации говорит за и против?'],
 ['4-0','low','Бывает ли, что похожая помощь приятна? Что тогда меняется и как ты сама объясняешь разницу?'],
 ['4-0','high','Какие условия делают помощь без просьбы приятной? Где проходит граница, после которой стоит сначала спросить?'],
 ['4-0','mid','От чего зависит твоё отношение к предложению помощи? Сравни два обычных случая.'],
 ['4-1','mixed','Если у тебя возникали разные чувства к одному предложению, что было приятным и что вызывало напряжение?'],
 ['4-2','gift','Если возникает мысль об обязательстве или расходах, какой разговор до подарка мог бы сделать условия яснее?'],
 ['4-2','joy','Что помогает сохранить радость от подарка, если его цена неожиданна?'],
 ['4-5','high','По каким признакам ты понимаешь, что помогать тебе готовы добровольно?'],
 ['4-7','high','Как ты замечаешь, что у тебя самой заканчиваются силы? Что было бы удобно ответить на просьбу в этот момент?'],
 ['2-0','pause','Какое сообщение от партнёрши сделало бы паузу более понятной?'],
 ['2-0','mixed','Вспомни два разных случая дистанции без подробностей. Что делало одну паузу спокойнее другой?'],
 ['3-1','mixed','Какие признаки помогают понять, что сейчас лучше взять паузу, а когда легче сделать конкретный шаг?'],
 ['5-0','timing','От чего зависит удобное время разговора? Как обозначить готовность вернуться к теме?'],
 ['6-0','mixed','Если в разные дни важны разные знаки внимания, как можно дать об этом знать?'],
 ['7-1','low','В каких ситуациях сказать «нет» проще? Что тогда помогает сохранить свободу выбора?'],
 ['0-0','low','Если хочется продолжить, что или кто добавляли предсказуемости? Можно ответить без описания событий.'],
 ['1-0','low','Что в реакции на ошибку зависит от её последствий, а что от того, как с тобой разговаривают?']
];
const lenses = [
 ['Опыт и опоры детства','Ретроспективный рассказ отражает доступные воспоминания. В исследованиях ретроспективные и проспективные оценки детского опыта совпадают ограниченно.','Разные периоды жизни, разные взрослые, нынешняя перспектива','Что из того, что помогало тогда, ты хотела бы сохранить сейчас?','Если тебе комфортно, назови один способ поддержки, который ценишь сегодня.',[0,1,2]],
 ['Отношение к себе','В КПТ обычно различают событие, его интерпретацию и эмоциональный отклик. Исследования эффективности КПТ относятся к структурированной терапии.','Цена конкретной ошибки, усталость, ожидания на работе или дома','Как ответ меняется, если та же ошибка случается у близкой подруги?','Попроси сначала уточнить, как ты сама видишь ситуацию.',[3]],
 ['Близость и доверие','В ECR-RS тревожность привязанности и избегание близости рассматриваются раздельно, и ответы могут различаться в разных отношениях.','История недавних разговоров, надёжность обещаний, потребность в отдыхе','Что делает короткую дистанцию спокойной, а что оставляет неопределённость?','Если берёте паузу, обозначьте, как снова свяжетесь.',[4,6,10]],
 ['Стресс и равновесие','В модели Гросса способы регуляции могут включаться на разных этапах эмоциональной реакции, от выбора ситуации до изменения ответа на неё.','Интенсивность нагрузки, физическое самочувствие, обстановка','По какому раннему признаку ты замечаешь, что тебе нужен отдых?','Назови один признак перегрузки и один способ, которым тебе удобно вернуться к разговору.',[5]],
 ['Забота и подарки','Работы об отзывчивости связывают чувство близости с ощущением, что тебя поняли и откликнулись на твои потребности. О подарках эти работы прямых выводов не дают.','Стоимость и бюджет, договорённости о взаимности, привычки, свобода сказать «нет»','В каких условиях один и тот же жест меняет смысл?','Перед помощью уточните, нужен ли отклик, действие или время подумать. Для дорогих подарков можно отдельно обсудить бюджет.',[6,10]],
 ['Разногласия и восстановление','Исследования однополых пар описывают взаимосвязи способов взаимодействия и удовлетворённости на уровне выборки. Метаанализ парной терапии касается работы со специалистом.','Срочность вопроса, усталость, предыдущий опыт возвращения к сложным темам','Какой признак даёт понять, что ты готова снова говорить?','Попробуйте сформулировать один сигнал паузы и один сигнал готовности вернуться.',[7,8]],
 ['Эмоциональные потребности','В исследованиях близости важны и самораскрытие, и воспринимаемая отзывчивость партнёрши в конкретном взаимодействии.','Обстановка, уровень энергии, длительность разлуки, согласие на прикосновение','Как твои предпочтения меняются в спокойный и трудный день?','Попроси об одном конкретном знаке внимания на этой неделе.',[6]],
 ['Границы и самостоятельность','Исследования стресса меньшинств связывают стигму и дискриминацию с благополучием отношений на уровне выборок. Решения о публичности могут зависеть от контекста и безопасности.','Реальные риски среды, особенности бюджета, прошлые договорённости','Какая граница действует всегда, а какая зависит от места или людей?','Согласуйте, о чём спрашивать заранее, включая публичность отношений.',[9,10]],
 ['Сильные стороны и ресурсы','Исследования близости выделяют вклад отклика и понимания в субъективное переживание контакта.','Доступное время, поддерживающее окружение, привычки, которые вы выработали вместе','Какой ресурс ты хотела бы использовать и в более напряжённый день?','Вспомните один разговор, в котором обе чувствовали себя услышанными, и назовите конкретное действие, которое помогло.',[6,8]]
];
const topics = [
 ['6-0','Знаки внимания','Какое проявление любви особенно важно тебе на этой неделе?','Что из этого тебе хочется попросить прямо сейчас?','Давайте выберем один небольшой жест на эту неделю.'],
 ['4-13','Как мы проявляем заботу','Какой способ заботы естественен для тебя и как ты узнаёшь, что он подходит партнёрше?','Как проверить, что жест сейчас уместен?','Я хочу позаботиться о тебе. Можно уточнить, что тебе сейчас подходит?'],
 ['4-9','Предложение помощи','Как мне понять, что тебе действительно нужна помощь?','Как ты дашь понять, что пока хочешь попробовать сама?','Тебе сейчас нужно, чтобы я выслушала, предложила варианты или помогла делом?'],
 ['4-2','Подарки и взаимность','Как можно дарить друг другу подарки так, чтобы обеим было спокойно?','Когда цену или условия хочется обсудить заранее?','Мне хочется тебя порадовать. Давай договоримся, уместен ли сейчас такой подарок.'],
 ['3-0','Поддержка в стрессе','Как ты хочешь, чтобы я откликнулась, когда тебе тяжело?','Как понять, что этот способ стоит поменять?','Я рядом. Хочешь, побуду здесь или дам тебе время?'],
 ['3-3','Восстановление равновесия','Что помогает тебе восстановиться после напряжённого дня?','Сколько времени тебе обычно хочется оставить для себя?','Давай дадим себе немного времени и уточним позже, чего нам хочется.'],
 ['2-0','Близость и личное пространство','Что тебе важно услышать, если одной из нас нужно побыть наедине с собой?','Как обеим узнать, что момент вернуться к контакту наступил?','Я хочу побыть одна. Давай я напишу тебе через час.'],
 ['5-0','Начало сложного разговора','Как договориться о времени, когда обе готовы говорить?','Какие темы требуют предупреждения заранее?','Есть тема, которую хочется обсудить. Тебе удобно сегодня вечером?'],
 ['5-9','Выражение недовольства','Как мне сказать, что меня что-то задело, чтобы мы обе могли говорить свободно?','Что помогает дослушать друг друга, если вы не согласны?','Когда случилось это, я расстроилась. Можно рассказать, что важно для меня?'],
 ['5-1','Возвращение к контакту','Что тебе хотелось бы услышать после сложного разговора?','Как выглядит первый посильный шаг навстречу?','Я хочу вернуться к тому, что произошло. Тебе сейчас подходит?'],
 ['7-0','Личные и финансовые границы','О чём нам важно спрашивать друг друга заранее?','Есть ли границы, которые меняются в зависимости от обстановки?','Я хочу сначала спросить, удобно ли тебе, если я так поступлю.'],
 ['7-5','Самостоятельность','В каких решениях тебе нужно больше пространства для собственного выбора?','Как можно показать поддержку и оставить выбор тебе?','Я могу помочь, если захочешь. Решение за тобой.'],
 ['8-0','То, на что можно опереться','Какое наше умение помогло нам недавно и как его сохранить?','Когда ты особенно замечаешь это качество?','Мне помогло то, как мы тогда поговорили. Давай вспомним, что сработало.']
];
const guideFields = [
 ['Как меня поддерживать',['3-0','3-3']],
 ['Как понять, что мне тяжело',['3-1','3-7']],
 ['Чего лучше не делать без моего согласия',['7-0','4-8']],
 ['Как предлагать мне помощь',['4-9','4-15']],
 ['Как разговаривать со мной во время конфликта',['5-0','5-7']],
 ['Что помогает мне чувствовать себя любимым человеком',['6-0','6-4']],
 ['Что помогает мне чувствовать себя в безопасности',['6-9','7-8']],
 ['Когда мне нужно личное пространство',['7-3','2-4']],
 ['Как лучше обсуждать сложные темы',['5-9','5-1']],
 ['Что мне хочется объяснить близким',['8-8','8-9']],
 ['Как я воспринимаю подарки',['4-2','4-4']],
 ['Что может вызвать эмоциональные ассоциации',[]]
];

'use strict';
const app = document.querySelector('#app');
const dialog = document.querySelector('#dialog');
const status = document.querySelector('#status');
const bank = {};
const base = chapters.flatMap((chapter, section) => chapter.items.map(([kind, prompt, ...options], position) => {
  const id = section + '-' + position;
  return bank[id] = {id, section, kind, prompt, options};
}));
const branchMap = new Map();
branches.forEach(([parent, rule, prompt], index) => {
  const id = 'f' + index;
  bank[id] = {id, section:bank[parent].section, kind:'o', prompt, options:[]};
  const followers = branchMap.get(parent) ?? [];
  followers.push({id, rule});
  branchMap.set(parent, followers);
});
const special = ['Не знаю','Зависит от ситуации','Не помню','Не хочу отвечать','Хочу обсудить это позже','Ко мне это не относится'];
const icons = {
  home:'M3 11l9-8 9 8v9H3z M9 20v-6h6v6', user:'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8',
  book:'M12 5c-3-2-7-2-9-1v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-2-1-6-1-9 1v15', file:'M6 3h8l4 4v14H6z M9 11h6m-6 4h6',
  share:'M12 16V3m-4 4 4-4 4 4M5 12v8h14v-8', pair:'M8 16a5 5 0 1 1 0-10 5 5 0 0 1 0 10zm8 2a5 5 0 1 1 0-10 5 5 0 0 1 0 10z',
  chat:'M21 11a8 8 0 0 1-8 8H5l2-3a8 8 0 1 1 14-5z M9 11h6',
  lock:'M6 10h12v10H6z M8 10V7a4 4 0 0 1 8 0v3 M12 14v2', sun:'M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2m0-14-2 2M7 17l-2 2 M12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8',
  arrow:'M4 12h15m-5-5 5 5-5 5', back:'M20 12H5m5-5-5 5 5 5', leaf:'M5 19C3 9 10 4 20 4c0 11-5 16-13 13m-3 4L15 10',
  moon:'M19 15A8 8 0 0 1 9 5a8 8 0 1 0 10 10z M17 3v6m-3-3h6', menu:'M4 6h16M4 12h16M4 18h16', settings:'M5 6h14M5 12h14M5 18h14M9 4v4m6 2v4m-5 2v4',
  roots:'M12 21V9m0 5c-1-5-5-7-9-7 0 5 4 8 9 7zm0 0c1-5 5-7 9-7 0 5-4 8-9 7', spark:'M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z',
  wave:'M2 13h4l3-7 4 12 3-5h6', gift:'M4 10h16v10H4zm-1-4h18v4H3zm9 0v14M12 6C3 6 8-2 12 6zm0 0c9 0 4-8 0 0z',
  shield:'M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z', compass:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zm4-13-2 6-6 2 2-6z'
};
const sectionIcons = ['roots','spark','pair','wave','gift','chat','moon','shield','leaf'];
const icon = name => '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="' + icons[name] + '"/></svg></span>';
const escape = value => String(value ?? '').replace(/[&<>"']/g, character => ({
  '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
})[character]);
const btn = (label, action, style='', symbol='') => helpControl('<button type="button" class="btn '+ style +'" data-action="'+ action +'">'+ (symbol ? icon(symbol) : '') + escape(label) +'</button>', actionHelp[action]?action:action.split(':')[0]);
const link = (url, label) => '<a href="'+escape(url)+'" target="_blank" rel="noopener noreferrer">'+escape(label)+'</a>';
const heading = (title, description, label='') => '<header class="intro">'+(label?'<p class="eyebrow">'+label+'</p>':'')+'<h1>'+title+'</h1><p class="muted">'+description+'</p></header>';
const titled = (title, description='') => '<div class="section-title"><div><h2>'+title+'</h2>'+(description?'<p class="muted small">'+description+'</p>':'')+'</div></div>';
const notice = content => '<div class="notice">'+content+'</div>';
const routes = {
  library:['Библиотека','book'], 'help-navigation':['Помощь и навигация','book'],
  'close-access-page':['Настройки доступа','lock'], home:['Главная','home'], agreements:['Совместные договорённости','chat'], 'my-research':['Мои результаты','file'], portrait:['Мой портрет','spark'], 'my-data':['Мои данные','shield'], 'friends-visibility':['Что видят мои друзья','share'], demo:['Демонстрация','book'],connections:['Приватность и события','lock'], 'compare':['Сравнение с друзьями','pair'],'close-people':['Близкие люди','pair'], catalog:['Исследования','book'], interview:['Знакомство с собой','book'], report:['Личное интервью','file'],
  share:['Как меня понимать','share'], together:['Наш общий мир','pair'], talk:['Разговор вдвоём','chat'],
  jealousy:[jealousyTitle,'pair'], echo:[echoTitle,'moon'], world:['Мой внутренний мир','moon'], insights:['Графики и отчёты','file'], account:['Аккаунт и друзья','pair'], science:['Научная база','leaf'], settings:['Профиль','settings']
};
let route = 'home';
let active = null;
let profile = null;
let storagePassword = '';
let diskEnabled = false;
let saveQueue = Promise.resolve();
let pendingSaves = 0;
let working = false;
let questionId = '';
let questionSection = null;
let requestedSection = null;
let phoneMenu = false;
let shared = [null,null];
let sharedLocal = [false,false];
let talkState = null;
let agreements = [];
let safetyBlock = false;
let statusTimer;
const sessionVault = [null,null];
const profileKey = slot => 'deeper-words-v1-' + slot;
let accountCopy=null;
let guestInMemory=null;
let localSavedAt=null;
let deviceCloudEnabled=false;
function accountIdentity(){
  const owner=online.session?.user?.id;
  return owner&&online.member?.user_id===owner?owner:null;
}
function profileStorageKey(slot){
  const owner=accountIdentity();
  return owner?'deeper-account:'+online.config.url+':'+owner:profileKey(slot);
}
function freshAccount(){
  const owner=accountIdentity();
  return {...fresh(0),id:owner,accountOwner:owner,name:online.member.display_name};
}
function openAccountRecord(record){
  profile=record;active=0;questionId=record.cursor??'';questionSection=record.section;
  safetyBlock=record.unsafe===true;
  selectModuleOwner('echo');selectModuleOwner('jealousy');
}
function encryptedAccountLocal(){
  return accountIdentity()?getDisk(profileStorageKey(0)):null;
}
function pendingAccountDraft(){
  const owner=accountIdentity();
  return online.config?.researchEnabled&&owner?getDisk('deeper-pending-'+owner):null;
}
function accountUnlock(destination='home'){
  const copy=encryptedAccountLocal();
  if(!copy)return;
  const owner=accountIdentity();
  openModal('Открыть мои данные',
    '<p>Ты уже в аккаунте. Личный пароль открывает зашифрованные ответы и возвращает к сохранённому вопросу.</p>'+passwordField('Личный пароль')+(profile?
      '<label class="option"><input type="checkbox" required> Заменить открытый прогресс данными этой копии</label>':'')+
    modalActions('Продолжить'),async fields=>{
    if(automaticSync?.busy)throw new Error('Дождись завершения текущего сохранения.');
    const password=fields.get('password');
    const data=await unseal(copy,password,'account-local');
    if(accountIdentity()!==owner||data.profile?.accountOwner!==owner)throw new Error('Копия принадлежит другому аккаунту.');
    stopAutomaticSync();
    onlineRestore(data,true);
    storagePassword=password;diskEnabled=true;localSavedAt=data.localSavedAt??null;localSaveVerified=true;
    deviceCloudEnabled=data.autoCloud===true;
    dialog.close();resumeDeviceCloud(data,password);
    if(destination==='resume')resumeSavedStudy();else go(destination);
  });
}
function legacyTransfer(){
  const owner=accountIdentity();
  if(!owner||!mayImportLegacy())return;
  const sources=[0,1].filter(slot=>getDisk(profileKey(slot))||sessionVault[slot]);
  const options=sources.map(slot=>'<option value="'+slot+'">Ранее сохранённая копия '+(slot+1)+'</option>');
  if(guestInMemory)options.push('<option value="guest">Гостевой сеанс перед входом</option>');
  openModal('Перенести прежние ответы','<p>Перенеси одну свою копию в пустой аккаунт. Исходная копия сохранится. Для зашифрованного файла браузера введи прежний пароль.</p>'+
    '<label class="field">Какую копию перенести<select name="source">'+options.join('')+'</select></label>'+
    '<label class="field">Пароль старой копии<input name="old-password" type="password" maxlength="256"></label>'+
    passwordField('Пароль для новой локальной копии',12,'new-password')+
    '<label class="option"><input type="checkbox" required> Это мои ответы. Согласен перенести их в этот аккаунт</label>'+
    modalActions('Перенести'),async fields=>{
      const source=fields.get('source');
      const guest=source==='guest'?structuredClone(guestInMemory):null;
      const slot=sources.find(index=>String(index)===source);
      if(!guest&&slot===undefined)throw new Error('Выбери доступную копию.');
      const former=validateProfile(guest?.profile??await unseal(sessionVault[slot]??getDisk(profileKey(slot)),fields.get('old-password'),'private'));
      if(former.accountOwner&&former.accountOwner!==owner)throw new Error('Эти ответы связаны с другим аккаунтом.');
      if(accountIdentity()!==owner||!mayImportLegacy())throw new Error('В аккаунте уже есть данные. Перенос остановлен.');
      const record={...former,accountOwner:owner,name:online.member.display_name,id:former.accountOwner===owner?former.id:owner};
      const data=guest?{...guest,profile:record}:{profile:record,echo:record.catalog.personal.echo??{phase:'intro',index:0,answers:{},journal:[]},jealousy:record.catalog.personal.jealousy};
      const password=fields.get('password');
      const envelope=await seal(data,password,'account-local');
      putDisk(profileStorageKey(0),envelope);
      onlineRestore(data,true);
      storagePassword=password;diskEnabled=true;localSavedAt=new Date().toISOString();
      dialog.close();go('home');say('Ответы перенесены. Исходная копия сохранена.');
    });
}
function mayImportLegacy(){
  if(!accountIdentity()||encryptedAccountLocal()||pendingAccountDraft()||accountCopy!==null||automaticSync||safetyBlock)return false;
  return !profile||!(Object.keys(profile.answers).length||Object.keys(profile.catalog?.answers??{}).length||
    Object.keys(profile.catalog?.progress??{}).length||Object.keys(profile.catalog?.drafts??{}).length||
    echo.journal.length||Object.keys(echo.answers).length||Object.keys(jealousyFlow.answers).length||
    Object.keys(profile.guide).length||collectionFor(savedRuns,[]).length||collectionFor(questionBookmarks,[]).length);
}
function legacyButton(){
  return mayImportLegacy()&&(guestInMemory||[0,1].some(slot=>getDisk(profileKey(slot))||sessionVault[slot]))?
    btn('Перенести прежние ответы','legacy-transfer','bare'):'';
}
function accountRestorePanel(){
  if(!accountIdentity())return '';
  const locked=!diskEnabled&&encryptedAccountLocal();
  return '<section class="panel"><div class="profile">'+accountAvatar(online.member)+'<div><h2>'+escape(online.member.display_name)+'</h2>'+
    '<p class="muted small" data-local-save-status>'+escape(saveStatus().label)+'</p></div></div>'+
    (locked?'<p class="small muted">Введи личный пароль, чтобы продолжить с сохранённого вопроса.</p>':'')+
    '<div class="actions">'+(locked?btn('Открыть мои данные','save-resume','primary'):'')+
    (online.config.researchEnabled&&(!profile||accountCopy)?btn(locked?'Открыть версию из облака':'Открыть мои данные','account-cloud-restore',locked?'':'primary'):'')+
    btn('Аккаунт и код дружбы','go:account','bare')+legacyButton()+'</div></section>';
}
const getDisk = key => { try {return localStorage.getItem(key);} catch {return null;} };
function putDisk(key, value) {
  if (value === null) localStorage.removeItem(key);
  else localStorage.setItem(key,value);
}
function say(message) {
  status.textContent = message;
  clearTimeout(statusTimer);
  statusTimer = setTimeout(()=>status.textContent='',5200);
}
function themeOptions(){
  return '<button class="btn bare theme-trigger" type="button" data-action="theme-open" aria-label="Оформление" aria-haspopup="dialog" title="Выбрать оформление">'+
    '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1-3.7 1.6 1.6 0 0 1 1-2.9H18a3 3 0 0 0 3-3c0-4.5-4-8.4-9-8.4Z"/><path stroke-linecap="round" stroke-width="2.4" d="M7.5 10h.1m3.3-3h.1m4.2 1.1h.1"/></svg>'+
    '<span>Оформление</span></button>';
}
function atlasMobileNav(){
  return '<nav class="atlas-mobile" aria-label="Быстрая навигация">'+
    [['home','Главная'],['catalog','Темы'],['portrait','Портрет'],['close-people','Близкие'],['settings','Профиль']].map(([key,title])=>
      '<button type="button" data-action="go:'+key+'" title="'+escape(routes[key][0])+'" aria-label="'+escape(routes[key][0])+'"'+(route===key?' aria-current="page"':'')+'>'+icon(routes[key][1])+'<span>'+title+'</span></button>').join('')+'</nav>';
}

const names = ['Гость','Второй участник'];
function fresh(slot) {
  return {version:1, id:crypto.randomUUID?.() ?? Array.from(crypto.getRandomValues(new Uint8Array(16))).join('-'),
    name:names[slot], answers:{}, cursor:null, section:null, done:false, selection:[], guide:{}, guideSelection:[], unsafe:false};
}
function openModal(title, content, formHandler) {
  dialog.innerHTML = '<form><h2 id="dialog-title">'+escape(title)+'</h2>'+content+'</form>';
  const form = dialog.querySelector('form');
  form.addEventListener('submit',async event=>{
    event.preventDefault();
    if (form.dataset.busy) return;
    form.dataset.busy = '1';
    const submitter = event.submitter;
    if (submitter) submitter.disabled = true;
    try {
      await formHandler(new FormData(form),event.submitter);
    } catch (error) {
      const field = form.querySelector('[role=alert]');
      if (field) field.textContent = error.message || 'Действие недоступно.';
    } finally {
      delete form.dataset.busy;
      if (submitter) submitter.disabled = false;
    }
  });
  if (!dialog.open) dialog.showModal();
}
const modalActions = label => '<p class="small muted" role="alert"></p><div class="actions"><button class="btn primary" type="submit">'+label+'</button>'+btn('Отмена','close','bare')+'</div>';
const passwordField = (label='Пароль', minimum=1, mode='current-password') => '<label class="field">'+label+'<input type="password" name="password" autocomplete="'+mode+'" minlength="'+minimum+'" maxlength="256" required></label>';
dialog.addEventListener('cancel',event=>{if(dialog.querySelector('form')?.dataset.busy) event.preventDefault();});
function showSafety() {
  openModal('Можно остановиться', '<p>Если тебе тяжело, закрой вопросы и дай себе время прийти в себя. При необходимости обратись к квалифицированному специалисту или человеку, которому доверяешь.</p><p>Если тебе угрожают, причиняют вред или вынуждают делиться ответами, прежде всего позаботься о личной безопасности. Если опасность непосредственная, обратись в местную экстренную службу, когда это безопасно. Совместное обсуждение можно отложить.</p><label class="option"><input type="checkbox" name="unsafe"> Остановить совместные режимы на этом устройстве</label>'+modalActions('Сделать паузу'), async data=>{
    if(data.has('unsafe')){
      safetyBlock = true;
      stopAutomaticSync();
      if (jealousyFlow.mode !== 'solo') jealousyReset();
      if(profile){ profile.unsafe = true; persist(); }
      shared = [null,null]; sharedLocal = [false,false]; resetTalk();
    }
    dialog.close();
    go('home');
  });
}
function to64(bytes) {
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}
const from64 = value => Uint8Array.from(atob(value), character=>character.charCodeAt(0));
const utf = new TextEncoder();
const format = 'deeper-words';
const rounds = 600000;
async function keyFor(password,salt) {
  if (!crypto.subtle) throw new Error('В этом режиме браузера недоступно шифрование. Открой файл напрямую в браузере или используй HTTPS.');
  const seed = await crypto.subtle.importKey('raw',utf.encode(password),'PBKDF2',false,['deriveKey']);
  return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:rounds},seed,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
}
async function seal(value,password,purpose,localKey=null) {
  const salt = localKey?.salt??crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await (localKey?.key??keyFor(password,salt));
  const bytes = await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:utf.encode(format+':1:'+purpose)},key,utf.encode(JSON.stringify(value)));
  return JSON.stringify({format,version:1,purpose,salt:to64(salt),iv:to64(iv),data:to64(new Uint8Array(bytes))});
}
async function unseal(raw,password,purpose) {
  try {
    if(typeof raw !== 'string'||raw.length>2000000) throw new Error();
    const box = JSON.parse(raw);
    if(box.format!==format||box.version!==1||box.purpose!==purpose) throw new Error();
    const salt=from64(box.salt), iv=from64(box.iv);
    if(salt.length!==16||iv.length!==12) throw new Error();
    const key = await keyFor(password,salt);
    const bytes = await crypto.subtle.decrypt({name:'AES-GCM',iv,additionalData:utf.encode(format+':1:'+purpose)},key,from64(box.data));
    return JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    throw new Error('Не удалось открыть данные. Проверь пароль, назначение файла и поддержку шифрования в браузере.');
  }
}
let profileDiskKey=null;
function diskKey(password) {
  if(!profileDiskKey){
    const salt=crypto.getRandomValues(new Uint8Array(16));
    profileDiskKey={salt,key:keyFor(password,salt)};
  }
  return profileDiskKey;
}
function persist() {
  clearTimeout(draftTimer);draftTimer=null;
  catalogCapture();
  if(profile&&route==='catalog'&&catalogById[catalogFocus]){
    profile.resumeStudy=catalogFocus;
    if(!catalogById[catalogFocus].private)resumeCloudStudy=catalogFocus;
  }
  queueCloudSave();
  if (!profile || !diskEnabled){refreshSaveBadge();return Promise.resolve(true);}
  const account=accountIdentity(), password=storagePassword, destination=profileStorageKey(active);
  const localAt=new Date().toISOString();
  const snapshot=structuredClone(account?{...onlineSnapshot(true),localSavedAt:localAt,autoCloud:deviceCloudEnabled,cloudVersion:online.version}:
    {...profile,localSavedAt:localAt,localRuns:collectionFor(savedRuns,[])});
  const owner=profile.id;
  const key=diskKey(password);
  const status=document.querySelector('#draft-status');
  if(status)status.textContent='Сохраняется на устройстве…';
  pendingSaves++;refreshSaveBadge();
  saveQueue = saveQueue.then(async ()=>{
    try {
      putDisk(destination,await seal(snapshot,password,account?'account-local':'private',key));
      if(profile?.id===owner){
        localSaveError=false;
        localSavedAt=localAt;
        document.querySelectorAll('[data-local-save-status]').forEach(label=>{label.textContent='Сохранено на устройстве · '+dateTimeLabel(localAt);});
      }
      const status=document.querySelector('#draft-status');
      if(status&&pendingSaves===1&&profile?.id===owner)status.textContent='Зашифровано и сохранено на устройстве.';
      return true;
    }
    catch {localSaveError=true;say('Сохранить зашифрованный профиль не удалось. Ответы пока доступны в этой вкладке.'); return false;}
    finally {pendingSaves--;refreshSaveBadge();}
  });
  return saveQueue;
}
function resetTalk(){talkState=null;agreements=[];}
function localWithdraw(slot) {
  if (!sharedLocal[slot]) return;
  shared[slot]=null;
  sharedLocal[slot]=false;
  resetTalk();
}
function updateProfile() {
  localWithdraw(active);
  return persist();
}
function leaveProfile() {
  resumeCloudStudy=null;clearTimeout(draftTimer);draftTimer=null;
  active=null;profile=null;profileDiskKey=null;storagePassword='';diskEnabled=false;deviceCloudEnabled=false;localSavedAt=null;localSaveVerified=false;localSaveError=false;cloudSaveError=false;cloudWritePending=false;questionId='';questionSection=null;
}
async function lockWith(password, action) {
  working = true;
  try {
    if(diskEnabled){
      if(!await persist())throw new Error('Браузер не записал профиль. Оставь его открытым или скачай зашифрованную копию.');
    } else {
      catalogCapture();
      if(accountIdentity()){
        putDisk(profileStorageKey(active),await seal(onlineSnapshot(true),password,'account-local'));
      }else sessionVault[active]=await seal(profile,password,'private');
    }
    if(accountIdentity())clearAccountPlaintext();
    leaveProfile();
    dialog.close();
  } finally {working=false;}
  action();
}
function askLock(action) {
  if(!profile){action();return;}
  if(working || dialog.open) return;
  if(diskEnabled) {
    lockWith(storagePassword,action).catch(error=>say(error.message));
    return;
  }
  openModal('Заблокировать личные данные',
    '<p>'+(accountIdentity()?'Ответы будут зашифрованы и сохранены в этом браузере. Для повторного открытия нужен пароль копии.':'Временная копия зашифрована только до закрытия вкладки. Для продолжения в другой день включи сохранение в настройках или скачай копию.')+'</p>'+passwordField('Пароль копии',12,'new-password')+modalActions('Зашифровать и закрыть'),async data=>{
    await lockWith(data.get('password'),action);
  });
}
function useProfile(slot, destination='interview') {
  if(working || dialog.open) return;
  if(accountIdentity()){
    if(profile)go(destination);
    else if(encryptedAccountLocal())accountUnlock(destination==='interview'?'resume':destination);
    else go('account');
    return;
  }
  if(slot===0&&guestInMemory&&!profile){
    try{onlineRestore(guestInMemory,true);guestInMemory=null;go(destination);}
    catch(error){say(error.message);}
    return;
  }
  if(active===slot){go(destination);return;}
  if(profile){askLock(()=>useProfile(slot,destination));return;}
  const stored = sessionVault[slot] ?? getDisk(profileKey(slot));
  const start = record => {
    profile=record;active=slot;questionId=profile.cursor ?? '';questionSection=profile.section ?? null;
    safetyBlock ||= profile.unsafe===true;
    if(safetyBlock){shared=[null,null];sharedLocal=[false,false];resetTalk();}
    if(destination==='catalog'&&catalogPendingCombined){
      catalogPendingCombined=false;selectModuleOwner('echo');selectModuleOwner('jealousy');catalogAction('catalog-combined');return;
    }
    if(destination==='interview'&&requestedSection!==null){
      const section=requestedSection;requestedSection=null;startSection(section);
    }else if(destination==='resume')resumeSavedStudy();else go(destination);
  };
  if(!stored){
    openModal('Создать личный профиль','<label class="field">Как к тебе обращаться?<input name="name" required maxlength="60" autocomplete="given-name"></label>'+modalActions('Создать'),async data=>{
      const name=data.get('name').trim();
      if(!name) throw new Error('Введи имя или псевдоним.');
      dialog.close();start({...fresh(slot),name,accountOwner:online.member?.user_id??null});
    });
    return;
  }
  openModal(destination==='resume'?'Открыть мои данные':'Открыть профиль',(destination==='resume'?'':'<p>'+names[slot]+'</p>')+passwordField('Личный пароль')+modalActions('Продолжить'),async data=>{
    const password=data.get('password');
    const opened=await unseal(stored,password,'private');
    const record = validateProfile(opened);
    savedRuns.set(record.id,validatedSavedRuns(opened.localRuns,true));
    if(record.accountOwner)throw new Error('Эта копия связана с аккаунтом. Войди в него и выбери перенос данных.');
    diskEnabled = !sessionVault[slot] && Boolean(getDisk(profileKey(slot)));
    storagePassword = diskEnabled ? password : '';
    localSavedAt=diskEnabled?opened.localSavedAt??null:null;localSaveVerified=diskEnabled;
    dialog.close();start(record);
  });
}
function navEntry(key) {
  const title=escape(routes[key][0]);
  return '<button type="button" data-action="go:'+key+'" title="'+title+'" aria-label="'+title+'"'+
    (route===key?' aria-current="page"':'')+'>'+icon(routes[key][1])+'<span>'+title+'</span></button>';
}
function go(next, keepFocus=false) {
  if(next==='library'&&typeof libraryTopics==='undefined')return loadTopics(()=>go(next,keepFocus));
  partnerClearRead();
  if(draftTimer)persist();
  if(next!=='library'&&route==='library'&&location.protocol!=='file:'){
    const url=new URL(location.href);url.searchParams.delete('library');history.pushState(null,'',url);
  }
  if(accountIdentity()&&['together','talk'].includes(next))next='close-people';
  if(next==='insights'&&['echo','jealousy','report'].includes(route))
    selectedResearch=route==='report'?'interview':route;
  if(next==='echo'||next==='jealousy') selectModuleOwner(next);
  if(['catalog','my-research','portrait','world','insights','share'].includes(next)) {selectModuleOwner('echo');selectModuleOwner('jealousy');}
  if(next==='close-people')Object.assign(closeNetwork,{friend:null,study:null,tab:'result'});
  if((route==='catalog'||next==='catalog')&&catalogById[catalogFocus]&&!catalogById[catalogFocus].private)resumeCloudStudy=catalogFocus;
  if(route==='compare')clearComparison();
  route=next;phoneMenu=false;render();
  if(route==='compare')refreshComparisonFriends();
  if(['connections','close-people'].includes(route))loadConnections();
  closeRouteLifecycle(next);
  if(next==='account'||next==='catalog'||next==='close-people')queueMicrotask(flushClosePublications);
  if(next==='account'&&!online.checked) configureOnline().then(()=>{if(route==='account')render();});
  if(next==='friends-visibility'&&online.session) onlineRefresh().then(()=>{if(route===next)render();}).catch(error=>say(error.message));
  if(!keepFocus){document.querySelector('#main')?.focus();window.scrollTo(0,0);}
}
function render() {
  if(accountSessionChecking){
    app.innerHTML='<main class="main narrow" aria-busy="true"><section class="panel" role="status"><p class="atlas-kicker">INNER ATLAS</p><h1>Открываем твой атлас</h1><p class="muted">Проверяем сохранённый сеанс.</p></section></main>';
    return;
  }
  const views = {demo:demoPage,connections:connectionCenter,compare:comparisonPage,'help-navigation':livingHelp,library:libraryView,'close-access-page':closeAccessView,'close-people':closeNetworkView,agreements:agreementsView,'my-research':myResearchView,portrait:portraitView,'my-data':myDataView,'friends-visibility':friendsVisibilityView,catalog:catalogView,world:worldView,echo:echoView,insights:insightsView,account:accountView,jealousy:jealousyView, home:homeView, interview:interviewView, report:reportView, share:shareView, together:togetherView, talk:talkView, science:scienceView, settings:settingsView};
  app.innerHTML = '<div class="layout" data-sidebar="'+sidebarMode()+'"><aside class="side '+(phoneMenu?'open':'')+'" id="navigation"><button class="btn side-close" data-action="menu-close" type="button">'+icon('back')+' Закрыть меню</button><button class="brand" data-action="go:home"><span class="logo"><img src="./assets/atlas-mark.svg" alt="" width="44" height="44"></span><span><strong>глубже,<br>чем слова</strong><small>INNER ATLAS</small></span></button><nav class="nav" aria-label="Основное меню">'+['home','catalog','portrait','close-people','settings'].map(navEntry).join('')+'<hr class="renaissance-nav-rule">'+['my-research','connections','library'].map(navEntry).join('')+'</nav><div class="side-end"><nav class="nav" aria-label="Аккаунт">'+navEntry('account')+'</nav><div class="private">'+icon('lock')+' Доступ по твоему выбору</div></div></aside><div><header class="top"><div class="crumb"><button class="btn icon-only sidebar-toggle" type="button" data-action="sidebar-cycle" aria-controls="navigation" aria-label="'+sidebarLabel(sidebarMode())+'" title="'+sidebarLabel(sidebarMode())+'">'+icon('menu')+'</button><button class="btn icon-only mobile" data-action="menu" aria-label="Меню" aria-expanded="'+phoneMenu+'" aria-controls="navigation">'+icon('menu')+'</button><span class="optional">Пространство</span><span class="optional" aria-hidden="true">/</span><strong>'+routes[route][0]+'</strong></div><div class="tools">'+saveStatusButton()+btn('Сделать паузу','safety','bare')+themeOptions()+btn('Помощь и навигация','go:help-navigation','bare living-help-button')+'</div></header><main id="main" class="main" tabindex="-1"><div class="view" data-view="'+route+'">'+sectionLinks(route)+views[route]()+'</div>'+libraryFooter()+'</main></div></div>'+atlasMobileNav();
  const entry=route==='catalog'?profile?.catalog?.progress?.[catalogFocus]:null;
  motionAfterRender([route,route==='catalog'?catalogFocus:null,entry?.view,entry?.cursor,
    route==='library'?libraryPage:null,route==='close-people'?closeNetwork.study:null,route==='close-people'?closeNetwork.tab:null].join('|'));
}
function profilesView(destination='interview') {
  if(accountIdentity())return accountRestorePanel();
  return '<section class="panel"><h2>Гостевой режим</h2><p>Ответы остаются в этом браузере. Для обмена и восстановления на другом устройстве войди в аккаунт.</p>'+
    '<div class="actions">'+btn(profile?'Продолжить как гость':'Продолжить без аккаунта','profile:0:'+destination,'','arrow')+
    btn('Вход или регистрация','go:account','primary')+'</div>'+
    (getDisk(profileKey(1))||sessionVault[1]?'<details><summary>Прежняя локальная копия</summary>'+
      btn('Открыть вторую сохранённую копию','profile:1:'+destination,'bare')+'</details>':'')+'</section>';
}
function moduleView(chapter,index){
  return '<button class="card module" data-action="section:'+index+'"><span class="module-icon">'+icon(sectionIcons[index])+'</span><strong>'+escape(chapter.title)+'</strong><span class="fig-arrow">'+icon('arrow')+'</span><span class="desc">'+escape(chapter.description)+'</span></button>';
}
function homeView() {
  const studies=catalogStudies.filter(study=>!study.private);
  const progress=profile?.catalog?.progress??{};
  const completed=studies.filter(study=>progress[study.id]?.completed)
    .sort((a,b)=>(progress[b.id].date??'').localeCompare(progress[a.id].date??''));
  const related=completed.filter(study=>!study.private).map(study=>catalogById[relatedStudySuggestions[study.id]])
    .filter(study=>study&&!study.private);
  const favorites=prestigeFavoriteSet();
  const favoriteStudies=studies.filter(study=>favorites.has(study.id));
  const drafts=studies.filter(study=>['questions','context'].includes(progress[study.id]?.view));
  drafts.sort((a,b)=>(progress[b.id].modified??'').localeCompare(progress[a.id].modified??''));
  const current=drafts[0];
  const order=['emotion-awareness','attachment','echo','values','resources'];
  const candidates=[...new Set([...related,...order.map(id=>catalogById[id]),...studies])]
    .filter(study=>!progress[study.id]?.completed&&!drafts.includes(study));
  const suggested=candidates.filter(study=>current||study!==candidates[0]).slice(0,3);
  const name=profile?.name?.trim();
  const hour=new Date().getHours();
  const greeting=hour<5?'Доброй ночи':hour<12?'Доброе утро':hour<18?'Добрый день':'Добрый вечер';
  const heading=name?greeting+', <em>'+escape(name)+'</em>':'глубже,<br><em>чем слова</em>';
  const locked=!profile&&(accountIdentity()||getDisk(profileKey(0))||sessionVault[0]||guestInMemory);
  const primary=locked?btn('Открыть мои данные','save-resume','primary','arrow'):
    current?btn('Продолжить исследование','catalog-open:'+current.id,'primary','arrow'):
    candidates.length?btn('Начать исследование','catalog-open:'+candidates[0].id,'primary','arrow'):
    btn('Мои результаты','go:my-research','primary','arrow');
  const chapter=current?escape(current.title):completed.length?
    'Твои наблюдения уже складываются в личный атлас.':
    'Выбери тему, которую хочется понять сегодня.';
  const editorials=suggested.length?suggested:drafts.slice(1,4);
  const picks=editorials.map(study=>
    '<button type="button" class="journal-pick" data-action="catalog-open:'+study.id+'">'+
      atlasArt(study,'atlas-cover')+'<span><strong>'+escape(study.title)+'</strong><small>'+
      (related.includes(study)?'По теме завершённого исследования · ':'')+escape(catalogTime(study))+'</small></span>'+icon('arrow')+'</button>').join('');
  const meter=completed.length?
    '<p>'+completed.length+' из '+studies.length+' обычных исследований завершено</p>'+
    '<meter min="0" max="'+studies.length+'" value="'+completed.length+'" aria-label="Завершённые исследования"></meter>':
    '<p>Первые результаты появятся здесь после исследования.</p>';
  const activity=journalActivity(drafts,completed,progress);
  const saved=favoriteStudies.length&&journalBlockVisible('favorites')?
    '<section class="journal-notes"><h2>Избранное</h2><ul>'+favoriteStudies.slice(0,4)
      .map(study=>'<li>'+btn(study.title,'catalog-open:'+study.id,'bare','arrow')+'</li>').join('')+'</ul></section>':'';
  return '<section class="journal-home"><div class="journal-scene">'+journalArtwork()+
    '<div class="journal-intro"><h1>'+heading+'</h1><p>'+chapter+'</p>'+
    '<div class="actions">'+primary+'</div></div></div>'+
    '<div class="journal-spread"><section class="journal-topics"><div class="journal-section-head"><h2>'+
    (suggested.length&&journalBlockVisible('recommendations')?'Что исследовать':'Исследования')+'</h2>'+btn('Весь каталог','go:catalog','bare','arrow')+'</div>'+
    (picks&&journalBlockVisible('recommendations')?'<div class="journal-picks">'+picks+'</div>':'')+
    '</section><section class="journal-atlas"><h2>Личный атлас</h2>'+meter+
    (completed.length?btn('Последний результат · '+completed[0].title,'catalog-open:'+completed[0].id,'bare')+btn('Мои изменения','go:world','bare'):'')+
    btn('Мой портрет','go:portrait','bare','arrow')+(accountIdentity()?btn('Близкие люди','go:close-people','bare')+btn('События','go:connections','bare'):'')+'</section></div>'+
    ((activity||saved)?'<div class="journal-extras">'+activity+saved+'</div>':'')+(!profile?welcomeCard():'')+'</section>';
}
function matches(rule,answer) {
  if(!answer) return false;
  if(answer.type==='skip') return rule==='mid' && answer.value===special[1];
  const value=answer.value;
  switch(rule){
    case 'low': return answer.type==='s' && value<=2;
    case 'high': return answer.type==='s' && value>=4;
    case 'mid': return answer.type==='s' && value===3;
    case 'mixed': return answer.type==='m' && value.length>=2;
    case 'gift': return answer.type==='m' && value.some(option=>[2,3,4,5].includes(option));
    case 'joy': return answer.type==='m' && value.includes(0);
    case 'pause': return answer.type==='m' && value.some(option=>[0,2].includes(option));
    case 'timing': return answer.type==='m' && value.some(option=>[1,2,4].includes(option));
    default: return false;
  }
}
function itinerary(answers,section=null){
  return base.filter(q=>section===null||q.section===section).flatMap(q=>[q.id,...(branchMap.get(q.id)??[]).filter(f=>matches(f.rule,answers[q.id])).map(f=>f.id)]);
}
function interviewRoute(section=questionSection){
  return itinerary(profile.answers,section).filter(id=>bank[id].kind!=='o');
}
function progressBar(done,total) {
  return '<div class="progress" role="progressbar" aria-label="Прогресс" aria-valuenow="'+done+'" aria-valuemax="'+total+'"><div style="width:'+Math.min(100,100*done/total)+'%"></div></div>';
}
const substantive = answer => Boolean(answer && answer.type!=='skip');
function answerText(q, answer) {
  if(!answer) return '';
  if(answer.type==='s') return answer.value+' из 5';
  if(answer.type==='m') return [...answer.value.map(index=>q.options[index]),answer.custom].filter(Boolean).join(' · ');
  return answer.value;
}
function interviewView(){
  if(!profile) return titled('Каталог исследований')+'<div class="grid three">'+jealousyTile()+echoTile()+'</div>'+heading('Знакомство с собой','Можно отвечать в несколько подходов, возвращаться к вопросам и пропускать любые темы.')+profilesView()+notice('<p>Это пространство для самоанализа. Выбери столько вопросов, сколько тебе комфортно. Чтобы вернуться после закрытия вкладки, включи зашифрованное сохранение в разделе «Конфиденциальность».</p>');
  if(questionId){
    const playable=interviewRoute();
    if(!playable.includes(questionId))questionId=playable.find(id=>!profile.answers[id])??'';
    if(questionId)return questionView();
  }
  const count=base.filter(q=>q.id in profile.answers).length;
  return heading('Знакомство с собой','Выбери тему или пройди личный маршрут по порядку.',escape(profile.name))+
    '<div class="panel"><div class="row"><div><h2>Личный маршрут</h2><p class="muted">'+count+' из '+base.length+' основных вопросов просмотрено</p></div><div class="actions">'+btn(count?'Продолжить по порядку':'Первый вопрос','section:all','primary','arrow')+(count?btn('Завершить маршрут','finish','bare'):'')+'</div></div>'+progressBar(count,base.length)+'</div>'+catalogGrid()+catalogControls();
}
function questionView(){
  const q=bank[questionId], ids=interviewRoute(), index=ids.indexOf(q.id), answer=profile.answers[q.id];
  const selected = answer?.type==='m'?answer.value:[];
  let field = '';
  if(q.kind==='s'){
    const anchors=q.prompt.includes('часто')?['Никогда','Очень часто']:['Совсем нет','В полной мере'];
    field = '<div class="scale">'+[1,2,3,4,5].map(value=>'<label class="option">'+value+'<input type="radio" name="scale" value="'+value+'" '+(answer?.type==='s'&&answer.value===value?'checked':'')+'></label>').join('')+'</div><div class="row small muted"><span>1 · '+anchors[0]+'</span><span>5 · '+anchors[1]+'</span></div>';
  } else if(q.kind==='m'){
    field=q.options.map((option,i)=>'<label class="option"><input type="checkbox" name="option" value="'+i+'" '+(selected.includes(i)?'checked':'')+'>'+escape(option)+'</label>').join('');
  }
  return '<div class="narrow">'+btn('К темам','chapters','bare','back')+'<div class="panel"><div class="row"><p class="eyebrow">'+escape(chapters[q.section].title)+'</p><span class="small muted">'+(index+1)+' / '+ids.length+'</span></div>'+progressBar(index+1,ids.length)+bookmarkButton('interview',q.id)+'<form id="question-form"><h1 style="font-size:clamp(26px,4vw,43px);margin-top:20px">'+escape(q.prompt)+'</h1><p class="small muted">'+(q.id.startsWith('f')?'Уточняющий вопрос · ':'Авторский вопрос · ')+(q.kind==='m'?'Можно выбрать несколько ответов':q.kind==='s'?'Выбери число от 1 до 5':'Можно пропустить')+'</p>'+field+
    '<label class="field">Особый ответ<select name="skip"><option value="">Выбрать при необходимости</option>'+special.map(value=>'<option '+(answer?.type==='skip'&&answer.value===value?'selected':'')+'>'+value+'</option>').join('')+'</select></label><div class="row" style="margin-top:19px"><div class="actions">'+(index?btn('Назад','previous','bare','back'):'')+btn('Пауза','pause','bare')+'</div><div class="actions">'+btn('Пропустить','skip','bare')+'<button class="btn primary" type="submit">Дальше '+icon('arrow')+'</button></div></div></form></div></div>';
}
function startSection(section){
  if(!profile){requestedSection=section;go('interview');return;}
  requestedSection=null;
  questionSection=section;
  const ids=interviewRoute(section);
  questionId=ids.find(id=>!(id in profile.answers))??ids[0];
  cursor();
  go('interview');
}
function cursor(){
  profile.cursor=questionId||null;
  profile.section=questionSection;
  persist();
}
function readQuestion(form) {
  const data=new FormData(form), q=bank[questionId];
  if(data.get('skip')) return {type:'skip',value:data.get('skip')};
  if(q.kind==='s') return data.has('scale')?{type:'s',value:Number(data.get('scale'))}:null;
  if(q.kind==='m'){
    const value=data.getAll('option').map(Number),custom=profile.answers[q.id]?.custom??'';
    return value.length||custom?{type:'m',value,custom}:null;
  }
  return null;
}
function saveAnswer(answer){
  const before=JSON.stringify(profile.answers[questionId]);
  if(before===JSON.stringify(answer)) return;
  profile.answers[questionId]=answer;
  const allowed=new Set(itinerary(profile.answers));
  for (const id of Object.keys(profile.answers)) if(!allowed.has(id)&&profile.answers[id]?.type!=='o') delete profile.answers[id];
  profile.selection=profile.selection.filter(id=>substantive(profile.answers[id]));
  localWithdraw(active);
}
function step(answer) {
  if(!answer){say('Выбери ответ или пропусти вопрос.');return;}
  saveAnswer(answer);
  const ids=interviewRoute();
  const next=ids[ids.indexOf(questionId)+1];
  questionId=next??'';
  if(!next && questionSection===null){profile.done=true;localWithdraw(active);cursor();go('report');return;}
  cursor();go('interview');
}
function keepDraft() {
  const form=document.querySelector('#question-form');
  const answer=form&&readQuestion(form);
  if(answer){saveAnswer(answer);persist();}
}
const patterns = [
 {ids:['4-0','4-1','4-9'], test:a=>a[0]?.type==='s'&&a[0].value<=2 && (a[1]?.type==='m'&&a[1].value.some(i=>i>=2&&i<=4)||a[2]?.type==='m'&&a[2].value.some(i=>[0,2,3].includes(i))), observation:'В ответах о помощи выделяются условия, при которых у тебя остаётся выбор. Предложение без просьбы и помощь после согласия могут ощущаться по-разному.', explanation:'Право решать, нужна ли помощь, может быть особенно значимым, когда задача уже в твоих руках.', trial:'«Спроси меня, прежде чем что-то делать. Я смогу сказать, какой вариант мне подходит».'},
 {ids:['4-2'], test:a=>a[0]?.type==='m'&&a[0].value.includes(0)&&a[0].value.some(i=>i>=2), observation:'В твоём ответе о дорогом подарке вместе присутствуют радость и вопрос об обязательствах, бюджете или возможности отказа.', explanation:'Значение жеста и его финансовые обстоятельства могут восприниматься отдельно друг от друга.', trial:'«Мне приятен жест. Можно заранее обсудить сумму и решить, комфортна ли она нам обеим?»'},
 {ids:['4-0','4-1'], test:a=>a[0]?.type==='s'&&a[0].value>=4&&a[1]?.type==='m'&&a[1].value.some(i=>i<=1), observation:'Комфорт при помощи без просьбы сочетается с облегчением или радостью в конкретной ситуации.', explanation:'В этой ситуации предложение может означать, что ты можешь разделить нагрузку с близким человеком.', trial:'«Мне приятно, когда ты замечаешь, что мне трудно. Давай уточним, что можно взять на себя».'},
 {ids:['2-0','2-2'], test:a=>a[0]?.type==='m'&&a[0].value.includes(2)&&a[1]?.type==='s'&&a[1].value>=4, observation:'В ситуации паузы ты отметила тревогу о контакте, а потребность слышать, что между вами всё в порядке, описала как частую.', explanation:'Ясность о следующем контакте может иметь особое значение, когда разговор остался незавершённым.', trial:'«Мне легче выдержать паузу, когда я знаю, когда мы вернёмся».'},
 {ids:['3-0','3-3'], test:a=>a.every(x=>x?.type==='m')&&a[0].value.includes(4)&&a[1].value.includes(2), observation:'В стрессе тебе может помочь время наедине с собой, а после напряжения одним из способов восстановления может быть разговор.', explanation:'Подходящий отклик может меняться по мере того, как снижается напряжение.', trial:'«Мне нужно немного тишины. Потом я скажу, когда буду готова поговорить».'},
 {ids:['5-0','5-1'], test:a=>a.every(x=>x?.type==='m')&&a[0].value.some(i=>[2,4].includes(i))&&a[1].value.some(i=>[0,1,3].includes(i)), observation:'В начале разговора тебе может быть важна подготовка, а при возвращении к контакту — признание поступка, понимание или конкретный следующий шаг.', explanation:'У начала разговора и восстановления контакта могут быть разные задачи.', trial:'«Когда будем готовы, давай сначала уточним, что каждая услышала, а потом решим, как поступить».'},
 {ids:['1-0','1-8'], test:a=>a.every(x=>x?.type==='s'&&x.value<=2), observation:'После ошибки тебе бывает трудно сохранить хорошее отношение к себе и уверенность в том, что близкий человек по-прежнему хорошо к тебе относится.', explanation:'Собственная оценка поступка и ожидание реакции другого человека могут усиливать друг друга.', trial:'«Мне важно отдельно понять, что тебя задело, и услышать, что происходит между нами сейчас».'},
 {ids:['7-1','7-2'], test:a=>a.every(x=>x?.type==='s'&&x.value>=4), observation:'Тебе относительно свободно и обозначать свой отказ, и принимать отказ партнёрши. Это ресурс для переговоров о границах.', explanation:'Понятные условия, в которых обе могут ответить свободно, могут поддерживать этот навык.', trial:'«Можно ответить нет. Мне важно понять, подходит ли тебе это сейчас».'}
];
function reportView(){
  if(!profile) return heading('Мои результаты','Открой личный профиль, чтобы увидеть свои ответы и наблюдения.')+profilesView('report');
  const records = itinerary(profile.answers).filter(id=>substantive(profile.answers[id]));
  const later = itinerary(profile.answers).filter(id=>profile.answers[id]?.value===special[4]&&profile.answers[id]?.type==='skip');
  const sensitive = ['0-0','2-0','3-4','4-0','4-2','5-0','7-8'].filter(id=>records.includes(id));
  return heading('Мои результаты',profile.done?'Личный отчёт по завершённому маршруту.':'Черновик отчёта появляется по мере ответов.',escape(profile.name))+
    notice('<p>Отчёт показывает, что ты отметила в конкретных ситуациях. Дату появления реакции, её причину или клиническое значение по этим ответам определить невозможно.</p>')+
    (!records.length?'<div class="panel"><p>Здесь появятся наблюдения после первых содержательных ответов.</p>'+btn('К интервью','go:interview','primary')+'</div>':'')+
    lenses.map(([title,research,alternatives,reflect,practice,sources],section)=>{
      const ids=records.filter(id=>bank[id].section===section);
      if(!ids.length) return '';
      const found=patterns.filter(p=>bank[p.ids[0]].section===section&&p.test(p.ids.map(id=>profile.answers[id])));
      const representative=[...new Set([...found.flatMap(p=>p.ids),...ids])].slice(0,4);
      const answers=keys=>keys.map(id=>'<li>'+escape(bank[id].prompt)+' <strong>'+escape(answerText(bank[id],profile.answers[id]))+'</strong></li>').join('');
      return '<article class="panel"><h2>'+title+'</h2><dl><dt>Ответы, на которые опирается наблюдение</dt><dd><ul class="shared-list">'+answers(representative)+'</ul></dd>'+
        '<dt>Что можно заметить</dt><dd>'+(found.length?found.map(p=>'<p>'+p.observation+'</p>').join(''):'Ты описала '+(ids.length===1?'одну ситуацию в этом блоке. Можно взять её как отправную точку.':'несколько ситуаций в этом блоке. Сравни, при каких условиях твой ответ сохраняется и при каких меняется.')+(section===6&&profile.answers['6-0']?.type==='m'?' Сейчас для тебя особенно ценны эти знаки внимания: '+escape(answerText(bank['6-0'],profile.answers['6-0']))+'.':''))+'</dd>'+
        '<dt>Одно из возможных объяснений</dt><dd>'+(found.length?found.map(p=>'<p>'+p.explanation+'</p>').join(''):'В описанном эпизоде могло быть важно сочетание обстоятельств и того, чего тебе хотелось от другого человека.')+'</dd>'+
        '<dt>Что известно из исследований</dt><dd>'+research+'</dd><dt>Другие возможные объяснения</dt><dd>'+alternatives+'.</dd>'+
        '<dt>Что пока остаётся открытым</dt><dd>Как часто это происходит в других обстоятельствах, что стало причиной и как эту ситуацию видит партнёрша.</dd>'+
        '<dt>Вопрос себе</dt><dd>'+reflect+'</dd><dt>Что можно попробовать</dt><dd>'+practice+(found.length?found.map(p=>'<p>'+p.trial+'</p>').join(''):'')+'</dd>'+
        '<dt>Источники</dt><dd>'+sources.map(index=>link(refs[index][1],refs[index][0])).join(' · ')+'</dd></dl>'+
        (ids.length>representative.length?'<details><summary>Остальные ответы по теме</summary><ul>'+answers(ids.filter(id=>!representative.includes(id)))+'</ul></details>':'')+'</article>';
    }).join('')+
    (sensitive.length?'<div class="panel"><h2>Ситуации, которые можно рассмотреть отдельно</h2><ul>'+sensitive.map(id=>'<li>'+escape(bank[id].prompt)+'</li>').join('')+'</ul></div>':'')+
    '<div class="panel"><h2>Темы, к которым хочется вернуться</h2>'+(later.length?'<ul>'+later.map(id=>'<li>'+escape(bank[id].prompt)+'</li>').join('')+'</ul>':'')+(substantive(profile.answers['8-9'])?'<blockquote>'+escape(answerText(bank['8-9'],profile.answers['8-9']))+'</blockquote>':'')+(!later.length&&!substantive(profile.answers['8-9'])?'<p class="muted">Можно отметить «Хочу обсудить это позже» в любом вопросе или написать о своём интересе в последнем блоке.</p>':'')+btn('Выбрать, чем поделиться','go:share','primary')+'</div>';
}
function guideDraft(q,answer){
  if(answer.type==='o') return answer.value;
  const detail=answerText(q,answer);
  const stems={
    '3-0':'Когда мне тяжело, мне помогает: ', '3-3':'После напряжения я восстанавливаюсь так: ',
    '3-1':'В первые минуты стресса я замечаю: ', '7-0':'Заранее согласуй со мной: ',
    '4-9':'Мне комфортнее получать помощь так: ', '5-0':'Начать сложный разговор мне помогает: ',
    '6-0':'Для меня особенно ценны: ', '5-1':'Вернуться к контакту мне помогает: '
  };
  return (stems[q.id]??'')+detail;
}
function shareView(){
  if(!profile) return heading('Как меня понимать','Открой личный профиль, чтобы выбрать ответы и отредактировать инструкцию для партнёрши.')+profilesView('share');
  const eligible = itinerary(profile.answers).filter(id=>substantive(profile.answers[id]));
  return heading('Как меня понимать','Ты решаешь, какие ответы и какие строки инструкции увидит партнёрша.',escape(profile.name))+
    (!profile.done?notice('<p>Чтобы опубликовать выбранное или скачать файл для пары, заверши личный маршрут. Можно закончить после выбранных тем.</p>'):'')+
    (safetyBlock?notice('<p>Совместные режимы приостановлены. Их можно оставить закрытыми столько, сколько тебе нужно.</p>'):'')+
    '<form id="share-form"><section class="panel"><h2>Ответы для обмена</h2><p class="muted">Отметь только выбранные ответы. Отметки и текст сохраняются кнопкой ниже.</p>'+
    (eligible.length?chapters.map((chapter,section)=>{
      const ids=eligible.filter(id=>bank[id].section===section);
      return ids.length?'<details '+(section===4?'open':'')+'><summary>'+escape(chapter.title)+' · '+ids.filter(id=>profile.selection.includes(id)).length+' выбрано</summary>'+
        ids.map(id=>'<label class="option"><input type="checkbox" name="answer" value="'+id+'" '+(profile.selection.includes(id)?'checked':'')+'><span>'+escape(bank[id].prompt)+'<br><span class="muted word">'+escape(answerText(bank[id],profile.answers[id]))+'</span></span></label>').join('')+'</details>':'';
    }).join(''):'<p>Здесь появятся твои содержательные ответы.</p>')+'</section><section class="panel"><h2>Инструкция для партнёрши</h2><p class="muted">Черновик можно заполнить из выбранных ответов. Перепиши своими словами и отметь строки, которыми готова поделиться.</p><div class="actions">'+btn('Заполнить пустые строки','guide-fill','bare')+'</div>'+
    guideFields.map(([label],i)=>'<label class="field">'+label+'<textarea id="guide-'+i+'" name="guide-'+i+'" maxlength="1000">'+escape(profile.guide[i]??'')+'</textarea></label><label class="option"><input type="checkbox" name="guide-share" value="'+i+'" '+(profile.guideSelection.includes(i)?'checked':'')+'>Поделиться этой строкой</label>').join('')+
    '</section><div class="actions"><button type="submit" class="btn primary">Сохранить выбор</button>'+btn('Поделиться здесь','publish','bare','share')+btn('Скачать файл для пары','share-export','bare')+(sharedLocal[active]?btn('Отозвать обмен здесь','withdraw','bare'):'')+'</div></form>';
}
function saveShare(form){
  const before=JSON.stringify([profile.selection,profile.guide,profile.guideSelection]);
  const data=new FormData(form);
  profile.selection=data.getAll('answer');
  profile.guide=Object.fromEntries(guideFields.map((_,i)=>[i,data.get('guide-'+i).trim()]));
  profile.guideSelection=data.getAll('guide-share').map(Number).filter(i=>profile.guide[i]);
  if(before!==JSON.stringify([profile.selection,profile.guide,profile.guideSelection])) updateProfile();
}
function snapshot(){
  if(safetyBlock) throw new Error('Совместные режимы приостановлены.');
  if(!profile.done) throw new Error('Сначала заверши личный маршрут.');
  const answers=Object.fromEntries(profile.selection.filter(id=>substantive(profile.answers[id])).map(id=>[id,profile.answers[id]]));
  const guide=Object.fromEntries(profile.guideSelection.filter(i=>profile.guide[i]).map(i=>[i,profile.guide[i]]));
  if(!Object.keys(answers).length&&!Object.keys(guide).length) throw new Error('Выбери хотя бы один ответ или строку инструкции.');
  return {version:1,id:profile.id,name:profile.name,slot:active,consent:true,done:true,answers,guide};
}
function publish(exportFile){
  const form=document.querySelector('#share-form');
  if(form) saveShare(form);
  let packet;
  try {packet=snapshot();}catch(error){say(error.message);return;}
  const title=exportFile?'Скачать выбранное':'Поделиться на этом устройстве';
  const review = Object.keys(packet.answers).map(id=>'<li>'+escape(bank[id].prompt)+' <span class="word">'+escape(answerText(bank[id],packet.answers[id]))+'</span></li>')
    .concat(Object.keys(packet.guide).map(key=>'<li>'+escape(guideFields[key][0])+' <span class="word">'+escape(packet.guide[key])+'</span></li>')).join('');
  openModal(title,'<p>В совместном режиме будет видно имя профиля и следующие записи.</p><details><summary>Проверить содержимое</summary><ul class="shared-list">'+review+'</ul></details>'+
    (exportFile?'<p>Передай пароль получательнице отдельно от файла. У скачанной копии может остаться свой срок жизни.</p>'+passwordField('Пароль файла',12,'new-password'):'<p>Выбранное станет доступно, когда обе участницы дадут согласие. Обмен хранится до закрытия страницы.</p>')+
    '<label class="option"><input type="checkbox" name="agree" required> Я хочу поделиться указанными записями</label>'+modalActions(exportFile?'Скачать зашифрованный файл':'Поделиться'), async data=>{
    if(exportFile){download('для-пары-'+(packet.slot+1)+'.deeper',await seal(packet,data.get('password'),'shared'));dialog.close();say('Файл для пары подготовлен.');return;}
    if(shared[1-active]?.id===packet.id) throw new Error('Для совместного режима нужны два разных профиля.');
    shared[active]=packet;sharedLocal[active]=true;resetTalk();dialog.close();say('Выбранные записи готовы к совместному просмотру.');
    go('share');
  });
}
function download(name, text) {
  const url=URL.createObjectURL(new Blob([text],{type:'application/octet-stream'}));
  const a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),2000);
}
function sharedReady(){return !safetyBlock&&shared.every(Boolean);}
function recordsMatch(a,b){
  if(a.type!==b.type) return '';
  if(a.type==='s') return a.value===b.value?'Выбрали одинаковое число':'Оценки различаются';
  if(a.type==='o') return a.value.trim().toLocaleLowerCase('ru')===b.value.trim().toLocaleLowerCase('ru')?'Описали одинаковый вариант':'Обсудите, как соотносятся ваши формулировки';
  const overlap=a.value.filter(i=>b.value.includes(i));
  if(a.custom||b.custom)return overlap.length?'Есть общие варианты, а свои формулировки можно уточнить':'У каждой свой набор ответов, включая свободную формулировку';
  if(overlap.length===a.value.length&&overlap.length===b.value.length)return 'Выбрали одинаковые варианты';
  return overlap.length?'Некоторые варианты совпадают':'Выбрали разные варианты';
}
const contextExamples={
  '4-9':['Важна возможность согласиться до начала действий.','Несколько вариантов могут сохранить выбор за тобой.','Возможность ответить позже может снять срочность.','Ты можешь предпочитать самой выбирать момент для просьбы.','Сначала тебе может быть важнее рассказать, что происходит.'],
  '4-2':['Подарок может быть приятным знаком внимания.','Может понадобиться время, чтобы понять, что чувствуешь.','Может волновать, ожидается ли ответный жест.','Важным может оказаться влияние подарка на бюджет.','Тебе может быть важно сохранить возможность отказаться.','Ясный разговор об условиях может повлиять на комфорт.'],
  '2-0':['Примерное время возвращения может сделать паузу понятнее.','Пауза может дать время собраться и тебе.','Пауза может ощущаться как неопределённость в отношениях.','В описанных обстоятельствах тебе может быть спокойно.','Тон и формулировка просьбы могут менять смысл паузы.'],
  '5-0':['Короткое предупреждение может помочь переключиться.','Быстрый разговор может сократить неопределённость.','Договорённость о времени может дать обеим возможность подготовиться.','Сообщение может дать время подобрать слова.','Пауза может помочь вернуться к разговору с большим вниманием.']
};
function possibleMeaning(id,answer){
  if(answer.type==='m'&&contextExamples[id]&&answer.value.length) return answer.value.map(index=>contextExamples[id][index]).join(' ');
  return 'Можно уточнить, когда «'+answerText(bank[id],answer)+'» особенно важно для тебя в этой ситуации.';
}
function togetherView(){
  const intro=heading('Наш общий мир','Сравните добровольно раскрытые предпочтения и найдите формулировки, которые подходят обеим.');
  if(safetyBlock) return intro+notice('<p>Совместный режим приостановлен. Сейчас можно закрыть страницу или вернуться к личным темам.</p>');
  const controls='<section class="panel"><div class="grid">'+[0,1].map(slot=>'<div><h3>'+escape(shared[slot]?.name??names[slot])+'</h3><p class="muted">'+(shared[slot]?'Согласие и выбранные записи получены':'Ожидает согласия и выбранных записей')+'</p><div class="actions">'+btn('Импорт файла','shared-import:'+slot,'bare')+(shared[slot]?btn('Убрать записи','clear-shared:'+slot,'bare'):'')+'</div></div>').join('')+'</div></section>';
  if(!sharedReady()) return intro+controls+notice('<p>Каждая участница может открыть свой профиль и нажать «Поделиться здесь» или передать зашифрованный файл для пары. Ответы появятся после согласия обеих.</p>');
  const scenes=topics.filter(([id])=>shared.some(packet=>packet.answers[id])).map(([id,title,question,clarifier,phrase])=>{
    const [a,b]=shared.map(packet=>packet.answers[id]), same=a&&b?recordsMatch(a,b):'Ответ раскрыла одна участница';
    return '<article class="panel"><div class="row"><h2>'+title+'</h2><span class="pill">'+same+'</span></div><div class="grid">'+shared.map(packet=>'<div><h3>'+escape(packet.name)+'</h3><p class="word">'+(packet.answers[id]?escape(answerText(bank[id],packet.answers[id])):'Ответом не поделилась')+'</p></div>').join('')+'</div><dl>'+
      '<dt>Ситуация</dt><dd>'+escape(bank[id].prompt)+'</dd><dt>Что может значить этот ответ</dt><dd>'+shared.map(packet=>'<p><strong>'+escape(packet.name)+'.</strong> '+(packet.answers[id]?escape(possibleMeaning(id,packet.answers[id])):'Можно выбрать, хочется ли тебе дополнить картину.')+'</p>').join('')+'</dd>'+
      '<dt>Где может возникнуть недопонимание</dt><dd>'+(a&&b?(same.startsWith('Выбрали одинаков')?'Даже при совпадении за одним вариантом могут стоять разные ожидания о времени, частоте или способе.':'Если ожидания различаются, обычное для одной действие другая может понять иначе. Уточните, что каждая имела в виду именно здесь.'):'Ответ одной участницы помогает обозначить её предпочтение. Чтобы узнать ожидание другой, нужен её собственный отклик.')+'</dd>'+
      '<dt>Что спросить</dt><dd>'+question+' '+clarifier+'</dd><dt>Фраза для начала</dt><dd><blockquote>«'+phrase+'»</blockquote></dd><dt>Возможная договорённость</dt><dd>'+compromise[id]+'</dd></dl></article>';
  });
  const featured=new Set(topics.map(topic=>topic[0]));
  const other=shared.map(packet=>'<article class="card"><h3>'+escape(packet.name)+'</h3>'+Object.entries(packet.answers).filter(([id])=>!featured.has(id)).map(([id,answer])=>'<p>'+escape(bank[id].prompt)+'<br><span class="muted word">'+escape(answerText(bank[id],answer))+'</span></p>').join('')+'</article>').join('');
  return intro+controls+(scenes.length?scenes.join(''):notice('<p>Вы пока не раскрыли ответы по ситуациям для сравнения. Ниже доступны выбранные записи и инструкции.</p>'))+
    (shared.some(packet=>Object.keys(packet.answers).some(id=>!featured.has(id)))?titled('Другие раскрытые ответы')+'<div class="grid">'+other+'</div>':'')+
    titled('Как лучше понимать меня')+'<div class="grid">'+shared.map(packet=>'<article class="card"><h3>'+escape(packet.name)+'</h3>'+(Object.keys(packet.guide).length?'<dl>'+Object.entries(packet.guide).map(([i,text])=>'<dt>'+guideFields[i][0]+'</dt><dd class="word">'+escape(text)+'</dd>').join('')+'</dl>':'<p class="muted">Участница не раскрыла строки инструкции.</p>')+'</article>').join('')+'</div><div class="actions" style="margin-top:16px">'+btn('Начать разговор вдвоём','go:talk','primary','arrow')+'</div>';
}
const compromise = {
 '6-0':'Каждая выбирает один небольшой знак внимания, который легко попросить и предложить на этой неделе.',
 '4-13':'Предложить один жест заботы и дать партнёрше время решить, подходит ли он.',
 '4-9':'Сначала спросить, нужен ли отклик или действие, и дождаться ответа перед тем, как брать задачу на себя.',
 '4-2':'Вместе определить сумму или обстоятельства, при которых подарок удобно обсуждать заранее.',
 '3-0':'Договориться о коротком способе проверить, хочется ли контакта или времени наедине.',
 '3-3':'Согласовать, когда можно снова уточнить состояние, если одной нужно восстановиться самостоятельно.',
 '2-0':'В паузе обозначить примерное время и способ возвращения к общению.',
 '5-0':'Называть тему коротко и вместе выбирать время, когда обе готовы говорить.',
 '5-9':'Описать один конкретный эпизод и после него дать партнёрше возможность пересказать, как она поняла услышанное.',
 '5-1':'Каждая предлагает одну посильную форму возвращения к контакту после ссоры.',
 '7-0':'Записать одну ситуацию, где заранее спрашиваете согласие, и оговорить возможность передумать.',
 '7-5':'Определить, где решение принимает каждая сама и где ей важно услышать мнение партнёрши.',
 '8-0':'Выбрать одно уже знакомое действие, которое обе хотели бы повторить.'
};
function validateAnswers(input, allowSkip) {
  if(!input||typeof input!=='object'||Array.isArray(input)) throw new Error('В файле отсутствуют корректные ответы.');
  const result={};
  for(const [id,answer] of Object.entries(input)){
    const q=Object.hasOwn(bank,id)?bank[id]:null;
    if(!q||!answer) throw new Error('Файл содержит неизвестный вопрос.');
    const {type,value,custom}=answer;
    if(type==='skip'&&allowSkip&&special.includes(value)) result[id]={type,value};
    else if(type===q.kind&&type==='s'&&Number.isInteger(value)&&value>=1&&value<=5) result[id]={type,value};
    else if(type===q.kind&&type==='o'&&typeof value==='string'&&value.trim()&&value.length<=1600) result[id]={type,value};
    else if(type===q.kind&&type==='m'&&Array.isArray(value)&&value.length<=q.options.length&&value.every(i=>Number.isInteger(i)&&i>=0&&i<q.options.length)&&typeof custom==='string'&&custom.length<=400&&(value.length||custom.trim())) result[id]={type,value:[...new Set(value)],custom};
    else throw new Error('Файл содержит ответ в неподдерживаемом формате.');
  }
  return result;
}
function validateGuide(input){
  if(!input||typeof input!=='object'||Array.isArray(input)) throw new Error('Файл содержит некорректную инструкцию.');
  const values=Object.entries(input);
  if(values.some(([key,text])=>!/^(0|[1-9][0-9]*)$/.test(key)||!Object.hasOwn(guideFields,Number(key))||typeof text!=='string'||text.length>1000)) throw new Error('Файл содержит неизвестную строку инструкции.');
  return Object.fromEntries(values);
}
function identity(record){
  if(record?.version!==1||typeof record.name!=='string'||!record.name.trim()||record.name.length>60||typeof record.id!=='string'||!/^[a-zA-Z0-9-]{16,80}$/.test(record.id)) throw new Error('Файл профиля не поддерживается.');
}
function validateProfile(input){
  identity(input);
  const answers=validateAnswers(input.answers,true);
  const ids=new Set(itinerary(answers));
  for (const id of Object.keys(answers)) if(!ids.has(id)&&answers[id]?.type!=='o') delete answers[id];
  const guide=validateGuide(input.guide);
  const section=Number.isInteger(input.section)&&chapters[input.section]?input.section:null;
  return {version:1,id:input.id,name:input.name,accountOwner:typeof input.accountOwner==='string'&&profileUuid.test(input.accountOwner)?input.accountOwner:null,answers,guide,section,journal:cleanJournal(input.journal),alerts:input.alerts!==false,catalog:catalogValidate(input.catalog),
    resumeStudy:Object.hasOwn(catalogById,input.resumeStudy)?input.resumeStudy:null,
    cursor:itinerary(answers,section).includes(input.cursor)?input.cursor:null, done:input.done===true, unsafe:input.unsafe===true,
    selection:Array.isArray(input.selection)?[...new Set(input.selection.filter(id=>typeof id==='string'&&Object.hasOwn(answers,id)&&substantive(answers[id])))]:[],
    guideSelection:Array.isArray(input.guideSelection)?[...new Set(input.guideSelection.filter(i=>Number.isInteger(i)&&Object.hasOwn(guide,i)&&guide[i]))]:[]};
}
function validateShare(input,slot){
  identity(input);
  if(input.slot!==slot||input.consent!==true||input.done!==true) throw new Error('Файл должен соответствовать выбранному профилю и содержать подтверждение обмена.');
  const answers=validateAnswers(input.answers,false),guide=validateGuide(input.guide);
  if(!Object.keys(answers).length&&!Object.values(guide).some(Boolean)) throw new Error('В файле нет записей для обмена.');
  return {id:input.id,name:input.name,answers,guide};
}
function importBox(sharedFile,slot=active){
  if(sharedFile&&safetyBlock)return;
  openModal(sharedFile?'Импорт файла для пары':'Восстановить личную копию',
    (sharedFile?'<p>Открой файл из соответствующего профиля. Записи можно показать после получения обоих файлов или согласия второй участницы.</p>':'<p>Текущие ответы этого профиля будут заменены. Включённое ранее локальное сохранение применится к восстановленным ответам.</p>')+
    '<label class="field">Зашифрованный файл<input name="file" type="file" accept=".deeper" required></label>'+passwordField()+
    '<label class="option"><input type="checkbox" required> '+(sharedFile?'Участница передала этот файл для совместного просмотра':'Я хочу заменить ответы этого профиля')+'</label>'+modalActions('Расшифровать'),async data=>{
    const file=data.get('file');
    if(!file.size||file.size>2000000) throw new Error('Выбери файл приложения размером до 2 МБ.');
    const payload=await unseal(await file.text(),data.get('password'),sharedFile?'shared':'private');
    if(sharedFile){
      const packet=validateShare(payload,slot);
      if(shared[1-slot]?.id===packet.id) throw new Error('Для совместного режима нужны два разных профиля.');
      shared[slot]=packet;sharedLocal[slot]=false;resetTalk();
    }else{
      const restored=validateProfile(payload);
      if(restored.accountOwner&&restored.accountOwner!==accountIdentity())throw new Error('Эта копия связана с другим аккаунтом.');
      if(accountIdentity()){
        restored.accountOwner=accountIdentity();
        restored.id=profile.id;
        restored.name=online.member.display_name;
      }
      localWithdraw(slot);
      profile=restored;
      for(const module of ['echo','jealousy']) {previousModules[module].delete(restored.id);moduleOwner[module]=undefined;selectModuleOwner(module);}
      questionId=profile.cursor??'';questionSection=profile.section;
      if(profile.unsafe){safetyBlock=true;shared=[null,null];sharedLocal=[false,false];resetTalk();}
      await persist();
    }
    dialog.close();say('Данные открыты.');go(sharedFile?'together':'settings');
  });
}
function settingsView() {
  const personal = !profile ? profilesView('settings') : '<section class="panel"><h2>Личный профиль</h2>'+
    (active===1?'<form id="name-form" class="row"><label class="field">Имя<input name="name" maxlength="60" required value="'+escape(profile.name)+'"></label><button type="submit" class="btn">Сохранить имя</button></form>':'<p>'+escape(profile.name)+'</p>')+
    '<p class="muted">'+(diskEnabled?'Включено зашифрованное сохранение в этом браузере.':'Сейчас ответы остаются в открытом профиле этой вкладки. Можно включить сохранение с паролем.')+'</p><div class="actions">'+(diskEnabled?btn('Выключить сохранение','disable-disk'):btn('Включить сохранение','enable-disk','primary','lock'))+btn('Заблокировать данные','lock','bare','lock')+btn('Скачать личную копию','private-export')+btn('Восстановить копию','private-import')+btn('Удалить свои ответы','remove-private','bare')+'</div></section>';
  return heading('Профиль',accountIdentity()?'Ты в аккаунте.':'Можно работать локально или войти в аккаунт.')+
    '<section class="panel"><h2>Вход и личные данные</h2><p>'+escape(accountIdentity()?(online.config?.researchEnabled?'Облачные функции доступны. ':'Доступ к облаку не подтверждён. ')+(profile?'Личные данные открыты.':'Для открытия копии нужен отдельный пароль.'):'Гостевые ответы остаются в этом браузере.')+'</p>'+
    '<div class="actions">'+btn('Вход и устройства','go:account','primary')+btn('Хранение и экспорт','go:my-data')+btn('Приватность и события','go:connections')+btn('Доступ друзей','go:friends-visibility')+btn('Руководство','go:help-navigation','bare')+'</div></section>'+
    '<section class="panel theme-settings"><h2>Оформление</h2>'+atlasWorlds.cards()+motionSettings()+'<label class="option"><input type="checkbox" id="atlas-completion"'+(getDisk('atlas-completion')==='off'?'':' checked')+'> Показывать поздравление после исследования</label></section>'+
    journalHomeSettings()+'<div class="actions">'+btn('Научная база','go:science','bare')+legacyButton()+'</div>'+
    (!accountIdentity()?'<details class="panel"><summary>Офлайн-обмен файлами</summary>'+btn('Открыть совместные файлы','go:together','bare')+btn('Разговор без аккаунта','go:talk','bare')+'</details>':'')+
    notice('<p>На общем устройстве закрывай профиль перед тем, как передать экран. В активном профиле ответы можно прочитать. Зашифрованные данные могут оставаться в резервных копиях браузера и устройства. Запомни пароль: восстановить его здесь невозможно.</p>')+personal+
    '<section class="panel"><h2>Как хранятся данные</h2><p>Зашифрованные копии используют AES-GCM и пароль с PBKDF2. В совместном режиме выбранные записи хранятся в памяти открытой страницы. Скачанные файлы остаются у получательниц. Тема оформления сохраняется отдельно.</p><p class="muted">При включении синхронизации отправляется зашифрованная копия. Публикации для близких настраиваются отдельно. Очистка данных браузера или выход из приватного режима могут удалить локальную копию. Сохрани зашифрованный файл, если нужен резерв.</p>'+
    (safetyBlock?btn('Разрешить совместные режимы','restore-shared','bare'):'')+'</section>';
}
function enableDisk(destination='settings',guided=false){
  if(!profile)return;
  if(!diskEnabled&&encryptedAccountLocal()){accountUnlock(destination);return;}
  if(diskEnabled)return;
  const cloud=Boolean(accountIdentity()&&online.config?.researchEnabled&&accountCopy===null&&!safetyBlock);
  const initialProfile=profile;
  const initialAccount=accountIdentity();
  openModal(guided?'Защити свои ответы':'Настроить сохранение',
    '<p>Задай личный пароль один раз. После этого ответы сохраняются автоматически. Пароль понадобится, когда вновь откроешь защищённые данные.</p>'+
    passwordField('Личный пароль',12,'new-password')+
    (cloud?'<label class="option"><input type="checkbox" name="cloud"'+(guided?' checked':'')+'> Сохранять обычные ответы и на других устройствах</label>':'')+
    modalActions(guided?'Сохранить и продолжить':'Включить сохранение'),async data=>{
    const password=data.get('password');
    const account=accountIdentity();
    const localAt=new Date().toISOString();
    if(route==='catalog'&&catalogById[catalogFocus])profile.resumeStudy=catalogFocus;
    catalogCapture();
    const sync=cloud&&data.has('cloud');
    const box=await seal(account?{...onlineSnapshot(true),localSavedAt:localAt,autoCloud:sync,cloudVersion:null}:{...profile,localSavedAt:localAt,localRuns:collectionFor(savedRuns,[])},
      password,account?'account-local':'private');
    if(profile!==initialProfile||accountIdentity()!==initialAccount)throw new Error('Профиль сменился. Открой настройки сохранения заново.');
    try{putDisk(profileStorageKey(active),box);}catch{throw new Error('Браузер заблокировал сохранение. Можно скачать зашифрованный файл.');}
    storagePassword=password;diskEnabled=true;localSavedAt=localAt;localSaveError=false;deviceCloudEnabled=sync;
    if(!account)sessionVault[active]=null;
    dialog.close();
    if(sync){online.version=null;enableCloudAutosave(password,null);}
    say('Автосохранение включено.');go(destination);
  });
}
function disableDisk(){
  openModal('Выключить сохранение','<p>Зашифрованная копия в браузере будет удалена. Текущие ответы останутся в открытом профиле до закрытия страницы.</p>'+modalActions('Выключить'),async()=>{
    await saveQueue;putDisk(profileStorageKey(active),null);storagePassword='';diskEnabled=false;dialog.close();go('settings');
  });
}
function removePrivate(){
  openModal('Удалить ответы профиля','<p>Будут удалены ответы, инструкция и локальная зашифрованная копия. Скачанные и переданные файлы можно удалить отдельно.</p><label class="option"><input type="checkbox" required> Я хочу удалить ответы этого профиля</label>'+modalActions('Удалить'),async()=>{
    await saveQueue;
    if(getDisk(profileStorageKey(active))) putDisk(profileStorageKey(active),null);
    if(!accountIdentity())sessionVault[active]=null;
    localWithdraw(active);
    if(shared[active]?.id===profile.id){shared[active]=null;resetTalk();}
    for(const module of ['echo','jealousy']) {
      previousModules[module].delete(profile.id);
      if(moduleOwner[module]===profile.id){
        moduleOwner[module]=undefined;
        if(module==='echo') echo={phase:'intro',index:0,answers:{},journal:[]};
        else jealousyReset();
      }
    }
    profile=accountIdentity()?freshAccount():fresh(active);diskEnabled=false;storagePassword='';questionId='';questionSection=null;
    dialog.close();say('Ответы профиля удалены.');go('settings');
  });
}
function privateExport(){
  openModal('Скачать личную копию','<p>В зашифрованном файле будут все личные ответы и черновики. Для обмена выбранными записями воспользуйся разделом «Как меня понимать».</p>'+passwordField('Пароль файла',12,'new-password')+modalActions('Скачать'),async data=>{
    catalogCapture();
    download('личная-копия-'+(active+1)+'.deeper',await seal(onlineSnapshot().profile,data.get('password'),'private'));dialog.close();
  });
}
function dialogTopics() {
  if(!sharedReady()) return [];
  const selected=new Set(shared.flatMap(packet=>Object.keys(packet.answers)));
  const direct=topics.filter(([id])=>selected.has(id)).map(([id,title,question])=>[title,question,id]);
  const seen=new Set(direct.map(topic=>topic[2]));
  for(const id of selected){
    if(!seen.has(id)) direct.push([chapters[bank[id].section].title,'Что бы тебе хотелось, чтобы я поняла в твоём ответе на вопрос «'+bank[id].prompt+'»?',id]);
  }
  if(shared.some(packet=>Object.values(packet.guide).some(Boolean))) direct.push(['Личные инструкции','Какую из раскрытых строк своей инструкции ты хочешь обсудить и почему?',null]);
  return direct;
}
function talkView(){
  const intro=heading('Разговор вдвоём','Отвечайте по очереди. Перед чтением ответов каждая отдельно подтверждает, что готова их показать.');
  if(!sharedReady()) return intro+notice('<p>Для беседы сначала нужны выбранные записи и согласие обеих участниц.</p>')+btn('К общему миру','go:together','primary');
  const list=dialogTopics();
  if(!list.length) return intro+notice('<p>Добавьте хотя бы одну запись для беседы.</p>');
  const state=talkState??{index:0,turn:0,answers:[null,null],revealed:false};
  const item=list[state.index];
  const restore=btn('Открыть файл договорённостей','note-import','bare');
  const notes=agreements.length?'<section class="panel"><h2>Ваши договорённости</h2>'+agreements.map((note,index)=>'<div class="row"><p class="word">'+escape(note)+'</p>'+btn('Удалить','note-remove:'+index,'bare')+'</div>').join('')+'<div class="actions">'+btn('Скачать зашифрованные договорённости','note-export','bare')+restore+'</div></section>':'<div class="actions">'+restore+'</div>';
  if(!item) return intro+'<div class="panel"><h2>Беседа завершена</h2><p class="muted">Можно перечитать договорённости этой вкладки или начать ещё один разговор по раскрытым темам.</p>'+btn('Начать заново','talk-restart','primary')+'</div>'+notes;
  const [title,question,id]=item;
  let content;
  if(state.revealed) {
    content='<div class="grid">'+state.answers.map((answer,i)=>'<div class="card"><h3>'+escape(shared[i].name)+'</h3><p class="word">'+escape(answer.text)+'</p></div>').join('')+'</div><form id="note-form"><label class="field">Что решили попробовать вместе<textarea name="note" maxlength="1600" required></textarea></label><button type="submit" class="btn">Записать договорённость</button></form>';
  } else if(state.turn>=2) {
    content=notice('<p>Открытие возможно, когда обе участницы ответили и согласились показать ответы. По этому вопросу можете поговорить устно или перейти дальше.</p>');
  } else {
    content='<p class="muted">Передай экран: <strong>'+escape(shared[state.turn].name)+'</strong>. Предыдущий ответ скрыт.</p><form id="talk-form"><label class="field">Твой ответ<textarea name="reply" maxlength="1600" required></textarea></label><label class="option"><input name="share" type="checkbox"> Я согласна показать этот ответ, если партнёрша тоже согласна</label><div class="actions"><button type="submit" class="btn primary">'+(state.turn===0?'Передать экран':'Завершить ответы')+'</button>'+btn('Пропустить свой ответ','talk-skip','bare')+'</div></form>';
  }
  return intro+'<section class="panel"><div class="row"><p class="eyebrow">'+escape(title)+'</p><span class="muted small">'+(state.index+1)+' / '+list.length+'</span></div><h2>'+escape(question)+'</h2>'+
    (id&&topics.some(t=>t[0]===id)?'<p class="muted small">Тема из выбранных вами ответов.</p>':'')+content+'<div class="actions" style="margin-top:13px">'+btn('Следующий вопрос','talk-next','bare','arrow')+'</div></section>'+notes;
}
function saveTalk(text,consent){
  talkState??={index:0,turn:0,answers:[null,null],revealed:false};
  if(talkState.turn>=2)return;
  talkState.answers[talkState.turn++]={text:consent?text:'',consent};
  if(talkState.turn===2){
    talkState.revealed=talkState.answers.every(a=>a.consent&&a.text);
    if(!talkState.revealed)talkState.answers=[null,null];
  }
  go('talk');
}
function scienceView(){
  return heading('Научная основа','Вопросы для самоанализа составлены с опорой на исследования развития, эмоциональной регуляции и отношений.')+
    '<section class="panel"><h2>Что можно узнать по ответам</h2><p>Шкалы показывают проявления в конкретных ситуациях. Подробные правила подсчёта и ссылки на исследования доступны отдельно.</p>'+
    '<p>'+link('./SCIENCE.html','Что изучает каждое направление')+'</p></section>'+catalogLibrary()+analysisLibrary()+jealousyLibrary()+
    '<section class="panel"><h2>'+echoTitle+'</h2><ul>'+echoSources.map(([title,doi,note])=>'<li>'+link('https://doi.org/'+encodeURI(doi).replaceAll('<','%3C').replaceAll('>','%3E'),title)+'<p class="muted small">'+escape(note)+'</p></li>').join('')+'</ul></section>'+
    '<div class="panel"><h2>Как читать результаты</h2><p>Исследования обычно описывают связи на уровне группы. В личном отчёте твои ответы служат примерами для дальнейшего разговора. Выбор числа относится к одному вопросу. Детский опыт обсуждается по желанию и с учётом ресурсов и среды.</p><p>Вопросы авторские. Здесь отсутствуют официальные шкалы, клинические пороги и типы привязанности.</p></div>'+
    '<div class="panel"><h2>Источники по темам</h2><ul>'+refs.map(([title,url])=>'<li>'+link(url,title)+'</li>').join('')+'</ul><p class="muted small">Ссылки на публикации открываются по запросу и требуют интернета. Расширенная библиография, сведения о русскоязычных версиях и правила анализа входят в комплект приложения.</p></div>';
}
app.addEventListener('toggle',event=>{
  if(event.target.id==='account-security'&&event.target.open&&online.security)
    refreshSessionSecurity().then(syncSessionControls).catch(error=>say(error.message));
},true);
app.addEventListener('input',event=>{
  const field=event.target;
  if(field.id==='search-catalog') {
    motionFilterCatalog();
    return;
  }
  if(field.id!=='search-results') return;
  const query=field.value.trim().toLocaleLowerCase('ru-RU');
  const records=[...document.querySelectorAll('#main .view > details.panel')];
  records.forEach(record=>{record.hidden=!record.textContent.toLocaleLowerCase('ru-RU').includes(query);});
  document.querySelector('#search-result-count').textContent=query?'Разделов найдено: '+records.filter(record=>!record.hidden).length:'';
});
app.addEventListener('input',event=>{
  const form=event.target.closest('#catalog-question,#echo-journal');
  if(form?.id==='catalog-question')captureCatalogDraft(form);
  if(form?.id==='echo-journal'){
    echo.draft=validateJournalDraft(Object.fromEntries(new FormData(form)));
    if(profile){
      clearTimeout(draftTimer);
      draftTimer=setTimeout(()=>{draftTimer=null;persist();},220);
      refreshSaveBadge();
    }
  }
});
app.addEventListener('change',event=>{
  const field=event.target;
  const form=field.closest('#question-form');
  if(form&&['scale','option','custom','text'].includes(field.name)) form.elements.skip.value='';
  const jealousyForm = field.closest('#jealousy-answer');
  if (jealousyForm && field.checked && field.type === 'checkbox') {
    jealousyForm.querySelectorAll('input[name=skip]').forEach(input => {input.checked = false;});
  }
  if (jealousyForm && field.name === 'skip') {
    jealousyForm.querySelectorAll('input[name=answer]').forEach(input => {input.checked = false;});
  }
});
app.addEventListener('submit',event=>{
  const form=event.target;
  event.preventDefault();
  if(working) return;
  if(form.id==='close-access-form'){closeAccessSubmit(form);return;}
  if(route==='agreements'&&(form.id==='cloud-agreement'||form.classList.contains('cloud-agreement-edit'))){proposeAgreement(form);return;}
  if(form.id==='study-reset'){resetPersonalData(new FormData(form).get('study'));return;}
  if(form.id==='catalog-question'){catalogAdvance(false,form);return;}
  if(form.id==='echo-answer'||form.id==='echo-journal') echoSubmit(form);
  if(form.id==='research-select'){
    const id=new FormData(form).get('research');
    if(Object.hasOwn(researchTitles,id)){selectedResearch=id;go('insights');}
  }
  if(form.id==='research-export') researchExport(form,event.submitter?.value).catch(error=>say(error.message));
  if(form.id.startsWith('cloud-')||form.classList.contains('cloud-round-answer')) onlineSubmit(form,event);
  if(form.id==='jealousy-answer') jealousyAccept(form);
  if(form.id==='jealousy-share') jealousyShare(form);
  if(form.id==='question-form') step(readQuestion(form));
  if(form.id==='share-form'){saveShare(form);say('Выбор сохранён.');go('share');}
  if(form.id==='name-form'){
    const name=new FormData(form).get('name').trim();
    if(name){profile.name=name;updateProfile();go('settings');}
  }
  if(form.id==='talk-form'&&sharedReady()){
    const data=new FormData(form),text=data.get('reply').trim();
    if(text) saveTalk(text,data.has('share'));
  }
  if(form.id==='note-form'&&sharedReady()&&talkState?.revealed){
    const text=new FormData(form).get('note').trim();
    if(text){agreements.push(text);go('talk');}
  }
});
document.addEventListener('change',event=>{
  if(event.target.id==='account-avatar-file')setLocalAvatar(event.target.files[0]).catch(error=>say(error.message));
  if(event.target.name==='preset'&&event.target.form?.elements['confirm-all']){
    event.target.form.elements['confirm-all'].checked=false;
    event.target.form.elements['confirm-future'].checked=false;
    const details=event.target.form.querySelector('[data-access-directions]');
    if(details&&event.target.value==='selected')details.open=true;
  }
  if(event.target.hasAttribute('data-history-run'))updateArchivedComparison(event.target.closest('details'));
  if(event.target.id==='atlas-completion'){
    try{putDisk('atlas-completion',event.target.checked?'on':'off');}catch{}
  }
});
document.addEventListener('click',event=>{
  const item=event.target.closest('[data-group-axis],[data-group-person],[data-radar-series]');
  if(item){
    const show=item.getAttribute('aria-pressed')!=='true';
    item.setAttribute('aria-pressed',String(show));
    if(item.dataset.radarSeries)item.closest('figure').querySelector('[data-score-series="'+item.dataset.radarSeries+'"]').style.display=show?'':'none';
    else {
      const axes=item.hasAttribute('data-group-axis');
      const attribute=axes?'data-group-figure':'data-group-row';
      const index=axes?item.dataset.groupAxis:item.dataset.groupPerson;
      const group=item.closest('.group-results');
      group.querySelectorAll('['+attribute+'="'+index+'"]').forEach(node=>{node.hidden=!show;});
      if(!axes)refreshGroupValueSummary(group);
    }
    return;
  }
  const emphasis=event.target.closest('[data-pair-emphasis]');
  if(emphasis){
    const figure=emphasis.closest('.pair-columns');
    figure.dataset.emphasis=emphasis.dataset.pairEmphasis;
    figure.querySelectorAll('[data-pair-emphasis]').forEach(item=>item.setAttribute('aria-pressed',String(item===emphasis)));
    return;
  }
  const themeCard=event.target.closest('.theme-settings .theme-card');
  if(themeCard){atlasWorlds.open(themeCard.value);return;}
  const button=event.target.closest('button[data-action]');
  if(!button||working) return;
  const [action,value,destination]=button.dataset.action.split(':');
  if(action==='portrait-shared'){showFriendPortrait(value);return;}
  if(action==='chart-zoom'){
    const figure=button.closest('figure')?.cloneNode(true);
    if(figure){
      figure.querySelectorAll('.chart-zoom').forEach(item=>item.remove());
      openModal('Диаграмма',figure.outerHTML+'<div class="actions">'+btn(document.fullscreenElement?'Выйти из полноэкранного режима':'На весь экран','living-fullscreen','bare')+btn('Закрыть','close','bare')+'</div>',async()=>{});
    }
    return;
  }
  if(action==='prestige-sample'){prestigeSample();return;}
  if(action==='prestige-focus'){
    prestigeFocus=!prestigeFocus;
    const question=button.closest('.atlas-question');
    question?.toggleAttribute('data-prestige-focus',prestigeFocus);
    question?.closest('.renaissance-interview')?.classList.toggle('is-focused',prestigeFocus);
    button.textContent=prestigeFocus?'Выйти из фокус-режима':'Фокус-режим';
    return;
  }
  if(action==='prestige-favorite'){
    if(!Object.hasOwn(catalogById,value)||catalogById[value].private)return;
    const favorites=prestigeFavoriteSet();
    const selected=!favorites.has(value);
    if(selected)favorites.add(value);else favorites.delete(value);
    try{localStorage.setItem(prestigeFavoriteKey(),JSON.stringify([...favorites]));}catch{}
    button.setAttribute('aria-pressed',String(selected));
    button.textContent=selected?'В избранном':'В избранное';
    return;
  }
  if(action==='living-library'){openLibrary(value);return;}
  if(action==='living-fullscreen'){livingFullscreen();return;}
  if(action==='signature-tour'){signatureTour();return;}
  if(action==='signature-contact'){signatureContact();return;}
  if(action==='signature-copy'){
    if(!navigator.clipboard?.writeText){say('Адрес можно выделить и скопировать вручную.');return;}
    navigator.clipboard.writeText('insensatee@mail.ru').then(()=>{
      const feedback=dialog.querySelector('[data-contact-feedback]');
      if(feedback)feedback.textContent='Адрес скопирован.';
    }).catch(()=>say('Адрес можно выделить и скопировать вручную.'));
    return;
  }
  if(action==='sidebar-cycle'){cycleSidebar(button);return;}
  if(action==='welcome'&&/^[0-3]$/.test(value)){showWelcome(Number(value));return;}
  if(action==='welcome-skip'){finishWelcome();return;}
  if(action==='welcome-finish'){finishWelcome(value);return;}
  if(action==='welcome-guest'){finishWelcome('catalog');if(!accountIdentity()&&!profile)useProfile(0,'catalog');return;}
  if(action==='use-google-avatar'||action==='clear-account-avatar'){
    if(accountIdentity()&&(action==='clear-account-avatar'||googleAvatar())){
      try{putDisk(avatarKey(),action==='use-google-avatar'?'google':null);render();}
      catch{say('Не удалось сохранить аватар в браузере.');}
    }
    return;
  }
  if(action==='use-google-name'){
    const name=online.session?.user?.user_metadata?.full_name;
    const field=document.querySelector('#cloud-name input[name=name]');
    if(field&&typeof name==='string'){field.value=name.trim().slice(0,60);field.focus();}
    return;
  }
  if(action==='account-session-retry'){recoverAccountSession();return;}
  if(action==='theme-open'){atlasWorlds.open();return;}
  if(route==='agreements'&&action==='agreement-refresh'){openAgreements(agreementFriend).catch(error=>say(error.message));return;}
  if(route==='agreements'&&['agreement-accept','agreement-withdraw'].includes(action)){decideAgreement(action,value);return;}
  if(action==='go'&&value==='catalog'){catalogFocus=null;catalogReview=false;go('catalog');return;}
  if(action==='save-details'){saveDetails();return;}
  if(action==='save-resume'){
    if(accountIdentity()){
      if(encryptedAccountLocal())accountUnlock('resume');else onlineSync('load',true);
    }else useProfile(0,'resume');
    return;
  }
  if(action==='save-setup'){if(dialog.open)dialog.close();enableDisk(route);return;}
  if(action==='save-connect'){connectProtectedCloud();return;}
  if(action==='save-retry'){dialog.close();persist();if(automaticSync)queueCloudSave();return;}
  if(action==='save-open'){dialog.close();useProfile(0,'home');return;}
  if(action==='save-conflict'){dialog.close();onlineSync('load',true);return;}
  if(action==='google-sign-in'){startGoogleAuth(button);return;}
  if(action==='finding-jump'){(document.getElementById('finding-'+value)??document.querySelector('.prestige-finding[tabindex]'))?.focus();return;}
  if(action==='atlas-jump'){
    const chapter=document.getElementById('atlas-'+value);
    if(chapter instanceof HTMLDetailsElement)chapter.open=true;
    chapter?.focus();return;
  }
  if(action.startsWith('partner-')){partnerAction(action,value??'').catch(error=>say(error.message));return;}
  if(action.startsWith('intimate-cloud-')){intimateCloudAction(action,value).catch(error=>say(error.message));return;}
  if(action.startsWith('close-')){closeNetworkAction(action,value);return;}
  if(action==='catalog-open'){renaissanceOpenStudy(value,button);return;}
  if(action.startsWith('catalog-')){catalogAction(action,value);return;}
  if(action==='portrait-pdf'&&route==='portrait'){portraitPrint();return;}
  if(action==='portrait-intimate'&&route==='portrait'&&adultUnlocked()){
    if(portraitScopes.has(personalOwner())){portraitScopes.delete(personalOwner());go('portrait');}
    else explicitIntimateTransfer(()=>{portraitScopes.add(personalOwner());go('portrait');},'Включение в портрет этой вкладки');
    return;
  }
  if(action==='pair-pdf'&&route==='account'){pairPrint(value).catch(error=>say(error.message));return;}
  if(action==='data-reset'&&route==='my-data'){resetPersonalData(value);return;}
  if(action==='visibility-refresh'&&online.session){onlineRefresh().then(()=>go('friends-visibility')).catch(error=>say(error.message));return;}
  if(['my-data','friends-visibility'].includes(route)&&action.startsWith('cloud-')){onlineAction(action,value);return;}
  if(['world','my-data'].includes(route)&&action==='world-backup'){bundleBackup(value);return;}
  if(route==='insights'&&action==='research-repeat'){repeatResearch(value);return;}
  if(['interview','echo','jealousy'].includes(route)&&action==='question-bookmark'){
    const [module,id]=button.dataset.action.slice('question-bookmark:'.length).split('~');
    if(module===route) toggleBookmark(module,id);
    return;
  }
  if(route==='world'&&action==='world-open-bookmark'){openBookmark(Number(value));return;}
  if(route==='world'&&action==='world-remove-bookmark'){collectionFor(questionBookmarks,[]).splice(Number(value),1);go('world');return;}
  if(route==='world'&&action==='world-export-history'){
    const runs=collectionFor(savedRuns,[]).filter(run=>!isIntimateResearch(run.research));
    if(!runs.length)return;
    openModal('Скачать историю?', '<p>Файл будет содержать личные ответы и отчёты обычных исследований. Любой, у кого есть файл, сможет их прочитать.</p>'+
      '<label class="option"><input type="checkbox" required> Я хочу скачать читаемую копию</label>'+
      modalActions('Скачать'),async()=>{
        download('inner-atlas-history.json',JSON.stringify({format:'inner-atlas-history',version:1,runs},null,2));
        dialog.close();
      });
    return;
  }
  if(route==='world'&&action==='world-remove-run'){
    openModal('Убрать сохранённое прохождение?', '<p>Из истории будет удалена только выбранная запись.</p>'+modalActions('Убрать'), async()=>{
      collectionFor(savedRuns,[]).splice(Number(value),1);dialog.close();persist();go('world');
    });
    return;
  }
  if(['world','insights'].includes(route)&&action==='favorite'&&allResearchObservations(route==='insights'&&isIntimateResearch(selectedResearch)).some(item=>item.id===value)){
    const favorites=activeFavorites();
    if(favorites.has(value)) favorites.delete(value);
    else favorites.add(value);
    go(route);return;
  }
  if (route==='account'&&action.startsWith('cloud-')) {onlineAction(action,value);return;}
  if (route==='echo'&&action.startsWith('echo-')) {
    if(action==='echo-phase'&&['intro','questions','report','journal','unique'].includes(value)) echo.phase=value;
    if(action==='echo-back') echo.index=Math.max(0,echo.index-1);
    if(action==='echo-unique-first'){echo.phase='questions';echo.index=echoQuestions.findIndex(q=>q.group===5);}
    if(action==='echo-remove') {
      openModal('Удалить запись?','<p>Запись будет удалена из открытого дневника.</p>'+modalActions('Удалить'),async()=>{
        echo.journal.splice(Number(value),1);persist();dialog.close();go('echo');
      });
      return;
    }
    go('echo');return;
  }
  if (route === 'jealousy' && action.startsWith('jealousy-')) {
    jealousyAction(action, value);
    return;
  }
  if (route === 'jealousy' && action === 'lock') jealousyReset();
  if(['theme','menu'].includes(action)){
    if(action==='theme'){
      const theme=document.documentElement.dataset.theme==='dark'?'light':'dark';
      document.documentElement.dataset.theme=theme;
      try{putDisk('deeper-words-theme',theme);}catch{}
      button.innerHTML=icon(theme==='dark'?'sun':'moon');
    }else{
      phoneMenu=!phoneMenu;document.querySelector('.side').classList.toggle('open',phoneMenu);
      button.setAttribute('aria-expanded',phoneMenu);
      if(phoneMenu) document.querySelector('.side nav button').focus();
    }
    return;
  }
  if(route==='interview'&&profile&&['go','lock','safety','chapters','pause','previous','profile'].includes(action)) keepDraft();
  switch(action){
    case 'menu-close':
      phoneMenu=false;document.querySelector('.side').classList.remove('open');
      document.querySelector('.top .mobile').setAttribute('aria-expanded','false');
      document.querySelector('.top .mobile').focus();break;
    case 'go':
      if(route==='share'&&profile) saveShare(document.querySelector('#share-form'));
      if(value==='catalog'&&button.closest('#navigation,.atlas-mobile'))catalogFocus=null;
      go(value);break;
    case 'profile': useProfile(Number(value),destination);break;
    case 'legacy-transfer': legacyTransfer();break;
    case 'account-unlock': accountUnlock(route);break;
    case 'account-cloud-restore': onlineSync('load',true);break;
    case 'section': startSection(value==='all'?null:Number(value));break;
    case 'chapters': questionId='';cursor();go('interview');break;
    case 'pause': go('home');say('Можно вернуться к интервью из своего профиля.');break;
    case 'skip': step({type:'skip',value:special[3]});break;
    case 'previous':{
      const ids=interviewRoute();
      questionId=ids[ids.indexOf(questionId)-1];cursor();go('interview');break;
    }
    case 'finish':
      openModal('Завершить личный маршрут','<p>Отчёт будет основан на уже данных ответах. Позже можно вернуться к вопросам.</p>'+modalActions('Завершить'),async()=>{
        profile.done=true;questionId='';localWithdraw(active);cursor();dialog.close();go('report');
      });break;
    case 'lock':
      if(route==='share') saveShare(document.querySelector('#share-form'));
      askLock(()=>go('home'));break;
    case 'close': if(!dialog.querySelector('form')?.dataset.busy) dialog.close();break;
    case 'safety': showSafety();break;
    case 'guide-fill':{
      const selected=new Set(new FormData(document.querySelector('#share-form')).getAll('answer'));
      guideFields.forEach(([,ids],i)=>{
        const field=document.querySelector('#guide-'+i);
        if(!field.value.trim()) field.value=ids.filter(id=>selected.has(id)&&substantive(profile.answers[id])).map(id=>guideDraft(bank[id],profile.answers[id])).join('\n');
      });
      const association=document.querySelector('#guide-11');
      const echoAnswers=moduleOwnerMatches('echo')?echoSections().filter(section=>section.counts):[];
      if(!association.value.trim()&&echoAnswers.length)
        association.value='У меня бывают ассоциации, связанные с такими темами: '+echoAnswers.map(section=>section.title.toLowerCase()).join(', ')+'. Об этом можно поговорить, если я сам(а) захочу.';
      say('Проверь и отредактируй заполненные строки.');break;
    }
    case 'publish': publish(false);break;
    case 'share-export': publish(true);break;
    case 'withdraw': localWithdraw(active);go('share');break;
    case 'shared-import': importBox(true,Number(value));break;
    case 'clear-shared': shared[Number(value)]=null;sharedLocal[Number(value)]=false;resetTalk();go('together');break;
    case 'enable-disk': enableDisk();break;
    case 'disable-disk': disableDisk();break;
    case 'remove-private': removePrivate();break;
    case 'private-export': privateExport();break;
    case 'private-import': importBox(false);break;
    case 'restore-shared':
      openModal('Вернуться к совместным режимам','<p>Продолжайте только если это безопасно и вы обе хотите говорить. Для обмена понадобится собрать согласия заново.</p>'+modalActions('Разрешить'),async()=>{
        safetyBlock=false;if(profile){profile.unsafe=false;persist();}dialog.close();go('settings');
      });break;
    case 'talk-restart':talkState=null;go('talk');break;
    case 'talk-next':{
      const index=(talkState?.index??0)+1;
      talkState={index,turn:0,answers:[null,null],revealed:false};go('talk');break;
    }
    case 'talk-skip':saveTalk('',false);break;
    case 'note-remove':agreements.splice(Number(value),1);go('talk');break;
    case 'note-import':
      openModal('Открыть договорённости','<p>Записи из файла добавятся к договорённостям этой вкладки.</p><label class="field">Зашифрованный файл<input name="file" type="file" accept=".deeper" required></label>'+passwordField()+'<label class="option"><input type="checkbox" required> Мы обе согласны открыть эти записи</label>'+modalActions('Расшифровать'),async data=>{
        const file=data.get('file');
        if(file.size>2000000) throw new Error('Выбери файл приложения размером до 2 МБ.');
        const contents=await unseal(await file.text(),data.get('password'),'agreements');
        if(!Array.isArray(contents?.agreements)||contents.agreements.length>200||contents.agreements.some(note=>typeof note!=='string'||!note.trim()||note.length>1600)) throw new Error('Файл содержит неподдерживаемые записи.');
        agreements=[...new Set([...agreements,...contents.agreements])];dialog.close();go('talk');
      });break;
    case 'note-export':
      openModal('Скачать договорённости','<p>В файле будут только совместные договорённости этой вкладки. Скачивайте, если обе согласны.</p>'+passwordField('Пароль файла',12,'new-password')+'<label class="option"><input type="checkbox" required> Мы обе согласны скачать эти записи</label>'+modalActions('Скачать'),async data=>{
        download('договорённости.deeper',await seal({agreements},data.get('password'),'agreements'));dialog.close();
      });break;
  }
});
window.addEventListener('beforeunload',event=>{
  const cloudPending=automaticSync&&automaticSync.owner===syncScope()&&
    ![automaticSync.saved,automaticSync.recovered].includes(serializedSnapshot());
  const unsavedLocal=profile&&!diskEnabled&&(hasPrivateLocalData()||
    catalogStudies.some(study=>study.private&&profile.catalog?.drafts?.[study.id])||
    !automaticSync&&(Object.keys(profile.answers).length||Object.keys(profile.catalog?.answers??{}).length||
      Object.keys(profile.catalog?.drafts??{}).length||Object.values(echo.draft??{}).some(Boolean)));
  if(cloudPending&&!saveStatus().local||draftTimer||pendingSaves||unsavedLocal){
    event.preventDefault();event.returnValue='';
  }
});
const initialLibrary=new URL(location.href).searchParams.get('library');
if(initialLibrary)openLibrary(initialLibrary,false);else render();
if(hasStoredAccountSession()&&!new URL(location.href).searchParams.has('code')&&!location.hash&&!initialLibrary){
  accountSessionChecking=true;
  render();
}
document.addEventListener('DOMContentLoaded',async()=>{
  const handled=await consumeGoogleCallback();
  if(!handled)consumeAuthFragment();
  if(!recoveryToken&&!pendingMfa&&!online.session&&(accountSessionChecking||hasStoredAccountSession()))await recoverAccountSession();
});
window.addEventListener('hashchange',consumeAuthFragment);
