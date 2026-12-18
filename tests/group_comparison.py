"""Browser regression for three participants and per-pair revoked consent."""
import os
from pathlib import Path
from playwright.sync_api import expect, sync_playwright

base=os.environ.get('DEEPER_TEST_URL','http://127.0.0.1:3123/')
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':390,'height':844},reduced_motion='reduce')
    page.route('https://*.supabase.co/**',lambda route:route.abort())
    page.goto(base)
    page.evaluate("""()=>{
      const actor=crypto.randomUUID(), a=crypto.randomUUID(), b=crypto.randomUUID();
      profile=fresh(0); active=0;
      const study=catalogById.personality;
      for(const q of scoringQuestions(study))catalogSet(q,3);
      catalogSet(catalogFixed(study,0),0);
      catalogSet(catalogFixed(study,1),1);
      const scores=scoreSections(personalScoring(study));
      const packet=owner=>({owner,study:study.id,version:'v1',show_joint:true,sections:scores,answers:[['Private','must not render']]});
      Object.assign(online,{session:{user:{id:actor}},member:{user_id:actor},config:{researchEnabled:true},friends:[
        {accepted:true,friend_id:a,display_name:'Участник А'},{accepted:true,friend_id:b,display_name:'Участник Б'}]});
      window.revoked=false;
      cloudRpc=async (name,args)=>{
        if(name==='close_profile_feed')return [a,b].map(friend=>({owner:friend,friend,study:study.id}));
        if(name==='list_friends')return online.friends;
        if(name==='read_close_study')return [packet(actor),{...packet(args.p_friend),show_joint:args.p_friend!==b||!window.revoked}];
        return [];
      };
      go('close-people');
    }""")
    page.get_by_role('button',name='Сравнить результаты',exact=True).click()
    dialog=page.locator('#dialog')
    dialog.get_by_label('Участник А').check()
    dialog.get_by_label('Участник Б').check()
    dialog.get_by_role('button',name='Сравнить',exact=True).click()
    figures=dialog.locator('figure[data-group-figure]')
    expect(figures.first).to_be_visible()
    expect(figures.first.locator('[data-group-row]')).to_have_count(3)
    expect(dialog).not_to_contain_text('must not render')
    dialog.get_by_text('Показатели и участники').click()
    dialog.locator('[data-group-person="2"]').click()
    expect(figures.first.locator('[data-group-row="2"]')).to_be_hidden()
    dialog.get_by_text('Тепловая карта').click()
    expect(dialog.locator('table tbody tr').first).to_be_visible()
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    page.evaluate('window.revoked=true;window.print=()=>{}')
    dialog.get_by_role('button',name='Сохранить PDF').click()
    expect(dialog.get_by_role('alert')).to_contain_text('разрешений')
    expect(page.locator('#print-report')).to_have_count(0)
    page.evaluate('window.revoked=false')
    dialog.get_by_role('button',name='Сохранить PDF').click()
    expect(page.locator('#print-report')).to_contain_text('Участник Б')
    expect(page.locator('#print-report')).not_to_contain_text('must not render')
    artifacts=os.environ.get('GROUP_ARTIFACTS')
    if artifacts:
        page.pdf(path=Path(artifacts)/'group.pdf',print_background=True,prefer_css_page_size=True)
    print('Three-person comparison, mobile controls, revocation and aggregate-only PDF passed.')
