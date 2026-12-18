"""Contrast response profiles on all new instruments in Chromium."""
import os
from playwright.sync_api import expect, sync_playwright

base=os.environ.get('DEEPER_TEST_URL','http://127.0.0.1:3125/')
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':390,'height':844},reduced_motion='reduce')
    page.route('https://*.supabase.co/**',lambda route:route.abort())
    page.goto(base)
    ids=page.evaluate('signatureStudies.map(study=>study.id)')
    for study in ids:
        results={}
        for pattern in ('high','low','mixed','contradictory','missing'):
            result=page.evaluate("""([id,kind])=>{
              profile=fresh(0);active=0;
              const study=catalogById[id];
              for(const [axis,[key,,items]] of scoringSpecs[id].entries()){
                for(const [index,text] of items.entries()){
                  if(kind==='missing'&&index>0)continue;
                  const value=kind==='high'?5:kind==='low'?1:kind==='mixed'?[1,3,5][axis]:
                    kind==='contradictory'?(index%2?1:5):3;
                  catalogState().answers[id+'-score-'+key+'-'+index]=text.startsWith('!')?5-value:value-1;
                }
              }
              Object.assign(catalogEntry(study),{completed:'deep',view:'report',mode:'deep'});
              catalogOpen(study.id);
              return personalScoring(study).metrics.map(metric=>metric.stats?.level??null);
            }""",[study,pattern])
            expect(page.locator('.score-headline')).to_be_visible()
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
            results[pattern]=result
        assert results=={
            'high':['high']*3,'low':['low']*3,'mixed':['low','middle','high'],
            'contradictory':['mixed']*3,'missing':[None]*3,
        },(study,results)
    print('Four new reports: high, low, mixed, contradictory and sparse inputs passed.')
