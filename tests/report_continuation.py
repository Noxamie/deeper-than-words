"""Browser coverage for IPIP, score completeness and the time-series zoom."""
import os
from playwright.sync_api import expect, sync_playwright

base=os.environ.get('DEEPER_TEST_URL','http://127.0.0.1:3121/')
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':390,'height':844},reduced_motion='reduce')
    page.route('https://*.supabase.co/**',lambda route:route.abort())
    page.goto(base)
    page.evaluate("""()=>{
      profile=fresh(0); active=0;
      const study=catalogById.personality;
      for(const q of atlasIpipQuestions(study,'deep')) catalogSet(q,q.reverse?0:4);
      Object.assign(catalogEntry(study),{view:'report',mode:'deep',completed:'deep',date:'2026-07-14'});
      catalogOpen(study.id);
    }""")
    expect(page.get_by_text('Дополнительный профиль IPIP',exact=True)).to_be_visible()
    expect(page.get_by_text('5 из 5',exact=True)).to_have_count(5)
    expect(page.get_by_text('Полнота ответов',exact=True)).to_be_visible()
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    page.evaluate("""()=>{
      const main=document.querySelector('#main');
      main.insertAdjacentHTML('beforeend',scoreTimeline('Учебная шкала',[[0,2],[86400000,4]],1,5));
    }""")
    plot=page.locator('figure').filter(has_text='Повторные прохождения · Учебная шкала')
    assert plot.locator('polyline').get_attribute('points')=='28.00,91.50 292.00,46.50'
    plot.get_by_role('button',name='Увеличить диаграмму').click()
    expect(page.locator('#dialog .score-timeline')).to_be_visible()
    expect(page.locator('#dialog .score-timeline circle')).to_have_count(2)
    print('IPIP and completeness rendered, timing points scaled and chart zoom passed.')
