import os
from playwright.sync_api import expect, sync_playwright

base=os.environ.get('DEEPER_TEST_URL','http://127.0.0.1:3125/')
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    for width in (390,1440):
        page=browser.new_page(viewport={'width':width,'height':850},reduced_motion='reduce')
        page.route('https://*.supabase.co/**',lambda route:route.abort())
        errors=[]
        page.on('pageerror',lambda error:errors.append(str(error)))
        page.goto(base)
        expect(page.locator('#research-catalog > button')).to_have_count(20)
        page.get_by_role('button',name='Экскурсия по сайту').click()
        tour=page.locator('.signature-tour')
        page.keyboard.press('Tab')
        expect(tour.get_by_role('button',name='Далее')).to_be_focused()
        page.keyboard.press('Shift+Tab')
        expect(tour.get_by_role('button',name='Пропустить')).to_be_focused()

        for step in range(1,11):
            expect(tour.get_by_text(f'Шаг {step} из 10',exact=True)).to_be_visible()
            tour.get_by_role('button',name='Далее' if step<10 else 'Завершить').click()
        expect(tour).to_have_count(0)
        page.get_by_role('button',name='Обратная связь и сотрудничество').first.click()
        expect(page.locator('#dialog a[href="mailto:insensatee@mail.ru"]')).to_be_visible()
        expect(page.locator('#dialog a[href*="subject="]')).to_have_count(6)
        page.keyboard.press('Escape')
        page.get_by_role('button',name='Оформление',exact=True).click()
        picker=page.locator('#theme-dialog')
        expect(picker.locator('.theme-card')).to_have_count(21)
        picker.locator('button[value=malachite]').click()
        picker.locator('[data-favorite]').click()
        picker.locator('[data-world-filter]').select_option('favorites')
        expect(picker.locator('.theme-card:visible')).to_have_count(1)
        picker.locator('[data-apply]').click()
        expect(page.locator('html')).to_have_attribute('data-skin','malachite')
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        assert not errors,errors
    print('Tour, contact, 20 studies and filterable theme favourites are available on desktop and mobile.')
