"""Browser coverage for public library routes, keyboard help, and mobile layouts."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

BASE = os.environ.get('DEEPER_TEST_URL', 'http://127.0.0.1:3064/')
IMAGES = os.environ.get('LIBRARY_SCREENSHOTS')

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    for width, theme in [(1440, 'dark'), (1440, 'light'), (390, 'dark'), (360, 'light')]:
        page = browser.new_page(viewport={'width': width, 'height': 900}, color_scheme=theme,
                                has_touch=width < 700, reduced_motion='reduce')
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.route('https://*.supabase.co/**', lambda route: route.abort())
        page.goto(BASE)
        expect(page.get_by_role('heading', name='глубже, чем слова')).to_be_visible()
        footer = page.locator('.atlas-footer')
        assert footer.get_by_role('link', name='Политика конфиденциальности').get_attribute('href') == './privacy.html'
        assert footer.get_by_role('link', name='GitHub').get_attribute('href').endswith('/Noxamie/deeper-than-words')
        for label in ('О проекте', 'Библиотека', 'Научная основа', 'Как пользоваться', 'О данных в приложении', 'Частые вопросы'):
            footer.get_by_role('link', name=label, exact=True).click()
            expect(page.locator('.library-hero h1')).to_be_visible()
        footer.get_by_role('link', name='Библиотека', exact=True).click()
        expect(page.locator('.library-entry')).to_have_count(10)
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        if IMAGES:
            Path(IMAGES).mkdir(parents=True, exist_ok=True)
            page.screenshot(path=Path(IMAGES)/f'library-{theme}-{width}.png')
        page.locator('#library-search').fill('когнитивная гибкость')
        page.locator('#library-results').get_by_role('link', name='Когнитивная гибкость').click()
        expect(page.locator('.library-hero h1')).to_have_text('Когнитивная гибкость')
        expect(page.get_by_text('Diamond · Executive Functions')).to_be_visible()
        if IMAGES and width == 1440 and theme == 'light':
            page.screenshot(path=Path(IMAGES)/'library-article.png')
        page.reload()
        expect(page.locator('.library-hero h1')).to_have_text('Когнитивная гибкость')
        page.locator('#library-search').fill('разблокировать копию')
        page.locator('#library-results').get_by_role('link', name='Разблокировать копию').click()
        expect(page.locator('#help-account-cloud-restore')).to_have_attribute('open', '')
        page.goto(BASE+'?library=reading')
        page.locator('#library-sample').select_option('varied')
        expect(page.locator('#library-chart')).to_contain_text('на крайних значениях')
        assert page.locator('meter[value="5"]').count() == 2
        button = page.get_by_role('button', name='Сделать паузу', exact=True)
        box = page.locator('#'+button.get_attribute('aria-describedby'))
        assert page.locator('.help-info').count() == 0
        assert button.evaluate("el => Number.parseInt(getComputedStyle(el).borderTopLeftRadius) >= 100")
        if width >= 700:
            button.hover()
            expect(box).to_be_visible()
            page.mouse.move(8, 8)
            expect(box).to_be_hidden()
            page.keyboard.press('Tab')
            button.focus()
        else:
            point = button.bounding_box()
            session = page.context.new_cdp_session(page)
            session.send('Input.dispatchTouchEvent', {'type':'touchStart','touchPoints':[
                {'x':point['x']+point['width']/2,'y':point['y']+point['height']/2}
            ]})
            expect(box).to_be_visible()
            session.send('Input.dispatchTouchEvent', {'type':'touchEnd','touchPoints':[]})
            expect(page.locator('dialog')).not_to_be_visible()
        expect(box).to_be_visible()
        rect = box.bounding_box()
        assert 0 <= rect['x'] and rect['x'] + rect['width'] <= width
        if IMAGES and (width, theme) == (390, 'dark'):
            page.screenshot(path=Path(IMAGES)/'library-help-mobile.png')
        page.keyboard.press('Escape')
        expect(box).to_be_hidden()
        page.get_by_role('button', name='Сделать паузу', exact=True).click()
        expect(page.get_by_role('dialog')).to_be_visible()
        assert not errors, errors
    print('Library, search, charts, deep links, footer, keyboard and touch help passed.')
