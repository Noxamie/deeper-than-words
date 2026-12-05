"""Two-account research pilot. Production runs require owner enrollment and empty research records."""
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import time
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright, expect
from local_cloud_client import BASE, ENCRYPTION, device
from provided_accounts import load_private

ROOT=Path(__file__).resolve().parents[1]
OUT=Path(os.environ.get('DEMO_ARTIFACTS','/tmp/deeper-pilot'))
HOST='https://uckeghfokjqixnodktrq.supabase.co'
STUDIES='childhood self attachment stress care conflict love boundaries resources jealousy echo unique personality thinking'.split()
assert urlsplit(BASE).hostname in {'localhost','127.0.0.1','::1'}
expect.set_options(timeout=18000)

def button(page,label):
    return page.get_by_role('button',name=label,exact=True)

def nav(page,route):
    if page.locator('#navigation').is_hidden():page.locator('[data-action=menu]').click()
    page.locator('#navigation nav [data-action="go:'+route+'"]').click()

def action(page,target):
    return page.locator('#main [data-action="'+target+'"]').first

def rpc(page,name,params=None):
    return page.evaluate("([name,params])=>cloudRpc(name,params)",[name,params or {}])

def capture(page,selector,name,style=''):
    page.locator(selector).screenshot(path=OUT/name,style=style,animations='disabled')

def login(browser,label,env=None,mobile=None):
    if env is None:return device(browser,'Учебный участник '+label,register=True,mobile=mobile,stay_home=True)
    public=json.loads((ROOT/'docs/cloud-config.json').read_text())
    if public['url']!=HOST or public['researchEnabled'] is not False or any(public.get(key) for key in ('intimateBackup','intimateSharing')):
        raise RuntimeError('Unexpected public configuration')
    ctx=browser.new_context(**(mobile or {}))
    ctx.route('**/cloud-config.json',lambda route:route.fulfill(json={**public,'researchEnabled':True,'intimateBackup':False,'intimateSharing':False}))
    permitted={'request_friend','manage_friend','save_snapshot','set_profile_access_v2','set_profile_access','publish_profile_study'}
    def limit_requests(route):
        path=urlsplit(route.request.url).path
        method=route.request.method
        if method in ('GET','OPTIONS') or path=='/auth/v1/token' or (
            method=='POST' and path.startswith('/rest/v1/rpc/') and (
              path.rsplit('/',1)[1] in permitted or path.rsplit('/',1)[1] in {
                'list_friends','list_shared_rounds','list_my_app_sessions','profile_access','research_pilot_ready',
                'close_profile_feed','preview_close_study','read_close_study'})
        ):
            route.continue_()
        else:
            route.abort()
    ctx.route(HOST+'/**',limit_requests)
    page=ctx.new_page()
    page.goto(BASE)
    nav(page,'account')
    page.get_by_label('Email',exact=True).fill(env[f'TEST_ACCOUNT_{label}_EMAIL'])
    page.get_by_label('Пароль',exact=True).fill(env[f'TEST_ACCOUNT_{label}_PASSWORD'])
    button(page,'Войти').click()
    expect(page.locator('#main .hero')).to_be_visible()
    return page

def transfer(page,mode):
    nav(page,'account')
    action(page,'cloud-sync:'+mode).click()
    box=page.locator('dialog')
    box.locator('[name=password]').fill(ENCRYPTION)
    box.get_by_role('checkbox').last.check()
    box.locator('button[type=submit]').click()
    expect(box).to_be_hidden()

def finish(page,study,seed,repeat=False):
    nav(page,'catalog')
    action(page,'catalog-open:'+study).click()
    if repeat:
        action(page,'catalog-repeat').click()
        button(page.locator('dialog'),'Начать заново').click()
    else:
        action(page,'catalog-mode:short').click()
    if action(page,'catalog-context:romantic').count():action(page,'catalog-context:romantic').click()
    n=page.evaluate("""seed=>{
      let n=0;
      while(document.querySelector('#catalog-question')){
        const form=document.querySelector('#catalog-question');
        if(++n>80)throw Error('Study did not advance');
        const choices=[...form.querySelectorAll('[name=option]')];
        if(choices.length)choices[(seed+n)%choices.length].checked=true;
        const field=form.querySelector('textarea');
        if(field)field.value='Вымышленный ответ для проверки синхронизации, шаг '+n+'.';
        form.requestSubmit(form.querySelector('button.btn.primary'));
      }
      return n;
    }""",seed)
    assert n
    expect(page.get_by_role('heading',name='Личный отчёт',exact=True)).to_be_visible()
    return n

