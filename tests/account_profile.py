"""One-account profile, legacy migration and shared-browser isolation."""
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright,expect
from local_cloud_client import BASE, ENCRYPTION, PASSWORD, device, nonce

assert urlsplit(BASE).hostname in {'localhost','127.0.0.1','::1'}

def go(page,view):
    page.locator('#navigation [data-action="go:'+view+'"]').click()

def sign_in(page,name):
    page.get_by_label('Email',exact=True).fill(name.lower()+nonce+'@example.com')
    page.get_by_label('Пароль',exact=True).fill(PASSWORD)
    page.get_by_role('button',name='Войти',exact=True).click()

def logout(page):
    go(page,'account')
    page.locator('#cloud-name [data-action=cloud-logout]').click()
    page.locator('dialog button[type=submit]').click()
    expect(page.locator('#cloud-auth')).to_be_visible()

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    a=device(browser,'AccountA',stay_home=True)
    b=device(browser,'AccountB',stay_home=True)
    owner_a=a.evaluate('profile.id')
    owner_b=b.evaluate('profile.id')
    assert owner_a!=owner_b
    for page in [a,b]:
        expect(page.locator('#main')).not_to_contain_text('Профиль 1')
        expect(page.locator('#main')).not_to_contain_text('Профиль 2')
        expect(page.locator('#main [data-action^="profile:"]')).to_have_count(0)
        assert page.evaluate('profile.id===online.session.user.id')
    assert a.evaluate('online.member.friend_code')!=b.evaluate('online.member.friend_code')
    code=a.evaluate('online.member.friend_code')
    a.evaluate("""async ({password,other})=>{
      const guest={...fresh(0),accountOwner:other,answers:{'0-4':{type:'o',value:'Чужая вымышленная запись'}}};
      putDisk(profileKey(1),await seal(guest,password,'private'));
      const mine={...guest,accountOwner:null,answers:{'0-4':{type:'o',value:'Моя вымышленная запись'}}};
      putDisk(profileKey(0),await seal(mine,password,'private'));
      render();
    }""",{'password':ENCRYPTION,'other':owner_b})
    initial=a.evaluate('getDisk(profileKey(0))')
    a.locator('[data-action=legacy-transfer]').click()
    box=a.locator('dialog')
    box.locator('[name=source]').select_option('1')
    box.locator('[name=old-password]').fill(ENCRYPTION)
    box.locator('[name=password]').fill(ENCRYPTION)
    box.get_by_role('checkbox').check()
    box.locator('button[type=submit]').click()
    expect(box.locator('[role=alert]')).to_contain_text('связаны с другим аккаунтом')
    box.locator('[name=source]').select_option('0')
    box.locator('button[type=submit]').click()
    expect(box).to_be_hidden()
    assert a.evaluate("profile.answers['0-4'].value==='Моя вымышленная запись'")
    assert a.evaluate('getDisk(profileKey(0))')==initial
    assert a.evaluate("!encryptedAccountLocal().includes('Моя вымышленная запись')")
    logout(a)
    sign_in(a,'AccountB')
    expect(a.get_by_role('heading',name='AccountB',exact=True)).to_be_visible()
    assert a.evaluate("profile.id===online.session.user.id && !profile.answers['0-4'] && !encryptedAccountLocal()")
    logout(a)
    sign_in(a,'AccountA')
    expect(a.locator('[data-action=account-unlock]')).to_be_visible()
    assert a.evaluate('profile===null && Boolean(encryptedAccountLocal())')
    a.locator('[data-action=account-unlock]').click()
    box.locator('[name=password]').fill(ENCRYPTION)
    box.locator('button[type=submit]').click()
    expect(box).to_be_hidden()
    assert a.evaluate("profile.answers['0-4'].value==='Моя вымышленная запись'")
    assert a.evaluate('online.member.friend_code')==code
    assert a.evaluate("profile.accountOwner===online.session.user.id")
    assert b.evaluate("!profile.answers['0-4']")
print('Account landing, friend-code permanence, explicit legacy import, and shared-browser isolation passed.')
