"""Generate a two-account demonstration against the isolated Playwright test backend."""
import os,json,subprocess
from pathlib import Path
from playwright.sync_api import sync_playwright,expect
from urllib.parse import urlsplit
from local_cloud_client import BASE,device,ENCRYPTION
expect.set_options(timeout=20000)
if urlsplit(BASE).hostname not in {'127.0.0.1','localhost','::1'}:
    raise SystemExit('Use the isolated frontend on loopback.')
OUT=Path(os.environ['DEMO_ARTIFACTS']).resolve()
DIRS=['01_account_a','02_account_b','03_shared_results','04_close_people','05_mobile','06_pdf_reports','07_charts','08_test_reports']
for x in DIRS:(OUT/x).mkdir(parents=True,exist_ok=True)
IDS=['childhood','self','attachment','stress','care','conflict','love','boundaries','resources','jealousy','echo','unique','intimacy','intimate-history','personality','thinking']
PRIVATE={'intimacy','intimate-history'}
SEEDS={'A':20261204,'B':20261205}
log={}
def button(p,t):return p.get_by_role('button',name=t,exact=True)
def nav(p,dest):
    if p.locator('#navigation').is_hidden():p.locator('[data-action=menu]').click()
    p.locator('#navigation [data-action="go:'+dest+'"]').click()
def act(p,target):return p.locator('#main [data-action="'+target+'"]').first
def shot(p,path):
    p.locator('#main').screenshot(path=OUT/path,style='#status{visibility:hidden!important}',animations='disabled')
def pdf(p,path):
    p.wait_for_function("()=>document.querySelector('#print-report')")
    p.pdf(path=OUT/path,print_background=True,prefer_css_page_size=True)
    words=subprocess.check_output(['pdftotext',str(OUT/path),'-'],text=True)
    assert 'Источники и ограничения' in words and 'глубже' in words,path
    return words
def profile(p,label):
    nav(p,'catalog')
    act(p,'catalog-open:personality').click()
    act(p,'profile:0:catalog').click()
    p.get_by_label('Как к тебе обращаться?').fill(label)
    button(p.locator('dialog'),'Создать').click()
def peer(p,label):
    nav(p,'close-people')
    button(p.locator('.close-person').filter(has=p.get_by_role('heading',name=label,exact=True)),'Открыть профиль').click()
    expect(p.get_by_role('heading',name=label,exact=True)).to_be_visible()
def grant(p,label):
    nav(p,'close-people')
    button(p.locator('.close-person').filter(has=p.get_by_role('heading',name=label,exact=True)),'Настроить доступ').click()
    dialog=p.locator('dialog')
    dialog.locator('[name=preset]').select_option('answers')
    dialog.locator('[name=publish-new]').check()
    dialog.locator('[name=publish-updates]').check()
    dialog.screenshot(path=OUT/f'04_close_people/access-for-{label.lower()}.png')
    button(dialog,'Сохранить доступ').click()
    expect(dialog).not_to_be_visible()
# A/B use different pools and independently seeded choices.
TEXTS={
 'A':['Мне проще продолжить после короткой прогулки. Тогда я могу назвать одну вещь, которая меня обеспокоила.',
      'В прошлый раз помогло договориться об одной конкретной просьбе и проверить, удобно ли человеку помочь.',
      'Мне стало спокойнее, когда мы выбрали время для разговора. До него я записал, что уже знаю о ситуации.',
      'Я бы объяснил, что мне важна пауза, и предложил вернуться к разговору после ужина.',
      'Помогает несколько минут тишины. Потом легче заметить, какие детали могли изменить моё впечатление.'],
 'B':['Я сначала спрашиваю, есть ли сейчас время выслушать меня. Потом стараюсь привести один свежий пример.',
      'В похожей ситуации мне помог короткий разговор по телефону. В переписке я слишком долго подбираю слова.',
      'Мне важно оставить себе возможность отказаться или передумать. Об этом удобнее сказать заранее.',
      'Я бы попросила рассказать, как другой человек увидел ситуацию, а затем предложила один посильный шаг.',
      'Мне обычно легче заметить собственную реакцию, если рядом есть спокойный человек, готовый послушать.']}