def scope(page,friend,mode):
    nav(page,'close-people')
    page.locator(f'[data-action="close-access:{friend}"]').click()
    box=page.locator('dialog')
    if mode=='all':
        box.locator('[name=preset]').select_option('answers')
        box.locator('[name=publish-new]').check()
        box.locator('[name=publish-updates]').check()
        box.locator('[name=show-joint]').check()
    elif mode=='closed':
        box.locator('[name=preset]').select_option('closed')
    else:
        box.get_by_text('Разрешения по направлениям',exact=True).click()
        box.locator('[name=permission-personality]').select_option(mode)
    button(box,'Сохранить доступ').click()
    expect(box).to_be_hidden()

def packets(page,friend):
    return rpc(page,'read_close_study',{'p_friend':friend,'p_study':'personality'})

def until(operation):
    deadline=time.monotonic()+15
    while time.monotonic()<deadline:
        result=operation()
        if result:return result
        time.sleep(.25)
    raise RuntimeError('Expected cloud publication unavailable')

def connect(a,b,aid,bid):
    relation=next((x for x in rpc(a,'list_friends') if x['friend_id']==bid),None)
    if relation and relation['accepted']:return
    if not relation:
        nav(a,'account')
        a.get_by_label('Код друга').fill(b.evaluate('online.member.friend_code'))
        button(a,'Отправить запрос').click()
        expect(a.locator('#status')).to_contain_text('Запрос отправлен')
    receiver,friend=(a,bid) if relation and relation['incoming'] else (b,aid)
    rpc(receiver,'manage_friend',{'p_friend':friend,'p_accept':True})
    a.evaluate('onlineRefresh()')
    b.evaluate('onlineRefresh()')

def clean_start(page):
    return page.evaluate("""async()=>await cloudRpc('research_pilot_ready')===true
      && !(await cloudRequest('/rest/v1/research_snapshots?select=version')).length
      && !(await cloudRequest('/rest/v1/research_snapshot_history?select=version')).length
      && !(await cloudRpc('close_profile_feed')).length && !!profile
      && !Object.keys(profile.answers).length""")

