"""Private 18+ reports, adaptive paths, export, and restart on a local Chromium."""
import os
import re
import subprocess
import xml.etree.ElementTree as ET
from pathlib import Path
from tempfile import TemporaryDirectory
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright,expect
from local_cloud_client import BASE
assert urlsplit(BASE).hostname in {'localhost','127.0.0.1','::1'}
OUT=Path(os.environ['DEMO_ARTIFACTS']).resolve()
OUT.mkdir(parents=True,exist_ok=True)
PAST='intimate-history'
CASES=[
 ('01-periods',PAST,{'past':0,'now':0,'recall':0,'frequency':0,'comparePeriods':0,'current-trust':6},
  'Что изменилось между периодами'),
 ('02-memory',PAST,{'past':0,'now':0,'recall':1,'spontaneous':4,'tone':[1],'frequency':1,
    'current-satisfaction':4,'comparePeriods':0,'intensity':3,'interference':0},
  'Сочетание, которое важно сохранить'),
 ('03-comparison',PAST,{'past':0,'now':0,'recall':1,'spontaneous':1,'tone':[2,3],'relive':2,
    'frequency':4,'target':1,'comparisonImpact':3,'comparePeriods':0},
  'Сравнение людей и периодов'),
 ('04-meaning','intimacy',{'now':0,'present':3,'emotional':4,'motivesNow':[0,1,3,6,9,10,11],'pressure':2},
  'Мотивы и значение секса'),
 ('05-needs',PAST,{'past':0,'now':0,'recall':1,'spontaneous':1,'tone':[0],'nostalgia':4,'repeat':0,'frequency':0,
    'motivesPast':[0,4],'motivesNow':[1,3,8],'comparePeriods':0},
  'Как поменялся отмеченный набор мотивов'),
 ('06-no-past',PAST,{'past':1,'now':0,'motivesNow':[1,3]},
  'История опыта')
]
DRIVE="""({answers,study})=>{
    const counts=[];
    while(document.querySelector('#catalog-question')){
      if(counts.length>150)throw new Error('Route did not advance');
      const form=document.querySelector('#catalog-question');
      const q=catalogPlan(catalogById[study],'deep').find(item=>item.id===catalogEntry(catalogById[study]).cursor);
      const inputs=[...form.querySelectorAll('input[name=option]')];
      const specified=answers[q.key];
      if(q.intimate)counts.push(q.key);
      else counts.push(q.id);
      if(!inputs.length)form.querySelector('textarea').value='Вымышленная ситуация. Можно заранее уточнить, как попросить паузу.';
      else{
        const fallback=q.key?.startsWith('before-')?1:q.key?.startsWith('current-')?3:0;
        const chosen=Array.isArray(specified)?specified:specified!==undefined?[specified]:q.kind==='multi'?[0,1]:[fallback];
        for(const i of chosen)inputs[i].checked=true;
      }
      form.requestSubmit(form.querySelector('button:not([type]),button[type=submit]'));
    }
    return counts;
}"""
def action(page,value):return page.locator('#main [data-action="'+value+'"]').first
def button(scope,name):return scope.get_by_role('button',name=name,exact=True)
def get_profile(page):
    page.goto(BASE)
    action(page,'catalog-open:intimate-history').click()
    action(page,'profile:0:catalog').click()
    dialog=page.locator('dialog')
    dialog.get_by_label('Как к тебе обращаться?').fill('Демо')
    button(dialog,'Создать').click()
def begin(page,study):
    page.locator('#navigation [data-action="go:catalog"]').click()
    action(page,'catalog-open:'+study).click()
    if action(page,'catalog-adult').count():
        action(page,'catalog-adult').click()
        box=page.locator('dialog')
        box.get_by_role('checkbox').check()
        button(box,'Открыть').click()
    action(page,'catalog-mode:deep').click()
def approval(page):
    box=page.locator('dialog')
    box.get_by_role('checkbox').check()
    button(box,'Продолжить').click()
def screenshot(page,path,region='#main'):
    page.locator(region).screenshot(path=OUT/path,animations='disabled',style='#status{visibility:hidden!important}')
