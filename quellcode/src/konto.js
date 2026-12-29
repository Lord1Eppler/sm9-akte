// ===== Konto: Login, eigenes Passwort, Speichern in der Google-Tabelle, Abmelden, Online-Zeit =====
let STILL=false;                       // true: nichts zeichnen und nichts speichern (Vorschau „alles gelöst“ wird aufgebaut)
let ME=null;                           // {token, id} der angemeldeten Person
const SITZUNG='sm9sitzung', IDLE_MS=10*60*1000, PAUSE_MS=3*60*1000;
let lastAct=Date.now(), dirty=false, syncing=null, syncT=null, syncState='ok';
function ssGet(k){ try{ return sessionStorage.getItem(k); }catch(e){ return null; } }
function ssSet(k,v){ try{ sessionStorage.setItem(k,v); }catch(e){} }
function ssDel(k){ try{ sessionStorage.removeItem(k); }catch(e){} }

async function api(q){
  const ctl=new AbortController(), t=setTimeout(()=>ctl.abort(),25000);
  try{ const r=await fetch(API_URL,{method:'POST',body:JSON.stringify(Object.assign({project:'murder'},q)),signal:ctl.signal}); return await r.json(); }
  catch(e){ return {ok:false,err:'netz'}; } finally{ clearTimeout(t); }
}
// Zählt fertige Schritte: Ändert sich die Zahl, wird schnell gespeichert
function fortschritt(){ let n=0; Object.values(S.akten).forEach(a=>{ n+=a.quiz.i+(a.quiz.done?1:0)+(a.kurz?1:0); Object.values(a.tasks).forEach(t=>{ n+=(t.done?1:0)+(t.got||[]).length+(t.i||0); }); }); return n; }
let fpAlt=null;
function save(){
  if(STILL||!S||FERTIG()) return;
  S.n=(S.n||0)+1; S.updated=new Date().toISOString();
  const fp=fortschritt(), neu=fpAlt!==null&&fp!==fpAlt; fpAlt=fp; if(neu) S.fort=S.sec||0;
  lsSet(KEY+S.code,JSON.stringify(S));
  if(ME) syncIn(neu?3000:30000);
}
function syncIn(ms){ dirty=true; if(syncState==='ok') zeigeSync('wait'); const wann=Date.now()+ms; if(syncT&&syncT.wann<=wann) return; if(syncT) clearTimeout(syncT.id); syncT={wann,id:setTimeout(()=>{ syncT=null; doSync(); },ms)}; }
function syncText(){ return syncState==='ok'?'gespeichert ✓':syncState==='off'?'<b style="color:var(--bad)">keine Verbindung</b>':'speichert …'; }
function zeigeSync(z){ syncState=z; const e=document.getElementById('syncinfo'); if(e) e.innerHTML=syncText(); }
function doSync(){ if(!syncing) syncing=syncJetzt().finally(()=>{ syncing=null; }); return syncing; }
async function syncJetzt(){
  if(!ME||!dirty) return true;
  dirty=false; const r=await api({a:'sync',token:ME.token,spielstand:S,zusammenfassung:zusammenfassung()});
  if(!ME) return true;
  if(r.ok){ if(!dirty) zeigeSync('ok'); sitzungMerken(); if(setzeStufe(r.stufe)){ save(); T={}; V='hub'; render(); } return true; }
  dirty=true;
  if(r.err==='aelter'){ lsDel(KEY+S.code); dirty=false; raus('Du hast auf einem anderen iPad weitergearbeitet. Melde dich neu an.'); return false; }
  if(r.err==='abgemeldet'){ raus('Deine Anmeldung ist abgelaufen. Melde dich neu an. Dein Fortschritt ist noch da.'); return false; }
  zeigeSync('off'); syncIn(20000); return false;
}
// Kurzfassung des Spielstands für den Admin-Bereich
function zusammenfassung(){
  const ak={}, fq={}, map={};
  AKTEN.concat(EXTRA).forEach(a=>{ const st=S.akten[a.id]; if(!st) return; const q=st.quiz, tl=pflicht(a.id), all=tasksFor(a.id);
    const f=q.fails+Object.values(st.tasks).reduce((s,t)=>s+(t.fails||0),0), h=S.help.filter(x=>x.a===a.id).length, d=tl.filter(t=>(st.tasks[t.id]||{}).done).length;
    if(!q.done&&!q.i&&!f&&!h&&!d&&!st.kurz) return;
    ak[a.id]=[q.done?1:0,q.i,a.noQuiz?0:quizItems(a).length,d,tl.length,f,h];
    if(q.f) fq[a.id]=Object.keys(q.f);
    const p=all.filter(t=>papier(t)&&(st.tasks[t.id]||{}).done).map(t=>t.id); if(p.length) map[a.id]=p; });
  const v=S.verdacht||{};
  return {st:level(), sec:Math.round(S.sec||0), fort:Math.round(S.fort||0), tage:S.tage, ak, fq, map, v:v.p||null, end:v.end?v.end.p:null, h:S.help.length};
}
// Aufgaben, bei denen am Ende ein Blatt in die Mappe kommt
function papier(t){ return ['summary','bericht','blatt','char','verhoer','verdacht','cloze','schreib'].includes(t.type); }

