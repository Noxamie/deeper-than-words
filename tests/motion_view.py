"""Check actual browser animation, disabled motion, and the catalogue filters."""
import os

from playwright.sync_api import expect, sync_playwright

BASE = os.environ.get('DEEPER_TEST_URL', 'http://127.0.0.1:3076/')

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    for reduced in ('no-preference', 'reduce'):
        page = browser.new_page(reduced_motion=reduced, viewport={'width': 1440, 'height': 850})
        page.route('https://*.supabase.co/**', lambda route: route.abort())
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.goto(BASE)
        atlas = page.locator('.atlas-art')
        expect(atlas).to_have_attribute('data-in-view', '')
        scene = atlas.locator('.motion-orbits g')
        if reduced == 'no-preference':
            initial = scene.evaluate('el=>getComputedStyle(el).transform')
            page.wait_for_function("previous=>getComputedStyle(document.querySelector('.motion-orbits g')).transform!==previous", arg=initial)
            atlas.hover(position={'x':90,'y':70})
            assert atlas.evaluate("el=>el.style.getPropertyValue('--orbit-x')")
        else:
            assert scene.evaluate("el=>el.getAnimations().length")==0
        page.locator('#navigation [data-action="go:catalog"]').click()
        page.get_by_role('button', name='18+', exact=True).click()
        expect(page.locator('#research-catalog > button:visible')).to_have_count(2)
        page.get_by_role('button', name='Завершённые', exact=True).click()
        expect(page.locator('#research-catalog > button:visible')).to_have_count(0)
        page.get_by_role('button', name='Все', exact=True).click()
        page.locator('#search-catalog').fill('детство')
        expect(page.locator('#research-catalog > button:visible')).to_have_count(1)
        page.evaluate("()=>{profile=fresh(0);active=0;catalogOpen('childhood');catalogBegin('short')}")
        question = page.locator('#catalog-question')
        expect(question).to_be_visible()
        assert bool(question.evaluate("el=>el.getAnimations().length"))==(reduced=='no-preference')
        assert page.evaluate('''() => {
          const metrics=['Опора','Эмоции'].map(label=>({label,type:'scale',stats:{average:3,count:4},min:1,max:5}));
          const chart=scoreGraphs({distributions:[]},{scored:metrics});
          return !chart.includes('NaN') && chart.includes('3 из 5') && chart.includes('width:50%');
        }''')
        page.locator('#navigation [data-action="go:settings"]').click()
        page.locator('#atlas-motion').uncheck()
        page.reload()
        expect(page.locator('html')).to_have_attribute('data-motion', 'off')
        assert page.locator('.motion-orbits g').evaluate('el=>el.getAnimations().length') == 0
        assert not errors, errors
    print('Browser motion, mouse response, filters, question entrance, reduced motion and preference persistence passed.')
