"""Integration with local GoTrue/PostgREST, using a synthetic configured origin."""
import os
import secrets
from pathlib import Path
import time
import urllib.error
import urllib.request
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright, expect

BASE = os.environ.get('DEEPER_TEST_URL','http://127.0.0.1:3003/')
CLOUD = 'https://deepertest.supabase.co'
PASSWORD = secrets.token_urlsafe(24)
ENCRYPTION = secrets.token_urlsafe(24)
nonce = str(time.time_ns())
artifact_root=Path(os.environ["DEMO_ARTIFACTS"]) if "DEMO_ARTIFACTS" in os.environ else None

def forward(route):
    request = route.request
    url = urlsplit(request.url)
    cors = {
        'Access-Control-Allow-Origin': BASE.rstrip('/'),
        'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
        'Access-Control-Allow-Headers': 'apikey, authorization, content-type',
    }
    if request.method == 'OPTIONS':
        route.fulfill(status=204, headers=cors)
        return
    port = 5541 if url.path.startswith('/auth/v1/') else 5542
    path = url.path.split('/v1', 1)[1]
    local_url = f'http://127.0.0.1:{port}{path}' + (f'?{url.query}' if url.query else '')
    headers = {key: value for key, value in request.headers.items() if key.lower() in ('authorization', 'content-type')}
    try:
        reply = urllib.request.urlopen(urllib.request.Request(
            local_url, method=request.method, data=request.post_data_buffer, headers=headers), timeout=5)
    except urllib.error.HTTPError as error:
        reply = error
    with reply:
        route.fulfill(status=reply.code, body=reply.read(), headers={**cors, 'Content-Type': 'application/json'})

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    def device(who, register=True, mobile=False):
        context = browser.new_context(reduced_motion='reduce',**(pw.devices['iPhone 13'] if mobile else {}))
        context.route('**/cloud-config.json',lambda route:route.fulfill(json={
            'url': CLOUD, 'key': 'sb_publishable_synthetic_local_test', 'researchEnabled': True}))
        context.route(CLOUD+'/**',forward)
        page = context.new_page()
        page.goto(BASE)
        if mobile: page.locator('[data-action=menu]').click()
        page.locator('#navigation [data-action="go:account"]').click()
        def credentials():
            page.get_by_label('Email',exact=True).fill(who.lower().replace(' ','-')+nonce+'@example.com')
            page.get_by_label('Пароль',exact=True).fill(PASSWORD)
        if register:
            credentials()
            page.get_by_role('button',name='Создать аккаунт',exact=True).click()
            expect(page.locator('#status')).to_contain_text('Проверь почту')
        credentials()
        page.get_by_role('button',name='Войти',exact=True).click()
        if register:
            page.get_by_label('Имя, которое увидят друзья').fill(who)
            page.get_by_role('button',name='Сохранить имя').click()
        expect(page.locator('#cloud-name code')).to_be_visible()
        return page
    a=device('Synthetic A')
    b=device('Synthetic B')
    c=device('Synthetic C')
    d=device('Synthetic D')
    a_mobile=device('Synthetic A',register=False,mobile=True)
    b_mobile=device('Synthetic B',register=False,mobile=True)
    def screen(page, label, scope=None):
        (scope or page).get_by_role('button',name=label,exact=True).click()
    def nav(page, route, mobile=False):
        if mobile:page.locator('[data-action=menu]').click()
        page.locator('#navigation [data-action="go:'+route+'"]').click()
    for own,other in [(a,a_mobile),(b,b_mobile)]:
        assert own.locator('#cloud-name code').inner_text()==other.locator('#cloud-name code').inner_text()
    assert a.locator('#cloud-name code').inner_text()!=b.locator('#cloud-name code').inner_text()

    def connect(sender, other):
        sender.get_by_label('Код друга').fill(other.locator('#cloud-name code').inner_text())
        screen(sender,'Отправить запрос')
        expect(sender.locator('#status')).to_contain_text('Запрос отправлен')
        screen(other,'Обновить список')
        screen(other,'Принять')
        expect(other.get_by_role('button',name='Удалить друга').first).to_be_visible()
    connect(a,b)
    connect(b,c)

    def journal(page, label, answer):
        nav(page,'my-data')
        page.locator('[data-action="profile:0:my-data"]').click()
        page.get_by_label('Как к тебе обращаться?').fill('Локальный демо-профиль')
        screen(page,'Создать',page.locator('dialog'))
        nav(page,'echo')
        screen(page,'Мои эмоциональные ассоциации')
        for category,event in [(label,answer),('Личное, не для передачи','Скрытый синтетический ответ')]:
            page.get_by_label('Своя категория').fill(category)
            page.get_by_label('Что произошло').fill(event)
            screen(page,'Добавить запись')
        nav(page,'account')
        screen(page,'Обновить список')
    journal(a,'Сценарий A','Ответ A для демонстрации')
    journal(b,'Сценарий B','Ответ B для демонстрации')

    def send(page, friend, mode):
        nav(page,'insights')
        page.locator('#research-select select').select_option('journal')
        screen(page,'Открыть отчёт')
        page.locator('#research-export [name=section]').first.check()
        page.get_by_label('Получатель').select_option(label=friend)
        page.locator('[name=share-mode]').select_option(mode)
        screen(page,'Поделиться выбранным с другом')
        expect(page.locator('dialog')).not_to_contain_text('Скрытый синтетический ответ')
        if artifact_root and mode=='chart':
            page.locator('dialog').screenshot(path=artifact_root/'11-share-preview.png')
        screen(page,'Отправить',page.locator('dialog'))
        expect(page.locator('#status')).to_contain_text('Выбранные разделы отправлены')
    send(a,'Synthetic B','answers')
    send(b,'Synthetic A','answers')
    send(b,'Synthetic C','chart')
    nav(a,'account')
    screen(a,'Обновить список')
    expect(a.get_by_role('heading',name='Совместные обзоры')).to_be_visible()
    if artifact_root:
        paired=a.get_by_role('heading',name='Совместные обзоры').locator('..')
        paired.locator('summary').first.click()
        paired.screenshot(path=artifact_root/'10-together.png')
        a.evaluate('window.print=()=>{}')
        screen(a,'Сохранить совместный PDF',paired)
        expect(a.locator('#print-report')).to_contain_text('Ответ A для демонстрации')
        expect(a.locator('#print-report')).to_contain_text('Ответ B для демонстрации')
        expect(a.locator('#print-report')).not_to_contain_text('Скрытый синтетический ответ')
        a.pdf(path=artifact_root/'together.pdf',print_background=True)
        a.evaluate("document.getElementById('print-report')?.remove()")
    assert a.evaluate("pairedAnswers(online.friends[0].friend_id).length") == 1
    assert a.evaluate("pairedAnswers(online.friends[0].friend_id).every(row=>!row.join(' ').includes('Скрытый'))")
    nav(c,'account')
    screen(c,'Обновить список')
    reports=c.evaluate("online.reports.map(r=>({data:r.data, id:r.id}))")
    assert len(reports)==1 and reports[0]['data'][0]['kind']=='chart'
    assert all('Ответ B' not in row for row in reports[0]['data'][0]['rows'])
    report_id=a.evaluate("online.reports.find(r=>r.owner_id===online.member.user_id).id")
    for excluded in [c,d]:
        assert excluded.evaluate("(id)=>cloudRequest('/rest/v1/research_shares?select=id&id=eq.'+id)",report_id)==[]
    nav(b,'friends-visibility')
    expect(b.get_by_text('Synthetic C · Мои эмоциональные ассоциации',exact=True)).to_be_visible()
    nav(a,'friends-visibility')
    a.locator('details.panel').filter(has_text='Synthetic B').locator('summary').first.click()
    screen(a,'Отозвать доступ')
    screen(a,'Подтвердить',a.locator('dialog'))
    expect(a.locator('dialog')).not_to_be_visible()
    assert b.evaluate("(id)=>cloudRequest('/rest/v1/research_shares?select=id&id=eq.'+id)",report_id)==[]
    assert c.evaluate("cloudRequest('/rest/v1/research_shares?select=id')")==[{'id':reports[0]['id']}]

    # Device separation and reset on an isolated local account.
    nav(a,'account')
    screen(a,'Отправить копию')
    modal=a.locator('dialog')
    modal.locator('[name=password]').fill(ENCRYPTION)
    modal.get_by_role('checkbox').check()
    screen(a,'Подтвердить',modal)
    expect(modal).not_to_be_visible()
    nav(a_mobile,'account',True)
    screen(a_mobile,'Открыть копию')
    mobile_modal=a_mobile.locator('dialog')
    mobile_modal.locator('[name=password]').fill(ENCRYPTION)
    mobile_modal.get_by_role('checkbox').check()
    screen(a_mobile,'Подтвердить',mobile_modal)
    expect(mobile_modal).not_to_be_visible()
    assert a_mobile.evaluate("echo.journal.some(item=>item.category==='Сценарий A')")
    nav(a,'my-data')
    screen(a,'Удалить дневник')
    modal.get_by_role('checkbox').check()
    modal.locator('[name=confirmation]').fill('УДАЛИТЬ')
    screen(a,'Удалить',modal)
    expect(modal).not_to_be_visible()
    assert a_mobile.evaluate("cloudRequest('/rest/v1/research_snapshots?select=version')")==[]
    assert a_mobile.evaluate("cloudRequest('/rest/v1/research_snapshot_history?select=version')")==[]

    # Deletion is executed only against the newly created disposable D account.
    nav(d,'account')
    d.get_by_text('Безопасность аккаунта',exact=True).click()
    screen(d,'Удалить аккаунт')
    delete_modal=d.locator('dialog')
    delete_modal.locator('[name=password]').fill(PASSWORD)
    delete_modal.locator('[name=confirmation]').fill('УДАЛИТЬ АККАУНТ')
    delete_modal.get_by_role('checkbox').check()
    screen(d,'Удалить аккаунт',delete_modal)
    expect(d.locator('#status')).to_contain_text('Аккаунт удалён.')
    print('Local isolated Auth/PostgREST: A/B desktop and mobile, C/D denials, exact projections, paired graph, separate revocation, snapshot reset, and account erasure passed.')
