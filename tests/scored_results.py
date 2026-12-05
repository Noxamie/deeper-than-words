"""Verify score invariants, the isolated sharing flow and seven fictional PDFs."""
import os
from pathlib import Path
import random
import subprocess
import xml.etree.ElementTree as ET
from playwright.sync_api import sync_playwright, expect
from local_cloud_client import device

ROOT = Path(os.environ.get('DEMO_ARTIFACTS', '/tmp/deeper-scoring-demos'))
ROOT.mkdir(parents=True, exist_ok=True)
SEED = 842171
IDS = ['childhood','self','attachment','stress','care','conflict','love','boundaries',
       'resources','jealousy','echo','unique','intimacy','intimate-history','personality','thinking']
MARKER = 'ЛИЧНАЯ ДЕТАЛЬ ВЫМЫШЛЕННОГО УЧАСТНИКА'

def button(scope, text):
    return scope.get_by_role('button', name=text, exact=True)

def nav(page, route):
    page.locator('#navigation [data-action="go:'+route+'"]').click()

def profile(page):
    nav(page, 'catalog')
    page.locator('[data-action="catalog-open:personality"]').click()
    page.locator('[data-action="profile:0:catalog"]').click()
    page.get_by_label('Как к тебе обращаться?').fill('Вымышленный участник')
    button(page.locator('dialog'), 'Создать').click()

def fill(page, study, level, seed=None):
    """Populate actual question storage without bypassing scoring or export."""
    page.evaluate("""({study,level,seed,marker})=>{
      const target=catalogById[study];
      resetStudyAnswers(target);
      if(target.private)adultScopes.add(personalOwner());
      if(study==='jealousy')Object.assign(jealousyFlow,{mode:'solo',context:'romantic'});
      let rng=seed;
      const random=()=>{rng=(1664525*rng+1013904223)>>>0;return rng/4294967296;};
      const plan=catalogPlan(target,'deep');
      const questions=new Map(plan.map(q=>[q.id,q]));
      for(const q of plan){
        if(q.kind==='s')catalogSet(q,{type:'s',value:seed===null?level:Math.floor(random()*5)+1});
        else if(q.kind==='m')catalogSet(q,{type:'m',value:[0,1],custom:''});
        else if(q.kind==='o')catalogSet(q,{type:'o',value:marker});
        else if(q.intimate&&['past','now','comparePeriods'].includes(q.key))catalogSet(q,0);
        else if(q.intimate&&q.kind==='multi')catalogSet(q,[0]);
        else {
          const limit=q.store==='echo'?q.options.length-1:q.options.length;
          const n=seed===null?(level===1?0:limit-1):Math.floor(random()*limit);
          catalogSet(q,q.store==='jealousy'?[n]:n);
        }
      }
      if(seed===null)for(const [metric,,items] of scoringSpecs[study])items.forEach((item,i)=>{
        const choice=scoringChoice(target,metric,item,i,questions);
        if(!choice)return;
        const q=questions.get(choice.id);
        const extreme=(level===1?Math.min:Math.max)(...choice.answers.map(([,value])=>value));
        const index=choice.answers.findIndex(([,value])=>value===extreme);
        const value=q.store==='legacy'?{type:'s',value:index+1}:q.store==='jealousy'?[index]:index;
        catalogSet(q,value);
      });
      // Exercise two distinct modes of resolving a misunderstanding.
      if(study==='conflict')catalogSet(catalogFixed(target,0),level===1?2:0);
      if(study==='personality')catalogSet({store:'catalog',kind:'open',id:'personality-0-follow'},marker);
      Object.assign(catalogEntry(target),{mode:'deep',completed:'deep',view:'report'});
      catalogOpen(study);
    }""", {'study': study, 'level': level, 'seed': seed, 'marker': MARKER})

def data(page, study):
    return page.evaluate("""id=>{
        const result=personalScoring(catalogById[id]);
        return {metrics:result.metrics,groups:result.distributions,main:scoreInsight(result).main};
    }""", study)

