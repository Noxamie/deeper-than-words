"""End-to-end closed profiles on isolated GoTrue/PostgREST, using synthetic data."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright,expect
from local_cloud_client import device

OUT=Path(os.environ.get('DEMO_ARTIFACTS','/tmp/deeper-close-demo'))
OUT.mkdir(parents=True,exist_ok=True)
MARKER='Вымышленный ответ для проверки доступа'

def button(scope,text):
    return scope.get_by_role('button',name=text,exact=True)

def nav(page,name):
    page.locator('#navigation [data-action="go:'+name+'"]').click()

def connect(a,b):
    nav(a,'account')
    nav(b,'account')
    a.get_by_label('Код друга').fill(b.locator('#cloud-name code').inner_text())
    button(a,'Отправить запрос').click()
    expect(a.locator('#status')).to_contain_text('Запрос отправлен')
    button(b,'Обновить список').click()
    button(b,'Принять').click()
    expect(button(b,'Удалить друга').first).to_be_visible()
    button(a,'Обновить список').click()

def local_profile(page):
    nav(page,'catalog')
    assert page.evaluate("profile?.accountOwner===online.member?.user_id && !!profile")

def access(page,name,mode,updates=True):
    nav(page,'close-people')
    card=page.locator('.close-person').filter(has_text=name)
    button(card,'Настроить доступ').click()
    box=page.locator('dialog')
    if mode=='closed':
        box.locator('[name=preset]').select_option('closed')
    else:
        box.get_by_text('Разрешения по направлениям',exact=True).click()
        box.locator('[name=permission-personality]').select_option(mode)
        box.locator('[name=publish-new]').check()
        box.locator('[name=show-joint]').check()
        box.locator('[name=publish-updates]').set_checked(updates)
    button(box,'Сохранить доступ').click()
    expect(box).not_to_be_visible()

def complete(page,choice=0,repeat=False,study='personality'):
    if page.locator('dialog').is_visible(): page.keyboard.press('Escape')
    nav(page,'catalog')
    page.locator('[data-action="catalog-open:'+study+'"]').click()
    if repeat:
        page.locator('[data-action=catalog-repeat]').click()
        button(page.locator('dialog'),'Начать заново').click()
    elif not page.locator('#catalog-question').count():
        page.locator('[data-action="catalog-mode:short"]').click()
    if page.locator('dialog').is_visible(): page.keyboard.press('Escape')
    i=0
    while page.locator('#catalog-question').count():
        form=page.locator('#catalog-question')
        opts=form.locator('input[name=option]')
        if i==2:
            button(form,'Пропустить').click()
        elif opts.count():
            opts.nth(min(choice,opts.count()-1)).check()
            button(form,'Дальше').click()
        else:
            form.locator('textarea').fill(MARKER)
            button(form,'Дальше').click()
        i+=1
        assert i<40
    expect(page.get_by_role('heading',name='Личный отчёт',exact=True)).to_be_visible()

def read(page,friend,study='personality'):
    return page.evaluate("""({friend,study})=>cloudRpc('read_close_study',{p_friend:friend,p_study:study})""",{'friend':friend,'study':study})

def open_other(page,name):
    nav(page,'close-people')
    button(page.locator('.close-person').filter(has_text=name),'Открыть профиль').click()
    expect(page.get_by_role('heading',name=name,exact=True)).to_be_visible()

def latest(page,friend):
    return next(row for row in read(page,friend) if row['owner']==friend)

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    a=device(browser,'Учебный А')
    b=device(browser,'Учебный Б')
    c=device(browser,'Учебный В')
    d=device(browser,'Учебный Г')
    errors=[]
    for page in [a,b,c,d]:
        page.on('pageerror',lambda error:errors.append(str(error)))
    accounts=[page.evaluate('online.member.user_id') for page in [a,b,c,d]]
    aid,bid,cid,did=accounts
    connect(a,b)
    connect(a,c)
    local_profile(a)
    local_profile(b)
    assert a.evaluate("id=>cloudRpc('profile_access',{p_friend:id})",bid)['materials']=={}
    nav(a,'close-people')
    card=a.locator('.close-person').filter(has_text='Учебный Б')
    button(card,'Поделиться всем').click()
    permissions=a.locator('dialog')
    switch=permissions.get_by_role('switch', name='Поделиться всеми обычными результатами')
    expect(switch).not_to_be_checked()
    switch.check()
    expect(permissions.locator('[name=preset]')).to_have_value('results')
    switch.uncheck()
    expect(permissions.locator('[name=preset]')).to_have_value('closed')
    a.keyboard.press('Escape')
    assert a.evaluate("id=>cloudRpc('profile_access',{p_friend:id})",bid)['materials']=={}
    access(a,'Учебный Б','answers',True)
    access(a,'Учебный В','summary',False)
    access(b,'Учебный А','results',True)
    assert read(b,aid)==[] and read(d,aid)==[]
    a.evaluate("""()=>{selectedResearch='study-personality';catalogOpen('personality');catalogBegin('short')}""")
    assert read(b,aid)==[]
    # A previous-version text answer must still obey the friend-specific projection.
    a.evaluate("value=>{catalogState().answers['personality-0-follow']=value}",MARKER)
    complete(a,0)
    expect(a.locator('#status')).to_contain_text('Учебный Б')
    a.locator('.score-report').screenshot(path=OUT/'short.png')
    a.evaluate('()=>{window.print=()=>{}}')
    a.locator('[data-action=catalog-result-pdf]').click()
    expect(a.locator('#print-report .score-report')).to_be_attached()
    a.pdf(path=OUT/'short.pdf',print_background=True)
    old_b=latest(b,aid)
    old_c=latest(c,aid)
    assert old_b['show_answers'] and any(MARKER in answer for _,answer in old_b['answers'])
    assert any(answer=='Пропущено' for _,answer in old_b['answers'])
    assert not old_c['show_answers'] and old_c['answers']==[]
    assert {item['kind'] for item in old_c['sections']} == {'profile-headline','profile-summary'}
    assert read(d,aid)==[]
    connect(a,d)
    assert a.evaluate("id=>cloudRpc('profile_access',{p_friend:id})",did)['materials']=={}
    assert read(d,aid)==[]
    open_other(a,'Учебный В')
    button(a,'Настроить мой доступ для этого человека').click()
    a.locator('#close-access-form').get_by_text('Разрешения по направлениям',exact=True).click()
    expect(a.locator('#close-access-form [name=permission-personality]')).to_have_value('summary')
    a.locator('#main').screenshot(path=OUT/'friend-one.png')
    a.locator('#close-access-form [name=preset]').select_option('results')
    a.locator('#main').screenshot(path=OUT/'friend-all.png')
    open_other(a,'Учебный Б')
    button(a,'Настроить мой доступ для этого человека').click()
    expect(a.locator('#close-access-form')).to_be_visible()
    a.locator('#close-access-form').get_by_text('Что этот человек видит сейчас').click()
    expect(a.locator('#close-access-form')).to_contain_text('Полный результат и мои ответы')
    a.locator('#main').screenshot(path=OUT/'friend-permissions.png')
    button(a,'Посмотреть опубликованный результат').click()
    expect(a.locator('dialog')).to_contain_text(MARKER)
    a.locator('dialog button[type=submit]').click()
    assert read(b,aid,'intimacy')==[]
    open_other(b,'Учебный А')
    b.locator('#main').screenshot(path=OUT/'friend-profile.png')
    button(b,'Смотреть результат').click()
    expect(b.locator('.score-report')).to_be_visible()
    expect(b.locator('.score-report')).not_to_contain_text(MARKER)
    b.locator('#main').screenshot(path=OUT/'friend-study.png')
    button(b,'Ответы на вопросы').click()
    expect(b.locator('#main')).to_contain_text(MARKER)
    b.locator('#main').screenshot(path=OUT/'friend-answers.png')
    complete(b,4)
    expect(b.locator('#status')).to_contain_text('Учебный А')
    open_other(a,'Учебный Б')
    button(a,'Смотреть результат').click()
    button(a,'Совместный отчёт').click()
    expect(a.locator('.score-paired').first).to_be_visible()
    a.locator('#main').screenshot(path=OUT/'pair-charts.png')
    b.evaluate("""async id=>{
      const grant=await cloudRpc('profile_access',{p_friend:id});
      await cloudRpc('set_profile_access_v2',{p_friend:id,p_profile:grant.profile_key,p_revision:grant.revision,
        p_materials:grant.materials,p_new:grant.publish_new,p_updates:grant.publish_updates,p_joint:false});
    }""",aid)
    open_other(a,'Учебный Б')
    button(a,'Смотреть результат').click()
    expect(a.locator('#main .score-report')).to_be_visible()
    expect(button(a,'Совместный отчёт')).to_have_count(0)
    nav(a,'close-people')
    expect(a.locator('.close-person')).to_have_count(3)
    a.locator('#main').screenshot(path=OUT/'close-people.png')

    unavailable='**/rest/v1/rpc/list_friends'
    a.route(unavailable,lambda intercepted:intercepted.abort())
    complete(a,4,repeat=True)
    expect(a.locator('#status')).to_contain_text('Публикация будет проверена')
    assert latest(b,aid)['version']==old_b['version']
    a.unroute(unavailable)
    a.evaluate("window.dispatchEvent(new Event('online'))")
    expect(a.locator('#status')).to_contain_text('Учебный Б')
    assert latest(b,aid)['version']!=old_b['version']
    assert latest(c,aid)['version']==old_c['version']
    client=device(browser,'Учебный Б',register=False,mobile=pw.devices['iPhone 13'])
    assert latest(client,aid)['version']==latest(b,aid)['version']
    assert b.evaluate('''async friend=>{
      const response=await fetch(online.config.url+'/rest/v1/rpc/read_close_study',{
        method:'POST',headers:{apikey:online.config.key,Authorization:'Bearer '+online.session.access_token,'Content-Type':'application/json'},
        body:JSON.stringify({p_friend:friend,p_study:'personality'})
      });
      return response.headers.get('Cache-Control')?.includes('no-store')??false;
    }''',aid)
    # The current ordinary sharing RPC rejects intimate directions.
    assert a.evaluate("""async id=>{
      const grant=await cloudRpc('profile_access',{p_friend:id});
      try{
        await cloudRpc('set_profile_access',{p_friend:id,p_profile:profile.id,p_revision:grant.revision,
          p_materials:{...grant.materials,intimacy:'results'},p_new:true,p_updates:true});
        return false;
      }catch(error){return [400,403].includes(error.status);}
    }""",bid)
    assert 'intimacy' not in a.evaluate("id=>cloudRpc('profile_access',{p_friend:id})",bid)['materials']
    a.evaluate("adultScopes.add(personalOwner())")
    complete(a,0,study='intimacy')
    for reader in (b,c,d):
        assert read(reader,aid,'intimacy')==[]
    open_other(a,'Учебный Б')
    button(a,'Открыть ранее завершённое исследование').click()
    expect(a.locator('dialog')).to_be_visible()
    expect(a.locator('dialog [name=study] option[value=intimacy]')).to_have_count(0)
    a.keyboard.press('Escape')
    expect(a.locator('dialog')).to_be_hidden()
    access(a,'Учебный Б','results')
    assert latest(b,aid)['answers']==[]
    access(a,'Учебный Б','closed')
    assert read(b,aid)==[]
    assert read(client,aid)==[]
    nav(a,'account')
    button(a.locator('li').filter(has_text='Учебный В'),'Удалить друга').click()
    box=a.locator('dialog')
    if box.is_visible():
        box.locator('button[type=submit]').click()
    expect(a.locator('li').filter(has_text='Учебный В')).to_have_count(0)
    assert read(c,aid)==[]
    b.evaluate("online.config.researchEnabled=false")
    open_other(b,'Учебный А')
    expect(b.get_by_text('Доступ к публикациям сейчас выключен.',exact=True)).to_be_visible()
    assert b.locator('[data-action^="close-study:"]').count()==0
    assert not errors,errors
    print('Closed defaults, directed grants, automatic publication and pair report, answer scope, versions, revocation and friendship deletion passed.')