def get_pdf(page,name):
    page.evaluate('window.print=()=>{}')
    action(page,'catalog-result-pdf').click()
    approval(page)
    filename=OUT/(name+'.pdf')
    page.pdf(path=filename,print_background=True,prefer_css_page_size=True)
    words=subprocess.check_output(['pdftotext',str(filename),'-'],text=True)
    assert 'Интимный опыт и его значение' in words,name
    assert 'Научные источники' in words,name
    bounds=ET.fromstring(subprocess.check_output(['pdftotext','-bbox',str(filename),'-'],stderr=subprocess.DEVNULL))
    for content in [item for item in bounds.iter() if item.tag.endswith('page')]:
        for token in [item for item in content.iter() if item.tag.endswith('word')]:
            assert float(token.get('xMin'))>=-1 and float(token.get('xMax'))<=float(content.get('width'))+1,name
            assert float(token.get('yMin'))>=-1 and float(token.get('yMax'))<=float(content.get('height'))+1,name
    return len(re.findall(r'[А-Яа-яЁё]+',words.split('Научные источники',1)[0]))

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    reports=set()
    for name,study,data,heading in CASES:
        page=browser.new_page(viewport={'width':1280,'height':920},reduced_motion='reduce')
        errors=[]
        page.on('pageerror',lambda error:errors.append(str(error)))
        get_profile(page)
        begin(page,study)
        asked=page.evaluate(DRIVE,{'answers':data,'study':study})
        expect(page.get_by_role('heading',name=heading,exact=True)).to_be_visible()
        assert page.evaluate("id=>catalogEntry(catalogById[id]).completed==='deep'",study)
        if data.get('recall')==0:assert 'spontaneous' not in asked
        if data.get('frequency')==0:assert 'target' not in asked
        if data.get('past')==1:
            assert not {'recall','frequency','motivesPast','before-trust'}&set(asked)
            assert 'motivesNow' in asked
        else:
            assert page.locator('.intimate-graphs svg').count()>0
        if name=='01-periods':
            assert page.evaluate("""()=>intimateDataset(catalogById['intimate-history']).pairs.length""")==12
        if name=='02-memory':
            assert 'Сильное или частое воспоминание само по себе не устанавливает отношения к человеку из прошлого.' in page.locator('.intimate-interpretation').inner_text()
        assert page.evaluate("""id=>{
          const study=catalogById[id], snapshot=onlineSnapshot();
          const keys=Object.keys(snapshot.profile.catalog.answers);
          return !keys.some(key=>key.startsWith(id+'-'))&&!snapshot.profile.catalog.progress[id]&&
            !portraitStudies().some(s=>s.id===id)&&!researchSections('all').some(section=>section.title.startsWith(study.title));
        }""",study)
        reports.add(page.locator('.intimate-interpretation').inner_text())
        assert not errors,errors
        screenshot(page,name+'.png')
        words=get_pdf(page,name)
        for extension in ['png','svg']:
            with page.expect_download() as downloaded:
                action(page,'catalog-intimate-chart:'+extension).click()
                approval(page)
            downloaded.value.save_as(OUT/(name+'-chart.'+extension))
        root=ET.parse(OUT/(name+'-chart.svg')).getroot()
        assert root.tag.endswith('svg')
        assert (OUT/(name+'-chart.png')).read_bytes().startswith(b'\x89PNG')
        print(name,len(asked),'questions;',words,'Russian words before bibliography.',flush=True)
        if name=='02-memory':
            page.set_viewport_size({'width':390,'height':844})
            screenshot(page,'07-mobile.png')
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        page.close()
    assert len(reports)==6

    with TemporaryDirectory() as directory:
        def boot():
            context=pw.chromium.launch_persistent_context(directory,headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox'])
            return context,context.pages[0]
        ctx,p=boot()
        get_profile(p)
        p.locator('#navigation [data-action="go:settings"]').click()
        action(p,'enable-disk').click()
        box=p.locator('dialog')
        secret=__import__('secrets').token_urlsafe(24)
        box.locator('[name=password]').fill(secret)
        box.get_by_role('checkbox').check()
        button(box,'Включить сохранение').click()
        expect(box).to_be_hidden()
        begin(p,PAST)
        p.locator('#catalog-question [name=option]').first.check()
        button(p.locator('#catalog-question'),'Дальше').click()
        p.locator('#catalog-question [name=option]').first.check()
        expect(p.locator('#draft-status')).to_have_text('Зашифровано и сохранено на устройстве.')
        stored=p.evaluate("localStorage.getItem('deeper-words-v1-0')")
        assert 'intimate-history' not in stored
        ctx.close()
        ctx,p=boot()
        p.goto(BASE)
        action(p,'catalog-open:intimate-history').click()
        action(p,'profile:0:catalog').click()
        p.locator('dialog [name=password]').fill(secret)
        p.locator('dialog button[type=submit]').click()
        action(p,'catalog-adult').click()
        box=p.locator('dialog')
        box.get_by_role('checkbox').check()
        button(box,'Открыть').click()
        expect(p.locator('#catalog-question [name=option]').first).to_be_checked()
        assert p.evaluate("catalogState().answers['intimate-history-v2-past']===0")
        assert p.evaluate("!onlineSnapshot().profile.catalog.drafts?.['intimate-history']")
        ctx.close()
    print('Six distinct PDFs, screenshots and charts; adaptive route, encrypted restart and privacy passed.')