def pdf(page, name, vector=True):
    report=page.locator('#print-report')
    if vector:
        expect(report.locator('svg circle[stroke-dasharray],.score-bars .research-track,svg polygon').first).to_be_attached()
    target=ROOT/name
    page.pdf(path=target,print_background=True)
    words=subprocess.check_output(['pdftotext',str(target),'-'],text=True)
    assert 'Источники и ограничения' in words and 'глубже' in words
    assert target.stat().st_size>10000
    return words

def connect(sender, receiver):
    nav(sender, 'account')
    nav(receiver, 'account')
    sender.get_by_label('Код друга').fill(receiver.locator('#cloud-name code').inner_text())
    button(sender, 'Отправить запрос').click()
    expect(sender.locator('#status')).to_contain_text('Запрос отправлен')
    button(receiver, 'Обновить список').click()
    button(receiver, 'Принять').click()
    expect(button(receiver, 'Удалить друга').first).to_be_visible()
    button(sender, 'Обновить список').click()

def share(page, study, friend, choices, answers=()):
    page.evaluate("id=>{selectedResearch='study-'+id;go('insights')}",study)
    for part in choices:
        page.locator(f'[name="score-part"][value="{part}"]').check()
    if answers:
        page.get_by_text('Выбрать отдельные исходные ответы',exact=True).click()
        for item in answers:
            page.locator(f'[name="score-answer"][value="{item}"]').check()
    page.get_by_label('Получатель').select_option(label=friend)
    page.locator('[name=share-mode]').select_option('score-pick')
    button(page, 'Поделиться выбранным с другом').click()
    box=page.locator('dialog')
    expect(box).to_contain_text(friend)
    expect(box).not_to_contain_text(MARKER)
    button(box, 'Отправить').click()
    expect(page.locator('#status')).to_contain_text('Выбранные разделы отправлены')

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    a=device(browser,'Fictional A')
    b=device(browser,'Fictional B')
    c=device(browser,'Fictional C',mobile=pw.devices['iPhone 13'])
    errors=[]
    for page in [a,b,c]:
        page.on('pageerror', lambda error:errors.append(str(error)))
        if page==c:page.locator('[data-action=menu]').click()
        profile(page)

    rng=random.Random(SEED)
    for study in IDS:
        fill(a,study,1,seed=rng.randrange(2**32))
        sample=data(a,study)
        assert sample['groups'],study
        ring_count=len([m for m in sample['metrics'] if m['stats']])
        assert a.locator('.score-ring').count()==ring_count,(study,ring_count)
        assert all(not label.isdecimal() for label in a.locator('.score-ring figcaption>span').all_inner_texts()),study
        for group in sample['groups']:
            total=sum(count for _,count in group['items'])
            assert total>=group['answered']>0
            if group['unit']=='ответы':assert total==group['answered']
        # Scenario wording is available through the detail and export routes.
        visible=a.locator('.score-report').inner_text()
        assert 'Выборы в жизненных ситуациях' not in visible
        for metric in sample['metrics']:
            for entry in metric['entries']:
                assert entry['prompt'] not in visible,study
        assert not a.locator('.score-evidence').first.get_attribute('open')
        check=a.evaluate('''id=>personalScoring(catalogById[id]).distributions.filter(g=>g.title!=='Выборы в жизненных ситуациях').map(g=>scoreUsesBars(g))
        ''',study)
        assert a.locator('.score-bars:not(.score-axis-bars)').count()==check.count(True),study
        arcs=a.locator('.score-donut svg').evaluate_all("""svgs=>svgs.map(svg=>Array.from(svg.querySelectorAll('circle'),
            arc=>Number(arc.dataset.share)).reduce((x,y)=>x+y,0))""")
        assert len(arcs)==check.count(False) and all(abs(n-100)<.0001 for n in arcs),(study,arcs)
        fill(a,study,1)
        low=data(a,study)
        fill(a,study,5)
        high=data(a,study)
        for m1,m2 in zip(low['metrics'],high['metrics']):
            assert m1['stats'] and m2['stats'], (study,m1['id'])
            assert m1['stats']['average']<m2['stats']['average'],(study,m1['id'])
        assert low['main']!=high['main'],study

    fill(a,'personality',5)
    assert a.evaluate("""()=>{
      const study=catalogById.personality;
      const metric=name=>personalScoring(study).metrics.find(m=>m.id===name);
      const old=metric('organize').stats.average;
      catalogSet(scoringQuestions(study).find(q=>q.id==='personality-score-organize-1'),4);
      const edited=metric('organize');
      catalogSet(scoringQuestions(study).find(q=>q.id==='personality-score-organize-1'),-1);
      const skipped=metric('organize');
      return old===5&&edited.stats.mixed&&edited.stats.average===3&&skipped.entries.length===1&&skipped.stats===null;
    }""")
    # Archived comparison uses only identical items. Portrait uses only completed modules.
    fill(a,'personality',1)
    a.evaluate("""()=>collectionFor(savedRuns,[]).unshift({research:'study-personality',date:'2026-10-01',rows:currentRows('study-personality')})""")
    fill(a,'personality',5)
    a.get_by_text('Почему получился такой вывод',exact=True).click()
    expect(a.get_by_text('Повторные прохождения · Интерес к общению',exact=True)).to_be_visible()
    fill(a,'childhood',5)
    fill(a,'self',5)
    nav(a,'portrait')
    expect(a.get_by_text('Критика в прошлом и замечания сегодня',exact=True)).to_be_visible()

    a.evaluate('window.print=()=>{}')
    items=[
        ('personality',1,'01-личность-уединение.pdf','Уединение и постепенное включение'),
        ('personality',5,'02-личность-общение.pdf','Активное общение и инициатива'),
        ('jealousy',5,'03-ревность.pdf','Отмеченные чувства'),
        ('echo',1,'04-ассоциации.pdf','Оттенки и отсутствие ассоциаций'),
        ('thinking',5,'05-проверка-выводов.pdf','Проверка выводов в практических задачах'),
        ('attachment',5,'08-доверие.pdf','Доверие обещаниям')]
    for study,level,name,word in items:
        fill(a,study,level)
        button(a,'Сохранить отчёт в PDF').click()
        words=' '.join(pdf(a,name).split())
        assert word in words,name
        assert 'Почему получился такой вывод' not in words
        assert 'Что это может означать в жизни' in words
        for metric in data(a,study)['metrics']:
            for entry in metric['entries']:
                assert entry['prompt'] not in words,(study,entry['id'])
        if study in {'jealousy','attachment','personality'} and (study!='personality' or level==5):
            a.locator('.score-report').screenshot(path=ROOT/(study+'-desktop.png'))
        a.evaluate("document.getElementById('print-report')?.remove()")
    for width in [390,768,1280]:
        a.set_viewport_size({'width':width,'height':920})
        for study in ['jealousy','attachment','personality']:
            fill(a,study,5,seed=SEED)
            geometry=a.locator('.score-report').evaluate('''node=>{
              const grids=[...node.querySelectorAll('.score-grid,.score-rings')];
              return {grids:grids.map(grid=>({cols:getComputedStyle(grid).gridTemplateColumns.split(' ').length,width:grid.clientWidth})),
                overflow:node.scrollWidth>node.clientWidth+1,
                documentOverflow:document.documentElement.scrollWidth>innerWidth};
            }''')
            assert not geometry['overflow'] and not geometry['documentOverflow'],(width,study,geometry)
            assert all(item['cols']==(2 if item['width']>=570 else 1) for item in geometry['grids']),geometry
            if width==390 and study=='jealousy':
                a.locator('.score-report').screenshot(path=ROOT/'jealousy-mobile.png')
    a.set_viewport_size({'width':1280,'height':920})
    fill(a,'personality',5)
    with a.expect_download() as card:
        button(a, 'Скачать карточку результата').click()
    assert Path(card.value.path()).read_bytes().startswith(b'\x89PNG')
    button(a,'Скачать или выбрать материалы для друга').click()
    a.locator('[name="score-part"][value="metric-extra"]').check()
    a.locator('[name="score-part"][value="chart-0"]').check()
    with a.expect_download() as svg:
        button(a,'График SVG').click()
    svg_text=Path(svg.value.path()).read_text()
    ET.fromstring(svg_text)
    assert 'stroke-dasharray' in svg_text and MARKER not in svg_text
    with a.expect_download() as png:
        button(a,'График PNG').click()
    assert Path(png.value.path()).read_bytes().startswith(b'\x89PNG')

    # Use two friendship edges and the actual isolated PostgREST sharing implementation.
    connect(a,b)
    if c.locator('#navigation').is_hidden():c.locator('[data-action=menu]').click()
    connect(a,c)
    fill(a,'personality',5)
    fill(b,'personality',1)
    parts=['metric-extra','metric-novel','metric-consider','metric-organize','chart-0']
    share(a,'personality','Fictional B',parts)
    nav(b,'account')
    button(b,'Обновить список').click()
    received=b.locator('details').filter(has=b.locator('summary').get_by_text('Личностные особенности и потребность в общении · получено · Fictional A',exact=True))
    received.locator('summary').click()
    expect(received.locator('.score-ring')).to_have_count(4)
    expect(received.locator('.score-bars')).to_have_count(1)
    expect(received).not_to_contain_text(MARKER)
    share(b,'personality','Fictional A',parts)
    nav(a,'account')
    button(a,'Обновить список').click()
    overview=a.get_by_role('heading',name='Совместные обзоры').locator('..')
    overview.get_by_text('Fictional B',exact=True).click()
    expect(overview.get_by_text('Лепестковая диаграмма',exact=True)).to_be_visible()
    expect(overview.locator('.score-paired')).to_have_count(4)
    button(overview,'Сохранить совместный PDF').click()
    first=pdf(a,'06-вместе-личность.pdf')
    assert all(word in first for word in ['Интерес к общению','Сопоставимые показатели','раскрытые другом']) and MARKER not in first
    a.evaluate("document.getElementById('print-report')?.remove()")
    fill(a,'conflict',1)
    fill(c,'conflict',5)
    conflict_parts=['metric-voice','metric-repair','chart-0']
    # Select the single authored scenario without its adaptive text.
    for page,other in [(a,'Fictional C'),(c,'Fictional A')]:
        answer=page.evaluate("""()=>{
          const original=researchSections('study-conflict');
          const i=original.findIndex(section=>section.rows.some(row=>row[0]===catalogById.conflict.scenarios[0][0]));
          return i+':'+original[i].rows.findIndex(row=>row[0]===catalogById.conflict.scenarios[0][0]);
        }""")
        share(page,'conflict',other,conflict_parts,[answer])
    nav(a,'account')
    button(a,'Обновить список').click()
    overview.get_by_text('Fictional C',exact=True).click()
    expect(overview).to_contain_text('другому подходит пауза')
    button(overview.locator('details').filter(has_text='Fictional C').first,'Сохранить совместный PDF').click()
    second=pdf(a,'07-вместе-конфликт.pdf')
    assert 'пауза' in second and 'Интерес к общению' not in second and MARKER not in second
    assert a.evaluate("""()=>{
      const recipient=online.friends.find(p=>p.display_name==='Fictional C').friend_id;
      return pairScoreSections(recipient).flat().every(part=>part.score?.study!=='personality');
    }""")
    assert b.evaluate("""async()=>{
      await onlineRefresh();
      return online.reports.every(report=>report.title!==catalogById.conflict.title);
    }""")
    assert not errors,errors
    print('16 seeded and opposite profiles, missing/reversed/edited scores, chart arcs, history, portrait, selective sharing, and eight PDFs passed.')
