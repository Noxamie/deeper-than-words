"""Integration with local GoTrue/PostgREST, using a synthetic configured origin."""
import json
import time
import urllib.error
import urllib.request
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright, expect

BASE = 'http://127.0.0.1:3002/'
CLOUD = 'https://deepertest.supabase.co'
PASSWORD = 'Synthetic test login password'
ENCRYPTION = 'Synthetic encryption password'
nonce = str(time.time_ns())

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
    def device(who, register=True):
        context = browser.new_context(reduced_motion='reduce')
        context.route('**/cloud-config.json',lambda route:route.fulfill(json={
            'url': CLOUD, 'key': 'sb_publishable_synthetic_local_test', 'researchEnabled': True}))
        context.route(CLOUD+'/**',forward)
        page = context.new_page()
        page.goto(BASE)
        page.get_by_role('button',name='Аккаунт и друзья',exact=True).click()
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
    a = device('Synthetic A')
    b = device('Synthetic B')
    c = device('Synthetic C')
    for friend in (b,c):
        a.get_by_label('Код друга').fill(friend.locator('#cloud-name code').inner_text())
        a.get_by_role('button',name='Отправить запрос').click()
        expect(a.locator('#status')).to_contain_text('Запрос отправлен')
        friend.get_by_role('button',name='Обновить список').click()
        friend.get_by_role('button',name='Принять',exact=True).click()
        expect(friend.get_by_role('button',name='Удалить друга')).to_be_visible()
    a.get_by_role('button',name='Обновить список').click()
    expect(a.get_by_role('button',name='Удалить друга')).to_have_count(2)
    a.get_by_role('button',name='Отголоски прошлого',exact=True).click()
    a.get_by_role('button',name='Мои эмоциональные ассоциации').click()
    for title in ('Выбранная тестовая запись','Личная тестовая запись'):
        a.get_by_label('Своя категория').fill(title)
        a.get_by_label('Что произошло').fill('Наблюдение с вымышленными данными')
        a.get_by_role('button',name='Добавить запись').click()
    def screen(page, label):
        page.get_by_role('button',name=label,exact=True).click()
    def snapshot(page,label):
        screen(page,label)
        popup=page.locator('dialog')
        popup.locator('input[name=password]').fill(ENCRYPTION)
        popup.get_by_role('checkbox').check()
        popup.get_by_role('button',name='Подтвердить').click()
        expect(popup).not_to_be_visible()
    screen(a,'Аккаунт и друзья')
    snapshot(a,'Отправить копию')
    a2=device('Synthetic A',register=False)
    snapshot(a2,'Открыть копию')
    screen(a2,'Отголоски прошлого')
    screen(a2,'Мои эмоциональные ассоциации')
    expect(a2.get_by_text('Личная тестовая запись',exact=True)).to_be_visible()

    screen(a,'Графики и отчёты')
    a.locator('#research-select select').select_option('journal')
    screen(a,'Открыть отчёт')
    a.locator('#research-export input[type=checkbox]').first.check()
    a.get_by_label('Получатель').select_option(label='Synthetic B')
    screen(a,'Поделиться выбранным с другом')
    a.locator('dialog').get_by_role('button',name='Отправить',exact=True).click()
    expect(a.locator('#status')).to_contain_text('Выбранные разделы отправлены')
    screen(b,'Обновить список')
    received=b.locator('details').filter(has_text='получено').first
    expect(received).to_contain_text('Выбранная тестовая запись')
    expect(received).not_to_contain_text('Личная тестовая запись')
    screen(c,'Обновить список')
    expect(c.get_by_text('Пока нет отправленных или полученных отчётов.')).to_be_visible()
    screen(a,'Аккаунт и друзья')
    screen(a,'Обновить список')
    a.locator('details').filter(has_text='отправлено').locator('summary').first.click()
    screen(a,'Отозвать доступ')
    a.locator('dialog').get_by_role('button',name='Подтвердить').click()
    screen(b,'Обновить список')
    expect(b.get_by_text('Пока нет отправленных или полученных отчётов.')).to_be_visible()
    print('Local GoTrue + PostgREST: registration, login, two friends, encrypted transfer to a second independent browser profile, selective sharing and revocation passed.')
