// ===== Admin-Bereich. Nutzt die Aufgaben und Hilfsfunktionen der Lernseite (app.js, konto.js, fertig.js). =====
(function(){
const SEITE='https://lord1eppler.github.io/sm9-akte/', MERK='sm9admin';
const DEMO=!!URLP('demo')||/[?&]demo\b/.test(location.search);
const STUFEN=[['regel','Regel'],['foerder','Förder'],['av','AV']], ST=Object.fromEntries(STUFEN);
const $=id=>document.getElementById(id), root=()=>$('root');
let D=null, kl=null, tab='uebersicht', prof=null, profS=null, mk='inhalt', busy=false, fehler='';

async function hole(q){
  if(DEMO) return demo(q);
  const r=await api(Object.assign({at:ssGet(MERK)},q));
  if(r.err==='abgemeldet'){ ssDel(MERK); viewLogin('Deine Anmeldung ist abgelaufen. Melde dich neu an.'); }
  return r;
}
const grund=r=>r.err==='netz'?'Keine Verbindung. Versuche es noch einmal.':r.err==='projekt'?'Im Google-Programm fehlt noch die Datei Murder.gs.':'Das hat nicht geklappt. Versuche es noch einmal.';

// ---------- Fenster ----------
function dlg(h,ok){ return new Promise(res=>{ const o=document.createElement('div'); o.className='over'; o.innerHTML=`<form class="box klein">${h}<div class="zeile"><button type="button" class="btn rechts" data-x>Abbrechen</button><button type="submit" class="btn o">${ok||'OK'}</button></div></form>`; document.body.appendChild(o);
  const f=o.querySelector('form'), i=f.querySelector('input'); if(i) i.focus(); const zu=v=>{ o.remove(); res(v); };
  f.onsubmit=e=>{ e.preventDefault(); const v=[...f.querySelectorAll('input')].map(x=>x.value.trim()); zu(v.length?v:true); }; o.querySelector('[data-x]').onclick=()=>zu(null); }); }
function info(t){ const o=document.createElement('div'); o.className='over'; o.innerHTML=`<div class="box klein"><p style="margin:0">${t}</p><div class="zeile"><button class="btn o rechts">OK</button></div></div>`; document.body.appendChild(o); o.querySelector('button').onclick=()=>o.remove(); o.querySelector('button').focus(); }

// ---------- Rechnen ----------
const zeit=s=>{ const m=Math.round((s||0)/60); return m<60?m+' Min.':Math.floor(m/60)+' Std. '+String(m%60).padStart(2,'0'); };
const mitternacht=d=>new Date(d.getFullYear(),d.getMonth(),d.getDate()).getTime();
const tageHer=t=>t?Math.round((mitternacht(new Date())-mitternacht(new Date(t)))/86400000):null;
function wann(t){ if(!t) return '<span class="chip c-gray">noch nie</span>'; const d=tageHer(t), u=new Date(t).toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'}); return d<=0?'heute, '+u:d===1?'gestern, '+u:`vor ${d} Tagen`; }
const GESAMT=45; // Akte 0 bis 44, auch wenn 42–44 hier noch verschlossen sind
function pos(z){ let n=0; while(n<GESAMT&&z&&z.ak['a'+n]&&z.ak['a'+n][0]) n++; return n; }
const posText=z=>{ const p=pos(z); return p>=GESAMT?'alle gelesen':'Akte '+p; };
const summe=(z,i)=>z?Object.values(z.ak).reduce((s,a)=>s+a[i],0):0;
const median=l=>{ const a=l.slice().sort((x,y)=>x-y); return a.length?a[Math.floor((a.length-1)/2)]:0; };
const kinder=()=>D.schueler.filter(p=>p.klasse===kl).sort((a,b)=>a.nr-b.nr);
function hinweise(p,mitte){
  const z=p.z, out=[], d=tageHer(p.zuletzt);
  if(!p.zuletzt) return [['gray','noch nie angemeldet']];
  if(d>=7) out.push(['bad',`seit ${d} Tagen nicht online`]);
  if(!z) return out;
  const stau=z.sec-z.fort; if(stau>=1500&&pos(z)<GESAMT) out.push(['bad',`hängt fest: ${zeit(stau)} ohne Fortschritt`]);
  const gelesen=summe(z,1), falsch=Object.values(z.fq).reduce((s,l)=>s+l.length,0); if(gelesen>=15&&falsch/gelesen>=.5) out.push(['warn','viele Fehler im Lesecheck']);
  if(z.h>=8&&z.h/Math.max(1,pos(z))>=2) out.push(['warn','nutzt viele Hilfekarten']);
  if(mitte-pos(z)>=4) out.push(['warn',`${mitte-pos(z)} Akten hinter der Mitte`]);
  return out;
}
const chip=([c,t])=>`<span class="chip c-${c}">${esc(t)}</span>`;
// Fragen, die viele beim ersten Versuch falsch hatten
function frage(aid,k){ const a=A(aid); if(!a) return null; return k[0]==='v'?LEVELS[aid].av.quiz[+k.slice(1)]:a.quiz[+k]; }
function schwierig(ks){
  const n={};
  ks.forEach(p=>{ const z=p.z; if(!z) return; Object.entries(z.ak).forEach(([aid,a])=>{ const lv=LEVELS[aid]||{}; if(!A(aid)||A(aid).noQuiz) return; const bis=a[0]?a[2]:a[1], f=z.fq[aid]||[];
    for(let i=0;i<a[2];i++){ const k=z.st==='av'?'v'+i:z.st==='foerder'&&lv.f&&lv.f.quiz?String(lv.f.quiz[i]):String(i), w=f.includes(k); if(i>=bis&&!w) continue; const x=n[aid+':'+k]=n[aid+':'+k]||{aid,k,n:0,f:0}; x.n++; if(w) x.f++; } }); });
  return Object.values(n).filter(x=>x.f>=2&&x.n>=3&&x.f/x.n>=.3&&frage(x.aid,x.k)).sort((a,b)=>b.f/b.n-a.f/a.n||b.f-a.f).slice(0,6);
}
function barometer(ks){ const n={}; ks.forEach(p=>{ if(p.z&&p.z.v) n[p.z.v]=(n[p.z.v]||0)+1; }); return Object.entries(n).sort((a,b)=>b[1]-a[1]); }

// ---------- Rahmen ----------
function viewLogin(msg){
  root().innerHTML=`<div class="wrap" style="max-width:460px;margin-top:8vh"><div class="box spalte"><div class="zeile"><span class="tag">ADMIN</span><h1>Fallakte</h1></div>${msg?`<div class="msg">${esc(msg)}</div>`:''}
  <form id="lf" class="spalte"><label for="apw"><b>Admin-Passwort</b></label><input id="apw" type="password" autocomplete="current-password"><button class="btn o" style="justify-content:center">Anmelden</button></form><span class="kl">Es ist dasselbe Passwort wie im Admin-Bereich von LEG.</span></div></div>`;
  $('apw').focus();
  $('lf').onsubmit=async e=>{ e.preventDefault(); const b=e.target.querySelector('button'); b.disabled=true; b.textContent='Einen Moment …'; const r=await api({a:'aLogin',pw:$('apw').value});
    if(r.ok){ ssSet(MERK,r.at); laden(); } else viewLogin(r.err==='falsch'?'Das Passwort stimmt nicht.':r.err==='gesperrt'?'Zu viele Fehlversuche. Warte 10 Minuten.':r.err==='keinpasswort'?'Lege zuerst in der Google-Tabelle ein Admin-Passwort fest.':grund(r)); };
}
async function laden(){
  if(!D) root().innerHTML='<div class="wrap"><div class="box">Daten werden geladen …</div></div>';
  const r=await hole({a:'aOverview'}); if(r.err==='abgemeldet') return;
  if(!r.ok){ fehler=grund(r); if(!D){ root().innerHTML=`<div class="wrap"><div class="msg">${esc(fehler)}</div><div><button class="btn" data-a="neu">Noch einmal laden</button></div></div>`; return; } }
  else { D=r; fehler=''; if(!D.klassen.find(k=>k.id===kl)) kl=(D.klassen[0]||{}).id||null; }
  zeige();
}
function zeige(){
  const k=D.klassen.find(x=>x.id===kl), ks=k?kinder():[];
  const y=window.scrollY;
  root().innerHTML=`<div class="wrap"><header class="zeile"><span class="tag">ADMIN</span><h1>${k?'Klasse '+esc(k.name):'Fallakte'}</h1>${k?`<span class="mut">Kürzel ${esc(k.id)} · ${ks.length} Zugänge</span>`:''}<div class="zeile rechts"><button class="btn" data-a="neu">Aktualisieren</button>${DEMO?'':'<button class="btn" data-a="aus">Abmelden</button>'}</div></header>
  ${DEMO?'<div class="msg">Demo mit erfundenen Beispieldaten. Du kannst alles ausprobieren, gespeichert wird nichts.</div>':''}
  <nav class="tabs box" style="padding:6px">${D.klassen.map(x=>`<button class="${x.id===kl?'on':''}" data-a="kl" data-v="${esc(x.id)}">${esc(x.name)}</button>`).join('')}<button data-a="klneu">+ Neue Klasse</button></nav>
  ${k?`<nav class="tabs">${[['uebersicht','Übersicht'],['zugaenge','Schüler & Zugänge'],['mappe','Mappen-Kontrolle']].map(([v,t])=>`<button class="${tab===v&&!prof?'on':''}" data-a="tab" data-v="${v}">${t}</button>`).join('')}</nav>`:''}
  ${fehler?`<div class="msg">${esc(fehler)}</div>`:''}${!k?'<div class="box spalte"><h2>Willkommen!</h2><p style="margin:0">Lege zuerst eine Klasse an.</p><div><button class="btn o" data-a="klneu">Neue Klasse anlegen</button></div></div>':prof?vProfil():tab==='zugaenge'?vZugaenge(ks,k):tab==='mappe'?vMappen(ks):vUebersicht(ks)}</div>`;
  window.scrollTo(0,y);
}

// ---------- Übersicht ----------
function vUebersicht(ks){
  if(!ks.length) return '<div class="box spalte"><h2>Noch keine Zugänge</h2><p style="margin:0">Lege unter „Schüler & Zugänge“ Kennungen an und drucke die Login-Karten.</p><div><button class="btn o" data-a="tab" data-v="zugaenge">Zu den Zugängen</button></div></div>';
  const da=ks.filter(p=>p.z), mitte=median(da.map(p=>pos(p.z))), woche=ks.filter(p=>p.zuletzt&&tageHer(p.zuletzt)<7).length;
  const kpi=(l,v,s)=>`<div class="box kpi"><small>${l}</small><b>${v}</b><span class="kl">${s}</span></div>`;
  const anz=Array(GESAMT+1).fill(0); da.forEach(p=>anz[pos(p.z)]++); const max=Math.max(1,...anz);
  const reihen=ks.map(p=>({p,h:hinweise(p,mitte)})).sort((a,b)=>rang(b.h)-rang(a.h)||a.p.nr-b.p.nr);
  const sf=schwierig(ks), bar=barometer(ks), bm=bar.length?bar[0][1]:1;
  return `<div class="kpis">${kpi('Diese Woche online',`${woche} von ${ks.length}`,ks.length-woche?`${ks.length-woche} noch nie oder länger als 7 Tage nicht da`:'alle dabei')}${kpi('Mitte der Klasse',da.length?(mitte>=GESAMT?'fertig':'Akte '+mitte):'–','die Hälfte ist mindestens so weit')}${kpi('Online-Zeit im Schnitt',zeit(da.reduce((s,p)=>s+p.z.sec,0)/Math.max(1,da.length)),'pro Schüler, ohne Lesezeit im Buch')}${kpi('Eigenes Passwort',`${ks.filter(p=>!p.einmal).length} von ${ks.length}`,'haben sich eins ausgesucht')}</div>
  <section class="box spalte"><h2>Klassenstand</h2><span class="kl">Wie viele Schüler arbeiten gerade an welcher Akte?</span><div><div class="weg">${anz.map((n,i)=>`<div class="${n?'da':''}" style="height:${n/max*100}%" title="${i===GESAMT?'alle gelesen':'Akte '+i}: ${n}">${n?`<span>${n}</span>`:''}</div>`).join('')}</div><div class="wegx">${anz.map((_,i)=>`<span>${i===GESAMT?'✓':i%5===0?i:''}</span>`).join('')}</div></div></section>
  <section class="box spalte"><h2>Alle Schüler</h2><span class="kl">Wer Hilfe braucht, steht oben. Tippe auf eine Zeile für das Profil.</span><div class="scroll"><table><tr><th>Kennung</th><th>Stufe</th><th>Arbeitet an</th><th>Zuletzt online</th><th>Online-Zeit</th><th>Hinweis</th></tr>${reihen.map(({p,h})=>`<tr data-a="prof" data-v="${esc(p.id)}"><td class="nw"><b><u>${esc(p.id)}</u></b></td><td class="st ${p.stufe}">${ST[p.stufe]}</td><td class="nw">${p.z?posText(p.z):'–'}</td><td class="nw">${wann(p.zuletzt)}</td><td class="nw">${p.z?zeit(p.z.sec):'–'}</td><td><span class="zeile" style="gap:6px">${h.map(chip).join('')}</span></td></tr>`).join('')}</table></div><span class="kl">Namen stehen nicht im System, nur auf deiner Papierliste.</span></section>
  <div class="zwei"><section class="box spalte"><h2>Schwierige Fragen</h2><span class="kl">Diese Lesecheck-Fragen hatten viele beim ersten Versuch falsch.</span>${sf.length?sf.map(x=>{ const f=frage(x.aid,x.k), v=Math.round(x.f/x.n*100); return `<div><div class="zeile" style="flex-wrap:nowrap;align-items:flex-start"><span><b>${A(x.aid).title}:</b> ${f.q}<br><span class="kl">Richtig: ${f.o[0]}${f.p?` (${f.p})`:''}${x.k[0]==='v'?' · AV':''}</span></span><b class="rechts" style="white-space:nowrap">${x.f} von ${x.n}</b></div><div class="balken" style="margin-top:6px"><i style="width:${v}%"></i></div></div>`; }).join(''):'<span class="mut">Noch zu wenige Daten.</span>'}</section>
  <section class="box spalte"><div class="zeile"><h2>Verdachts-Barometer</h2>${bar.length?'<button class="btn sm rechts" data-a="beamer">Am Beamer zeigen</button>':''}</div><span class="kl">Wen verdächtigt die Klasse gerade?</span>${bar.length?bar.map(([p,n])=>`<div><div class="zeile"><span>${PERSONS[p].name}</span><b class="rechts">${n}</b></div><div class="balken"><i style="width:${n/bm*100}%;background:${PERSONS[p].color}"></i></div></div>`).join(''):'<span class="mut">Noch hat niemand einen Verdacht. Die Aufgabe kommt in Akte 13.</span>'}</section></div>`;
}
const rang=h=>h.reduce((s,x)=>s+(x[0]==='bad'?10:x[0]==='warn'?3:1),0);

// ---------- Schüler & Zugänge ----------
const seg=p=>`<div class="seg" role="group" aria-label="Stufe">${STUFEN.map(([k,t])=>`<button class="${k} ${p.stufe===k?'on':''}" data-a="stufe" data-id="${esc(p.id)}" data-v="${k}" aria-pressed="${p.stufe===k}">${t}</button>`).join('')}</div>`;
function vZugaenge(ks,k){
  const ohne=ks.filter(p=>p.einmal);
  return `<section class="box zeile"><b>Zugänge anlegen:</b><input id="anz" type="number" min="1" max="40" value="${ks.length?1:25}" style="width:90px" aria-label="Anzahl"><button class="btn o" data-a="add">Anlegen und Karten erzeugen</button>${ohne.length?`<button class="btn rechts" data-a="karten">Neue Karten für ${ohne.length} ohne eigenes Passwort</button>`:''}</section>
  ${ks.length?`<section class="box spalte"><div class="zeile"><h2>Schüler</h2><span class="kl">Stelle die Stufe ein, bevor du die Karten austeilst. Du kannst sie später ändern, der Fortschritt bleibt.</span></div><div class="scroll"><table><tr><th>Kennung</th><th>Stufe</th><th>Passwort</th><th>Zuletzt online</th><th>Online-Zeit</th><th></th></tr>${ks.map(p=>`<tr><td class="nw"><b>${esc(p.id)}</b></td><td>${seg(p)}</td><td>${p.einmal?'<span class="chip c-warn">Einmal-Passwort</span>':'<span class="chip c-ok">eigenes</span>'}</td><td class="nw">${wann(p.zuletzt)}</td><td class="nw">${p.z?zeit(p.z.sec):'–'}</td><td><div class="zeile" style="gap:6px;flex-wrap:nowrap"><button class="btn sm" data-a="prof" data-v="${esc(p.id)}">Profil</button><button class="btn sm" data-a="reset" data-v="${esc(p.id)}" style="white-space:nowrap">Passwort neu</button><button class="btn sm" data-a="del" data-v="${esc(p.id)}" aria-label="${esc(p.id)} entfernen">✕</button></div></td></tr>`).join('')}</table></div>
  <span class="kl">Passwörter kann niemand lesen, auch du nicht. Einmal-Passwörter siehst du nur direkt nach dem Anlegen. ${STUFEN.map(([s,t])=>`${t}: ${ks.filter(p=>p.stufe===s).length}`).join(' · ')}</span></section>`:''}
  <section class="box zeile"><span><b>Einheit beendet?</b> <span class="mut">Lösche die Klasse mit allen Zugängen und Spielständen.</span></span><button class="btn sm rechts" data-a="klweg">Klasse löschen</button></section>`;
}
function karten(liste){
  const k=D.klassen.find(x=>x.id===kl), o=document.createElement('div'); o.className='over'; o.id='karten';
  o.innerHTML=`<div class="box"><div class="zeile nodruck"><h2>Login-Karten</h2><span class="chip c-warn">Nur jetzt sichtbar. Bitte gleich drucken!</span><div class="zeile rechts"><button class="btn o" data-a="druck">Drucken</button><button class="btn" data-a="zu">Schließen</button></div></div><div class="karten">${liste.map(x=>`<div class="karte">${qr(SEITE+'#p='+encodeURIComponent(x.id)+'&c='+x.einmal)}<div class="t"><b style="letter-spacing:.08em;font-size:12px">FALLAKTE · ${esc(k.name)}</b><span>Kennung: <b style="font-size:19px">${esc(x.id)}</b></span><span>Einmal-Passwort: <b style="font-family:ui-monospace,Menlo,monospace;font-size:17px;letter-spacing:.08em">${x.einmal}</b></span><span style="font-size:12px" class="mut">Scanne den Code. Wähle dann ein eigenes Passwort und schreibe es hier auf:</span><span class="kl">Mein Passwort</span><span class="strich"></span></div></div>`).join('')}</div></div>`;
  document.body.appendChild(o);
}
function qr(text){ const q=new QRCode(-1,QRErrorCorrectLevel.M); q.addData(text); q.make(); const n=q.getModuleCount(), b=3; let p=''; for(let r=0;r<n;r++) for(let c=0;c<n;c++) if(q.isDark(r,c)) p+=`M${c+b},${r+b}h1v1h-1z`; return `<svg viewBox="0 0 ${n+2*b} ${n+2*b}" shape-rendering="crispEdges" role="img" aria-label="QR-Code"><rect width="100%" height="100%" fill="#fff"/><path d="${p}" fill="#000"/></svg>`; }

// ---------- Mappen-Kontrolle ----------
const mitStufe=(st,fn)=>{ const alt=S; S={level:st}; try{ return fn(); } finally{ S=alt; } };
function texte(){ // alle Aufgaben mit Blatt, mit den Stufen, in denen es sie gibt
  const m=new Map(); STUFEN.forEach(([st])=>mitStufe(st,()=>AKTEN.concat(EXTRA).forEach(a=>tasksFor(a.id).filter(papier).forEach(t=>{ const k=a.id+':'+t.id; if(!m.has(k)) m.set(k,{k,a,t,st:[]}); m.get(k).st.push(st); }))));
  return [...m.values()].map(x=>Object.assign(x,{art:frei(x.t)?'frei':/^w\d/.test(x.t.id)?'inhalt':/^eb/.test(x.t.id)?'bericht':x.t.type==='verhoer'?'verhoer':'weitere'}));
}
function vMappen(ks){
  const alle=texte(), arten=[['inhalt','Pflicht-Inhaltsangaben'],['bericht','Ermittlungsberichte'],['verhoer','Verhör-Fazits'],['weitere','Weitere Texte'],['frei','Freiwillige Inhaltsangaben']], sp=alle.filter(x=>x.art===mk);
  const kopf=x=>mk==='inhalt'||mk==='frei'?x.a.sub.replace('Kapitel','Kap.'):mk==='verhoer'?`${PERSONS[x.t.person].name}<br>${x.a.title}`:`${x.a.title}<br>${esc(x.t.title.replace('Ermittlungsbericht: ',''))}`;
  return `<section class="box spalte"><h2>Mappen-Kontrolle</h2><span class="kl">✓ heißt: Der Schüler hat den Text als fertig abgehakt. Vergleiche das beim Einsammeln mit der Mappe.</span><nav class="tabs">${arten.map(([k,t])=>`<button class="${mk===k?'on':''}" data-a="mk" data-v="${k}">${t}</button>`).join('')}</nav>
  ${ks.length?`<div class="scroll"><table class="mat"><tr><th>Kennung</th>${sp.map(x=>`<th style="white-space:normal;min-width:${mk==='inhalt'?52:96}px;vertical-align:bottom;text-transform:none" title="${esc(x.a.title+': '+x.t.title)}">${kopf(x)}</th>`).join('')}<th>Fertig</th></tr>${ks.map(p=>{ let n=0,g=0; const z=sp.map(x=>{ if(!x.st.includes(p.stufe)) return '<td class="n" title="nicht für diese Stufe"></td>'; g++; const da=p.z&&(p.z.map[x.a.id]||[]).includes(x.t.id); if(da) n++; return da?'<td class="j">✓</td>':'<td class="n">–</td>'; }).join(''); return `<tr><td class="nw"><b>${esc(p.id)}</b> <span class="st ${p.stufe}" style="font-size:12px">${ST[p.stufe]}</span></td>${z}<td class="nw"><b>${g?`${n} von ${g}`:'–'}</b></td></tr>`; }).join('')}</table></div>`:'<span class="mut">Noch keine Schüler.</span>'}
  <span class="kl">Leere Felder: Diese Aufgabe gibt es in der Stufe nicht.</span></section>${codeBox()}`;
}
function codeBox(){ return OFFEN?'':`<form id="cf" class="box zeile"><span><b>Akten 42–44</b> <span class="mut">sind auch hier verschlossen. Gib den Code ein, um ihre Aufgaben und Fragen zu sehen.</span></span><span class="zeile rechts"><input type="text" id="cin" style="width:170px" aria-label="Code" autocomplete="off" autocapitalize="characters"><button class="btn">Öffnen</button></span></form>`; }

// ---------- Profil ----------
async function oeffne(id){ prof=id; profS=null; zeige(); window.scrollTo(0,0); const r=await hole({a:'aState',id}); if(prof!==id) return; if(!r.ok){ if(r.err==='abgemeldet') return; prof=null; fehler=grund(r); } else profS=r.spielstand?fixState(r.spielstand):false; zeige(); }
function vProfil(){
  const p=D.schueler.find(x=>x.id===prof); if(!p){ prof=null; return ''; }
  const z=p.z, ks=kinder(), h=hinweise(p,median(ks.filter(x=>x.z).map(x=>pos(x.z)))), kpi=(l,v,s)=>`<div class="box kpi"><small>${l}</small><b>${v}</b><span class="kl">${s||''}</span></div>`;
  let teil='<section class="box mut">Einzelheiten werden geladen …</section>';
  if(profS===false||!z) teil='<section class="box mut">Noch kein Fortschritt gespeichert.</section>';
  else if(profS){
    const v=profS.verdacht||{}, n=pos(z), log=v.log||[], tage=Object.entries(profS.tage||{}).sort().slice(-10), tm=Math.max(1,...tage.map(x=>x[1]));
    const falsch=[]; Object.entries(profS.akten).forEach(([aid,a])=>Object.entries(a.quiz.f||{}).forEach(([k,c])=>{ const f=frage(aid,k); if(f&&c>1) falsch.push({aid,f,c}); })); falsch.sort((a,b)=>b.c-a.c);
    const hilf=[]; Object.entries(profS.akten).forEach(([aid,a])=>Object.entries(a.tasks||{}).forEach(([tid,ts])=>{ if(ts&&ts.hilf&&Object.keys(ts.hilf).length) hilf.push({a:aid.replace(/^a/,'Akte '),h:Object.keys(ts.hilf).filter(k=>HILFEN[k])}); }));
    const reihe=[]; for(let i=0;i<GESAMT;i++){ reihe.push(['a'+i,'Akte '+i]); EXTRA.filter(x=>x.after==='a'+i).forEach(x=>reihe.push([x.id,x.title])); }
    teil=`<section class="box spalte"><h2>Fortschritt</h2><div class="gitter">${reihe.filter(([id])=>z.ak[id]||id==='a'+n).map(([id,t])=>{ const a=z.ak[id]||[0,0,0,0,0,0,0], f=(a[0]||id[0]==='b')&&a[4]&&a[3]===a[4]; return `<div class="${f?'fertig':id==='a'+n?'jetzt':''}"><b>${t}</b>${f?' <span style="color:var(--okc)">✓</span>':''}<br>${id[0]==='b'?'':a[0]?'Lesecheck ✓<br>':`Lesecheck ${a[1]}${a[2]?'/'+a[2]:''}<br>`}${a[4]?`Aufgaben ${a[3]}/${a[4]}`:''}${a[5]||a[6]?`<br><span class="kl">${a[5]} Fehler · ${a[6]===1?"1 Hilfe":a[6]+" Hilfen"}</span>`:''}</div>`; }).join('')}</div></section>
    <div class="zwei"><section class="box spalte"><h2>Verdacht</h2>${log.length?`<div class="zeile">${log.map((x,i)=>`${i?'→':''} <span class="chip c-gray">${PERSONS[x.p].name} (${esc(x.nach)})</span>`).join(' ')}</div>`:'<span class="mut">Noch kein Verdacht.</span>'}${v.end?`<div><b>Endgültiger Verdacht: ${PERSONS[v.end.p].name}</b><p style="white-space:pre-wrap;margin:6px 0 0;border-left:4px solid var(--orange);padding-left:12px">${esc(v.end.txt)}</p></div>`:log.length?'<span class="kl">Der endgültige Verdacht kommt in Akte 41.</span>':''}</section>
    <section class="box spalte"><h2>Online-Zeit</h2>${tage.length?tage.map(([t,s])=>`<div class="zeile" style="flex-wrap:nowrap"><span style="width:92px;flex:none">${new Date(t+'T12:00').toLocaleDateString('de-DE',{weekday:'short',day:'numeric',month:'numeric'})}</span><div class="balken" style="flex:1"><i style="width:${s/tm*100}%"></i></div><span style="width:92px;flex:none;text-align:right">${zeit(s)}</span></div>`).join(''):'<span class="mut">Noch keine Zeiten.</span>'}<span class="kl">Gezählt wird nur, wenn in den letzten 3 Minuten getippt wurde.</span></section></div>
    ${hilf.length?`<section class="box spalte"><h2>Schreibhilfen</h2>${hilf.map(x=>`<div class="zeile"><b>${x.a}</b> ${x.h.map(k=>`<span class="chip c-gray">${HILFEN[k]}</span>`).join(' ')}</div>`).join('')}<span class="kl">Diese Hilfen hat das Kind beim Schreiben geöffnet.</span></section>`:''}
    ${falsch.length?`<section class="box spalte"><h2>Oft falsch beantwortet</h2>${falsch.slice(0,6).map(x=>`<div><b>${A(x.aid).title}:</b> ${x.f.q} <span class="chip c-warn">${x.c} Fehlversuche</span><br><span class="kl">Richtig: ${x.f.o[0]}${x.f.p?` (${x.f.p})`:''}</span></div>`).join('')}</section>`:''}`;
  }
  return `<div><button class="btn sm" data-a="zurueck">‹ Zurück</button></div><section class="box zeile"><h1>${esc(p.id)}</h1>${seg(p)}<span class="zeile" style="gap:6px">${h.map(chip).join('')}</span><button class="btn sm rechts" data-a="reset" data-v="${esc(p.id)}">Passwort neu</button></section>
  <div class="kpis">${kpi('Arbeitet an',z?posText(z):'–',z?`${summe(z,3)} Aufgaben fertig`:'')}${kpi('Zuletzt online',p.zuletzt?wann(p.zuletzt):'noch nie')}${kpi('Online-Zeit',z?zeit(z.sec):'–','ohne Lesezeit im Buch')}${kpi('Fehlversuche',summe(z,5),'im Lesecheck und in Aufgaben')}${kpi('Hilfekarten',z?z.h:0,'benutzt')}</div>${teil}`;
}

// ---------- Tippen ----------
async function stapel(liste,groesse,fn,b){ const neu=[]; for(let i=0;i<liste.length;i+=groesse){ if(b) b.textContent=`${i} von ${liste.length} fertig …`; const r=await fn(liste.slice(i,i+groesse)); if(!r.ok){ if(r.err!=='abgemeldet') info(grund(r)); break; } neu.push(...r.neu); } return neu; }
const TUN={
  neu:()=>laden(), aus(){ ssDel(MERK); D=null; prof=null; viewLogin('Du bist abgemeldet.'); },
  kl(v){ kl=v; prof=null; zeige(); }, tab(v){ tab=v; prof=null; zeige(); }, mk(v){ mk=v; zeige(); }, prof:v=>oeffne(v), zurueck(){ prof=null; zeige(); },
  async klneu(){ const v=await dlg('<h2>Neue Klasse</h2><label class="spalte" style="gap:4px"><b>Name</b><input type="text" required maxlength="40" placeholder="zum Beispiel 9a"></label><label class="spalte" style="gap:4px"><b>Kürzel für die Kennungen</b><input type="text" required maxlength="5" pattern="[A-Za-z0-9]+" placeholder="zum Beispiel 9A" style="text-transform:uppercase"></label><span class="kl">Aus dem Kürzel 9A werden die Kennungen 9A-01, 9A-02 und so weiter.</span>','Anlegen');
    if(!v) return; const r=await hole({a:'aKlasse',name:v[0],kuerzel:v[1]}); if(!r.ok) return info(r.err==='vorhanden'?'Dieses Kürzel gibt es schon.':grund(r)); kl=r.id; tab='zugaenge'; prof=null; await laden(); },
  async add(_,b){ const n=Math.max(1,Math.min(40,+$('anz').value||1)); b.disabled=true; const neu=await stapel(Array(n).fill(0),5,x=>hole({a:'aAdd',klasse:kl,anzahl:x.length}),b); await laden(); if(neu.length) karten(neu); },
  async karten(_,b){ const ids=kinder().filter(p=>p.einmal).map(p=>p.id); if(!await dlg(`<h2>Neue Karten?</h2><p style="margin:0">${ids.length} Schüler bekommen ein neues Einmal-Passwort. Schon gedruckte Karten gelten für sie dann nicht mehr.</p>`,'Karten erzeugen')) return; b.disabled=true; const neu=await stapel(ids,5,x=>hole({a:'aReset',ids:x}),b); await laden(); if(neu.length) karten(neu); },
  async reset(v){ if(!await dlg(`<h2>Neues Passwort für ${esc(v)}?</h2><p style="margin:0">Das alte Passwort gilt dann nicht mehr. Du bekommst eine neue Karte zum Drucken. Der Fortschritt bleibt.</p>`,'Neue Karte')) return; const r=await hole({a:'aReset',id:v}); if(!r.ok) return info(grund(r)); await laden(); karten(r.neu); },
  async del(v){ const r0=await dlg(`<h2>${esc(v)} entfernen?</h2><p style="margin:0">Der Zugang und der ganze Fortschritt werden endgültig gelöscht.</p>`,'Endgültig löschen'); if(!r0) return; const r=await hole({a:'aDelete',id:v}); if(!r.ok) return info(grund(r)); laden(); },
  async klweg(){ const v=await dlg(`<h2>Klasse löschen?</h2><p style="margin:0">Alle Zugänge und Spielstände werden endgültig gelöscht. Tippe zur Sicherheit das Kürzel <b>${esc(kl)}</b> ein.</p><input type="text" aria-label="Kürzel" autocapitalize="characters">`,'Endgültig löschen'); if(!v) return; if(v[0].toUpperCase()!==kl) return info('Das Kürzel stimmt nicht. Es wurde nichts gelöscht.'); const r=await hole({a:'aKlasseWeg',id:kl}); if(!r.ok) return info(grund(r)); kl=null; laden(); },
  async stufe(v,b){ const p=D.schueler.find(x=>x.id===b.dataset.id); if(p.stufe===v) return; const alt=p.stufe; p.stufe=v; zeige(); const r=await hole({a:'aStufe',id:p.id,stufe:v}); if(!r.ok){ p.stufe=alt; zeige(); if(r.err!=='abgemeldet') info(grund(r)); } },
  druck:()=>window.print(), zu(){ $('karten').remove(); },
  beamer(){ const bar=barometer(kinder()), m=bar[0][1], o=document.createElement('div'); o.className='beamer'; o.innerHTML=`<div class="zeile"><h1 style="font-size:min(6vh,5vw)">Wen verdächtigt ihr?</h1><button class="btn rechts" data-a="beamerzu">Schließen</button></div>${bar.map(([p,n])=>`<div class="r"><span>${PERSONS[p].name}</span><div class="balken"><i style="width:${n/m*100}%;background:${PERSONS[p].color}"></i></div><span>${n}</span></div>`).join('')}`; document.body.appendChild(o); },
  beamerzu(){ document.querySelector('.beamer').remove(); }
};
document.addEventListener('click',async e=>{ const b=e.target.closest('[data-a]'); if(!b||b.disabled||busy) return; const wartet=['add','karten','reset','del','klweg','klneu'].includes(b.dataset.a); if(wartet) busy=true; try{ await TUN[b.dataset.a](b.dataset.v,b); } finally{ if(wartet) busy=false; } });
document.addEventListener('submit',async e=>{ if(e.target.id!=='cf') return; e.preventDefault(); const c=await aufschliessen($('cin').value); if(!c) return info('Der Code stimmt nicht.'); ssSet('sm9schluessel',c); zeige(); });

// ---------- Demo: erfundene Klasse, aus der echten Aufgabenlogik berechnet ----------
let demoD=null, demoS={};
function demoBauen(){
  let r=7; const z=()=>(r=(r*16807)%2147483647)/2147483647; demoD={klassen:[{id:'9A',name:'9a'}],schueler:[]}; const alt=S;
  for(let i=1;i<=24;i++){
    const id='9A-'+String(i).padStart(2,'0'), stufe=[4,9,17,21].includes(i)?'foerder':[12,20].includes(i)?'av':'regel', nie=i===23, bis=nie?0:i===7?6:i===15?31:i===3?43:14+Math.floor(z()*z()*16), her=i===11?9*86400000:i===16?8*86400000:Math.floor(z()*3)*86400000+z()*4*3600000;
    let zs=null, zuletzt=null;
    if(!nie){ S=newState(id); S.level=stufe; S.intro=true; allesLoesen(bis+(bis>13?1:0)); zuletzt=new Date(Date.now()-her).toISOString();
      const schwach=i===7||i===19, n=AKTEN.length; S.sec=0;
      AKTEN.slice(0,bis).forEach((a,ai)=>{ const q=AS(a.id).quiz; q.f={}; quizItems(a).forEach((_,k)=>{ const key=qKey(a.id,k), schwer=(a.id+key).split('').reduce((s,c)=>(s*31+c.charCodeAt(0))%97,7)<9; if(z()<(schwer?.62:schwach?.55:.13)){ q.f[key]=1+Math.floor(z()*2.4); q.fails+=q.f[key]; } });
        tasksFor(a.id).forEach(t=>{ const ts=TS(a.id,t.id); ts.fails=Math.floor(z()*z()*4); if(papier(t)&&(z()<.12||ai===bis-1)) ts.done=false; }); const h=Math.floor(z()*(schwach?4:1.5)); for(let k=0;k<h;k++) S.help.push({a:a.id,t:'quiz'}); S.sec+=(9+z()*9)*60; });
      const naechste=AKTEN[bis]; if(naechste&&bis<n){ const q=AS(naechste.id).quiz; q.i=Math.floor(z()*Math.min(6,quizItems(naechste).length)); }
      S.fort=S.sec; if(i===7) S.sec+=2100; if(i===3) S.verdacht.end&&(S.verdacht.end.txt=BEISPIEL_VERDACHT.regel);
      if(S.verdacht&&!S.verdacht.end){ const p=['chloe','fergus','ellison','chloe','marlowe','izzy','kassidy','chloe','fergus'][Math.floor(z()*9)]; if(p!==S.verdacht.p){ S.verdacht.p=p; S.verdacht.log.push({p,nach:AKTEN[bis-1].title}); } }
      let rest=S.sec; const d=new Date(zuletzt); S.tage={}; while(rest>60){ if(d.getDay()%6){ const s=Math.min(rest,(25+z()*35)*60); S.tage[d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')]=Math.round(s); rest-=s; } d.setDate(d.getDate()-1); }
      zs=zusammenfassung(); demoS[id]=S; }
    demoD.schueler.push({id,klasse:'9A',nr:i,stufe,einmal:nie||i===24&&false,zuletzt,z:zs});
  }
  S=alt; T={}; V='login';
}
function demo(q){
  const otp=()=>Array.from({length:6},()=>'ACDEFHJKLMNPRTUVWXY34679'[Math.floor(Math.random()*24)]).join(''), weg=id=>{ demoD.schueler=demoD.schueler.filter(p=>p.id!==id); };
  if(!demoD) demoBauen();
  switch(q.a){
    case 'aOverview': return Object.assign({ok:true},JSON.parse(JSON.stringify(demoD)));
    case 'aState': return {ok:true,spielstand:demoS[q.id]?JSON.parse(JSON.stringify(demoS[q.id])):null};
    case 'aKlasse': { const id=q.kuerzel.toUpperCase(); if(demoD.klassen.find(k=>k.id===id)) return {ok:false,err:'vorhanden'}; demoD.klassen.push({id,name:q.name}); return {ok:true,id}; }
    case 'aKlasseWeg': demoD.klassen=demoD.klassen.filter(k=>k.id!==q.id); demoD.schueler=demoD.schueler.filter(p=>p.klasse!==q.id); return {ok:true};
    case 'aAdd': { let nr=Math.max(0,...demoD.schueler.filter(p=>p.klasse===q.klasse).map(p=>p.nr)); const neu=[]; for(let i=0;i<q.anzahl;i++){ nr++; const id=q.klasse+'-'+String(nr).padStart(2,'0'); demoD.schueler.push({id,klasse:q.klasse,nr,stufe:'regel',einmal:true,zuletzt:null,z:null}); neu.push({id,nr,einmal:otp()}); } return {ok:true,neu}; }
    case 'aReset': return {ok:true,neu:(q.ids||[q.id]).map(id=>{ const p=demoD.schueler.find(x=>x.id===id); p.einmal=true; return {id,nr:p.nr,einmal:otp()}; })};
    case 'aStufe': demoD.schueler.find(p=>p.id===q.id).stufe=q.stufe; return {ok:true};
    case 'aDelete': weg(q.id); return {ok:true};
  }
  return {ok:false};
}

(async()=>{ const k=ssGet('sm9schluessel'); if(k) await aufschliessen(k); if(DEMO||ssGet(MERK)) laden(); else viewLogin(); })();
})();
