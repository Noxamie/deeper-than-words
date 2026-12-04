from pathlib import Path
import secrets
from urllib.parse import parse_qs, urlsplit
from playwright.sync_api import sync_playwright, expect
html=(Path(__file__).parent.parent/'docs/index.html').read_text()
site='https://virtual-pages.test/deeper-than-words/'
target='https://redirectfixture.supabase.co'
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    page=browser.new_page()
    seen=[]
    def intercept(route):
        url=urlsplit(route.request.url)
        if url.netloc=='virtual-pages.test':
            if url.path.endswith('cloud-config.json'):
                return route.fulfill(json={'url':target,'key':'sb_publishable_fake_only','researchEnabled':False})
            return route.fulfill(body=html,content_type='text/html; charset=utf-8')
        if url.netloc=='redirectfixture.supabase.co':
            headers={'Access-Control-Allow-Origin':'https://virtual-pages.test','Access-Control-Allow-Headers':'apikey, authorization, content-type'}
            if route.request.method=='OPTIONS':return route.fulfill(status=204,headers=headers)
            seen.append((url.path,parse_qs(url.query)))
            return route.fulfill(json={},headers=headers)
        return route.abort()
    page.route('**/*',intercept)
    page.goto(site)
    page.locator('#navigation [data-action="go:account"]').click()
    page.locator('#cloud-auth input[name=email]').fill('fictional@example.com')
    page.locator('#cloud-auth input[name=password]').fill(secrets.token_urlsafe(24))
    page.locator('#cloud-auth button[value=signup]').click()
    expect(page.locator('#status')).to_contain_text('Проверь почту')
    assert seen[-1]==('/auth/v1/signup',{'redirect_to':[site]})
    page.get_by_text('Восстановить пароль',exact=True).click()
    page.get_by_label('Адрес для восстановления').fill('fictional@example.com')
    page.get_by_role('button',name='Отправить ссылку').click()
    expect(page.locator('#status')).to_contain_text('придёт письмо')
    assert seen[-1]==('/auth/v1/recover',{'redirect_to':[site]})
    page.goto(site+'#access_token=synthetic-fixture&type=recovery')
    expect(page.get_by_role('heading',name='Задать новый пароль')).to_be_visible()
    assert page.url==site
    print('Project-root redirect sent for signup and recovery; incoming recovery fragment removed.')
