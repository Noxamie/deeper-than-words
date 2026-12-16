"""Exercise the browser's OAuth plumbing using a synthetic Supabase provider."""
import base64
import hashlib
import os
from urllib.parse import parse_qs, urlsplit

from playwright.sync_api import expect, sync_playwright

BASE = os.environ.get('DEEPER_TEST_URL', 'http://127.0.0.1:3076/')
CLOUD = 'https://oauthfixture.supabase.co'
USER = '00000000-0000-0000-0000-000000000001'
KEY = 'atlas-google-pkce'

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    target = {}
    exchanges = []
    page = browser.new_page(reduced_motion='reduce')
    page.route('**/cloud-config.json', lambda r: r.fulfill(json={
        'url': CLOUD, 'key': 'sb_publishable_synthetic_oauth_fixture', 'restrictedResearch': True
    }))

    def provider(route):
        path = urlsplit(route.request.url).path
        if path.endswith('/authorize'):
            target.update(parse_qs(urlsplit(route.request.url).query))
            route.fulfill(status=200, body='Synthetic provider')
            return
        if path.endswith('/token'):
            exchanges.append(route.request.post_data_json)
            route.fulfill(json={'access_token': 'fixture-not-a-token', 'user': {'id': USER}})
            return
        if path.endswith('/user'):
            route.fulfill(json={'id': USER, 'factors': []})
            return
        if path.endswith('/member_profiles'):
            route.fulfill(json=[{'user_id': USER, 'display_name': 'Учебный профиль', 'friend_code': 'fictionalcode'}])
            return
        if path.endswith('/research_pilot_ready'):
            route.fulfill(json=False)
            return
        route.fulfill(json=[])

    page.route(CLOUD+'/**', provider)
    page.goto(BASE)
    page.locator('#navigation [data-action="go:account"]').click()
    start = page.get_by_role('button', name='Продолжить через Google')
    expect(start).to_be_visible()
    expect(page.locator('#cloud-auth input[type=email]')).to_be_visible()
    start.click()
    page.wait_for_url(CLOUD+'/**')
    assert target['provider']==['google'] and target['code_challenge_method']==['s256']
    assert target['redirect_to']==['https://noxamie.github.io/deeper-than-words/']
    assert 'scopes' not in target
    page.goto(BASE+'?code=synthetic-return-code')
    expect(page.locator('.atlas-hero')).to_contain_text('Учебный профиль')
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
    assert len(exchanges)==1
    print('Google OAuth initiation, PKCE exchange, same-tab callback, cancellation and discarded untracked code passed.')
