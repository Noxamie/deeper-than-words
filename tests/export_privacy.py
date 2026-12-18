from pathlib import Path
import os
import xml.etree.ElementTree as ET
from playwright.sync_api import sync_playwright, expect

base = os.environ.get('DEEPER_TEST_URL', 'http://127.0.0.1:3003/')
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    page = browser.new_page(viewport={'width': 390,'height': 850}, reduced_motion='reduce')
    page.goto(base)
    page.get_by_label('Найти исследование').fill('Отголоски')
    expect(page.locator('#catalog-count')).to_have_text('Найдено: 1')
    page.locator('#research-catalog [data-action="catalog-open:echo"]').click()
    page.get_by_role('button',name='Открыть дневник и исходный маршрут').click()
    page.get_by_role('button',name='Мои эмоциональные ассоциации',exact=True).click()
    for category, event in [('Безопасный раздел', '<script>unsafe()</script>'), ('Закрытый раздел', 'Скрытый текст')]:
        page.get_by_label('Своя категория').fill(category)
        page.get_by_label('Что произошло').fill(event)
        page.get_by_role('button',name='Добавить запись').click()
    page.locator('[data-action="menu"]').click()
    page.locator('#navigation [data-action="go:my-research"]').click()
    page.get_by_role('button',name='Графики и экспорт',exact=True).click()
    page.locator('#research-select select').select_option('all')
    page.get_by_role('button',name='Открыть отчёт').click()
    page.get_by_label('Поиск по результатам').fill('Закрытый')
    expect(page.locator('#search-result-count')).to_have_text('Разделов найдено: 1')
    page.get_by_label('Поиск по результатам').clear()
    page.locator('#research-export input[name=section]').first.check()
    page.get_by_role('button',name='Предпросмотр').click()
    dialog = page.locator('dialog')
    expect(dialog).to_contain_text('Безопасный раздел')
    expect(dialog).not_to_contain_text('Закрытый раздел')
    page.get_by_role('button',name='Закрыть',exact=True).click()
    with page.expect_download() as downloaded:
        page.get_by_role('button',name='График SVG').click()
    svg=Path(downloaded.value.path()).read_text()
    ET.fromstring(svg)
    assert 'Безопасный раздел' in svg and 'Закрытый раздел' not in svg
    page.get_by_label('Анонимный обзор').check()
    with page.expect_download() as downloaded:
        page.get_by_role('button',name='Текст',exact=True).click()
    text=Path(downloaded.value.path()).read_text()
    assert 'Раздел 1' in text and 'Записей: 1' in text
    assert all(value not in text for value in ('Безопасный раздел','Закрытый раздел','Скрытый текст','unsafe()'))
    page.locator('[data-action="menu"]').click()
    page.locator('#navigation nav [data-action="go:home"]').click()
    page.get_by_role('button',name='Начать в гостевом режиме',exact=True).click()
    page.get_by_label('Как к тебе обращаться?').fill('Отдельный профиль')
    page.get_by_role('button',name='Создать',exact=True).click()
    page.locator('[data-action="menu"]').click()
    page.locator('#navigation [data-action="go:my-research"]').click()
    page.get_by_role('button',name='Графики и экспорт',exact=True).click()
    page.locator('#research-select select').select_option('all')
    page.get_by_role('button',name='Открыть отчёт').click()
    expect(page.get_by_text('Нет доступных ответов для выбранного исследования.')).to_be_visible()
    print('Catalog and result search, export isolation, valid SVG, anonymization and profile separation passed.')
