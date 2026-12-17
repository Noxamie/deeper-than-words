"""Check historical text and drafts against the choice-only catalogue."""
import os
from playwright.sync_api import expect, sync_playwright

base=os.environ.get('DEEPER_TEST_URL','http://127.0.0.1:3121/')
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    page=browser.new_page(reduced_motion='reduce')
    page.route('https://*.supabase.co/**',lambda route:route.abort())
    page.goto(base)
    page.evaluate("""()=>{
      profile=fresh(0); active=0;
      const study=catalogById.childhood;
      const state=catalogState();
      state.answers['childhood-0']=0;
      state.answers['childhood-0-follow']='Старый сохранённый ответ.';
      state.drafts={childhood:{question:'childhood-1-follow',text:'Прежний незавершённый черновик.',custom:'',options:[]}};
      Object.assign(catalogEntry(study),{mode:'deep',view:'questions',cursor:'childhood-1-follow'});
      catalogOpen(study.id);
    }""")
    question=page.locator('#catalog-question')
    expect(question).to_be_visible()
    expect(question.locator('textarea,input[name=custom]')).to_have_count(0)
    question.locator('input[name=option]').first.check()
    question.get_by_role('button',name='Дальше',exact=True).click()
    archived=page.evaluate("""()=>{
      const state=catalogState();
      const p=validateProfile(profile);
      return [p.catalog.answers['childhood-0-follow'],p.catalog.answers['childhood-draft-archive']?.text];
    }""")
    assert archived==['Старый сохранённый ответ.','Прежний незавершённый черновик.']
    page.evaluate("""()=>{
      const c=catalogState();
      c.answers['intimacy-draft-archive']={question:'intimacy-0-follow',text:'Личный черновик 18+.',custom:''};
      const snapshot=onlineSnapshot();
      if(Object.hasOwn(snapshot.profile.catalog.answers,'intimacy-draft-archive'))throw Error('private draft leaked');
      if(!catalogValidate(onlineSnapshot(true).profile.catalog).answers['intimacy-draft-archive'])throw Error('private draft lost');
      if(JSON.stringify(catalogSections(catalogById.childhood)).includes('Прежний незавершённый черновик.'))throw Error('draft exposed in share sections');
      catalogEntry(catalogById.childhood).view='report';
      go('catalog');
    }""")
    page.get_by_text('Личный черновик прежнего формата',exact=True).click()
    expect(page.get_by_text('Прежний незавершённый черновик.',exact=True)).to_be_visible()
    expect(page.locator('#main')).to_contain_text('Старый сохранённый ответ.')
    page.evaluate("()=>{questionId=Object.values(bank).find(q=>q.kind==='o').id;go('interview')}")
    expect(page.locator('#question-form')).to_be_visible()
    expect(page.locator('#question-form textarea,#question-form input[name=custom]')).to_have_count(0)
    print('Previous answer and cursor, archived draft, personal report and 18+ exclusion passed.')
