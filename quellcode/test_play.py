import sys, os, pathlib
CODE = os.environ.get('SM9_CODE', '')  # Code für die verschlossenen Akten
NUR = bool(os.environ.get('NUR_NEU'))  # nur die verschlossenen Akten testen
# Vorher bauen mit: SM9_API=http://localhost:8787 python3 build.py   und starten: node backend/mock.js
import json, urllib.request
from playwright.sync_api import sync_playwright
API = os.environ.get('SM9_API', 'http://localhost:8787')
def api(**q): return json.load(urllib.request.urlopen(API, json.dumps(dict(q, project='murder')).encode()))
URL = (pathlib.Path(__file__).resolve().parent/'dist'/'index.html').as_uri()
OUT = pathlib.Path('/tmp/sm9-shots'); OUT.mkdir(exist_ok=True)

def run(w, h, tag, stufe='regel'):
    errs = []
    at = api(a='aLogin', pw='lehrer2026')['at']; api(a='aKlasse', at=at, name='Test', kuerzel='T')
    kind = api(a='aAdd', at=at, klasse='T', anzahl=1)['neu'][0]; api(a='aStufe', at=at, id=kind['id'], stufe=stufe)
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page(viewport={'width': w, 'height': h})
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
        pg.goto(URL)
        n = [0]
        def shot(name):
            n[0] += 1
            pg.screenshot(path=str(OUT / f'{tag}_{n[0]:02d}_{name}.png'), full_page=True)
        def click(sel):
            pg.locator(sel).first.click()
        def login(seite, pw):
            seite.fill('#lid', kind['id'].lower()); seite.fill('#lpw', pw); seite.click('button[type=submit]')
        login(pg, 'falsch'); pg.wait_for_selector('.fb.no'); shot('login')
        login(pg, kind['einmal']); pg.wait_for_selector('#npw'); shot('passwort'); pg.fill('#npw', 'abc'); click('button[type=submit]'); pg.wait_for_selector('.fb.no')
        pg.fill('#npw', 'fuchs7'); click('button[type=submit]'); pg.wait_for_selector('[data-act=notiert]'); shot('notieren'); click('[data-act=notiert]')
        shot('intro'); click('[data-act=go][data-arg=howto]'); shot('howto'); click('[data-act=introDone]'); shot('hub')
        def akte(aid):
            click(f'[data-arg="akte:{aid}"]'); shot(f'{aid}_akte')
            if not pg.evaluate(f'!!A("{aid}").noQuiz'):
                if pg.locator(f'[data-arg="kurz:{aid}"]').count():
                    click(f'[data-arg="kurz:{aid}"]'); click('[data-act=wk][data-arg="0"]'); shot(f'{aid}_kurz'); click('[data-act=kurzDone]')
                click(f'[data-arg="quiz:{aid}"]'); shot(f'{aid}_merk')
                if pg.locator('[data-act=merkOk]').count(): click('[data-act=merkOk]')
                nq = pg.evaluate(f'quizItems(A("{aid}")).length')
                for i in range(nq):
                    if i == 1 and pg.locator('[data-act=askHelp]').count():
                        click('[data-act=askHelp]')
                        if pg.locator('[data-act=doHelp]').count(): shot(f'{aid}_help_confirm'); click('[data-act=doHelp]')
                        shot(f'{aid}_help_done')
                    if i == 0:
                        wrong = pg.locator('[data-act=answer]:not([data-arg$=":0"])').first
                        wrong.click(); shot(f'{aid}_q_wrong')
                    click(f'[data-act=answer][data-arg="{aid}:0"]')
                    if i == 0: shot(f'{aid}_q_right')
                    click('[data-act=nextQ]')
                shot(f'{aid}_quizend')
                if pg.locator('[data-act=hinweisOk]').count():
                    assert pg.evaluate("document.elementFromPoint(30,30).closest('.warn')!==null"); click('[data-act=hinweisOk]')
                    click(f'[data-arg="akte:{aid}"]'); click('[data-act=hinweisZeigen]'); shot(f'{aid}_hinweis'); click('[data-act=hinweisOk]'); click('[data-arg=hub]')
                click(f'[data-arg="akte:{aid}"]'); shot(f'{aid}_akte_open')
            tasks = pg.evaluate(f'tasksFor("{aid}").map(t=>[t.id,t.type])')
            for tid, typ in tasks:
                click(f'[data-arg="task:{aid}:{tid}"]')
                if typ == 'steps':
                    shot(f'{aid}_{tid}_start')
                    cnt = pg.evaluate(f'TK("{aid}","{tid}").items.length')
                    # erst falsch: Schritt 1,3 ...
                    order=[0,2,1]+list(range(3,cnt))
                    for k in order: click(f'[data-act=step][data-arg="{k}"]')
                    click('[data-act=checkSteps]'); shot(f'{aid}_{tid}_wrong')
                    click('[data-act=askHelp]')
                    if pg.locator('[data-act=doHelp]').count(): click('[data-act=doHelp]')
                    shot(f'{aid}_{tid}_help')
                    for k in range(2, cnt): click(f'[data-act=step][data-arg="{k}"]')
                    click('[data-act=checkSteps]'); shot(f'{aid}_{tid}_done')
                    pg.locator('.cards ~ button.btn, .cards ~ .row button.btn').last.click()  # Weiter-Knopf muss eine gültige Seite öffnen
                    assert pg.locator('h1').inner_text().lower() != 'handlungsschritte ordnen', 'Weiter-Knopf defekt'
                    pg.evaluate(f'V="akte:{aid}"; render()'); continue
                elif typ == 'cloze':
                    shot(f'{aid}_{tid}_start')
                    gaps = pg.evaluate(f'TK("{aid}","{tid}").cloze.gaps')
                    for gi in range(len(gaps)): click(f'[data-act=gapTap][data-arg="{gi}"]')
                    if pg.evaluate(f'T.cz.pools[0][T.cz.sel[0]]') == gaps[0]: click('[data-act=gapTap][data-arg="0"]')
                    click('[data-act=checkCloze]'); shot(f'{aid}_{tid}_wrong')
                    for gi, g in enumerate(gaps):
                        for _ in range(len(gaps)+1):
                            if pg.evaluate(f'T.cz.pools[{gi}][T.cz.sel[{gi}]]') == g: break
                            click(f'[data-act=gapTap][data-arg="{gi}"]')
                    click('[data-act=checkCloze]'); shot(f'{aid}_{tid}_ok'); click('[data-act=summaryDone]')
                elif typ == 'schreib':
                    if pg.locator('[data-act=schreibWahl]').count():
                        shot(f'{aid}_{tid}_wahl'); pg.locator('[data-act=schreibWahl]').last.click(); shot(f'{aid}_{tid}_zweite'); pg.locator('[data-act=schreibWahl]').first.click()
                    shot(f'{aid}_{tid}_start')
                    while pg.locator('[data-act=hilfe]:not([disabled])').count(): pg.locator('[data-act=hilfe]:not([disabled])').first.click()
                    shot(f'{aid}_{tid}_hilfen')
                    for i in range(pg.locator('[data-act=tick]').count()): click(f'[data-act=tick][data-arg="{aid}:{tid}:{i}"]')
                    click('[data-act=summaryDone]')
                elif typ == 'blatt':
                    shot(f'{aid}_{tid}_start')
                    for i in range(pg.locator('[data-act=tick]').count()): click(f'[data-act=tick][data-arg="{aid}:{tid}:{i}"]')
                    click('[data-act=summaryDone]')
                elif typ in ('summary', 'bericht'):
                    shot(f'{aid}_{tid}_start')
                    for i in range(5): click(f'[data-act=tick][data-arg="{aid}:{tid}:{i}"]')
                    click('[data-act=summaryDone]'); shot(f'{aid}_{tid}_done')
                elif typ == 'mc':
                    shot(f'{aid}_{tid}_start')
                    for i in range(pg.evaluate(f'TK("{aid}","{tid}").items.length')):
                        if pg.locator('[data-act=showOpts]').count(): click('[data-act=showOpts]')
                        if i == 0:
                            pg.locator('[data-act=mcAns]:not([data-arg$=":0"])').first.click(); shot(f'{aid}_{tid}_wrong')
                        if i == 1:
                            click('[data-act=askHelp]')
                            if pg.locator('[data-act=doHelp]').count(): click('[data-act=doHelp]')
                            shot(f'{aid}_{tid}_help')
                        click(f'[data-act=mcAns][data-arg="{aid}:{tid}:0"]'); click('[data-act=linkNext]')
                    shot(f'{aid}_{tid}_done')
                elif typ == 'fehler':
                    shot(f'{aid}_{tid}_start')
                    tx = pg.evaluate(f'TK("{aid}","{tid}").text.map(x=>x.e||null)'); types = pg.evaluate(f'TK("{aid}","{tid}").types')
                    if pg.locator(f'[data-act=feTap][data-arg="{aid}:{tid}:0"]').count(): click(f'[data-act=feTap][data-arg="{aid}:{tid}:0"]'); shot(f'{aid}_{tid}_falschertipp')
                    if pg.locator('[data-act=askHelp]').count(): click('[data-act=askHelp]'); click('[data-act=doHelp]'); shot(f'{aid}_{tid}_help')
                    for i, e in enumerate(tx):
                        if not e: continue
                        click(f'[data-act=feTap][data-arg="{aid}:{tid}:{i}"]')
                        w = [k for k in types if k != e][0]; click(f'[data-act=feType][data-arg="{aid}:{tid}:{w}"]'); shot(f'{aid}_{tid}_typ')
                        click(f'[data-act=feType][data-arg="{aid}:{tid}:{e}"]')
                    shot(f'{aid}_{tid}_done')
                elif typ == 'verhoer':
                    items = pg.evaluate(f'TK("{aid}","{tid}").items.map(x=>[x.offen?2:x.ok?1:0,!!x.o])'); shot(f'{aid}_{tid}_start')
                    for i, (ok, hasb) in enumerate(items):
                        click(f'[data-act=vAsk][data-arg="{i}"]')
                        if i == 0: shot(f'{aid}_{tid}_judge'); click(f'[data-act=vJudge][data-arg="{aid}:{tid}:{0 if ok==1 else 1}"]'); shot(f'{aid}_{tid}_wrong')
                        if i == 1:
                            click('[data-act=askHelp]')
                            if pg.locator('[data-act=doHelp]').count(): click('[data-act=doHelp]')
                            shot(f'{aid}_{tid}_help')
                        click(f'[data-act=vJudge][data-arg="{aid}:{tid}:{ok}"]')
                        if hasb:
                            if i == 1:
                                pg.locator('[data-act=vBeleg]:not([data-arg$=":0"])').first.click(); shot(f'{aid}_{tid}_beleg')
                            click(f'[data-act=vBeleg][data-arg="{aid}:{tid}:0"]')
                        if i == 1: shot(f'{aid}_{tid}_end')
                        click('[data-act=vNext]')
                    shot(f'{aid}_{tid}_fazit'); click('[data-act=summaryDone]')
                elif typ == 'verdacht':
                    shot(f'{aid}_{tid}_start'); click('[data-act=suspect][data-arg=fergus]'); click('[data-act=suspect][data-arg=izzy]')
                    nt = pg.locator('[data-act=tick]').count()
                    for i in range(nt): click(f'[data-act=tick][data-arg="{aid}:{tid}:{i}"]')
                    click('[data-act=summaryDone]'); shot(f'{aid}_{tid}_done')
                elif typ == 'endverdacht':
                    click('[data-act=endAsk]'); click('[data-act=suspect][data-arg=chloe]')
                    pg.fill('#endtxt', 'Testtext: Ich habe mich für diese Person entschieden, weil es mehrere Indizien gibt (S. 1).'); shot(f'{aid}_{tid}_start')
                    click('[data-act=endAsk]'); shot(f'{aid}_{tid}_frage'); click('[data-act=endOk]'); shot(f'{aid}_{tid}_done')
                elif typ == 'char':
                    shot(f'{aid}_{tid}_start')
                    for i in range(6): click(f'[data-act=tick][data-arg="{aid}:{tid}:{i}"]')
                    click('[data-act=summaryDone]'); shot(f'{aid}_{tid}_done')
                elif typ == 'clues':
                    if pg.locator('[data-act=indizOk]').count(): shot(f'{aid}_{tid}_indizmerk'); click('[data-act=indizOk]')
                    items = pg.evaluate(f'TK("{aid}","{tid}").items.map(x=>[x.t,x.a])')
                    shot(f'{aid}_{tid}_start')
                    if aid=='a1' and pg.locator('[data-arg=indiz]').count(): click('[data-arg=indiz]'); shot('indizmodal'); click('[data-act=closeModal]')
                    first = True
                    for t, a in items:
                        pg.locator('[data-act=pickClue]', has_text=t).first.click()
                        if first:
                            pg.locator(f'[data-act=assign]:not([data-arg$=":{a}"])').first.click(); shot(f'{aid}_{tid}_wrong'); first = False
                        click(f'[data-act=assign][data-arg="{aid}:{tid}:{a}"]')
                    shot(f'{aid}_{tid}_done')
                elif typ == 'rels':
                    cnt = pg.evaluate(f'TK("{aid}","{tid}").items.length')
                    shot(f'{aid}_{tid}_start')
                    for i in range(cnt):
                        click(f'[data-act=relAns][data-arg="{aid}:{tid}:0"]'); click('[data-act=relNext]')
                    shot(f'{aid}_{tid}_done')
                elif typ == 'time':
                    shot(f'{aid}_{tid}_start')
                    pg.locator('[data-act=timeAns]:not([data-arg$=":0"])').first.click(); shot(f'{aid}_{tid}_wrong')
                    click(f'[data-act=timeAns][data-arg="{aid}:{tid}:0"]'); shot(f'{aid}_{tid}_done')
                elif typ == 'link':
                    cnt = pg.evaluate(f'TK("{aid}","{tid}").items.length')
                    shot(f'{aid}_{tid}_start')
                    for i in range(cnt):
                        if i == 0:
                            pg.locator('[data-act=linkAns]:not([data-arg$=":0"])').first.click(); shot(f'{aid}_{tid}_wrong')
                        click(f'[data-act=linkAns][data-arg="{aid}:{tid}:0"]')
                        if i == 0: shot(f'{aid}_{tid}_right')
                        click('[data-act=linkNext]')
                    shot(f'{aid}_{tid}_done')
                elif typ == 'traits':
                    shot(f'{aid}_{tid}_merk'); click('[data-act=traitMerkOk]')
                    items = pg.evaluate(f'TK("{aid}","{tid}").items.map(x=>[x.t,x.a])')
                    first = True
                    for t, a in items:
                        pg.locator('[data-act=pickClue]', has_text=t).first.click()
                        if first:
                            pg.locator(f'[data-act=assignTrait]:not([data-arg$=":{a}"])').first.click(); shot(f'{aid}_{tid}_wrong'); first = False
                        click(f'[data-act=assignTrait][data-arg="{aid}:{tid}:{a}"]')
                    shot(f'{aid}_{tid}_done')
                elif typ == 'build':
                    persons = pg.evaluate(f'TK("{aid}","{tid}").persons')
                    shot(f'{aid}_{tid}_start')
                    for pi, per in enumerate(persons):
                        click(f'[data-arg="build:{per}:{aid}:{tid}"]')
                        if pi == 0:
                            click('[data-act=finishAv]'); shot(f'{aid}_build_{per}_wrong')
                            if not pg.locator('[data-act=setAv]').count(): continue
                        req = pg.evaluate(f'REQ("{per}","{aid}","{tid}").req')
                        for g, k in req.items():
                            k = k[0] if isinstance(k, list) else k
                            click(f'[data-act=setAv][data-arg="{g}:{k}"]')
                        if pi < 2: shot(f'{aid}_build_{per}_ready')
                        click('[data-act=finishAv]')
                    shot(f'{aid}_{tid}_done')
                click(f'[data-arg="akte:{aid}"]')
            shot(f'{aid}_akte_end'); click('[data-arg=hub]')
        ids = pg.evaluate('AKTEN.map(a=>a.id).concat(EXTRA.map(a=>a.id))')
        if NUR: pg.evaluate("AKTEN.forEach(a=>{const x=AS(a.id);x.quiz.done=x.kurz=true}); S.seenIndiz=true; TS('a41','e41').done=true; S.verdacht={p:'chloe',log:[],end:{p:'chloe',txt:'Testtext'}}; S.clues.unbekannt=[{t:'x',a:'Akte 0',p:'S. 7'}]; save(); render()"); ids = []
        for aid in ids + ['CODE']:
            if aid == 'CODE':
                if not CODE: break
                click('[data-arg=code]'); pg.fill('#keyin', 'falsch-1111'); click('button[type=submit]'); pg.wait_for_selector('.fb.no'); shot('code_falsch')
                pg.fill('#keyin', CODE.lower()); click('button[type=submit]'); pg.wait_for_function('OFFEN'); pg.wait_for_selector('[data-arg="akte:a42"]'); shot('code_offen')
                for z in pg.evaluate("AKTEN.slice(42).concat(EXTRA.slice(1)).map(a=>a.id)"): akte(z)
                break
            akte(aid)
        shot('hub_end')
        click('[data-arg=verdacht]'); click('[data-act=suspect][data-arg=chloe]'); shot('verdacht'); click('[data-arg=hub]')
        if not NUR: click('[data-arg=verhoer]'); shot('verhoerraum'); click('[data-arg=hub]')
        click('[data-arg=board]'); shot('board'); click('[data-arg=hub]')
        click('[data-arg=figs]'); shot('figs')
        pg.locator('[data-act=figInfo][data-arg=kassidy]').click(); shot('figinfo'); click('[data-act=closeModal]')
        click('[data-arg=hub]'); click('[data-arg=avatars]'); shot('avatars')
        click('[data-arg=hub]'); click('[data-arg=timeline]'); shot('timeline')
        click('[data-arg=hub]'); click('[data-arg=mappe]'); shot('mappe')
        # Neu laden: Anmeldung und Stand bleiben
        FELDER = "['clues','rels','links','timeline','motive','traits','verhoer','avatars','weg']"
        bild = f"JSON.stringify(Object.fromEntries({FELDER}.map(k=>[k,S[k]])))"
        vorher = pg.evaluate(bild); pg.reload(); pg.wait_for_selector('[data-arg="akte:a0"]'); assert pg.evaluate(bild) == vorher
        click('[data-act=abmelden]'); pg.wait_for_selector('#lid'); shot('abgemeldet')
        assert pg.evaluate("Object.keys(localStorage).filter(k=>k.startsWith('sm9')).length") == 0, 'Reste auf dem iPad'
        # anderes iPad: gleicher Stand
        c2 = b.new_context(); p2 = c2.new_page(); p2.on('pageerror', lambda e: errs.append('iPad2 '+str(e))); p2.goto(URL); login(p2, 'fuchs7'); p2.wait_for_selector('[data-arg="akte:a0"]')
        assert p2.evaluate(bild) == vorher
        if CODE: assert p2.locator('[data-arg="akte:a44"]').count()
        z = [x for x in api(a='aOverview', at=at)['schueler'] if x['id'] == kind['id']][0]['z']
        print(tag, 'Stand', p2.evaluate('JSON.stringify(S).length'), 'Kurzfassung', len(json.dumps(z)), 'Zeit', z['sec'])
        # Vorschau „Alles gelöst“ ergibt dasselbe wie das echte Durchspielen
        if CODE and not NUR:
            p3 = c2.new_page(); p3.on('pageerror', lambda e: errs.append('Vorschau '+str(e))); p3.goto(URL+'?vorschau=fertig&stufe='+stufe)
            p3.evaluate("c=>aufschliessen(c).then(()=>startPreview())", CODE)
            for k in ['clues','rels','links','timeline','motive','traits','verhoer','weg']:
                norm = "k=>{const f=x=>Array.isArray(x)?x.map(f).map(y=>JSON.stringify(y)).sort():x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(q=>[q,f(x[q])])):x; return JSON.stringify(f(S[k]))}"
                if p2.evaluate(norm, k) != p3.evaluate(norm, k): errs.append('Vorschau weicht ab: '+k)
            offen = p3.evaluate("AKTEN.concat(EXTRA).flatMap(a=>tasksFor(a.id).filter(t=>!TS(a.id,t.id).done).map(t=>a.id+t.id))")
            if offen: errs.append('Vorschau offen: '+str(offen))
        b.close()
    print(tag, 'ERRORS:', errs)

import sys
mode=sys.argv[1] if len(sys.argv)>1 else 'regel'
if mode=='regel':
    run(1180, 820, 'quer'); run(820, 1180, 'hoch')
else:
    run(1180, 820, mode+'_quer', mode); run(820, 1180, mode+'_hoch', mode)
