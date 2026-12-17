"""Browser coverage for protected progress and the real save indicator, with a mock CAS server."""
import os
from pathlib import Path
from tempfile import TemporaryDirectory
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright, expect
from local_cloud_client import BASE

PASSWORD = 'synthetic-atlas-storage-passcode'
ACTOR = '00000000-0000-0000-0000-000000000001'
OTHER = '00000000-0000-0000-0000-000000000002'
CLOUD = 'https://storage-fixture.supabase.co'
NOTE = 'Вымышленная длинная заметка для проверки восстановления. ' * 14
CAPTURES = os.environ.get('SAVE_CAPTURES')

def action(page, key):
    return page.locator('[data-action="'+key+'"]').first

def state(page, key):
    badge=page.locator('.atlas-save')
    expect(badge).to_have_attribute('data-save-state', key)
    if CAPTURES:
        path=Path(CAPTURES)/(key+'.png')
        path.parent.mkdir(parents=True,exist_ok=True)
        if not path.exists():page.locator('.top').screenshot(path=path,animations='disabled')

def fill_storage(page):
    modal=page.locator('dialog')
    if CAPTURES and not (Path(CAPTURES)/'setup.png').exists():
        modal.screenshot(path=Path(CAPTURES)/'setup.png',animations='disabled')
    modal.locator('[name=password]').fill(PASSWORD)
    if modal.locator('[name=cloud]').count():modal.locator('[name=cloud]').check()
    modal.get_by_role('button',name='Включить сохранение').click()
    expect(modal).to_be_hidden()

def answer(page):
    question=page.locator('#catalog-question')
    if question.locator('textarea').count():
        question.locator('textarea').fill(NOTE)
    elif question.get_by_role('radio').count():
        question.get_by_role('radio').first.check()
    elif question.get_by_role('checkbox').count():
        question.get_by_role('checkbox').first.check()
    else:
        action(question,'catalog-skip').click()
        return
    question.get_by_role('button',name='Дальше',exact=True).click()

def unlock(page):
    page.locator('.atlas-save').click()
    modal=page.locator('dialog')
    modal.locator('[name=password]').fill(PASSWORD)
    modal.locator('button[type=submit]').click()
    expect(modal).to_be_hidden()

