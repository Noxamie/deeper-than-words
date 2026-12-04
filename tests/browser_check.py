from pathlib import Path
import os
from playwright.sync_api import sync_playwright, expect
base=os.environ.get('DEEPER_TEST_URL','http://127.0.0.1:3002/')
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':390,'height':844},reduced_motion='reduce')
    errors=[]
    page.on('pageerror', lambda e:errors.append(str(e)))
    page.goto(base)
    page.locator('[data-action="menu"]').click()
    page.locator('#navigation [data-action="go:echo"]').click()
    page.get_by_role('button',name='К вопросам').click()
    count=0
    while page.locator('#echo-answer').count():
        form=page.locator('#echo-answer')
        option=1 if count==0 else 0
        form.locator('input').nth(option).check()
        form.get_by_role('button',name='Дальше',exact=True).click()
        count+=1
        assert count<=55
    assert count==55
    expect(page.get_by_role('heading',name='Личный отчёт')).to_be_visible()
    page.get_by_role('button',name='Графики и экспорт').click()
    page.locator('#research-select select').select_option('echo')
    page.get_by_role('button',name='Открыть отчёт').click()
    expect(page.locator('.research-chart').first).to_be_visible()
    page.locator('#research-export input[type=checkbox]').first.check()
    for button in ['График PNG','Карточка PNG','Текст']:
        with page.expect_download() as downloaded:
            page.get_by_role('button',name=button,exact=True).click()
        content=Path(downloaded.value.path()).read_bytes()
        if 'PNG' in button: assert content.startswith(b'\x89PNG\r\n\x1a\n')
        else: assert 'Внешность и предметы' in content.decode() and 'Слова и интонации' not in content.decode()
    page.evaluate('window.print=()=>{}')
    page.get_by_role('button',name='Печать / сохранить PDF').click()
    expect(page.locator('#print-report')).to_contain_text('Внешность и предметы')
    expect(page.locator('#print-report')).not_to_contain_text('Слова и интонации')
    pdf=page.pdf()
    assert pdf.startswith(b'%PDF')
    page.goto(base)
    assert 'Вика' not in page.locator('body').inner_text()
    page.locator('button[data-action="profile:0:interview"]').click()
    page.get_by_label('Как к тебе обращаться?').fill('Новый профиль')
    page.get_by_role('button',name='Создать',exact=True).click()
    expect(page.locator('.intro')).to_contain_text('Новый профиль')
    page.locator('[data-action="menu"]').click()
    page.locator('#navigation [data-action="go:echo"]').click()
    page.get_by_role('button',name='Мои эмоциональные ассоциации').click()
    page.get_by_label('Своя категория').fill('Моя категория')
    page.get_by_label('Что произошло').fill('Синтетическая запись')
    page.get_by_role('button',name='Добавить запись').click()
    expect(page.get_by_text('Моя категория',exact=True)).to_be_visible()
    assert not errors,errors
    print('55 questions, notes, text selection, PDF, two PNG files, neutral profile creation tested on mobile.')
