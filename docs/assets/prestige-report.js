function prestigeFindings(result,plan,readAnswer) {
  const findings=[];
  const observed=new Set();
  const add=(text,questions=[])=>findings.push({text,questions});
  const metrics=result.metrics.filter(metric=>metric.stats);
  const items=plan.filter(question=>question.kind!=='open');
  const answers=new Map(items.flatMap(question=>{
    const value=readAnswer(question);
    if(!value||/^(не знаю|не помню|не применимо|не хочу отвечать|не было|пропуск)([.\s]|$)/iu.test(value))return [];
    return [[question.id,value]];
  }));
  for(const metric of metrics){
    const label=scoreLabel(metric);
    const ids=metric.entries.map(item=>item.id);
    add('По показателю «'+label+'» результат — '+scoreValue(metric)+'.',ids);
    add(scoreReading(metric),ids);
    const {entries,min,max}=metric;
    if(metric.type==='tasks'||entries.length<2)continue;
    const ordered=[...entries].sort((a,b)=>a.value-b.value);
    const first=ordered[0],last=ordered.at(-1);
    if(last.value-first.value>=(max-min)*.5){
      add('Внутри этого показателя отклики заметно различаются — от '+scoreNumber(first.value)+' до '+scoreNumber(last.value)+' по ключу шкалы.',[first.id,last.id]);
    }
  }
  const comparable=metrics.filter(metric=>metric.type==='scale'&&metric.entries.length>=3&&metric.min===1&&metric.max===5);
  const low=comparable.find(metric=>metric.stats.level==='low');
  const high=comparable.find(metric=>metric.stats.level==='high');
  if(low&&high)add('В этом прохождении «'+scoreLabel(high)+'» находится в верхней области своей шкалы, а «'+scoreLabel(low)+'» — в нижней области своей.',[...high.entries,...low.entries].map(item=>item.id));
  const occurrences=items.filter(question=>question.episode&&question.id.endsWith('-frequency'));
  const episodes=occurrences.flatMap(question=>{
    const frequency=answers.get(question.id);
    const key=question.id.replace(/frequency$/,'');
    const intensity=answers.get(key+'intensity');
    if(!intensity||!frequency||frequency.startsWith('Ни разу'))return [];
    const strength=signatureEpisodeIntensity.indexOf(intensity);
    if(strength<0||strength>4)return [];
    return [{question,key,frequency,intensity,strength}];
  }).sort((a,b)=>b.strength-a.strength);
  if(episodes.length>=2){
    const first=episodes[0],last=episodes.at(-1);
    if(first.strength>last.strength)add('Отклик в эпизоде «'+first.question.episode+'» был заметнее, чем в эпизоде «'+last.question.episode+'».',[first.key+'intensity',last.key+'intensity']);
  }
  for(const {question,key,frequency,intensity} of episodes.slice(0,6)){
    if(findings.length>=14)break;
    add('Для эпизода «'+question.episode+'» ты отметил(а) частоту «'+frequency+'» и отклик «'+intensity+'».',[question.id,key+'intensity']);
    const reaction=answers.get(key+'action');
    if(reaction&&reaction!=='Моя реакция была другой')add('В этом эпизоде ближе всего оказался вариант «'+reaction+'».',[key+'action']);
    const support=answers.get(key+'support');
    if(support)add('На случай повторения этой ситуации ты отметил(а) «'+support+'».',[key+'support']);
  }
  for(const question of items){
    if(findings.length>=14)break;
    if(!(question.axis||question.store==='jealousy'||question.store==='echo'||question.linked))continue;
    let answer=answers.get(question.id);
    if(!answer||observed.has(question.prompt))continue;
    observed.add(question.prompt);
    answer=answer.replace(/[.?!]+$/u,'');
    const prompt=question.prompt.replace(/[.?!]+$/u,'');
    add('В ситуации «'+prompt+'» ты выбрал(а) «'+answer+'».',[question.id]);
  }
  return {findings:findings.slice(0,18),coverage:answers.size,answers};
}
function prestigeConclusion(result,entry,interactive){
  const plan=catalogPlan(result.study,entry.completed??entry.mode??'deep');
  const {findings,coverage,answers}=prestigeFindings(result,plan,catalogLabel);
  const evidence=new Map(plan.map(question=>[question.id,question]));
  return '<section class="panel prestige-conclusion"><h3>Индивидуальное заключение</h3>'+
    (findings.length<10?'<p class="muted">Получено содержательных ответов: '+coverage+'. По этим данным можно описать только наблюдения ниже.</p>':'')+
    findings.map(({text,questions})=>'<div class="prestige-finding"><p>'+escape(text)+'</p>'+
      (interactive&&questions.length?'<details><summary>Почему получился такой результат?</summary><ul>'+questions.map(id=>{
        const question=evidence.get(id),answer=answers.get(id);
        return question&&answer?'<li>'+escape(question.prompt)+' <strong>'+escape(answer)+'</strong></li>':'';
      }).join('')+'</ul></details>':'')+'</div>').join('')+'</section>';
}
