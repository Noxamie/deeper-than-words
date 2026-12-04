"""Generate shareable artifacts with fixed, entirely fictional inputs."""
import os
import random
from pathlib import Path
import subprocess
from playwright.sync_api import sync_playwright, expect
root=Path(os.environ['DEMO_ARTIFACTS']).resolve()
root.mkdir(parents=True,exist_ok=True)
base=os.environ.get('DEEPER_TEST_URL','http://127.0.0.1:3003/')
rng=random.Random(1621)

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':1360,'height':920},reduced_motion='reduce')
    page.goto(base)
    page.screenshot(path=root/'01-home.png')
    def nav(route): page.locator('#navigation [data-action="go:'+route+'"]').click()
    def action(value): return page.locator('#main [data-action="'+value+'"]').first
    def screenshot(name): page.locator('#main').screenshot(path=root/name)
    def complete(study):
        nav('catalog')
        action('catalog-open:'+study).click()
        action('catalog-mode:short').click()
        if action('catalog-context:close').count(): action('catalog-context:close').click()
        while page.locator('#catalog-question').count():
            form=page.locator('#catalog-question')
            options=form.locator('input[name=option]')
            if options.count():
                index=rng.randrange(min(3,options.count()))
                options.nth(index).check()
            else:form.locator('textarea').fill('Синтетический пример: выбираю короткую паузу, затем уточняю условия.')
            form.get_by_role('button',name='Дальше',exact=True).click()
        expect(page.get_by_role('heading',name='Личный отчёт')).to_be_visible()

    nav('catalog')
    screenshot('02-catalog.png')
    action('catalog-open:personality').click()
    action('profile:0:catalog').click()
    page.get_by_label('Как к тебе обращаться?').fill('Синтетический профиль')
    page.locator('dialog').get_by_role('button',name='Создать',exact=True).click()
    complete('personality')
    screenshot('03-personality.png')
    action('catalog-export').click()
    selections=page.locator('#research-export [name=section]')
    selections.first.check()
    def downloaded(label,name):
        with page.expect_download() as result: page.get_by_role('button',name=label,exact=True).click()
        result.value.save_as(root/name)
    downloaded('График PNG','chart.png')
    downloaded('График SVG','chart.svg')
    downloaded('Карточка PNG','card-square.png')
    page.locator('[name=card-shape]').select_option('portrait')
    downloaded('Карточка PNG','card-vertical.png')
    downloaded('Текст','selected-report.txt')
    page.evaluate('window.print=()=>{}')
    pdf=page.get_by_role('button',name='Печать / сохранить PDF',exact=True)
    pdf.click()
    page.pdf(path=root/'short-individual.pdf',print_background=True)
    for check in selections.all():check.check()
    pdf.click()
    page.pdf(path=root/'individual.pdf',print_background=True)
    page.evaluate("document.getElementById('print-report')?.remove()")
    complete('echo')
    screenshot('04-echo.png')
    complete('jealousy')
    screenshot('05-jealousy.png')
    nav('portrait')
    screenshot('06-portrait.png')
    action('portrait-pdf').click()
    page.pdf(path=root/'portrait.pdf',print_background=True)
    page.evaluate("document.getElementById('print-report')?.remove()")
    nav('my-research')
    screenshot('07-completed.png')
    nav('my-data')
    screenshot('08-data.png')
    page.locator('[data-action=theme]').click()
    snapshot=browser.new_page(**pw.devices['iPhone 13'])
    snapshot.goto(base)
    snapshot.locator('[data-action=theme]').click()
    snapshot.screenshot(path=root/'09-mobile-light.png')
    for file in root.glob('*.pdf'):
        text=subprocess.run(['pdftotext',str(file),'-'],check=True,capture_output=True,text=True).stdout
        assert 'Содержание' in text and 'Источники и ограничения' in text and 'глубже' in text
    print('Synthetic screenshots and real local PDF, SVG, PNG and text files verified.')
