"""Complete each instrument in both modes through normal browser form events."""
import os
from playwright.sync_api import sync_playwright, expect
base=os.environ.get('DEEPER_TEST_URL','http://127.0.0.1:3125/')
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':390,'height':844},reduced_motion='reduce')
    page.route('https://*.supabase.co/**',lambda route:route.abort())
    errors=[]
    page.on('pageerror',lambda error:errors.append(str(error)))
    page.goto(base)
    ids=page.evaluate('catalogStudies.map(study=>study.id)')
    assert len(ids)==20
    for study in ids:
        counts=[]
        for mode in ('short','deep'):
            count=page.evaluate("""([id,mode])=>{
              profile=fresh(0);active=0;
              selectModuleOwner('echo');selectModuleOwner('jealousy');
              if(catalogById[id].private)adultScopes.add(personalOwner());
              catalogOpen(id);
              catalogBegin(mode);
              document.querySelector('[data-action="catalog-context:romantic"]')?.click();
              let count=0;
              let form;
              while((form=document.querySelector('#catalog-question'))){
                if(form.querySelector('textarea,input[name=custom]'))throw Error('manual input');
                const options=form.querySelectorAll('input[name=option]');
                if(!options.length)throw Error('no ready answers');
                const cursor=catalogEntry(catalogById[id]).cursor;
                const index=cursor.endsWith('-frequency')&&cursor.includes('-episode-')?1:0;
                options[index].click();
                form.requestSubmit(form.querySelector('button.primary'));
                if(++count>120)throw Error('route exceeded 120 or did not advance');
              }
              return count;
            }""",[study,mode])
            expect(page.locator('.score-report')).to_be_visible()
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),study
            counts.append(count)
        assert counts[0]>0 and counts[1]>=counts[0],(study,counts)
        print(study,*counts,flush=True)
    assert not errors,errors
    print('All 20 short and 20 deep UI routes finished with structured responses.')
