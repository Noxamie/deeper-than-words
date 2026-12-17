"""Generate three demonstrative PDFs from two varied synthetic profiles."""
import os
from pathlib import Path
import subprocess
from playwright.sync_api import sync_playwright, expect
from local_cloud_client import device

root=Path(os.environ['DEMO_ARTIFACTS']).resolve()
root.mkdir(parents=True,exist_ok=True)

def button(page, title):
    return page.get_by_role('button',name=title,exact=True)
def nav(page, route):
    page.locator('#navigation [data-action="go:'+route+'"]').click()

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    a=device(browser,'Demo participant A')
    b=device(browser,'Demo participant B')
    a.get_by_label('Код друга').fill(b.locator('#cloud-name code').inner_text())
    button(a,'Отправить запрос').click()
    expect(a.locator('#status')).to_contain_text('Запрос отправлен')
    button(b,'Обновить список').click()
    button(b,'Принять').click()
    expect(button(b,'Удалить друга')).to_be_visible()
    button(a,'Обновить список').click()
    for participant,answers,friend,expected,suffix in [
        (a,[0,1,1],'Demo participant B','после общения — тишина','a'),
        (b,[2,2,0],'Demo participant A','подходит и для отдыха, и для знакомства','b')]:
        nav(participant,'catalog')
        assert participant.evaluate("profile?.accountOwner===online.member?.user_id && !!profile")
        participant.locator('#research-catalog [data-action="catalog-open:personality"]').click()
        participant.locator('[data-action="catalog-mode:short"]').click()
        expect(participant.locator('dialog')).to_be_visible()
        participant.keyboard.press('Escape')
        index=0
        while participant.locator('#catalog-question').count():
            form=participant.locator('#catalog-question')
            options=form.locator('input[name=option]')
            if options.count():
                options.nth(answers[index] if index<len(answers) else (0 if suffix=='a' else options.count()-1)).check()
                index+=1
            else:
                form.locator('textarea').fill('Нейтральное описание вымышленного эпизода.')
            button(form,'Дальше').click()
        expect(participant.get_by_role('heading',name='Личный отчёт')).to_be_visible()
        expect(participant.locator('main')).to_contain_text(expected)
        expect(participant.locator('.score-ring').first).to_be_visible()
        participant.locator('[data-action="catalog-export"]').click()
        selected=participant.locator('#research-export [name=section]').first
        selected.check()
        participant.evaluate('window.print=()=>{}')
        button(participant,'Печать / сохранить PDF').click()
        expect(participant.locator('#print-report')).to_contain_text(expected)
        participant.pdf(path=root/('participant-'+suffix+'.pdf'),print_background=True)
        nav(participant,'portrait')
        expect(participant.locator('main')).to_contain_text(expected)
        nav(participant,'catalog')
        participant.locator('#research-catalog [data-action="catalog-open:personality"]').click()
        participant.locator('[data-action="catalog-export"]').click()
        selected.check()
        participant.get_by_label('Получатель').select_option(label=friend)
        button(participant,'Поделиться выбранным с другом').click()
        expect(participant.locator('dialog')).to_contain_text(expected)
        button(participant.locator('dialog'),'Отправить').click()
        expect(participant.locator('#status')).to_contain_text('Выбранные разделы отправлены')
    nav(a,'account')
    button(a,'Обновить список').click()
    pairs=a.get_by_role('heading',name='Совместные обзоры').locator('..')
    pairs.locator('summary').first.click()
    expect(pairs.locator('table.heatmap tbody tr')).to_have_count(2)
    expect(pairs).to_contain_text('Разные формулировки ответа · 2')
    button(pairs,'Сохранить совместный PDF').click()
    expect(a.locator('#print-report')).to_contain_text('Побыть одному или одной')
    expect(a.locator('#print-report')).to_contain_text('Выбрать активную встречу с компанией')
    expect(a.locator('#print-report')).not_to_contain_text('Нейтральное описание вымышленного эпизода')
    a.pdf(path=root/'shared-report.pdf',print_background=True)
    identity=a.evaluate('online.member.user_id')
    a.get_by_text('Копии и история сохранения',exact=True).click()
    button(a,'Отправить копию').click()
    dialog=a.locator('dialog')
    dialog.locator('[name=password]').fill(__import__('secrets').token_urlsafe(24))
    dialog.get_by_role('checkbox').check()
    button(dialog,'Подтвердить').click()
    expect(dialog).not_to_be_visible()
    stale=a.evaluate("cloudRequest('/rest/v1/research_snapshots?select=version,data').then(rows=>rows[0])")
    nav(a,'my-data')
    a.locator('#study-reset select').select_option('personality')
    a.locator('#study-reset button').click()
    dialog.get_by_role('checkbox').check()
    dialog.locator('[name=confirmation]').fill('УДАЛИТЬ')
    button(dialog,'Удалить').click()
    expect(dialog).not_to_be_visible()
    assert a.evaluate("catalogSections(catalogById.personality).length") == 0
    assert a.evaluate("cloudRequest('/rest/v1/research_snapshots?select=version')")==[]
    assert a.evaluate("cloudRequest('/rest/v1/research_snapshot_history?select=version')")==[]
    assert a.evaluate('''stale=>cloudRpc('save_snapshot',{p_version:stale.version,p_data:stale.data})
        .then(()=>false,error=>error.message.includes('На другом устройстве'))''',stale)
    assert a.evaluate("cloudRequest('/rest/v1/research_snapshots?select=version')")==[]
    assert a.evaluate("cloudRequest('/rest/v1/member_profiles?select=user_id').then(rows=>rows[0].user_id)")==identity
    assert a.evaluate("cloudRpc('list_friends').then(rows=>rows.filter(r=>r.accepted).length)")==1
    assert b.evaluate("cloudRpc('list_friends').then(rows=>rows.filter(r=>r.accepted).length)")==1

for name in ('participant-a.pdf','participant-b.pdf','shared-report.pdf'):
    pdf=root/name
    text=subprocess.run(['pdftotext',str(pdf),'-'],check=True,capture_output=True,text=True).stdout
    assert 'Содержание' in text and 'Источники и ограничения' in text
    assert 'Нейтральное описание вымышленного эпизода' not in text
print('Contrasting portraits, select sharing, paired chart, three PDFs and study reset preserving account/friends passed.')
