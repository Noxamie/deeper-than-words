"""Integration against localhost GoTrue/PostgREST only. No supplied accounts."""
import base64
import hashlib
import hmac
import struct
import time
from playwright.sync_api import sync_playwright, expect
from local_cloud_client import device

def totp(secret, counter=None):
    if counter is None: counter=int(time.time())//30
    key=base64.b32decode(secret.upper()+'='*((-len(secret))%8))
    mac=hmac.new(key,struct.pack('>Q',counter),hashlib.sha1).digest()
    offset=mac[-1]&15
    return f"{(int.from_bytes(mac[offset:offset+4],'big')&0x7fffffff)%1000000:06d}"

def fresh_counter(previous):
    while int(time.time())//30<=previous or int(time.time())%30>26:
        time.sleep(0.5)
    return int(time.time())//30

def nav(page,route):
    page.locator('#navigation [data-action="go:'+route+'"]').click()

def button(page,label):
    return page.get_by_role('button',name=label,exact=True)

def dialog_button(page,label):
    return page.locator('dialog').get_by_role('button',name=label,exact=True)

def friend_connect(a,b):
    a.get_by_label('Код друга').fill(b.locator('#cloud-name code').inner_text())
    button(a,'Отправить запрос').click()
    expect(a.locator('#status')).to_contain_text('Запрос отправлен')
    button(b,'Обновить список').click()
    button(b,'Принять').click()
    expect(button(b,'Удалить друга').first).to_be_visible()
    button(a,'Обновить список').click()

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    a=device(browser,'MFA synthetic')
    old_a=device(browser,'MFA synthetic',register=False)
    b=device(browser,'Agreements synthetic')
    b2=device(browser,'Agreements synthetic',register=False)
    c=device(browser,'Third synthetic')
    a.get_by_text('Безопасность аккаунта',exact=True).click()
    button(a,'Подключить аутентификатор').click()
    secret=a.locator('dialog code').inner_text()
    counter=fresh_counter(0)
    a.locator('dialog [name=code]').fill(totp(secret,counter))
    dialog_button(a,'Подтвердить').click()
    expect(a.locator('#status')).to_contain_text('Двухфакторный вход включён')
    assert a.evaluate("JSON.parse(atob(online.session.access_token.split('.')[1].replace(/-/g,'+').replace(/_/g,'/'))).aal")=='aal2'
    old_a.evaluate("window.previousAccess=online.session.access_token")
    assert old_a.evaluate("cloudRpc('list_friends').then(()=>false,()=>true)")
    expect(old_a.locator('#cloud-auth')).to_be_visible()
    assert old_a.evaluate("cloudRequest('/rest/v1/member_profiles?select=display_name',{token:previousAccess})")==[]
    assert old_a.evaluate("cloudRequest('/rest/v1/rpc/save_member',{method:'POST',token:previousAccess,body:{p_name:'Blocked write'}}).then(()=>false,()=>true)")
    totp_page=device(browser,'MFA synthetic',register=False,pending_mfa=True)
    expect(totp_page.locator('#cloud-name code')).to_have_count(0)
    counter=fresh_counter(counter)
    totp_page.locator('[name=code]').fill(totp(secret,counter))
    button(totp_page,'Подтвердить вход').click()
    expect(totp_page.locator('.atlas-hero')).to_contain_text('MFA synthetic')
    totp_page.reload()
    expect(totp_page.locator('.atlas-hero')).to_contain_text('MFA synthetic')
    nav(totp_page,'account')
    expect(totp_page.locator('#cloud-name code')).to_be_visible()

    b.get_by_text('Безопасность аккаунта',exact=True).click()
    other_id=b2.evaluate("JSON.parse(atob(online.session.access_token.split('.')[1].replace(/-/g,'+').replace(/_/g,'/'))).session_id")
    b.locator(f'[data-action="cloud-session-revoke:{other_id}"]').click()
    dialog_button(b,'Завершить').click()
    expect(b.locator('dialog')).not_to_be_visible()
    b2.evaluate("window.previousRefresh=online.session.refresh_token")
    assert b2.evaluate("cloudRpc('list_friends').then(()=>false,()=>true)")
    expect(b2.locator('#cloud-auth')).to_be_visible()
    assert b2.evaluate("cloudRequest('/auth/v1/token?grant_type=refresh_token',{method:'POST',token:null,body:{refresh_token:previousRefresh}}).then(()=>false,()=>true)")
    assert b.evaluate("id=>cloudRpc('list_my_app_sessions').then(rows=>!rows.some(row=>row.session_id===id))",other_id)

    friend_connect(a,b)
    friend_connect(b,c)
    a.locator('li').filter(has_text='Agreements synthetic').get_by_role('button',name='Договорённости').click()
    a.locator('#cloud-agreement textarea').fill('Демо: обсудим время разговора.')
    button(a,'Проверить предложение').click()
    expect(a.locator('dialog')).to_contain_text('Agreements synthetic')
    dialog_button(a,'Отправить предложение').click()
    expect(a.get_by_role('heading',name='Ожидает ответа друга')).to_be_visible()
    agreement=a.evaluate("online.agreements[0].id")
    assert c.evaluate("(id)=>cloudRequest('/rest/v1/friend_agreements?select=id&id=eq.'+id)",agreement)==[]
    assert c.evaluate("(id)=>cloudRpc('decide_agreement',{p_agreement:id,p_revision:1,p_accept:true}).then(()=>false,()=>true)",agreement)
    assert a.evaluate("(id)=>cloudRpc('decide_agreement',{p_agreement:id,p_revision:1,p_accept:true}).then(()=>false,()=>true)",agreement)
    b.locator('li').filter(has_text='MFA synthetic').get_by_role('button',name='Договорённости').click()
    expect(b.get_by_role('heading',name='Предложено другом')).to_be_visible()
    b.get_by_text('Предложить новую редакцию',exact=True).click()
    b.locator('.cloud-agreement-edit textarea').fill('Демо: сначала спросим об удобном времени.')
    button(b,'Проверить редакцию').click()
    dialog_button(b,'Отправить предложение').click()
    expect(b.get_by_role('heading',name='Ожидает ответа друга')).to_be_visible()
    assert a.evaluate("(id)=>cloudRpc('decide_agreement',{p_agreement:id,p_revision:1,p_accept:true}).then(()=>false,()=>true)",agreement)
    button(a,'Обновить').click()
    button(a,'Принять эту версию').click()
    dialog_button(a,'Принять').click()
    expect(a.get_by_role('heading',name='Принято обоими')).to_be_visible()
    button(b,'Обновить').click()
    expect(b.get_by_role('heading',name='Принято обоими')).to_be_visible()
    button(b,'Отозвать договорённость').click()
    dialog_button(b,'Отозвать').click()
    expect(b.locator('dialog')).not_to_be_visible()
    assert a.evaluate("(id)=>cloudRequest('/rest/v1/friend_agreements?select=id&id=eq.'+id)",agreement)==[]
    nav(a,'account')
    a.get_by_text('Безопасность аккаунта',exact=True).click()
    button(a,'Удалить аутентификатор').click()
    counter=fresh_counter(counter)
    a.locator('dialog [name=code]').fill(totp(secret,counter))
    dialog_button(a,'Удалить').click()
    expect(a.locator('dialog')).not_to_be_visible()
    assert a.evaluate("accountFactors().then(factors=>factors.length)")==0
    assert a.evaluate("cloudRpc('list_friends').then(()=>true,()=>false)")
    assert totp_page.evaluate("cloudRpc('list_friends').then(()=>false,()=>true)")
    print('Local GoTrue TOTP enrollment, login and removal, AAL1 denial, session revoke, refresh denial and agreement consent passed.')
