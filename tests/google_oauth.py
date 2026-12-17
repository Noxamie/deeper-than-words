"""Exercise the browser's OAuth plumbing using a synthetic Supabase provider."""
import base64
import hashlib
import json
import time
import os
from urllib.parse import parse_qs, urlsplit

from playwright.sync_api import expect, sync_playwright

BASE = os.environ.get('DEEPER_TEST_URL', 'http://127.0.0.1:3076/')
CLOUD = 'https://oauthfixture.supabase.co'
USER = '00000000-0000-0000-0000-000000000001'
KEY = 'atlas-google-pkce'
GOOGLE_USER = {'id': USER, 'factors': [], 'app_metadata': {'provider': 'google'},
               'user_metadata': {'full_name': 'Имя из Google', 'picture': 'https://lh3.googleusercontent.com/synthetic'}}

def jwt_part(value):
    return base64.urlsafe_b64encode(json.dumps(value).encode()).decode().rstrip('=')

FIXTURE_JWT = '.'.join([
    jwt_part({'alg': 'HS256', 'typ': 'JWT'}), jwt_part({'sub': USER, 'exp': int(time.time()) + 3600}),
    base64.urlsafe_b64encode(bytes(32)).decode().rstrip('=')
])

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    target = {}
    exchanges = []
    page = browser.new_page(reduced_motion='reduce')
    page.route('**/cloud-config.json', lambda r: r.fulfill(json={
        'url': CLOUD, 'key': 'sb_publishable_synthetic_oauth_fixture', 'restrictedResearch': True, 'emailRegistration': False
    }))

    def provider(route):
        path = urlsplit(route.request.url).path
        if path.endswith('/authorize'):
            target.update(parse_qs(urlsplit(route.request.url).query))
            route.fulfill(status=200, body='Synthetic provider')
            return
        if path.endswith('/token'):
            exchanges.append(route.request.post_data_json)
            route.fulfill(json={'access_token': FIXTURE_JWT, 'refresh_token': 'synthetic-refresh-fixture', 'user': GOOGLE_USER})
            return
        if path.endswith('/user'):
            route.fulfill(json=GOOGLE_USER)
            return
        if path.endswith('/member_profiles'):
            route.fulfill(json=[{'user_id': USER, 'display_name': 'Учебный профиль', 'friend_code': 'fictionalcode'}])
            return
        if path.endswith(('/research_available','/research_pilot_ready')):
            route.fulfill(json=False)
            return
        route.fulfill(json=[])

    page.route(CLOUD+'/**', provider)
    page.goto(BASE)
    page.locator('#navigation [data-action="go:account"]').click()
    start = page.get_by_role('button', name='Продолжить через Google')
    expect(start).to_be_visible()
    expect(page.locator('#cloud-auth input[type=email]')).to_be_visible()
    expect(page.locator('#cloud-auth button[value=signup]')).to_have_count(0)
    start.click()
    page.wait_for_url(CLOUD+'/**')
    assert target['provider']==['google'] and target['code_challenge_method']==['s256']
    assert target['redirect_to']==['https://noxamie.github.io/deeper-than-words/']
    assert 'scopes' not in target
    page.goto(BASE+'?code=synthetic-return-code')
    expect(page.locator('.atlas-hero')).to_contain_text('Учебный профиль')
    assert page.evaluate('Boolean(accountSessionKey && localStorage.getItem(accountSessionKey))')
    page.reload()
    expect(page.locator('.atlas-hero')).to_contain_text('Учебный профиль')
    assert page.evaluate('online.session?.atlasGoogle === true')
    verifier=exchanges[0]['code_verifier']
    challenge=base64.urlsafe_b64encode(hashlib.sha256(verifier.encode()).digest()).decode().rstrip('=')
    assert challenge==target['code_challenge'][0]
    assert page.url==BASE and page.evaluate(f'sessionStorage.getItem("{KEY}")') is None
    page.evaluate(f'sessionStorage.setItem("{KEY}", JSON.stringify({{started:Date.now()}}))')
    page.goto(BASE+'?error=access_denied&error_description=private-placeholder')
    expect(page.locator('#status')).to_contain_text('вход через Google отменён', ignore_case=True)
    assert page.url==BASE
    page.goto(BASE+'?code=untracked-return')
    expect(page.locator('#status')).to_contain_text('Срок входа истёк')
    page.locator('#navigation [data-action="go:account"]').click()
    expect(page.locator('#cloud-name code')).to_be_visible()
    page.get_by_role('button', name='Вставить имя из Google').click()
    expect(page.get_by_label('Имя, которое увидят друзья')).to_have_value('Имя из Google')
    assert page.locator('.atlas-profile-image').count()==0
    page.route('https://lh3.googleusercontent.com/**', lambda route: route.fulfill(status=204))
    page.get_by_text('Аватар на этом устройстве', exact=True).click()
    page.get_by_role('button', name='Использовать аватар Google').click()
    expect(page.locator('.atlas-profile-image')).to_have_attribute('src','https://lh3.googleusercontent.com/synthetic')
    page.get_by_text('Аватар на этом устройстве', exact=True).click()
    page.get_by_role('button', name='Вернуться к инициалу').click()
    expect(page.locator('.atlas-profile-image')).to_have_count(0)
    assert len(exchanges)==1
    print('Google OAuth initiation, PKCE exchange, same-tab callback, persisted session, cancellation and discarded untracked code passed.')