with TemporaryDirectory() as device, sync_playwright() as pw:
    executable={'executable_path':'/usr/bin/chromium','args':['--no-sandbox']}
    def boot():
        ctx=pw.chromium.launch_persistent_context(device,**executable)
        page=ctx.pages[0]
        page.goto(BASE)
        return ctx,page
    ctx,page=boot()
    state(page,'session')
    ctx.set_offline(True)
    state(page,'offline')
    ctx.set_offline(False)
    action(page,'catalog-open:personality').click()
    action(page,'profile:0:catalog').click()
    page.locator('dialog input[name=name]').fill('Учебный профиль')
    page.locator('dialog button[type=submit]').click()
    action(page,'catalog-mode:short').click()
    action(page,'save-details').click()
    action(page,'save-setup').click()
    fill_storage(page)
    for _ in range(4):answer(page)
    state(page,'local')
    header=page.locator('.atlas-question .atlas-kicker')
    expect(header).to_contain_text('5 /')
    prior=page.evaluate("JSON.stringify(profile.catalog.answers)")
    question=page.locator('#catalog-question legend').inner_text()
    page.reload()
    state(page,'locked')
    unlock(page)
    expect(page.locator('#catalog-question legend')).to_have_text(question)
    expect(header).to_contain_text('5 /')
    assert page.evaluate("JSON.stringify(profile.catalog.answers)")==prior
    # The previous release encrypted only the guest profile, without resume metadata.
    page.evaluate('''async secret=>{
        const old=structuredClone(profile);delete old.resumeStudy;
        putDisk(profileKey(0),await seal(old,secret,'private'));
    }''',PASSWORD)
    page.goto(BASE+'?upgraded=1')
    unlock(page)
    expect(header).to_contain_text('5 /')
    assert page.evaluate("JSON.stringify(profile.catalog.answers)")==prior
    for _ in range(10):
        if page.locator('#catalog-question textarea').count():break
        answer(page)
    page.locator('#catalog-question textarea').fill(NOTE)
    state(page,'local')
    ctx.close()
    ctx,page=boot()
    unlock(page)
    expect(page.locator('#catalog-question textarea')).to_have_value(NOTE)
    for _ in range(50):
        if not page.locator('#catalog-question').count():break
        answer(page)
    expect(page.locator('.score-report')).to_be_visible()
    state(page,'local')
    page.reload()
    unlock(page)
    expect(page.locator('.score-report')).to_be_visible()
    action(page,'catalog-repeat').click()
    page.locator('dialog button[type=submit]').click()
    state(page,'local')
    ctx.close()
    ctx,page=boot()
    unlock(page)
    assert page.evaluate("collectionFor(savedRuns,[]).some(run=>run.research==='study-personality'&&run.rows.length&&run.sections.length)")
    page.evaluate("()=>{go('echo');echo.phase='journal';render()}")
    page.locator('#echo-journal [name=event]').fill(NOTE)
    state(page,'local')
    ctx.close()
    ctx,page=boot()
    unlock(page)
    page.evaluate("()=>{go('echo');echo.phase='journal';render()}")
    expect(page.locator('#echo-journal [name=event]')).to_have_value(NOTE)
    ctx.close()

    browser=pw.chromium.launch(**executable)
    copies={}
    writes=[]
    failure={'status':0,'hold':False}
    pending=[]
    def device_page(actor=ACTOR,allow=True,folder=None):
        ctx=pw.chromium.launch_persistent_context(folder,**executable) if folder else browser.new_context()
        def provider(route):
            request=route.request
            path=urlsplit(request.url).path
            owner=request.headers.get('authorization','').split('fixture-')[-1] or actor
            if path.endswith('/member_profiles'):
                route.fulfill(json=[{'user_id':owner,'display_name':'Демо','friend_code':'demosynthetic'}])
            elif path.endswith('research_pilot_ready'):
                route.fulfill(json=allow)
            elif path.endswith('research_snapshots'):
                route.fulfill(json=[copies[owner]] if owner in copies else [])
            elif path.endswith('save_snapshot'):
                current=copies.get(owner)
                args=request.post_data_json
                expected=current['version'] if current else 0
                error=failure['status'] or (409 if expected!=args['p_version'] else 0)
                if error:
                    route.fulfill(status=error,json={'message':'SYNC_CONFLICT' if error==409 else 'denied'})
                    return
                copies[owner]={'version':expected+1,'saved_at':'2026-12-18T12:00:00Z','data':args['p_data']}
                writes.append(owner)
                if failure['hold']:pending.append((route,expected+1))
                else:route.fulfill(json=expected+1)
            elif path.endswith('/user'):
                route.fulfill(json={'id':owner,'factors':[]})
            else:
                route.fulfill(json=[])
        ctx.route(CLOUD+'/**',provider)
        page=ctx.pages[0] if ctx.pages else ctx.new_page()
        page.goto(BASE)
        login(page,actor)
        return ctx,page
    def login(page,actor):
        page.evaluate("""async ([url,id])=>{
            online.checked=true;
            online.config={key:'sb_publishable_fake_fixture',url,restrictedResearch:true};
            await onlineFinishLogin({access_token:'synthetic-fixture-'+id,user:{id}});
        }""",[CLOUD,actor])
    cloud_device=TemporaryDirectory()
    first,a=device_page(folder=cloud_device.name)
    action(a,'catalog-open:personality').click()
    action(a,'catalog-mode:short').click()
    action(a,'save-details').click()
    action(a,'save-setup').click()
    failure['hold']=True
    fill_storage(a)
    state(a,'saving')
    for _ in range(150):
        if pending:break
        a.wait_for_timeout(30)
    assert pending
    failure['hold']=False
    route,version=pending.pop()
    route.fulfill(json=version)
    state(a,'saved')
    answer(a)
    state(a,'saved')
    second,b=device_page()
    state(b,'locked')
    unlock(b)
    expect(b.locator('#catalog-question textarea')).to_be_visible()
    state(b,'saved')
    first.set_offline(True)
    a.locator('#catalog-question textarea').fill(NOTE)
    state(a,'local')
    a.wait_for_function("()=>Boolean(pendingAccountDraft())")
    assert NOTE not in a.evaluate('pendingAccountDraft()')
    first.close()
    first,a=device_page(folder=cloud_device.name)
    state(a,'locked')
    unlock(a)
    expect(a.locator('#catalog-question textarea')).to_have_value(NOTE)
    state(a,'saved')
    failure['status']=403
    a.locator('#catalog-question textarea').fill(NOTE+' отказ')
    state(a,'error')
    failure['status']=0
    a.locator('.atlas-save').click()
    action(a,'save-retry').click()
    state(a,'saved')
    b.locator('#catalog-question textarea').fill(NOTE+' конфликт')
    state(b,'error')
    assert b.evaluate("Boolean(pendingAccountDraft()) && !automaticSync")
    expect(b.locator('#catalog-question textarea')).to_have_value(NOTE+' конфликт')
    login(b,OTHER)
    assert b.evaluate("profile.accountOwner===online.member.user_id && !pendingAccountDraft()")
    _,denied=device_page(OTHER,False)
    state(denied,'unavailable')
    assert all(actor==ACTOR for actor in writes)
    first.close()
    cloud_device.cleanup()
    print('Exact fifth question, browser restart, repeat history, acknowledgement, offline queue, second device, denial, conflict and account isolation passed.')