// Stufe kommt von der Lehrkraft. Bei einem Wechsel bleibt alles Fertige; Angefangenes beginnt neu, weil die Karten andere Nummern haben.
function setzeStufe(st){
  if(!st||S.level===st) return false; const alt=S.level; S.level=st; if(!alt) return false;
  Object.values(S.akten).forEach(a=>{ if(!a.quiz.done) a.quiz.i=0; Object.values(a.tasks).forEach(t=>{ if(!t.done) ['got','i','found','checks','built'].forEach(k=>delete t[k]); }); });
  return true;
}

// ---------- Ansichten ----------
function loginRahmen(h){ return `<div style="max-width:560px;margin:40px auto"><p class="muted" style="letter-spacing:.2em;font-weight:800;text-align:center">FALLAKTE · ASHWOOD MANOR</p><h1 style="text-align:center">Suddenly a Murder</h1><div class="panel" style="margin-top:24px">${h}</div></div>`; }
function viewLogin(){
  return loginRahmen(`${T.loginMsg?`<div class="fb" style="background:var(--panel2);border:1px solid var(--line);margin-top:0">${T.loginMsg}</div>`:''}<p>Nimm deine Login-Karte. Dort steht alles, was du brauchst.</p>
  <form data-form="login" autocomplete="off"><label class="lbl" for="lid">Kennung</label><input class="feld" id="lid" maxlength="12" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" placeholder="zum Beispiel 9A-04" value="${esc(T.lid||'')}">
  <label class="lbl" for="lpw">Passwort</label><input class="feld" id="lpw" type="password" maxlength="40" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false">
  <button type="button" class="btn ghost small" data-act="pwZeigen" style="margin-bottom:16px">Passwort anzeigen</button>
  ${T.loginErr?`<div class="fb no">${T.loginErr}</div>`:''}<button class="btn" type="submit" style="width:100%">Anmelden</button></form>
  <p class="muted" style="margin:16px 0 0">Passwort vergessen? Frag deine Lehrkraft. Du bekommst dann eine neue Karte.</p>`);
}
function viewPasswort(){
  return loginRahmen(`<h2>Dein eigenes Passwort</h2><p>Das Passwort auf der Karte gilt nur einmal. Denke dir jetzt ein eigenes Passwort aus.</p>
  <ul style="padding-left:22px;margin-top:0"><li>Es hat mindestens 4 Zeichen.</li><li>Nimm kein Passwort, das du schon woanders benutzt.</li></ul>
  <form data-form="passwort" autocomplete="off"><label class="lbl" for="npw">Neues Passwort</label><input class="feld" id="npw" type="text" maxlength="40" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false">
  ${T.pwErr?`<div class="fb no">${T.pwErr}</div>`:''}<button class="btn" type="submit" style="width:100%">Passwort speichern</button></form>`);
}
function viewNotieren(){
  return loginRahmen(`<h2>Schreibe es auf</h2><p>Schreibe dein Passwort jetzt auf deine Login-Karte. Achte auf große und kleine Buchstaben.</p>
  <div class="card" style="text-align:center;margin-bottom:16px"><span class="muted">Kennung</span><br><b style="font-size:24px">${esc(S.code)}</b><br><span class="muted">Mein Passwort</span><br><b style="font-size:30px;font-family:ui-monospace,Menlo,monospace">${esc(T.neuPw||'')}</b></div>
  <button class="btn" data-act="notiert" style="width:100%">Ich habe es aufgeschrieben</button>`);
}

