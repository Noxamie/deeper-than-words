"""Cloud drafts, offline queue and cross-device restore using isolated services."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
from local_cloud_client import device, ENCRYPTION, BASE
from urllib.parse import urlsplit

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
    action(a,'catalog-open:personality').click()
    action(a,'profile:0:catalog').click()
    box=a.locator('dialog')
    box.get_by_label('Как к тебе обращаться?').fill('Учебный профиль')
    box.get_by_role('button',name='Создать',exact=True).click()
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
    second=device(browser,'Проверка черновика',register=False)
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
    assert not errors,errors
print('Autosave, encrypted offline queue, new browser contexts, resume cursor and separate 18+ consent passed.')
