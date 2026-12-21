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
