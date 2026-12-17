"""Browser restart and renewal against isolated GoTrue/PostgREST."""
from pathlib import Path
from tempfile import TemporaryDirectory
from urllib.parse import urlsplit

from playwright.sync_api import expect, sync_playwright
from local_cloud_client import BASE, CLOUD, ENCRYPTION, PASSWORD, forward, nonce

assert urlsplit(BASE).hostname in {'localhost', '127.0.0.1', '::1'}
INDEX = Path(__file__).resolve().parents[1] / 'docs/index.html'
REFRESHES = []

def configure(context, revision=None):
    context.route('**/cloud-config.json', lambda route: route.fulfill(json={
        'url': CLOUD, 'key': 'sb_publishable_synthetic_local_test', 'researchEnabled': True
    }))
    def relay(route):
        if 'grant_type=refresh_token' in route.request.url:
            REFRESHES.append(True)
        forward(route)
    context.route(CLOUD+'/**', relay)
    context.route('https://*.supabase.co/**', lambda route:
        route.fallback() if route.request.url.startswith(CLOUD+'/') else route.abort())
    if revision:
        context.route(BASE+'?revision=next', lambda route: route.fulfill(
            content_type='text/html', body=INDEX.read_text().replace('</body>', '<!-- next revision --></body>')
        ))

def nav(page, route):
    page.locator('#navigation [data-action="go:'+route+'"]').click()

def sign_in(page, label, register=False, remember=True):
    nav(page, 'account')
    form=page.locator('#cloud-auth')
    def fill():
        form.get_by_label('Email', exact=True).fill(label+nonce+'@example.com')
        form.get_by_label('Пароль', exact=True).fill(PASSWORD)
    if register:
        fill()
        form.get_by_role('button', name='Создать аккаунт').click()
        expect(page.locator('#status')).to_contain_text('Проверь почту')
    if not remember:
        page.get_by_label('Запомнить вход на этом устройстве').uncheck()
    fill()
    form.get_by_role('button', name='Войти', exact=True).click()
    expect(page.locator('.atlas-hero')).to_be_visible()
    page.wait_for_function('accountIdentity()')
    assert page.evaluate('Boolean(storedAccountSession())') is remember

def unlock_fifth(page, question, answers):
    expect(page.locator('[data-action=save-resume]').first).to_be_visible()
    page.locator('[data-action=save-resume]').first.click()
    dialog=page.locator('dialog')
    dialog.get_by_label('Личный пароль').fill(ENCRYPTION)
    dialog.get_by_role('button', name='Продолжить').click()
    expect(page.locator('#catalog-question legend')).to_have_text(question)
    expect(page.locator('.atlas-question .atlas-kicker')).to_contain_text('5 /')
    assert page.evaluate('JSON.stringify(profile.catalog.answers)')==answers

