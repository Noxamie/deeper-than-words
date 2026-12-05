"""Cloud drafts, offline queue and cross-device restore using isolated services."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
from local_cloud_client import device, ENCRYPTION, BASE
from urllib.parse import urlsplit
from tempfile import TemporaryDirectory

assert urlsplit(BASE).hostname in {'localhost','127.0.0.1','::1'}
MARKER='Вымышленный черновик с первой вкладки.'
OFFLINE='Вымышленный черновик без подключения.'
OUT = Path(os.environ.get('DEMO_ARTIFACTS','/tmp/deeper-cloud-demo'))
OUT.mkdir(parents=True,exist_ok=True)

def action(page,name):
    return page.locator('#main [data-action="'+name+'"]').first

def nav(page,name):
    page.locator('#navigation [data-action="go:'+name+'"]').click()

def transfer(page,mode,include_private=False):
    action(page,'cloud-sync:'+mode).click()
    box=page.locator('dialog')
    box.locator('[name=password]').fill(ENCRYPTION)
    if include_private:
        box.locator('[name=private-sync]').check()
    box.get_by_role('checkbox').last.check()
    box.locator('button[type=submit]').click()
    expect(box).to_be_hidden(timeout=12000)

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    a=device(browser,'Проверка черновика')
    errors=[]
    a.on('pageerror',lambda error:errors.append(str(error)))
    nav(a,'catalog')
    assert a.evaluate("profile?.accountOwner===online.member?.user_id && !!profile")
    nav(a,'account')
    transfer(a,'save')
    expect(a.locator('#sync-status')).to_contain_text('Сохранено в облаке')
    nav(a,'catalog')
    action(a,'catalog-open:personality').click()
    action(a,'catalog-mode:short').click()
    question=a.locator('#catalog-question')
    question.locator('[name=option]').first.check()
    question.get_by_role('button',name='Дальше',exact=True).click()
    cursor=a.evaluate('catalogEntry(catalogById.personality).cursor')
    question.locator('textarea').fill(MARKER)
    a.wait_for_function('marker=>automaticSync?.saved?.includes(marker)',arg=MARKER,timeout=15000)
    second=device(browser,'Проверка черновика',register=False,stay_home=True)
    expect(action(second,'account-cloud-restore')).to_be_visible()
    nav(second,'account')
    transfer(second,'load')
    expect(action(second,'catalog-open:personality')).to_have_text('Продолжить с сохранённого вопроса')
    second.locator('#main').screenshot(path=OUT/'cloud-resume.png')
    action(second,'catalog-open:personality').click()
    expect(second.locator('#catalog-question textarea')).to_have_value(MARKER)
    assert second.evaluate('catalogEntry(catalogById.personality).cursor')==cursor
    second.context.close()

    a.context.set_offline(True)
    question.locator('textarea').fill(OFFLINE)
    a.wait_for_function("()=>getDisk('deeper-pending-'+online.member.user_id)!==null",timeout=12000)
    assert OFFLINE not in a.evaluate("getDisk('deeper-pending-'+online.member.user_id)")
    a.context.set_offline(False)
    a.wait_for_function('marker=>automaticSync?.saved?.includes(marker)',arg=OFFLINE,timeout=15000)
    a.context.close()
    replacement=device(browser,'Проверка черновика',register=False)
    transfer(replacement,'load')
    action(replacement,'catalog-open:personality').click()
    expect(replacement.locator('#catalog-question textarea')).to_have_value(OFFLINE)
    replacement.evaluate("""()=>{
      online.config.intimateBackup=true;
      profile.catalog.answers['intimacy-v2-present']=3;
      go('account');
    }""")
    replacement.wait_for_function('()=>!automaticSync?.busy')
    transfer(replacement,'save',include_private=True)
    cloud=device(browser,'Проверка черновика',register=False)
    cloud.evaluate("()=>{online.config.intimateBackup=true;render()}")
    transfer(cloud,'load')
    assert cloud.evaluate("profile.catalog.answers['intimacy-v2-present']===undefined")
    transfer(cloud,'load',include_private=True)
    assert cloud.evaluate("profile.catalog.answers['intimacy-v2-present']===3")
    assert cloud.evaluate("!Object.hasOwn(onlineSnapshot().profile.catalog.answers,'intimacy-v2-present')")
    stale=device(browser,'Проверка черновика',register=False)
    transfer(stale,'load')
    stale.context.set_offline(True)
    stale.evaluate("()=>{profile.answers['0-4']={type:'o',value:'Локальный конфликт'};persist()}")
    stale.wait_for_function("()=>getDisk('deeper-pending-'+online.member.user_id)!==null",timeout=12000)
    cloud.evaluate("()=>{profile.answers['0-4']={type:'o',value:'Серверная версия'};profile.catalog.answers['intimacy-v2-present']=4;persist()}")
    cloud.wait_for_function("()=>automaticSync?.saved?.includes('Серверная версия')",timeout=15000)
    stale.context.set_offline(False)
    stale.wait_for_function("()=>!automaticSync&&syncStatus.includes('новая версия')",timeout=17000)
    assert stale.evaluate("profile.answers['0-4']?.value==='Локальный конфликт' && Boolean(getDisk('deeper-pending-'+online.member.user_id))")
    transfer(stale,'load')
    assert stale.evaluate("profile.answers['0-4']?.value==='Локальный конфликт' && !automaticSync")
    assert cloud.evaluate("profile.answers['0-4']?.value==='Серверная версия'")

    history_version=cloud.evaluate('''async secret=>{
      const history=await cloudRequest('/rest/v1/research_snapshot_history?select=version,data&order=version.desc');
      const row=history[0];
      if(!row||row.data.purpose!=='sync'||JSON.stringify(row.data).includes('intimacy-v2-present'))return null;
      const decoded=await unseal(JSON.stringify(row.data),secret,'sync');
      return decoded.privateArchive.answers['intimacy-v2-present']===3?row.version:null;
    }''',ENCRYPTION)
    assert history_version is not None
    action(cloud,'cloud-history').click()
    box=cloud.locator('dialog')
    box.locator('[name=version]').select_option(str(history_version))
    box.locator('[name=password]').fill(ENCRYPTION)
    box.get_by_role('checkbox').check()
    box.locator('button[type=submit]').click()
    expect(box).to_be_hidden()
    assert cloud.evaluate("profile.catalog.answers['intimacy-v2-present']===4"), 'History UI restored intimate data without consent'

    nav(stale,'my-data')
    action(stale,'world-backup:save').click()
    box=stale.locator('dialog')
    box.locator('[name=password]').fill(ENCRYPTION)
    with stale.expect_download() as downloaded:
        box.locator('button[type=submit]').click()
    with TemporaryDirectory() as directory:
        backup=Path(directory)/'synthetic.deeper'
        downloaded.value.save_as(backup)
        assert OFFLINE not in backup.read_text()
        assert 'Локальный конфликт' not in backup.read_text()
        local=browser.new_page()
        local.goto(BASE)
        nav(local,'my-data')
        action(local,'world-backup:open').click()
        box=local.locator('dialog')
        box.locator('[name=backup]').set_input_files(backup)
        box.locator('[name=password]').fill(ENCRYPTION)
        box.get_by_role('checkbox').check()
        box.locator('button[type=submit]').click()
        expect(box.locator('[role=alert]')).to_contain_text('связана с другим аккаунтом')
        # Restore account-bound backups inside their own account.
        local.context.close()
        restored=device(browser,'Проверка черновика',register=False)
        nav(restored,'my-data')
        action(restored,'world-backup:open').click()
        box=restored.locator('dialog')
        box.locator('[name=backup]').set_input_files(backup)
        box.locator('[name=password]').fill(ENCRYPTION)
        box.get_by_role('checkbox').check()
        box.locator('button[type=submit]').click()
        expect(box).to_be_hidden()
        assert restored.evaluate("profile.answers['0-4']?.value==='Локальный конфликт'")
        assert restored.evaluate("!Object.hasOwn(profile.catalog.answers,'intimacy-v2-present')")

    action(cloud,'cloud-sync:delete').click()
    box=cloud.locator('dialog')
    box.get_by_role('checkbox').check()
    box.locator('button[type=submit]').click()
    expect(box).to_be_hidden()
    assert cloud.evaluate("async()=>!(await cloudRequest('/rest/v1/research_snapshots?select=version')).length")
    assert cloud.evaluate("async()=>!(await cloudRequest('/rest/v1/research_snapshot_history?select=version')).length")
    assert cloud.evaluate("profile.catalog.answers['intimacy-v2-present']===4 && !!online.member")
    assert not errors,errors
print('Autosave, encrypted offline queue, resume cursor, conflict, encrypted backup, 18+ consent, history and cloud deletion passed.')