DRIVE="""({seed,study,texts})=>{
  let rng=seed;
  const rand=()=>{rng=(1664525*rng+1013904223)>>>0;return rng/4294967296;};
  const counts={total:0,multi:0,open:0,skip:0,adaptive:0,scene:0};
  while(document.querySelector('#catalog-question')){
    const form=document.querySelector('#catalog-question'),entry=catalogEntry(catalogById[study]);
    const q=catalogPlan(catalogById[study],entry.mode).find(item=>item.id===entry.cursor);
    if(!q||++counts.total>170)throw new Error('Route did not advance');
    counts.adaptive+=Number(Boolean(q.subject||q.detail||q.id.endsWith('-follow')||branchMap.get(q.id.split(':')[0])?.some(x=>x.id===q.id)));
    counts.scene+=Number(Boolean(q.axis));
    const choice=[...form.querySelectorAll('input[name=option]')];
    const area=form.querySelector('textarea');
    // Keep scale questions answered, so both results can be compared on the same axis.
    if(area&&counts.total%7===0){
      counts.skip++;
      form.querySelector('[data-action="catalog-skip"]').click();
    }else{
      if(area){counts.open++;area.value=texts[Math.floor(rand()*texts.length)];}
      else{
        const safe=choice.filter(item=>item.parentElement.textContent.trim()!=='Пропустить');
        let index=Math.floor(rand()*safe.length);
        if(study==='jealousy'&&q.group==='triggers'&&counts.total<12)index=2;
        if(study==='echo'&&q.store==='echo'&&!q.subject&&counts.total<3)index=1;
        safe[index].checked=true;
        if(safe[index].type==='checkbox'&&safe.length>1){counts.multi++;safe[(index+1+Math.floor(rand()*(safe.length-1)))%safe.length].checked=true;}
      }
      form.requestSubmit(form.querySelector('button[type=submit],button:not([type])'));
    }
  }
  return counts;
}"""
def complete(p,who,study,i,mode):
    nav(p,'catalog')
    act(p,'catalog-open:'+study).click()
    if act(p,'catalog-adult').count():
        act(p,'catalog-adult').click()
        box=p.locator('dialog')
        box.get_by_role('checkbox').check()
        button(box,'Открыть').click()
    act(p,'catalog-mode:'+mode).click()
    if act(p,'catalog-context:romantic').count():act(p,'catalog-context:romantic').click()
    counts=p.evaluate(DRIVE,{'seed':SEEDS[who]+i*211+(0 if mode=='short' else 50000),'texts':TEXTS[who],'study':study})
    assert p.evaluate("id=>catalogEntry(catalogById[id]).completed",study)==mode
    return counts