// ---------- Aktionen ----------
Object.assign(ACT,{
  pwZeigen(){ const f=document.getElementById('lpw'), z=f.type==='password'; f.type=z?'text':'password'; document.querySelector('[data-act=pwZeigen]').textContent=z?'Passwort verbergen':'Passwort anzeigen'; },
  notiert(){ T={}; V=S.intro?'hub':'intro'; render(); },
  async abmelden(){
    T.modal='<div class="modal"><div class="panel"><h2>Einen Moment …</h2><p>Dein Fortschritt wird gespeichert.</p></div></div>'; render();
    if(syncing) await syncing; if(dirty) await doSync(); if(!ME) return;
    if(!dirty){ raus('Du bist abgemeldet. Dein Fortschritt ist gespeichert.'); return; }
    T.modal='<div class="modal"><div class="panel"><h2>Keine Verbindung</h2><p>Dein Fortschritt konnte noch nicht gespeichert werden. <b>Er ist im Moment nur auf diesem iPad.</b> Prüfe das WLAN und versuche es noch einmal.</p><div class="row"><button class="btn" data-act="abmelden">Noch einmal versuchen</button><button class="btn ghost" data-act="closeModal">Weiterarbeiten</button></div><p class="muted" style="margin:16px 0 0">Es geht nicht? Sag deiner Lehrkraft Bescheid. Melde dich beim nächsten Mal wieder an diesem iPad an.</p><button class="btn ghost small" data-act="trotzdem">Trotzdem abmelden</button></div></div>'; render();
  },
  trotzdem(){ raus('Du bist abgemeldet. Dein letzter Fortschritt ist nur auf diesem iPad. Melde dich beim nächsten Mal wieder hier an.'); }
});
// Abmelden lädt die Seite neu. So bleibt nichts vom vorigen Kind im Speicher, auch nicht die aufgeschlossenen letzten Akten.
function raus(msg){
  const m=ME; ME=null; lsDel(SITZUNG); if(!dirty&&S) lsDel(KEY+S.code);
  if(m) try{ fetch(API_URL,{method:'POST',body:JSON.stringify({project:'murder',a:'logout',token:m.token}),keepalive:true}).catch(()=>{}); }catch(e){}
  ssSet('sm9meldung',msg); location.reload();
}
function sitzungMerken(){ if(ME) lsSet(SITZUNG,JSON.stringify({token:ME.token,id:ME.id,lastAct})); }
async function anmelden(id,pw){
  id=String(id||'').trim().toUpperCase(); T.lid=id; T.loginMsg='';
  if(!id||!pw){ T.loginErr='Gib deine Kennung und dein Passwort ein.'; V='login'; render(); return; }
  V='warten'; render(); const r=await api({a:'login',id,pw});
  if(!r.ok){ T.loginErr=r.err==='gesperrt'?'Zu viele falsche Versuche. Warte 10 Minuten oder frag deine Lehrkraft.':r.err==='falsch'?'<b>Kennung oder Passwort stimmt nicht.</b> Prüfe jeden Buchstaben und jede Zahl auf deiner Karte.':'<b>Keine Verbindung.</b> Prüfe das WLAN und versuche es noch einmal.'; V='login'; render(); return; }
  ME={token:r.token,id:r.id}; lastAct=Date.now(); T={};
  let lokal=null; try{ lokal=JSON.parse(lsGet(KEY+r.id)||'null'); }catch(e){}
  const da=r.spielstand; S=lokal&&(!da||(lokal.n||0)>(da.n||0))?lokal:(da||newState(r.id)); S.code=r.id; fixState(S); fpAlt=fortschritt();
  const nachholen=S===lokal; const w=setzeStufe(r.stufe); if(w||nachholen) save(); else lsSet(KEY+S.code,JSON.stringify(S)); if(nachholen) syncIn(1000);
  sitzungMerken(); if(S.schluessel) await aufschliessen(S.schluessel);
  V=r.mussAendern?'passwort':S.intro?'hub':'intro'; if(r.mussAendern) lsDel(SITZUNG); render();
}
document.addEventListener('submit', async e=>{
  const f=e.target.dataset.form; if(f!=='login'&&f!=='passwort') return; e.preventDefault();
  if(f==='login') return anmelden(document.getElementById('lid').value,document.getElementById('lpw').value);
  const pw=document.getElementById('npw').value.trim();
  if(pw.length<4){ T.pwErr='Dein Passwort braucht mindestens 4 Zeichen.'; render(); return; }
  e.target.querySelector('[type=submit]').disabled=true; const r=await api({a:'setPw',token:ME.token,pw});
  if(!r.ok){ T.pwErr=r.err==='abgemeldet'?'Deine Anmeldung ist abgelaufen. Lade die Seite neu.':'<b>Keine Verbindung.</b> Versuche es noch einmal.'; render(); return; }
  T={neuPw:pw}; sitzungMerken(); V='notieren'; render();
});