def run(env):
    OUT.mkdir(parents=True,exist_ok=True)
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
        a,b=[login(browser,label,env) for label in ('A','B')]
        aid,bid=[page.evaluate('profile?.accountOwner??online.member.user_id') for page in (a,b)]
        assert aid!=bid
        if env is None:
            c=login(browser,'C')
            cid=c.evaluate('online.member.user_id')
            assert all(re.fullmatch(r'[0-9a-f-]{36}',uid) for uid in (aid,bid,cid))
            # The disposable local backend uses freshly registered fixture accounts.
            sql=("insert into deeper_internal.research_pilot_accounts(user_id,expires_at) "
                 "select id,clock_timestamp()+interval '24 hours' from auth.users "
                 f"where id in ('{aid}'::uuid,'{bid}'::uuid)")
            subprocess.run(['docker','exec','-i','deeper-launch-sql','psql','-p','5550','-U','postgres','-v','ON_ERROR_STOP=1'],
                           input=sql,text=True,stdout=subprocess.DEVNULL,check=True)
            assert rpc(c,'research_pilot_ready') is False
            denied=c.evaluate("""async()=>{try{await cloudRpc('close_profile_feed'); return false;}catch(e){return e.status===403;}}""")
            assert denied
            for rpc_name,args in [
                ('save_snapshot',{'p_version':0,'p_data':{}}),
                ('set_profile_access',{'p_friend':cid,'p_profile':aid,'p_revision':0,'p_materials':{'personality':'summary'},'p_new':True,'p_updates':False}),
                ('set_profile_access',{'p_friend':bid,'p_profile':aid,'p_revision':0,'p_materials':{'intimacy':'summary'},'p_new':True,'p_updates':False}),
            ]:
                actor=c if rpc_name=='save_snapshot' else a
                assert actor.evaluate("""async ([name,args])=>{try{await cloudRpc(name,args);return false;}catch(e){return e.status===403;}}""",[rpc_name,args])
        assert all(clean_start(page) for page in (a,b)), 'Enrollment or empty initial state missing'
        connect(a,b,aid,bid)
        for page,other in [(a,bid),(b,aid)]:
            grant=rpc(page,'profile_access',{'p_friend':other})
            assert grant['revision']==0
            transfer(page,'save')
            scope(page,other,'all')
        for i,study in enumerate(STUDIES):
            finish(a,study,i)
            finish(b,study,i+2)
        assert a.evaluate("Object.values(profile.catalog.progress).filter(entry=>entry.completed).length")==14
        assert b.evaluate("Object.values(profile.catalog.progress).filter(entry=>entry.completed).length")==14
        for page in (a,b):page.wait_for_function("()=>automaticSync?.saved?.includes('personality')&&profile.catalog.progress.personality.completed",timeout=20000)
        capture(a,'.score-report','01-personal-report.png')
        old=until(lambda:next((row for row in packets(b,aid) if row['owner']==aid and row['show_answers']),None))
        assert old['answers']
        nav(b,'close-people')
        action(b,'close-person:'+aid).click()
        action(b,'close-study:personality').click()
        expect(action(b,'close-tab:answers')).to_be_visible()
        action(b,'close-tab:answers').click()
        capture(b,'#main .panel','02-shared-answers.png')
        action(b,'close-tab:pair').click()
        expect(b.locator('.score-paired').first).to_be_visible()
        capture(b,'figure:has(.score-paired) >> nth=0','03-comparison.png')
        scope(a,bid,'summary')
        reduced=until(lambda:next((row for row in packets(b,aid) if row['owner']==aid and not row['show_answers']),None))
        assert reduced['answers']==[] and {part['kind'] for part in reduced['sections']}=={'profile-headline','profile-summary'}
        scope(a,bid,'closed')
        assert not any(row['owner']==aid for row in packets(b,aid))
        scope(a,bid,'all')
        before=until(lambda:next((row for row in packets(b,aid) if row['owner']==aid),None))
        finish(a,'personality',4,repeat=True)
        assert until(lambda:next((row for row in packets(b,aid) if row['owner']==aid and row['version']!=before['version']),None))
        if not a.evaluate("!!automaticSync"):
            a.wait_for_function("()=>!online.saveBusy")
            nav(a,'account')
            action(a,'cloud-auto').click()
            box=a.locator('dialog')
            box.locator('[name=password]').fill(ENCRYPTION)
            box.get_by_role('checkbox').check()
            box.locator('button[type=submit]').click()
            expect(box).to_be_hidden()
        a.wait_for_function("()=>automaticSync?.saved===serializedSnapshot()",timeout=20000)
        browser.close()
        browser=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
        if env is None:
            from local_cloud_client import device as repeat_device
            phone=repeat_device(browser,'Учебный участник A',register=False,mobile=pw.devices['iPhone 13'],stay_home=True)
        else:
            phone=login(browser,'A',env,pw.devices['iPhone 13'])
        expect(action(phone,'account-cloud-restore')).to_be_visible()
        transfer(phone,'load')
        assert phone.evaluate("Object.values(profile.catalog.progress).filter(entry=>entry.completed).length")==14
        assert phone.evaluate("""async id=>(await cloudRequest('/rest/v1/research_snapshots?select=version&owner_id=eq.'+id)).length===0""",bid)
        assert phone.evaluate("""async()=>{
          const [current]=await cloudRequest('/rest/v1/research_snapshots?select=version,data');
          const conflict=await fetch(online.config.url+'/rest/v1/rpc/save_snapshot',{
            method:'POST',headers:{apikey:online.config.key,Authorization:'Bearer '+online.session.access_token,'Content-Type':'application/json'},
            body:JSON.stringify({p_version:0,p_data:current.data})
          });
          const [after]=await cloudRequest('/rest/v1/research_snapshots?select=version');
          return conflict.status===409&&(await conflict.json()).message==='SYNC_CONFLICT'&&after.version===current.version;
        }""")
        nav(phone,'my-data')
        action(phone,'world-backup:save').click()
        box=phone.locator('dialog')
        box.locator('[name=password]').fill(ENCRYPTION)
        with phone.expect_download() as downloaded:
            box.locator('button[type=submit]').click()
        sealed=json.loads(downloaded.value.path().read_text())
        assert sealed['purpose']=='sync' and sealed['data'] and 'profile' not in sealed
        print('Pilot passed: 14 studies each, mobile resume, access scopes, repeat, stale version rejection and encrypted backup.')
        browser.close()

if __name__=='__main__':
    if len(sys.argv)==2 and sys.argv[1]=='--local':
        run(None)
    elif len(sys.argv)==3 and sys.argv[1]=='--owner-confirmed-pilot':
        try:
            run(load_private(Path(sys.argv[2])))
        except Exception:
            print('Облачный сценарий остановлен. Условия допуска или проверка не прошли. Содержимое запросов скрыто.',file=sys.stderr)
            sys.exit(1)
    else:
        sys.exit('Use --local or --owner-confirmed-pilot PATH_TO_ENV after SQL enrollment.')