with TemporaryDirectory() as device, sync_playwright() as pw:
    executable={'executable_path':'/usr/bin/chromium','args':['--no-sandbox']}
    def boot(revision=False):
        context=pw.chromium.launch_persistent_context(device,reduced_motion='reduce',**executable)
        configure(context,revision)
        return context,context.pages[0]
    context,page=boot()
    page.goto(BASE)
    sign_in(page,'atlas-session-a',True)
    actor=page.evaluate('accountIdentity()')
    page.locator('.theme-trigger').click()
    page.locator('#theme-dialog button[value=pearl]').click()
    page.locator('#theme-dialog [data-apply]').click()
    nav(page,'catalog')
    page.locator('#main [data-action="catalog-open:personality"]').first.click()
    page.locator('[data-action="catalog-mode:short"]').click()
    expect(page.locator('dialog')).to_have_text(__import__('re').compile('Защити свои ответы'))
    if page.locator('dialog [name=cloud]').count():
        expect(page.locator('dialog [name=cloud]')).to_be_checked()
        page.locator('dialog [name=cloud]').uncheck()
    page.locator('dialog [name=password]').fill(ENCRYPTION)
    page.locator('dialog button[type=submit]').click()
    expect(page.locator('.atlas-save')).to_have_attribute('data-save-state','local')
    for _ in range(4):
        form=page.locator('#catalog-question')
        if form.locator('input[name=option]').count():
            form.locator('input[name=option]').first.check()
            form.get_by_role('button',name='Дальше',exact=True).click()
        else:
            form.locator('textarea').fill('Синтетический ответ для проверки восстановления.')
            form.get_by_role('button',name='Дальше',exact=True).click()
    expect(page.locator('.atlas-save')).to_have_attribute('data-save-state','local')
    question=page.locator('#catalog-question legend').inner_text()
    answers=page.evaluate('JSON.stringify(profile.catalog.answers)')
    assert answers!='{}'
    assert page.evaluate("""secrets=>!JSON.stringify(localStorage).includes(secrets[0]) &&
        !JSON.stringify(localStorage).includes(secrets[1])""",[PASSWORD,ENCRYPTION])
    page.reload()
    unlock_fifth(page,question,answers)
    page.close()
    page=context.new_page()
    page.goto(BASE)
    unlock_fifth(page,question,answers)
    context.close()

    context,page=boot(True)
    page.goto(BASE+'?revision=next')
    expect(page.locator('html')).to_have_attribute('data-skin','pearl')
    unlock_fifth(page,question,answers)
    assert page.evaluate('accountIdentity()')==actor
    page.evaluate("""()=>{
      const session=JSON.parse(localStorage.getItem(accountSessionKey));
      session.expires_at=Math.floor(Date.now()/1000)-1;
      localStorage.setItem(accountSessionKey,JSON.stringify(session));
    }""")
    refresh_count=len(REFRESHES)
    page.reload()
    unlock_fifth(page,question,answers)
    assert len(REFRESHES)>refresh_count

    def unavailable(route):
        route.fulfill(status=503,json={'message':'Synthetic temporary network failure'})
    context.route(CLOUD+'/**',unavailable)
    page.reload()
    nav(page,'account')
    expect(page.locator('#cloud-auth')).to_have_count(0)
    expect(page.get_by_role('heading',name='Проверка сеанса отложена')).to_be_visible()
    context.unroute(CLOUD+'/**',unavailable)
    page.get_by_role('button',name='Проверить снова').click()
    unlock_fifth(page,question,answers)

    other=pw.chromium.launch(**executable)
    other_context=other.new_context()
    configure(other_context)
    other_page=other_context.new_page()
    other_page.goto(BASE)
    sign_in(other_page,'atlas-session-a')
    nav(other_page,'account')
    other_page.locator('#account-security summary').click()
    other_page.locator('[data-action^=cloud-session-revoke]').first.click()
    other_page.locator('dialog').get_by_role('button',name='Завершить',exact=True).click()
    expect(other_page.locator('dialog')).to_be_hidden()
    page.reload()
    expect(page.locator('.atlas-hero')).to_be_visible()
    nav(page,'account')
    expect(page.locator('#cloud-auth')).to_be_visible()
    assert page.evaluate('!profile && !accountIdentity() && !localStorage.getItem(accountSessionKey)')
    sign_in(page,'atlas-session-b',True)
    assert page.evaluate('accountIdentity()!=='+repr(actor)+' && !Object.keys(profile.catalog?.answers??{}).length')
    nav(page,'account')
    page.locator('#account-security summary').click()
    page.get_by_role('button',name='Забыть вход на этом устройстве').click()
    page.locator('dialog').get_by_role('button',name='Подтвердить').click()
    expect(page.locator('#cloud-auth')).to_be_visible()
    page.reload()
    expect(page.locator('#cloud-auth')).to_have_count(0)
    nav(page,'account')
    expect(page.locator('#cloud-auth')).to_be_visible()
    sign_in(page,'atlas-session-b',remember=False)
    page.reload()
    nav(page,'account')
    expect(page.locator('#cloud-auth')).to_be_visible()
    other.close()
    context.close()
    print('Email session, five saved questions, tab and Chromium restart, upgrade, real GoTrue refresh, revocation, account isolation and logout passed.')
