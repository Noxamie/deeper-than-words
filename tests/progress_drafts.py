"""Verify encrypted form drafts across Chromium restarts and offline input."""
import os
from tempfile import TemporaryDirectory
from playwright.sync_api import sync_playwright,expect
from local_cloud_client import BASE
MARKER='Вымышленная запись сохранена ещё до продолжения.'
with TemporaryDirectory() as directory, sync_playwright() as pw:
    def boot():
        ctx=pw.chromium.launch_persistent_context(directory,headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox'])
        page=ctx.pages[0]
        page.goto(BASE)
        return ctx,page
    def action(page,name):
        return page.locator('#main [data-action="'+name+'"]').first
    def nav(page,route):
        page.locator('#navigation [data-action="go:'+route+'"]').click()
    ctx,p=boot()
    action(p,'catalog-open:personality').click()
    action(p,'profile:0:catalog').click()
    box=p.locator('dialog')
    box.get_by_label('Как к тебе обращаться?').fill('Локальный демо-профиль')
    box.get_by_role('button',name='Создать',exact=True).click()
    nav(p,'settings')
    action(p,'enable-disk').click()
    secret=__import__('secrets').token_urlsafe(24)
    box.locator('[name=password]').fill(secret)
    box.get_by_role('checkbox').check()
    box.get_by_role('button',name='Включить сохранение').click()
    expect(box).to_be_hidden()
    nav(p,'catalog')
    action(p,'catalog-open:personality').click()
    action(p,'catalog-mode:short').click()
    question=p.locator('#catalog-question')
    question.locator('[name=option]').first.check()
    question.get_by_role('button',name='Дальше',exact=True).click()
    cursor=p.evaluate("catalogEntry(catalogById.personality).cursor")
    ctx.set_offline(True)
    question.locator('textarea').fill(MARKER)
    expect(p.locator('#draft-status')).to_have_text('Зашифровано и сохранено на устройстве.')
    assert MARKER not in p.evaluate("localStorage.getItem('deeper-words-v1-0')")
    ctx.close()
    ctx,p=boot()
    action(p,'catalog-open:personality').click()
    action(p,'profile:0:catalog').click()
    p.locator('dialog [name=password]').fill(secret)
    p.locator('dialog button[type=submit]').click()
    expect(p.locator('#catalog-question textarea')).to_have_value(MARKER)
    assert p.evaluate("catalogEntry(catalogById.personality).cursor")==cursor
    action(p,'catalog-pause').click()
    expect(p.get_by_role('heading',name='Продолжить исследования',exact=True)).to_be_visible()
    if os.environ.get('DEMO_ARTIFACTS'):
        from pathlib import Path
        p.locator('#main').screenshot(path=Path(os.environ['DEMO_ARTIFACTS'])/'resume-encrypted.png')
    action(p,'catalog-open:personality').click()
    expect(p.locator('#catalog-question textarea')).to_have_value(MARKER)
    assert p.evaluate("!JSON.stringify(onlineSnapshot()).includes('password')")
    p.evaluate("()=>{profile.accountOwner=crypto.randomUUID();return persist()}")
    p.locator('[data-action=lock]').click()
    expect(p.locator('[data-action=lock]')).to_have_count(0)
    p.evaluate("()=>{online.member={user_id:crypto.randomUUID()}}")
    nav(p,'catalog')
    action(p,'catalog-open:personality').click()
    action(p,'profile:0:catalog').click()
    p.locator('dialog [name=password]').fill(secret)
    p.locator('dialog button[type=submit]').click()
    expect(p.locator('dialog [role=alert]')).to_contain_text('связан с другим аккаунтом')
    assert p.evaluate('profile===null')
    ctx.close()
print('Encrypted offline typed draft, correct cursor, complete browser restart and resume card verified.')