// ---------- Uhr: zählt nur, wenn die Seite sichtbar ist und in den letzten 3 Minuten getippt wurde ----------
function ladeStart(){
  ['pointerdown','keydown'].forEach(x=>document.addEventListener(x,()=>{ lastAct=Date.now(); },true));
  let t0=Date.now(), seit=0;
  setInterval(()=>{ const jetzt=Date.now(), d=Math.min(10,(jetzt-t0)/1000); t0=jetzt; if(!ME) return;
    if(jetzt-lastAct>IDLE_MS){ ausgeloggt(); return; }
    if(document.visibilityState!=='visible'||jetzt-lastAct>PAUSE_MS||['passwort','notieren'].includes(V)) return;
    S.sec=(S.sec||0)+d; const x=new Date(), tag=x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0'); S.tage=S.tage||{}; S.tage[tag]=Math.round((S.tage[tag]||0)+d);
    seit+=d; if(seit>=60){ seit=0; save(); sitzungMerken(); } },5000);
  document.addEventListener('visibilitychange',()=>{ if(!ME) return; if(document.visibilityState==='hidden'){ sitzungMerken(); if(dirty) doSync(); } else if(Date.now()-lastAct>IDLE_MS) ausgeloggt(); });
  window.addEventListener('online',()=>{ if(ME&&dirty) doSync(); });
}
let gehtRaus=false;
async function ausgeloggt(){ if(gehtRaus) return; gehtRaus=true; if(dirty) await doSync(); if(ME) raus(dirty?'Du warst 10 Minuten nicht aktiv. Dein letzter Fortschritt ist nur auf diesem iPad. Melde dich hier wieder an.':'Du warst 10 Minuten nicht aktiv. Dein Fortschritt ist gespeichert.'); }

async function boot(){
  if(PV()){ const k=ssGet('sm9schluessel'); if(k) await aufschliessen(k); startPreview(); render(); return; }
  ['sm9schluessel',KEY+'last'].forEach(lsDel); ladeStart();
  T.loginMsg=ssGet('sm9meldung')||''; ssDel('sm9meldung');
  const h=new URLSearchParams(location.hash.slice(1));
  if(h.get('p')){ history.replaceState(null,'',location.pathname+location.search); lsDel(SITZUNG); if(h.get('c')) return anmelden(h.get('p'),h.get('c')); T.lid=h.get('p'); render(); return; }
  let s=null; try{ s=JSON.parse(lsGet(SITZUNG)||'null'); }catch(e){}
  if(s&&s.token&&Date.now()-s.lastAct<IDLE_MS){
    let st=null; try{ st=JSON.parse(lsGet(KEY+s.id)||'null'); }catch(e){}
    if(st){ ME={token:s.token,id:s.id}; S=fixState(st); fpAlt=fortschritt(); if(S.schluessel) await aufschliessen(S.schluessel); V=S.intro?'hub':'intro'; render(); syncIn(1000); return; }
  }
  if(s) lsDel(SITZUNG); render();
}