def validate(p,study):
    expect(p.get_by_role('heading',name='Личный отчёт',exact=True)).to_be_visible()
    outcome=p.evaluate("""id=>{
      const r=personalScoring(catalogById[id]), i=scoreInsight(r);
      const body=document.querySelector('.score-report').innerText;
      const metrics=r.metrics.filter(m=>m.stats).map(m=>({id:m.id,average:m.stats.average,sum:m.stats.sum,values:m.entries.map(x=>x.value)}));
      const quotes=r.metrics.flatMap(m=>m.entries).filter(e=>body.includes(e.prompt)).length;
      const badArcs=[...document.querySelectorAll('.score-donut svg')].filter(s=>Math.abs([...s.querySelectorAll('circle[data-share]')]
        .reduce((a,c)=>a+Number(c.dataset.share),0)-100)>.0001).length;
      return {main:i.main,metrics,quotes,badArcs,distributions:r.distributions.length,
        life:body.includes('Что это может означать в жизни')&&body.includes('На что можно опереться'),
        sources:body.includes('Научные источники')};
    }""",study)
    assert outcome['life'] and outcome['sources'] and not outcome['quotes'] and not outcome['badArcs'],study
    assert all(abs(m['average']-sum(m['values'])/len(m['values']))<1e-8 and abs(m['sum']-sum(m['values']))<1e-8 for m in outcome['metrics']),study
    return outcome

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    a=device(browser,'A');b=device(browser,'B')
    errors=[]
    for p in (a,b):p.on('pageerror',lambda e:errors.append(type(e).__name__))
    a.get_by_label('Код друга').fill(b.locator('#cloud-name code').inner_text())
    button(a,'Отправить запрос').click()
    expect(a.locator('#status')).to_contain_text('Запрос отправлен')
    button(b,'Обновить список').click()
    button(b,'Принять').click()
    expect(button(b,'Удалить друга')).to_be_visible()
    button(a,'Обновить список').click()
    for p,who,other in [(a,'A','B'),(b,'B','A')]:
        p.evaluate('window.print=()=>{}')
        profile(p,who)
        grant(p,other)
    for p,who in [(a,'A'),(b,'B')]:
        log[who]={}
        directory=f'0{1 if who=="A" else 2}_account_{who.lower()}'
        for i,study in enumerate(IDS):
            short=complete(p,who,study,i,'short')
            deep=complete(p,who,study,i,'deep')
            p.wait_for_function("()=>closePublishing.size===0")
            outcome=validate(p,study)
            log[who][study]={'short':short,'deep':deep,'outcome':outcome}
            shot(p,f'{directory}/{i+1:02d}-{study}.png')
            act(p,'catalog-result-pdf').click()
            if study in PRIVATE:
                box=p.locator('dialog');box.get_by_role('checkbox').check();button(box,'Продолжить').click()
            pdf(p,f'06_pdf_reports/{who.lower()}-{study}.pdf')
            if study not in PRIVATE:
                for fmt,token,subset in [('svg','graph',None),('chart','graph',None),('card','card',['headline'])]:
                    with p.expect_download() as downloaded:
                        p.evaluate("""({study,fmt,subset})=>{
                          const item=catalogById[study], result=personalScoring(item);
                          const sections=scoreSections(result,subset?new Set(subset):null);
                          if(fmt!=='card'&&!sections.some(part=>part.score||part.chart)) {
                            if(fmt==='svg')researchSvg(item.title,catalogSections(item));
                            else researchPng(item.title,catalogSections(item),true,'square');
                            return;
                          }
                          downloadScoreImage(item.title,sections,fmt,'square');
                        }""",{'study':study,'fmt':fmt,'subset':subset})
                    ext='svg' if fmt=='svg' else 'png'
                    downloaded.value.save_as(OUT/f'07_charts/{who.lower()}-{study}-{token}.{ext}')
            print(f'{who}: {study} short+deep and PDF verified.',flush=True)
        nav(p,'my-research');shot(p,f'{directory}/completed.png')
        nav(p,'portrait')
        if act(p,'portrait-intimate').count():
            act(p,'portrait-intimate').click()
            if p.locator('dialog').is_visible():
                box=p.locator('dialog');box.get_by_role('checkbox').check()
                box.locator('button[type=submit]').click()
        assert p.evaluate('portraitStudies().length')==16
        shot(p,f'{directory}/portrait.png')
        act(p,'portrait-pdf').click()
        if p.locator('dialog').is_visible():
            box=p.locator('dialog');box.get_by_role('checkbox').check();button(box,'Продолжить').click()
        pdf(p,f'06_pdf_reports/{who.lower()}-portrait.pdf')
    (OUT/'08_test_reports/run-summary.json').write_text(json.dumps(log,ensure_ascii=False,indent=2))
    for p,who,other in [(a,'A','B'),(b,'B','A')]:
        nav(p,'close-people')
        expect(p.locator('.close-person')).to_have_count(1)
        p.wait_for_function('()=>closeNetwork.feed.length===28')
        shot(p,f'04_close_people/{who.lower()}-list-and-feed.png')
        peer(p,other)
        shot(p,f'04_close_people/{who.lower()}-sees-{other.lower()}-profile.png')
        for study in [item for item in IDS if item not in PRIVATE]:
            p.evaluate("""async ({other,study})=>{
              const f=online.friends.find(f=>f.display_name===other);
              closeNetworkAction('close-feed-study',f.friend_id+'|'+study);
            }""",{'other':other,'study':study})
            expect(p.get_by_role('heading',name='Опубликованный результат',exact=True)).to_be_visible()
            assert p.evaluate("closeNetwork.packets.filter(d=>d.show_answers).length")==2
            shot(p,f'04_close_people/{who.lower()}-received-{study}.png')
            button(p,'Ответы на вопросы').click()
            assert p.evaluate("document.querySelector('#main dl')?.children.length>6")
            shot(p,f'04_close_people/{who.lower()}-answers-{study}.png')
            button(p,'Совместный отчёт').click()
            expect(p.locator('#main .panel').first).to_be_visible()
            shot(p,f'03_shared_results/{who.lower()}-{study}.png')
            if who=='A':
                p.evaluate("""()=>{const body=[...document.querySelector('.view').children].filter(e=>e.classList.contains('panel'))
                  .map(e=>e.outerHTML).join('');researchPrint(catalogById[closeNetwork.study].title,[],
                    '<h1>Совместный отчёт A и B</h1><h2>'+escape(catalogById[closeNetwork.study].title)+'</h2>'+body,true);}""")
                pdf(p,f'06_pdf_reports/pair-{study}.pdf')
        assert p.evaluate("closeNetwork.feed.every(x=>!catalogById[x.study].private)")
        if who=='A':
            p.evaluate("""async ()=>{
              const f=online.friends.find(x=>x.display_name==='B');
              const files=await Promise.all(closeIncoming(f.friend_id).map(async item=>{
                const packets=await cloudRpc('read_close_study',{p_friend:f.friend_id,p_study:item.study});
                const a=packets.find(x=>x.owner===online.member.user_id), b=packets.find(x=>x.owner===f.friend_id);
                const their=new Map(b.answers);
                const rows=a.answers.filter(([q,v])=>v!=='Пропущено'&&their.has(q)&&their.get(q)!=='Пропущено').map(([q,v])=>[q,v,their.get(q)]);
                return '<section><h2>'+escape(catalogById[item.study].title)+'</h2>'+pairScoreView(rows,onlineSections(a.sections),onlineSections(b.sections))+'</section>';
              }));
              researchPrint('Совместный психологический портрет A и B',[],files.join(''));
            }""")
            pdf(p,'06_pdf_reports/pair-full.pdf')
    for p,who,other in [(a,'A','B'),(b,'B','A')]:
        nav(p,'account')
        original_code=p.locator('#cloud-name code').inner_text()
        button(p,'Отправить копию').click()
        box=p.locator('dialog')
        box.locator('[name=password]').fill(ENCRYPTION)
        box.get_by_role('checkbox').check()
        button(box,'Подтвердить').click()
        expect(box).not_to_be_visible()
        mobile=device(browser,who,register=False,mobile=pw.devices['iPhone 13'])
        assert mobile.locator('#cloud-name code').inner_text()==original_code
        button(mobile,'Открыть копию').click()
        box=mobile.locator('dialog')
        box.locator('[name=password]').fill(ENCRYPTION)
        box.get_by_role('checkbox').check()
        box.locator('button[type=submit]').click()
        expect(box).not_to_be_visible()
        assert mobile.evaluate("Object.values(profile.catalog.progress).filter(v=>v.completed==='deep').length")==14
        peer(mobile,other)
        shot(mobile,f'05_mobile/{who.lower()}-friend-profile.png')
        act(mobile,'close-study:personality').click()
        expect(mobile.get_by_role('heading',name='Опубликованный результат',exact=True)).to_be_visible()
        button(mobile,'Совместный отчёт').click()
        shot(mobile,f'05_mobile/{who.lower()}-pair-dark.png')
        mobile.locator('[data-action=theme]').click()
        shot(mobile,f'05_mobile/{who.lower()}-pair-light.png')
    assert not errors,errors
    differing=sum(log['A'][s]['outcome']['metrics']!=log['B'][s]['outcome']['metrics'] for s in IDS)
    assert differing>=12,differing
    (OUT/'08_test_reports/run-summary.json').write_text(json.dumps(log,ensure_ascii=False,indent=2))
    print('Both complete profiles, 28 ordinary publications, 28 paired views, personal, joint and mobile exports verified.',flush=True)
