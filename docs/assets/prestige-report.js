function prestigeFindings(result,plan,readAnswer) {
  const findings=[];
  const answers=new Map(plan.flatMap(question=>{
    const value=readAnswer(question);
    return value&&!/^(не знаю|не помню|не применимо|не хочу отвечать|не было|пропуск)([.\s]|$)/iu.test(value)?
      [[question.id,value]]:[];
  }));
  let sentenceCount=0;
  const append=(heading,text,questions,metric=null)=>{
    const sentences=text.match(/[.!?](?=\s|$)/gu)?.length??1;
    if(!metric&&sentenceCount+sentences>20)return;
    findings.push({heading,text,questions,metric});
    sentenceCount+=sentences;
  };
  const metrics=result.metrics.filter(metric=>metric.stats);
  const study=result.study;
  metrics.forEach((metric,index)=>{
    const entries=[...metric.entries].sort((a,b)=>a.value-b.value);
    const low=entries[0],high=entries.at(-1);
    const direction=metric.stats.level;
    const context=scoreReading(metric);
    const prompt=entry=>entry.prompt.replace(/[?.!]+$/u,'');
    const contrast=entries.length>1&&high.value>low.value&&metric.type!=='tasks';
    const coverage=entries.length===1?'Это наблюдение относится к одной ситуации.':
      contrast?'Более высокое значение связано с вопросом «'+prompt(high)+'», более низкое — с вопросом «'+prompt(low)+'».':
      direction==='high'||direction==='low'?'В учтённых ситуациях просматривается общая направленность ответа. Её полезно сверить в похожем жизненном эпизоде.':
      'Положение в середине шкалы оставляет место для разных реакций. Обстановка и доступная поддержка могут влиять на выбор.';
    append(index===0?'Общая характеристика':scoreLabel(metric),
      scoreSentence(context)+' Значение по этой шкале — '+scoreValue(metric)+'. '+coverage,entries.map(item=>item.id),metric.id);
  });
  const comparable=metrics.filter(metric=>metric.type==='scale'&&metric.entries.length>=2);
  if(comparable.length>1){
    const strong=comparable.find(metric=>metric.stats.level==='high');
    const weak=comparable.find(metric=>metric.stats.level==='low');
    if(strong&&weak)append('Особенности поведения',
      'В ответах «'+scoreLabel(strong)+'» заметно сильнее выражено внутри своей шкалы, чем «'+scoreLabel(weak)+'» внутри своей. Эти стороны могут проявляться независимо. В конкретной ситуации можно отследить, какая из них влияет на решение.',
      [...strong.entries,...weak.entries].map(item=>item.id));
  }
  const episodes=plan.flatMap(question=>{
    if(!question.episode||!question.id.endsWith('-frequency'))return [];
    const key=question.id.replace(/frequency$/,'');
    const frequency=answers.get(question.id);
    const strength=signatureEpisodeIntensity.indexOf(answers.get(key+'intensity'));
    return frequency&&!frequency.startsWith('Ни разу')&&strength>=0?[[question,key,strength]]:[];
  }).sort((a,b)=>b[2]-a[2]);
  if(episodes.length>=2){
    const [first,key,strength]=episodes[0], [last,lastKey,lowest]=episodes.at(-1);
    append('Реакции в разных обстоятельствах',strength>lowest?
      'Отклик был сильнее в эпизоде «'+first.episode+'», чем в эпизоде «'+last.episode+'». Это различие помогает выбрать конкретную ситуацию для наблюдения. Попробуй вспомнить, какие условия совпадали и чем они отличались.' :
      'В отмеченных эпизодах сила отклика совпала. Реакцию полезно рассматривать вместе с условиями, в которых она возникала.',
      [key+'intensity',lastKey+'intensity']);
  }
  if(findings.length<6){
    for(const [index,[label,first,second,suggestion]] of (atlasContextStudies[study.id]??[]).entries()){
      const prefix=study.id+'-context-'+index+'-';
      const ids=[prefix+'0',prefix+'1'];
      const values=ids.map(id=>atlasContextOptions.indexOf(answers.get(id)));
      if(values.some(value=>value<0))continue;
      const comparison=values[0]===values[1]?
        'В этих двух обстоятельствах оценка совпала.':
        'Оценка была выше в этом обстоятельстве: «'+(values[0]>values[1]?first:second)+'».';
      append(label,comparison+' '+scoreSentence(suggestion),ids);
      if(findings.length>=6)break;
    }
  }
  if(metrics.length&&answers.size>=8){
    const insight=scoreInsight(result);
    const evidence=metrics.flatMap(metric=>metric.entries.map(item=>item.id));
    const [[,resource],[,challenge]]=scoreLife(result,insight);
    append('Сильные стороны',scoreSentence(resource),evidence);
    append('Возможные трудности',scoreSentence(challenge),evidence);
    const support=episodes.find(([,key])=>answers.has(key+'support'));
    if(support)append('Потребности','В одном из отмеченных эпизодов ты выделил(а) подходящую поддержку. Обсуди с человеком рядом, в какой момент помощь была бы кстати.',[support[1]+'support']);
    append('Рекомендации',scoreSentence(study.discuss)+' '+scoreSentence(insight.next),evidence);
  }
  return {findings,coverage:answers.size,answers};
}
function prestigeConclusion(result,entry){
  const plan=catalogPlan(result.study,entry.completed??entry.mode??'deep');
  const {findings,coverage}=prestigeFindings(result,plan,catalogLabel);
  return '<section class="panel prestige-conclusion"><h3>Индивидуальное заключение</h3>'+
    (coverage<8?'<p class="muted">Содержательных ответов: '+coverage+'. Интерпретация ограничена доступными данными.</p>':'')+
    findings.map(({heading,text,metric})=>'<section class="prestige-finding"'+(metric?' id="finding-'+escape(metric)+'" tabindex="-1"':'')+
      '><h4>'+escape(heading)+'</h4><p>'+escape(text)+'</p></section>').join('')+'</section>';
}
