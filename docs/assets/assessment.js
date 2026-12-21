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
    '<ol>'+dated.map(([date,value],i)=>'<li><label><input type="checkbox" data-time-value="'+points[i][1]+'" '+(!i||i===dated.length-1?'checked':'')+'> '+escape(date)+' · '+escape(value)+'</label></li>').join('')+
    '</ol><output aria-live="polite">'+escape(timelineDifference([points[0][1],current]))+'</output><p>'+escape(note)+'</p>'+btn('Увеличить диаграмму','chart-zoom','bare chart-zoom')+'</figure>';
}
function timelineDifference(values){
 if(values.length<2)return 'Выбери хотя бы два прохождения.';
 const diff=values.at(-1)-values[0];
 return 'От первого выбранного значения до последнего · '+values.map(scoreNumber).join(' → ')+
  (diff===0?' · без изменения':' · разница '+(diff>0?'+':'')+scoreNumber(diff))+'. Направление изменения само по себе не означает улучшения или ухудшения.';
}
document.addEventListener('change',event=>{
 if(!event.target.matches('[data-time-value]'))return;
 const figure=event.target.closest('figure');
 figure.querySelector('output').textContent=timelineDifference(Array.from(figure.querySelectorAll('[data-time-value]:checked'),el=>Number(el.dataset.timeValue)));
});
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
    '<p class="atlas-kicker">Личный отчёт</p><h1 class="score-study">'+escape(study.title)+'</h1>'+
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
  return '<div class="score-layout">'+(print?'<header class="atlas-portrait-intro"><p class="atlas-kicker">INNER ATLAS</p><h2>Мой внутренний мир</h2><p>Личный атлас завершённых исследований</p></header>':'')+portraitStudyMap(all,print)+chapters+'<section class="panel"><h2>Главное в твоём портрете</h2><p>Портрет охватывает '+finished.length+
    ' завершённых исследований. В каждой теме свой набор вопросов и отдельные показатели.</p>'+
    overview+editionLinks(finished)+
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
