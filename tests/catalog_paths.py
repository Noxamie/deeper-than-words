import os
import random
from playwright.sync_api import sync_playwright, expect
BASE=os.environ.get('DEEPER_TEST_URL','http://127.0.0.1:3003/')
ids=['childhood','self','attachment','stress','care','conflict','love','boundaries','resources','jealousy','echo','unique','intimacy','intimate-history','personality','thinking','perfectionism','emotion-awareness','values','approval']
private={'intimacy','intimate-history'}
base_ids=[study for study in ids if study not in private]
rng=random.Random(812704)

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    page=browser.new_page(reduced_motion='reduce')
    errors=[]
    page.on('pageerror', lambda e:errors.append(str(e)))
    page.goto(BASE)
    expect(page.locator('#research-catalog > button')).to_have_count(20)
    page.locator('#research-catalog [data-action="catalog-open:childhood"]').click()
    page.locator('[data-action="profile:0:catalog"]').click()
    page.get_by_label('Как к тебе обращаться?').fill('Синтетический профиль')
    page.locator('dialog').get_by_role('button',name='Создать',exact=True).click()

    def action(value):
        return page.locator('#main [data-action="'+value+'"]').first

    def begin(mode):
        if action('catalog-adult').count():
            action('catalog-adult').click()
            dialog=page.locator('dialog')
            dialog.get_by_role('checkbox').check()
            dialog.get_by_role('button',name='Открыть',exact=True).click()
        action('catalog-mode:'+mode).click()
        if action('catalog-context:romantic').count():
            action('catalog-context:romantic').click()

    def answer():
        form=page.locator('#catalog-question')
        inputs=form.locator('input[name=option]')
        assert inputs.count() and not form.locator('textarea,input[name=custom]').count()
        if inputs.count():
            # Pick "заметно задевает" on the jealousy scale and "знакомо и неприятно"
            # for Echo. Other situations use a consistent answer to exercise follow-ups.
            skip_timing=form.get_by_text('Заметно задевает',exact=True)
            echoes=form.get_by_text('Знакомо и неприятно',exact=True)
            if skip_timing.count(): skip_timing.click()
            elif echoes.count(): echoes.click()
            else:
                # The earliest legacy answer is fixed for the reuse regression.
                choice=0 if form.get_by_text('1',exact=True).count() else rng.randrange(min(3,inputs.count()))
                inputs.nth(choice).check()
                if inputs.first.get_attribute('type')=='checkbox' and inputs.count()>1 and rng.random()<0.45:
                    inputs.nth((choice+1)%inputs.count()).check()
        form.get_by_role('button',name='Дальше',exact=True).click()

    short_counts=[]
    for i,study in enumerate(ids):
        if i:
            page.locator('#navigation [data-action="go:catalog"]').click()
            action('catalog-open:'+study).click()
        begin('short')
        answered=0
        while page.locator('#catalog-question').count():
            answer()
            answered+=1
            assert answered<35
        assert answered>=5,(study,answered)
        short_counts.append(answered)
        expect(page.get_by_role('heading',name='Личный отчёт')).to_be_visible()
        expect(page.locator('main figure').first).to_be_visible()
        expect(action('catalog-export')).to_be_visible()
        if i==0:
            action('catalog-export').click()
            expect(page.locator('#research-select select')).to_have_value('study-childhood')
            page.locator('#research-export [name=section]').first.check()
            with page.expect_download() as downloaded:
                page.get_by_role('button',name='Текст',exact=True).click()
            assert downloaded.value.suggested_filename.endswith('.txt')
            page.locator('#navigation [data-action="go:catalog"]').click()

    page.locator('#navigation [data-action="go:my-research"]').click()
    page.locator('#main [data-action="go:world"]').click()
    completed=page.get_by_role('heading',name='Завершённые исследования').locator('..')
    expect(completed.locator('li')).to_have_count(18)
    action('catalog-combined').click()
    reused=page.evaluate("profile.answers['0-0']")
    assert reused=={'type':'s','value':1},reused
    initial_question=page.locator('#catalog-question legend').inner_text()
    assert initial_question!=page.evaluate("bank['0-0'].prompt")
    total=0
    traversed=[]
    while True:
        while page.locator('#catalog-question').count():
            answer()
            total+=1
            assert total<120*len(base_ids)
        expect(page.get_by_role('heading',name='Личный отчёт')).to_be_visible()
        traversed.append(page.evaluate('catalogFocus'))
        next_button=page.locator('#main [data-action^="catalog-next:"]')
        if not next_button.count(): break
        next_button.click()
    assert traversed==base_ids,traversed
    assert total>90,total
    assert page.evaluate("catalogStudies.filter(study=>!study.private).every(study=>catalogEntry(study).completed==='deep')")
    assert page.evaluate("profile.answers['0-0']")==reused
    for study in private:
        page.locator('#navigation [data-action="go:catalog"]').click()
        action('catalog-open:'+study).click()
        action('catalog-mode:deep').click() if action('catalog-mode:deep').count() else page.get_by_role('button',name='Добавить углублённые вопросы').click()
        while page.locator('#catalog-question').count(): answer()
        expect(page.get_by_role('heading',name='Личный отчёт')).to_be_visible()
    assert not errors,errors
    print(f'20 independent short routes ({sum(short_counts)} answers), 18 combined deep reports ({total} additional answers), reused earlier answers and export passed.')
