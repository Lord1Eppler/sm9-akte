# Prüft Admin-Bereich, Login-Karten, iPad-Tausch, WLAN-Ausfall, Stufenwechsel und Abmelden (Server: node backend/mock.js)
import pathlib, sys, urllib.request, os
from playwright.sync_api import sync_playwright
D = pathlib.Path(__file__).resolve().parent/'dist'; APP = (D/'index.html').as_uri(); ADM = (D/'admin'/'index.html').as_uri()
netz = lambda x: urllib.request.urlopen('http://localhost:8787/'+x).read()
errs = []
import json
def api(**q): return json.load(urllib.request.urlopen('http://localhost:8787', json.dumps(dict(q, project='murder')).encode()))
api(a='aKlasseWeg', at=api(a='aLogin', pw='lehrer2026')['at'], id='9B')  # Reste eines früheren Laufs
def seite(b, w=1180, h=820):
    pg = b.new_context(viewport={'width': w, 'height': h}, device_scale_factor=2).new_page(); pg.set_default_timeout(8000); pg.on('pageerror', lambda e: errs.append(str(e))); return pg
def login(pg, i, pw): pg.wait_for_selector('#lid'); pg.fill('#lid', i); pg.fill('#lpw', pw); pg.click('button[type=submit]')
with sync_playwright() as p:
    b = p.chromium.launch(); a = seite(b); a.goto(ADM)
    a.fill('#apw', 'falsch'); a.click('#lf button'); a.wait_for_selector('.msg'); a.screenshot(path='/tmp/k-adminlogin.png')
    a.fill('#apw', 'lehrer2026'); a.click('#lf button'); a.locator('[data-a=klneu]').first.click()
    f = a.locator('.over input'); f.nth(0).fill('9b'); f.nth(1).fill('9b'); a.click('.over [type=submit]'); a.wait_for_selector('#anz')
    a.fill('#anz', '7'); a.click('[data-a=add]'); a.wait_for_selector('#karten'); assert a.locator('.karte').count() == 7
    # QR-Code der ersten Karte lesen
    import cv2; a.evaluate("document.querySelector('.karte svg').style.cssText='width:330px;height:330px;flex:none'"); a.locator('.karte svg').first.screenshot(path='/tmp/qr.png'); bild = cv2.copyMakeBorder(cv2.imread('/tmp/qr.png'), 60, 60, 60, 60, cv2.BORDER_CONSTANT, value=(255, 255, 255)); url = cv2.QRCodeDetector().detectAndDecode(bild)[0]
    assert url.startswith('https://lord1eppler.github.io/sm9-akte/#p=9B-01&c='), url
    otp = lambda i: a.locator('.karte').nth(i).locator('b').nth(2).inner_text()
    o = [otp(i) for i in range(7)]; a.click('[data-a=zu]')
    a.click('[data-a=stufe][data-id="9B-01"][data-v=foerder]'); a.wait_for_timeout(300)
    # Kind 1 meldet sich über den QR-Code an
    k = seite(b, 820, 1180); k.goto(APP+url[url.index('#'):]); k.wait_for_selector('#npw'); assert '#' not in k.url
    k.screenshot(path='/tmp/k-passwort.png'); k.fill('#npw', 'Fuchs7'); k.click('[type=submit]'); k.wait_for_selector('[data-act=notiert]'); k.screenshot(path='/tmp/k-notieren.png'); k.click('[data-act=notiert]')
    assert k.evaluate('level()') == 'foerder' and 'Förder' not in k.inner_text('body') and 'Vorschau' not in k.inner_text('body')
    k.click('[data-arg=howto]'); k.click('[data-act=introDone]')
    loese = lambda pg, n: pg.evaluate("n=>{for(let i=0;i<n;i++){const a=AKTEN[i];V='quiz:'+a.id;T={merkSeen:a.id};const q=AS(a.id).quiz;while(!q.done){render();if(q.i===1&&!q.f){ACT.answer(a.id+':1')}ACT.answer(a.id+':0');ACT.nextQ(a.id)}}V='hub';T={};render()}", n)
    loese(k, 3); k.evaluate("S.sec=700"); k.click('[data-act=abmelden]'); k.wait_for_selector('#lid'); k.screenshot(path='/tmp/k-login.png'); assert k.evaluate("Object.keys(localStorage).length") == 0
    # anderes Kind am selben iPad: nichts vom ersten zu sehen
    login(k, '9b-02', o[1]); k.fill('#npw', 'mond'); k.click('[type=submit]'); k.click('[data-act=notiert]'); assert k.evaluate('Object.keys(S.akten).length') == 0 and k.evaluate('level()') == 'regel'
    # Kind 1 an einem anderen iPad
    k2 = seite(b); k2.goto(APP); login(k2, '9B-01', 'Fuchs7'); k2.wait_for_selector('[data-arg="akte:a3"]:not([disabled])'); k2.screenshot(path='/tmp/k-hub.png')
    # WLAN weg: Warnung, Stand bleibt auf dem iPad, danach wird nachgeholt
    netz('aus'); loese(k2, 5); k2.click('[data-act=abmelden]'); k2.wait_for_selector('[data-act=trotzdem]'); k2.screenshot(path='/tmp/k-offline.png'); k2.click('[data-act=trotzdem]')
    login(k2, '9B-01', 'Fuchs7'); k2.wait_for_selector('text=Keine Verbindung.'); netz('an')
    login(k2, '9B-01', 'Fuchs7'); k2.wait_for_selector('[data-arg="akte:a5"]:not([disabled])'); k2.wait_for_function("syncState==='ok'&&!dirty")
    # vergessene Anmeldung an zwei iPads: das ältere wird abgemeldet und überschreibt nichts
    k3 = seite(b); k3.goto(APP); login(k3, '9B-01', 'Fuchs7'); k3.wait_for_selector('[data-arg="akte:a5"]:not([disabled])'); k3.evaluate("S.n+=50;save()"); loese(k3, 7); k3.evaluate("doSync()"); k3.wait_for_function("syncState==='ok'&&!dirty")
    k2.evaluate("save();doSync()"); k2.wait_for_selector('text=anderen iPad weitergearbeitet')
    # Lehrkraft ändert die Stufe während der Arbeit
    k3.evaluate("V='task:a5:s5';render()"); a.click('[data-a=stufe][data-id="9B-01"][data-v=av]'); a.wait_for_timeout(300); k3.evaluate("save();doSync()"); k3.wait_for_function("level()==='av'"); assert k3.evaluate("V") == 'hub' and k3.evaluate("AS('a6').quiz.done")
    # Zeit zählt nur bei Tippen; nach 10 Minuten Abmeldung
    s0 = k3.evaluate('S.sec'); k3.evaluate("lastAct=Date.now()-4*60000"); k3.wait_for_timeout(6000); assert k3.evaluate('S.sec') == s0
    k3.evaluate("lastAct=Date.now()"); k3.wait_for_timeout(6000); assert k3.evaluate('S.sec') > s0
    k3.evaluate("lastAct=Date.now()-11*60000"); k3.wait_for_selector('text=10 Minuten nicht aktiv')
    # Admin sieht den Stand
    a.click('[data-a=neu]'); a.click('[data-a=tab][data-v=uebersicht]'); a.wait_for_selector('td:has-text("Akte 7")'); a.click('[data-a=prof][data-v="9B-01"]'); a.wait_for_selector('.gitter'); a.screenshot(path='/tmp/k-profil.png', full_page=True)
    a.click('[data-a=reset]'); a.click('.over [type=submit]'); a.wait_for_selector('#karten'); a.click('[data-a=zu]')
    login(k3, '9B-01', 'Fuchs7'); k3.wait_for_selector('.fb.no')
    a.click('[data-a=zurueck]'); a.click('[data-a=tab][data-v=zugaenge]'); a.click('[data-a=klweg]'); a.fill('.over input', '9b'); a.click('.over [type=submit]'); a.wait_for_selector('nav [data-a=kl][data-v="9B"]', state='detached')
    # Vorschau
    v = seite(b); 
    for s in ['', '&stufe=foerder', '&stufe=av']:
        v.goto(APP+'?vorschau=fertig'+s); v.wait_for_selector('[data-arg="akte:a41"]')
        v.screenshot(path='/tmp/k-fertig.png', full_page=True) if not s else None
        for x in v.evaluate("AKTEN.concat(EXTRA).flatMap(a=>['akte:'+a.id,'quiz:'+a.id].concat(tasksFor(a.id).map(t=>'task:'+a.id+':'+t.id))).concat(['board','figs','avatars','timeline','mappe','verdacht','verhoer']).filter(x=>x!=='quiz:b1')"):
            if not v.evaluate("x=>{V=x;render();return app().innerText.length>40&&!/undefined/.test(app().innerText)}", x): errs.append('leer '+x)
    v.goto(APP+'?vorschau=fertig')
    for n in ['figs', 'avatars', 'verdacht', 'task:a10:l10', 'quiz:a10', 'board']: v.evaluate("x=>{V=x;render()}", n); v.screenshot(path='/tmp/k-f-'+n.replace(':', '_')+'.png', full_page=True)
    b.close()
print('ERRORS:', errs)
