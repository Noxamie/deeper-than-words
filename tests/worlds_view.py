"""Browser coverage for theme persistence, preview, contrast and completion."""
import os
from playwright.sync_api import expect, sync_playwright

BASE = os.environ.get('DEEPER_TEST_URL', 'http://127.0.0.1:3095/')
THEMES = ['amber', 'editorial', 'obsidian', 'pearl', 'emerald', 'aurora', 'linen', 'cobalt', 'celestial', 'ink', 'dreamscape', 'film', 'malachite', 'ivory', 'glass', 'velvet', 'depths', 'frost', 'botanical', 'liquid']

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    context = browser.new_context(color_scheme='dark', viewport={'width': 1440, 'height': 850})
    context.route('https://*.supabase.co/**', lambda route: route.abort())
    page = context.new_page()
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.goto(BASE)
    html = page.locator('html')
    for skin in THEMES:
        opener = page.get_by_role('button', name='Оформление', exact=True)
        opener.click()
        picker = page.locator('#theme-dialog')
        picker.locator(f'button[value="{skin}"]').click()
        expect(html).to_have_attribute('data-skin', skin)
        ratios = page.evaluate("""() => {
            const css = getComputedStyle(document.documentElement);
            function lum(value) {
                const rgb = value.trim().slice(1).match(/../g).map(s => parseInt(s, 16) / 255);
                return rgb.map(c => c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4)
                    .reduce((a,c,i) => a + c * [.2126,.7152,.0722][i], 0);
            }
            return ['--ink','--muted','--accent'].flatMap(fore => ['--bg','--card','--card2'].map(back => {
                const values = [fore, back].map(name => lum(css.getPropertyValue(name))).sort((a,b) => a-b);
                return (values[1] + .05) / (values[0] + .05);
            }));
        }""")
        assert min(ratios) >= 4.5, (skin, ratios)
        picker.get_by_role('button', name='Применить').click()
        page.reload()
        expect(html).to_have_attribute('data-skin', skin)
        for width in (360, 390, 768, 1024, 1280, 1440, 1920):
            page.set_viewport_size({'width': width, 'height': 850})
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), (width, skin)
        for mode in ('compact', 'hidden', 'full'):
            page.locator('.sidebar-toggle').click()
            expect(page.locator('.layout')).to_have_attribute('data-sidebar',mode)
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), (mode, skin)
    opener.click()
    picker.locator('button[value="pearl"]').click()
    page.keyboard.press('Escape')
    expect(html).to_have_attribute('data-skin', 'liquid')
    opener.click()
    picker.locator('button[value="system"]').click()
    picker.get_by_role('button', name='Применить').click()
    page.emulate_media(color_scheme='light')
    expect(html).to_have_attribute('data-skin', 'editorial')
    page.emulate_media(color_scheme='dark')
    expect(html).to_have_attribute('data-skin', 'amber')
    page.evaluate("()=>{profile=fresh(0);active=0;catalogOpen('childhood');catalogBegin('short')}")
    initial = page.locator('#catalog-question legend').inner_text()
    opener.click()
    picker.locator('button[value="linen"]').click()
    picker.get_by_role('button', name='Отмена').click()
    expect(page.locator('#catalog-question legend')).to_have_text(initial)
    page.evaluate("()=>{const study=catalogById.childhood;catalogComplete(study,catalogEntry(study))}")
    cat = page.locator('.atlas-cat')
    expect(cat).to_be_visible()
    assert cat.evaluate("el=>el.getAnimations({subtree:true}).length") > 0
    expect(page.locator('[data-completion-save]')).to_have_text('Только в этой вкладке')
    page.get_by_role('button', name='Открыть мой результат', exact=True).click()
    expect(page.locator('#atlas-result')).to_be_focused()
    page.evaluate("()=>catalogOpen('childhood')")
    expect(cat).to_have_count(0)
    page.evaluate("()=>{const study=catalogById.self;catalogOpen(study.id);catalogComplete(study,catalogEntry(study))}")
    expect(cat).to_be_visible()
    for index in range(6):
        page.evaluate("""index=>{
          const study=catalogStudies[index];
          catalogOpen(study.id);
          catalogComplete(study,catalogEntry(study));
        }""", index)
        expect(cat).to_have_attribute('data-reaction', str(index))
        assert cat.evaluate("el=>el.getAnimations({subtree:true}).length") > 0
    page.evaluate("document.documentElement.dataset.motion='off'")
    assert cat.evaluate("el=>el.getAnimations({subtree:true}).length") == 0
    page.evaluate("delete document.documentElement.dataset.motion")
    page.emulate_media(reduced_motion='reduce')
    assert cat.evaluate("el=>el.getAnimations({subtree:true}).length") == 0
    page.evaluate("()=>go('settings')")
    page.locator('#atlas-completion').uncheck()
    page.evaluate("()=>{const study=catalogById.stress;catalogOpen(study.id);catalogComplete(study,catalogEntry(study))}")
    expect(cat).to_have_count(0)
    assert not errors, errors
    print('20 themes, 7 widths, WCAG contrast pairs, system mode, preview, completion and reduced motion passed')
