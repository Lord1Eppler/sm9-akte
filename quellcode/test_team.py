# Prüft die Seite „Neu im Ermittlungsteam“ (/team/)
import pathlib
from playwright.sync_api import sync_playwright
U = (pathlib.Path(__file__).resolve().parent/'dist'/'team'/'index.html').as_uri(); errs = []
with sync_playwright() as p:
    b = p.chromium.launch()
    for tag, w, h in [('quer', 1180, 820), ('hoch', 820, 1180), ('handy', 390, 844)]:
        pg = b.new_context(viewport={'width': w, 'height': h}).new_page(); pg.set_default_timeout(6000); pg.on('pageerror', lambda e: errs.append(str(e)))
        shot = lambda n: (pg.screenshot(path=f'/tmp/t-{tag}-{n}.png', full_page=True), errs.append(f'{tag} {n} breit') if pg.evaluate('document.documentElement.scrollWidth>innerWidth') else None)
        go = lambda x: pg.click(f'[data-arg="{x}"]')
        pg.goto(U)
        for i in range(1, 5): pg.wait_for_selector(f'text=Einweisung {i} von 4'); shot(f'{i}'); pg.click('.btn:has-text("Weiter"), .btn:has-text("Zu den Akten")')
        shot('5hub'); assert pg.evaluate("AKTEN.slice(0,20).every(a=>pflicht(a.id).every(t=>TS(a.id,t.id).done))&&AKTEN.slice(20).every(a=>!AS(a.id).quiz.done)&&TS('b1',tasksFor('b1')[0].id).done")
        assert pg.locator('[data-arg="akte:a21"]').count() == 0
        go('akte:a10'); go('quiz:a10'); assert pg.locator('text=Izzy in der Ich-Form').count(); pg.reload(); assert pg.evaluate('V') == 'hub'
        # Akte 20 selbst lösen
        pg.locator('[data-arg="akte:a20"]').first.click(); shot('6akte20'); go('quiz:a20'); assert not pg.locator('text=Lesecheck geschafft').count()
        pg.click('[data-act=merkOk]') if pg.locator('[data-act=merkOk]').count() else None
        n = pg.evaluate("quizItems(A('a20')).length")
        for i in range(n): pg.click('[data-arg="a20:0"]'); pg.click('[data-act=nextQ]')
        go('akte:a20'); go('task:a20:'+pg.evaluate("tasksFor('a20').find(t=>t.type==='verhoer').id")); shot('7verhoer')
        pg.evaluate("tasksFor('a20').filter(t=>!frei(t)).forEach(t=>TS('a20',t.id).done=true);save();V='akte:a20';render()"); shot('8fertig'); go('team:ende'); pg.wait_for_timeout(300)
        pg.evaluate("document.querySelectorAll('img').forEach(i=>i.loading='eager')"); pg.wait_for_function("[...document.images].every(i=>i.complete&&i.naturalWidth)"); shot('9ende')
        for s in ['foerder', 'av']:
            pg.goto(U+'?stufe='+s); assert pg.evaluate('V') == 'akte:a20'; shot('10'+s)
            for x in pg.evaluate("AKTEN.slice(0,21).concat(EXTRA).flatMap(a=>['akte:'+a.id].concat(a.noQuiz?[]:['quiz:'+a.id],tasksFor(a.id).map(t=>'task:'+a.id+':'+t.id))).concat(['board','figs','avatars','timeline','mappe','verdacht','verhoer','hub'])"):
                if not pg.evaluate("x=>{V=x;T={};render();return app().innerText.length>40&&!/undefined/.test(app().innerText)}", x): errs.append(s+' '+x)
        pg.goto(U); assert pg.evaluate('a20Fertig()'); pg.click('[data-act=askReset]'); pg.click('[data-act=doReset]'); assert not pg.evaluate('a20Fertig()')
    b.close()
print('ERRORS:', errs)
