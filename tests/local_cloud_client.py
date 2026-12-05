"""Integration with local GoTrue/PostgREST, using a synthetic configured origin."""
import hashlib
import os
import secrets
import time
import urllib.error
import urllib.request
from urllib.parse import urlsplit
from playwright.sync_api import expect

BASE = os.environ.get('DEEPER_TEST_URL','http://127.0.0.1:3003/')
CLOUD = 'https://deepertest.supabase.co'
PASSWORD = secrets.token_urlsafe(24)
ENCRYPTION = secrets.token_urlsafe(24)
nonce = str(time.time_ns())
local_transport = urllib.request.build_opener(urllib.request.ProxyHandler({}))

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
    port = int(os.environ.get('DEEPER_TEST_AUTH_PORT','5541') if url.path.startswith('/auth/v1/') else os.environ.get('DEEPER_TEST_REST_PORT','5542'))
    path = url.path.split('/v1', 1)[1]
    local_url = f'http://127.0.0.1:{port}{path}' + (f'?{url.query}' if url.query else '')
    headers = {key: value for key, value in request.headers.items() if key.lower() in ('authorization', 'content-type')}
    try:
        reply = local_transport.open(urllib.request.Request(
            local_url, method=request.method, data=request.post_data_buffer, headers=headers), timeout=20)
    except urllib.error.HTTPError as error:
        reply = error
    except (TimeoutError, urllib.error.URLError):
        route.fulfill(status=503, headers=cors, json={'message': 'Isolated test backend unavailable'})
        return
    with reply:
        cache=reply.headers.get('Cache-Control')
        if cache:cors['Cache-Control']=cache
        route.fulfill(status=reply.code, body=reply.read(), headers={**cors, 'Content-Type': 'application/json'})

def device(browser, who, register=True, mobile=None, pending_mfa=False, stay_home=False):
    context = browser.new_context(reduced_motion='reduce', **(mobile or {}))
    context.route('**/cloud-config.json',lambda route:route.fulfill(json={
        'url': CLOUD, 'key': 'sb_publishable_synthetic_local_test', 'researchEnabled': True}))
    context.route(CLOUD+'/**',forward)
    page = context.new_page()
    page.goto(BASE)
    if mobile: page.locator('[data-action=menu]').click()
    page.locator('#navigation [data-action="go:account"]').click()
    def credentials():
        local_name=who.lower().replace(' ','-')
        if not local_name.isascii():local_name='synthetic-'+hashlib.sha256(who.encode()).hexdigest()[:16]
        page.get_by_label('Email',exact=True).fill(local_name+nonce+'@example.com')
        page.get_by_label('Пароль',exact=True).fill(PASSWORD)
    if register:
        credentials()
        page.get_by_role('button',name='Создать аккаунт',exact=True).click()
        expect(page.locator('#status')).to_contain_text('Проверь почту')
    credentials()
    page.get_by_role('button',name='Войти',exact=True).click()
    if pending_mfa:
        expect(page.locator('#cloud-mfa-login')).to_be_visible()
    else:
        expect(page.get_by_role('heading',name='глубже, чем слова')).to_be_visible()
        if register or not stay_home:
            if mobile: page.locator('[data-action=menu]').click()
            page.locator('#navigation [data-action="go:account"]').click()
            if register:
                page.get_by_label('Имя, которое увидят друзья').fill(who)
                page.get_by_role('button',name='Сохранить имя').click()
                expect(page.get_by_role('heading',name=who,exact=True)).to_be_visible()
            expect(page.locator('#cloud-name code')).to_be_visible()
        if register and stay_home:
            if mobile: page.locator('[data-action=menu]').click()
            page.locator('#navigation nav [data-action="go:home"]').click()
    return page
