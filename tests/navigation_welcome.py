"""Browser checks for the welcome sequence and responsive sidebar."""
import os
from playwright.sync_api import expect, sync_playwright

base = os.environ.get('DEEPER_TEST_URL', 'http://127.0.0.1:3121/')
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    page = browser.new_page(viewport={'width': 1440, 'height': 850})
    page.route('https://*.supabase.co/**', lambda route: route.abort())
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.goto(base)
    page.get_by_role('button', name='Знакомство с приложением').click()
    dialog = page.locator('#dialog')
    for title in ('Добро пожаловать в INNER ATLAS', 'Исследуй себя', 'Твои результаты', 'Ты решаешь, чем делиться'):
        expect(dialog.get_by_role('heading', name=title)).to_be_visible()
        assert dialog.locator('img').evaluate('img=>img.complete && !!img.naturalWidth')
        if title != 'Ты решаешь, чем делиться':
            dialog.get_by_role('button', name='Дальше').click()
    dialog.get_by_role('button', name='Попробовать без аккаунта').click()
    expect(dialog.locator('input[name=name]')).to_be_visible()
    dialog.locator('input[name=name]').fill('Учебный профиль')
    dialog.locator('button[type=submit]').click()
    expect(page.locator('#research-catalog')).to_be_visible()
    page.reload()
    expect(page.locator('.atlas-welcome')).to_have_count(0)
    layout = page.locator('.layout')
    toggle = page.locator('.sidebar-toggle')
    for mode in ('compact', 'hidden', 'full'):
        toggle.click()
        expect(layout).to_have_attribute('data-sidebar', mode)
        if mode == 'hidden':
            expect(page.locator('#navigation')).to_be_hidden()
        else:
            expect(page.locator('#navigation')).to_be_visible()
            expect(page.locator('#navigation [data-action="go:catalog"]')).to_have_attribute('title','Исследования')
        page.reload()
        expect(layout).to_have_attribute('data-sidebar', mode)
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    page.goto(base+'?library=start')
    page.get_by_role('button',name='Открыть знакомство').click()
    dialog.get_by_role('button',name='Пропустить').click()
    page.set_viewport_size({'width':360,'height':800})
    expect(toggle).to_be_hidden()
    page.get_by_role('button',name='Меню',exact=True).click()
    expect(page.locator('#navigation')).to_have_class('side open')
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    assert not errors,errors
    print('Welcome, guest entry, replay, all three desktop modes and 360 px drawer passed.')
