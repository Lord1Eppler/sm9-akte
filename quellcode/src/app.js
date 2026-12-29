// ===== Logik =====
const KEY = 'sm9akte:';
let S = null;          // gespeicherter Stand
let V = 'login';       // aktuelle Ansicht
let T = {};            // vorübergehender Zustand (nicht gespeichert)
const app = () => document.getElementById('app');

function lsGet(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }
function lsSet(k,v){ try{ localStorage.setItem(k,v); }catch(e){} }
function lsDel(k){ try{ localStorage.removeItem(k); }catch(e){} }

function newState(code){ return {code, intro:false, akten:{}, avatars:{}, clues:{}, rels:[], timeline:[], links:[], traits:{}, motive:{}, verhoer:{}, verdacht:null, help:[], n:0, sec:0, fort:0, tage:{}, updated:null}; }
function fixState(st){ ['akten','avatars','clues','traits','motive','verhoer'].forEach(k=>{ if(!st[k]) st[k]={}; }); ['rels','timeline','links','help'].forEach(k=>{ if(!st[k]) st[k]=[]; }); return st; }
// Hängt einen Eintrag nur an, wenn es ihn noch nicht gibt (z. B. nach einem Wechsel der Stufe)
function einmal(liste,x){ if(!liste.some(y=>(y.t||y.q)===(x.t||x.q)&&y.p===x.p)) liste.push(x); }
function A(id){ return AKTEN.find(a=>a.id===id) || EXTRA.find(a=>a.id===id); }
function AS(id){ if(!S.akten[id]) S.akten[id]={quiz:{i:0,done:false,score:0,fails:0}, tasks:{}}; return S.akten[id]; }
function TS(aid,tid){ const a=AS(aid); if(!a.tasks[tid]) a.tasks[tid]={done:false,fails:0}; return a.tasks[tid]; }
// Lehrer-Vorschau ohne Login: ?vorschau=offen (alle Akten offen) und ?vorschau=fertig (alles gelöst), dazu &stufe=foerder oder av
function URLP(k){ try{ return new URLSearchParams(location.search).get(k); }catch(e){ return null; } }
function PV(){ return !window.ADMIN && ['offen','fertig'].includes(URLP('vorschau')); }
function FERTIG(){ return PV() && URLP('vorschau')==='fertig'; }
function TEAM(){ return !!window.TEAM_SEITE; } // Seite /team/ für Kolleginnen: „Neu im Ermittlungsteam“
function ZEIG(aid){ return FERTIG() || (TEAM() && aid!=='a20'); } // hier sind die Lösungen sichtbar
function level(){ if(PV()||TEAM()){ const u=URLP('stufe'); return u==='foerder'||u==='av'?u:'regel'; } return (S&&S.level)||'regel'; }
function quizItems(a){
  const L=level(), lv=LEVELS[a.id]||{};
  if(L==='av' && lv.av) return lv.av.quiz;
  if(L==='foerder' && lv.f && lv.f.quiz) return lv.f.quiz.map(i=>Object.assign({},a.quiz[i],{q:a.quiz[i].q+' ('+a.quiz[i].p+')', o:a.quiz[i].o.slice(0,2)}));
  return a.quiz;
}
// Schlüssel einer Lesecheck-Frage: Nummer der Regel-Frage, bei AV „v“ + Nummer
function qKey(aid,i){ const L=level(), lv=LEVELS[aid]||{}; return L==='av'&&lv.av?'v'+i:L==='foerder'&&lv.f&&lv.f.quiz?String(lv.f.quiz[i]):String(i); }
function tasksFor(aid){
  const a=A(aid), L=level(), lv=LEVELS[aid]||{};
  if(L==='av' && lv.av && lv.av.tasks) return lv.av.tasks;
  if(L==='av'){ const out=a.tasks.filter(t=>t.type==='build'||t.type==='endverdacht'||t.type==='schreib'); const c=a.tasks.find(t=>t.type==='clues'&&!t.store); if(c && lv.av && lv.av.clues) out.push(Object.assign({},c,{items:lv.av.clues, izzy:'Tippe ein Indiz an. Tippe dann die Person an.'})); if(lv.av && lv.av.motive) a.tasks.forEach(t=>{ if(t.store==='motive') out.push(Object.assign({},t,{items:lv.av.motive, izzy:'Ein Motiv ist ein Grund. Wer hatte einen Grund, wütend auf Blaine zu sein? Tippe eine Karte an. Tippe dann die Person an.'})); if(t.type==='verdacht') out.push(Object.assign({},t,{izzy:'Wer war es? Was glaubst du? Es gibt noch kein Richtig oder Falsch.'})); }); if(lv.av && lv.av.verh) a.tasks.forEach(t=>{ const w=lv.av.verh[t.id]; if(w) out.push(Object.assign({},t,w,{easy:true})); }); if(lv.av && lv.av.aussagen) a.tasks.forEach(t=>{ if(t.type==='clues' && t.store==='none') out.push(Object.assign({},t,{items:lv.av.aussagen, izzy:lv.av.aussagenText||'Lies die Karte. Wer hat das zur Polizei gesagt? Tippe die Karte an. Tippe dann die Person an.'})); if(t.type==='verdacht') out.push(Object.assign({},t,{izzy:'Wer war es? Was glaubst du jetzt? Du darfst deine Meinung ändern. Es gibt noch kein Richtig oder Falsch.'})); }); if(lv.av && lv.av.steck) out.push({type:'cloze', id:'k'+aid.slice(1), title:'Steckbrief: '+PERSONS[lv.av.steck.person].name, cloze:lv.av.steck}); const x=out.findIndex(t=>t.type==='schreib'); if(x>=0) out.push(out.splice(x,1)[0]); return out; }
  if(L!=='foerder' || !lv.f) return a.tasks;
  const f=lv.f, pick=(t,ids)=>ids?Object.assign({},t,{items:ids.map(i=>t.items[i])}):t;
  return a.tasks.map(t=>{
    if(t.type==='mc') return Object.assign({},pick(t,f.items&&f.items[t.id]),{reveal:false, items:((f.items&&f.items[t.id])||t.items.map((_,i)=>i)).map(i=>Object.assign({},t.items[i],{q:t.items[i].q+(t.items[i].p?' ('+t.items[i].p+')':''), o:t.items[i].o.slice(0,2)}))});
    if(t.type==='fehler') return Object.assign({},t,{marked:true});
    if(t.type==='verhoer') return Object.assign({},t,{showP:true, starts:(f.verh||{})[t.id], items:t.items.map(x=>x.o?Object.assign({},x,{o:x.o.slice(0,2)}):x)});
    if(f.items && f.items[t.id]) return pick(t,f.items[t.id]);
    if(t.type==='steps') return pick(t,f.steps);
    if(t.type==='summary' && f.cloze) return Object.assign({},t,{type:'cloze',cloze:f.cloze});
    if(t.type==='bericht') return Object.assign({},t,{type:'cloze',cloze:Object.assign({sheet:'Schreibe diesen Bericht jetzt auf ein Blatt. Lege das Blatt danach in deine Mappe.',doneLabel:'Bericht fertig'},t.foerder)});
    if(t.type==='clues') return pick(t,f.clues);
    if(t.type==='traits') return pick(t,f.traits);
    if(t.type==='link') return pick(t,f.links);
    return t;
  });
}
// Pflicht sind nur die Inhaltsangaben aus PFLICHT_W (schreiben.js), nach Klassenarbeit 1 dann die Ermittlungsberichte
function frei(t){ return /^w\d+$/.test(t.id) && !PFLICHT_W.includes(+t.id.slice(1)); }
function pflicht(aid){ return tasksFor(aid).filter(t=>!frei(t)); }
function REQ(pid,aid,tid){ const t=aid?TK(aid,tid):null; return (t&&t.req&&t.req[pid])||AV_REQ[pid]; }
function TK(aid,tid){ return tasksFor(aid).find(x=>x.id===tid); }
function logHelp(aid,ctx){ (S.help=S.help||[]).push({a:aid,t:ctx,at:new Date().toISOString()}); save(); }
function akteOpen(i){ return TEAM() ? i<=20 : PV() || i===0 || (AS(AKTEN[i-1].id).quiz.done && endOk(i)); }
// Nach einer Akte mit „endverdacht“ öffnet sich die nächste erst, wenn der Verdacht festgelegt ist
function endOk(i){ const v=i>0&&AKTEN[i-1]; return !v || v.tasks.filter(t=>t.type==='endverdacht').every(t=>TS(v.id,t.id).done); }
// ---------- Verschlossene Akten: Inhalt liegt nur verschlüsselt in GEHEIM, der Code kommt von der Lehrkraft ----------
let OFFEN=false;
function codeOpen(){ const n=AKTEN.length; return PV() || (AS(AKTEN[n-1].id).quiz.done && endOk(n)); }
async function aufschliessen(code){
  const c=(code||'').toUpperCase().replace(/[^A-Z0-9]/g,''), b=x=>Uint8Array.from(atob(x),y=>y.charCodeAt(0));
  if(!c) return false;
  try{
    const k0=await crypto.subtle.importKey('raw',new TextEncoder().encode(c),'PBKDF2',false,['deriveKey']);
    const k=await crypto.subtle.deriveKey({name:'PBKDF2',salt:b(GEHEIM.s),iterations:GEHEIM.n,hash:'SHA-256'},k0,{name:'AES-GCM',length:256},false,['decrypt']);
    const g=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b(GEHEIM.i)},k,b(GEHEIM.c)))).daten;
    if(OFFEN) return c;
    g.akten.forEach(a=>{ if(a.merk==='PERSPEKTIVE') a.merk=MERK_PERSPEKTIVE; AKTEN.push(a); });
    g.extra.forEach(a=>EXTRA.push(a)); Object.assign(LEVELS,g.levels);
    Object.keys(g.gloss).forEach(x=>{ GLOSSAR[x]=Object.assign({},g.gloss[x],{re:new RegExp(g.gloss[x].re)}); });
    OFFEN=true; return c;
  }catch(e){ return false; }
}
function viewCode(){
  return topBar()+back('hub','Alle Akten')+`<div style="max-width:560px;margin:20px auto;text-align:center"><h1>Verschlossen</h1><div class="panel"><p>Für die letzten Akten brauchst du einen Code.<br><span class="muted">Du bekommst ihn von deiner Lehrkraft.</span></p>
  <form data-form="code" class="row" style="justify-content:center"><input class="codein" id="keyin" style="width:260px" maxlength="16" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" placeholder="Code eintippen" aria-label="Code"><button class="btn" type="submit">Öffnen</button></form>${T.codeErr?`<div class="fb no">${T.codeErr}</div>`:''}</div></div>`;
}
// Wichtiger Hinweis nach dem Lesecheck (rot umrandet, verschwindet nur mit „Weiter“)
function hinweisBox(a){ const h=level()==='av'?a.hinweis.av:a.hinweis;
  return `<div class="modal warn"><div class="panel" role="alertdialog" aria-label="${h.h}"><h2>${h.h}</h2>${h.p.map(x=>`<p>${x}</p>`).join('')}${h.tel.map(x=>`<p class="tel">${x}</p>`).join('')}<p>${h.ende}</p>${level()==='av'?`<p>${uebersetzen([h.h,...h.p,...h.tel,h.ende])}</p>`:''}<button class="btn" data-act="hinweisOk" data-arg="${a.id}">Weiter</button></div></div>`; }
function hinweisOffen(){ if(!S) return ''; const a=AKTEN.find(x=>x.hinweis&&AS(x.id).quiz.done&&(!AS(x.id).hinweis||T.hinweis===x.id)&&V.split(':')[1]===x.id); return a?hinweisBox(a):''; }
function shuffle(arr){ const a=arr.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
function knownPersons(){ const set=[]; AKTEN.forEach((a,i)=>{ if(akteOpen(i)) a.persons.forEach(p=>{ if(!set.includes(p)&&!(S.weg||[]).includes(p)) set.push(p); }); }); return set; }
function buildable(){ const list=[]; AKTEN.forEach(a=>{ if(!AS(a.id).quiz.done) return; tasksFor(a.id).filter(t=>t.type==='build').forEach(t=>t.persons.forEach(p=>list.push({p,aid:a.id,tid:t.id}))); }); return list; }

// ---------- Avatar ----------
function col(group,key){ const o=AV[group].opts.find(x=>x[0]===key); return o?o[1]:null; }
function avatarSVG(pid, headOnly, draft){
  const a = draft || S.avatars[pid];
  if(!a){
    const c = PERSONS[pid] ? PERSONS[pid].color : '#888';
    const vb = headOnly ? '20 4 80 80' : '0 0 120 190';
    return `<svg viewBox="${vb}" width="100%" height="100%" aria-hidden="true"><circle cx="60" cy="40" r="20" fill="${c}" fill-opacity=".25" stroke="${c}" stroke-width="2"/><path d="M24 110 C26 78 42 66 60 66 C78 66 94 78 96 110" fill="${c}" fill-opacity=".25" stroke="${c}" stroke-width="2"/><text x="60" y="47" text-anchor="middle" font-size="20" font-weight="800" fill="${c}">?</text></svg>`;
  }
  const skin=col('skin',a.skin)||'#e9b894', hair=col('hairColor',a.hairColor)||'#555', top=col('top',a.top)||'#8a9099', pants=col('pants',a.pants)||'#3c5a8a', shoes=col('shoes',a.shoes)||'#f4f4f4';
  let back='', front='';
  const cap = `<path d="M39 42 Q39 17 60 17 Q81 17 81 42 Q76 27 60 27 Q44 27 39 42Z" fill="${hair}"/>`;
  switch(a.style){
    case 'kurz': front=cap; break;
    case 'tolle': front=cap+`<ellipse cx="57" cy="17" rx="17" ry="8" fill="${hair}"/>`; break;
    case 'dutt': front=`<circle cx="60" cy="13" r="9" fill="${hair}"/>`+cap; break;
    case 'lang': back=`<rect x="37" y="28" width="46" height="70" rx="16" fill="${hair}"/>`; front=cap; break;
    case 'bob': back=`<rect x="36" y="22" width="48" height="42" rx="14" fill="${hair}"/>`; front=`<path d="M39 44 Q39 17 60 17 Q81 17 81 44 L81 33 Q60 36 39 33Z" fill="${hair}"/>`; break;
    case 'locken': {
      const pts=[[40,30],[46,20],[56,15],[66,15],[75,21],[80,31],[82,42],[38,42],[36,53],[84,53],[38,63],[82,63]];
      back=pts.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9" fill="${hair}"/>`).join('');
      front=[[46,24],[55,20],[65,20],[74,25]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="${hair}"/>`).join('');
      break; }
    default: front='';
  }
  const face=`<circle cx="60" cy="40" r="20" fill="${skin}"/><circle cx="53" cy="42" r="2" fill="#222"/><circle cx="67" cy="42" r="2" fill="#222"/><path d="M54 50 Q60 54 66 50" stroke="#222" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
  const body = headOnly ? '' : `<rect x="55" y="56" width="10" height="10" fill="${skin}"/><rect x="38" y="112" width="20" height="60" rx="6" fill="${pants}"/><rect x="62" y="112" width="20" height="60" rx="6" fill="${pants}"/><ellipse cx="47" cy="175" rx="13" ry="6" fill="${shoes}" stroke="#000" stroke-opacity=".35"/><ellipse cx="73" cy="175" rx="13" ry="6" fill="${shoes}" stroke="#000" stroke-opacity=".35"/><rect x="25" y="68" width="12" height="44" rx="6" fill="${top}"/><rect x="83" y="68" width="12" height="44" rx="6" fill="${top}"/><circle cx="31" cy="115" r="5" fill="${skin}"/><circle cx="89" cy="115" r="5" fill="${skin}"/><rect x="35" y="63" width="50" height="54" rx="12" fill="${top}" stroke="#000" stroke-opacity=".2"/>`;
  const vb = headOnly ? '20 4 80 80' : '0 0 120 190';
  return `<svg viewBox="${vb}" width="100%" height="100%" aria-hidden="true">${body}${back}${face}${front}</svg>`;
}

// ---------- Bausteine der Oberfläche ----------
function topBar(){
  if(TEAM()) return teamLeiste();
  if(PV()) return pvLeiste()+`<div class="top"><div class="brand"><b>FALLAKTE</b> · ASHWOOD MANOR</div><div class="row">${FERTIG()?'':'<button class="btn ghost small" data-act="askReset">Neu starten</button>'}</div></div>`;
  return `<div class="top"><div class="brand"><b>FALLAKTE</b> · ASHWOOD MANOR</div><div class="row"><span class="code">${esc(S.code)} · <span id="syncinfo">${syncText()}</span></span><button class="btn ghost small" data-act="abmelden">Abmelden</button></div></div>`;
}
const MERIN_SVG='<svg viewBox="0 0 80 80" width="100%" height="100%" aria-hidden="true"><path d="M40 10 L64 19 V40 C64 56 53 66 40 72 C27 66 16 56 16 40 V19 Z" fill="#1f3a6b" stroke="#3dd6f5" stroke-width="3"/><path d="M40 24 L44.7 34.5 L56 35.8 L47.6 43.5 L49.9 54.7 L40 49 L30.1 54.7 L32.4 43.5 L24 35.8 L35.3 34.5 Z" fill="#ffd23d"/></svg>';
// Wer spricht? Ab Akte 13 (nach dem Lesecheck) übernimmt die Polizei.
const PILAR_SVG='<svg viewBox="0 0 80 80" width="100%" height="100%" aria-hidden="true"><circle cx="35" cy="34" r="19" fill="#2a2440" stroke="#c9a2ff" stroke-width="5"/><path d="M49 48 L66 65" stroke="#c9a2ff" stroke-width="8" stroke-linecap="round"/><path d="M24 31 Q28 22 37 22" stroke="#efe4ff" stroke-width="3" fill="none" stroke-linecap="round"/></svg>';
const SPEAKERS={merin:{name:'OFFICER MERIN',svg:MERIN_SVG,color:'var(--info)'}, pilar:{name:'PILAR DE LEÓN · DETEKTIVIN',svg:PILAR_SVG,color:'#c9a2ff'}};
// a.by = wer nach dem Lesecheck spricht, a.first = wer die Akte eröffnet
function speaker(){ const p=V.split(':'), a=A(p[0]==='build'?p[2]:p[1]); if(!a||!a.by) return 'izzy'; const op=a.first||(a.izzy?'izzy':a.by); return AS(a.id).quiz.done ? a.by : op; }
function izzy(lines){
  const arr = Array.isArray(lines)?lines:[lines];
  const sp=SPEAKERS[speaker()];
  if(sp) return `<div class="izzy" style="border-left-color:${sp.color}"><div class="face" style="border-color:${sp.color}">${sp.svg}</div><div><div class="who" style="color:${sp.color}">${sp.name}</div>${arr.map(l=>`<p>${l}</p>`).join('')}</div></div>`;
  return `<div class="izzy"><div class="face">${avatarSVG('izzy',true)}</div><div><div class="who">IZZY</div>${arr.map(l=>`<p>${l}</p>`).join('')}</div></div>`;
}
function merkBox(m){ if(Array.isArray(m)) return m.map(merkBox).join(''); return `<div class="merk"><h3>${m.title}</h3><ul>${m.items.map(i=>`<li>${i}</li>`).join('')}</ul></div>`; }
function back(to,label){ return `<div class="back"><button class="btn ghost small" data-act="go" data-arg="${to}">‹ ${label||'Zurück'}</button></div>`; }
function chip(pid){ return `<span class="mini">${avatarSVG(pid,true)}</span>${PERSONS[pid].name}`; }

// ---------- Ansichten ----------
function render(){
  if(STILL) return;
  let h='';
  const [v,a1,a2,a3] = V.split(':');
  if(v==='login') h=viewLogin();
  else if(v==='passwort') h=viewPasswort();
  else if(v==='notieren') h=viewNotieren();
  else if(v==='warten') h=loginRahmen('<p style="margin:0">Einen Moment …</p>');
  else if(v==='intro') h=viewIntro();
  else if(v==='howto') h=viewHowto();
  else if(v==='hub') h=viewHub();
  else if(v==='akte') h=viewAkte(a1);
  else if(v==='quiz') h=viewQuiz(a1);
  else if(v==='task') h=viewTask(a1,a2);
  else if(v==='build') h=viewBuild(a1,a2,a3);
  else if(v==='board') h=viewBoard();
  else if(v==='figs') h=viewFigs();
  else if(v==='avatars') h=viewAvatars();
  else if(v==='timeline') h=viewTimeline();
  else if(v==='mappe') h=viewMappe();
  else if(v==='kurz') h=viewKurz(a1);
  else if(v==='verdacht') h=viewVerdachtRoom();
  else if(v==='verhoer') h=viewVerhoerRoom();
  else if(v==='code') h=viewCode();
  else if(v==='team') h=viewTeam(a1);
  app().innerHTML = h + (T.modal||'') + hinweisOffen();
  addGloss(v);
  window.scrollTo(0,0);
}
// Unterstreicht Glossarwörter (einmal pro Kasten). In antippbaren Karten und Antworten geht das nicht,
// weil ein Tipp dort die Karte auswählt. Dann steht das Wort unten in der Zeile „Worterklärung“.
function addGloss(v){
  if(['login','passwort','notieren','warten','intro','howto','hub','akte','code','team'].includes(v)) return;
  const root=app(), rest=[];
  Object.keys(GLOSSAR).forEach(k=>{
    const g=GLOSSAR[k], seen=new Set(); let linked=false, found=false, n;
    const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT), hits=[];
    while((n=w.nextNode())) if(g.re.test(n.nodeValue)) hits.push(n);
    hits.forEach(n=>{
      found=true; const p=n.parentElement;
      if(p.closest('button,a,summary,svg,h1,h2,h3,.modal')) return;
      const box=p.closest('.tile,.card,.clue,.fb,.merk,.izzy,.panel')||root; if(seen.has(box)) return; seen.add(box);
      const m=n.nodeValue.match(g.re), t=n.splitText(m.index); t.splitText(m[0].length);
      const b=document.createElement('button'); b.type='button'; b.className='gloss'; b.dataset.act='gloss'; b.dataset.arg=k; b.textContent=m[0]; t.replaceWith(b); linked=true;
    });
    if(found&&!linked) rest.push(k);
  });
  if(rest.length){ const d=document.createElement('p'); d.className='glossrow'; d.innerHTML='Worterklärung: '+rest.map(k=>`<button type="button" class="gloss" data-act="gloss" data-arg="${k}">${GLOSSAR[k].w}</button>`).join(' · '); root.appendChild(d); }
}

function viewIntro(){ return topBar()+izzy(INTRO)+`<button class="btn" data-act="go" data-arg="howto">Weiter</button>`; }
function viewHowto(){
  return topBar()+`<div class="panel"><h2>So funktioniert's</h2><ul>${HOWTO.map(x=>`<li style="margin-bottom:8px">${x}</li>`).join('')}</ul></div><button class="btn" data-act="introDone">Verstanden – los geht's</button>`;
}
function viewHub(){
  const extra=id=>EXTRA.filter(x=>x.after===id).map(x=>{ const op=AS(id).quiz.done, tl=tasksFor(x.id), d=tl.filter(t=>TS(x.id,t.id).done).length; return `<button class="tile ${!op?'locked':(d===tl.length?'done':'next')}" style="border-style:dashed" ${op?`data-act="go" data-arg="akte:${x.id}"`:'disabled'}><span class="t">${x.title}</span><span class="s">${x.sub} · Pflicht · ${!op?'Gesperrt':(d===tl.length?'Abgeschlossen ✓':`Aufgaben ${d}/${tl.length}`)}</span></button>`; }).join('');
  let tiles = (TEAM()?AKTEN.slice(0,21):AKTEN).map((a,i)=>{
    const open=akteOpen(i), st=AS(a.id), tl=pflicht(a.id), tot=tl.length, d=tl.filter(t=>TS(a.id,t.id).done).length;
    let s = !open ? (i>0&&AS(AKTEN[i-1].id).quiz.done&&!endOk(i)?'Gesperrt – erst den endgültigen Verdacht festlegen':'Gesperrt – erst die vorige Akte lösen') : (!st.quiz.done ? 'Lesecheck offen' : (d===tot?'Abgeschlossen ✓':`Lesecheck ✓ · Aufgaben ${d}/${tot}`));
    const cls = !open?'locked':(st.quiz.done&&d===tot?'done':'next');
    return `<button class="tile ${cls}" ${open?`data-act="go" data-arg="akte:${a.id}"`:'disabled'}><span class="t">${a.title} · ${a.sub}</span><span class="s">${a.pages} · ${s}</span></button>`+extra(a.id);
  }).join('');
  if(TEAM()) tiles += '<button class="tile locked" disabled><span class="t">Akten 21–44</span><span class="s">Hier ermittelt später deine Klasse weiter.</span></button>';
  else if(!OFFEN){ const co=codeOpen(); tiles += `<button class="tile ${co?'next':'locked'}" ${co?'data-act="go" data-arg="code"':'disabled'}><span class="t">Akten 42–44</span><span class="s">${co?'Verschlossen. Du brauchst einen Code.':AS(AKTEN[AKTEN.length-1].id).quiz.done?'Gesperrt – erst den endgültigen Verdacht festlegen':'Gesperrt – erst die vorige Akte lösen'}</span></button>`; }
  const ex = `<button class="tile" data-act="go" data-arg="board"><span class="t">Indizienbrett</span><span class="s">${Object.values(S.clues).reduce((n,l)=>n+l.length,0)} Indizien gesichert</span></button>
  <button class="tile" data-act="go" data-arg="figs"><span class="t">Figurenkonstellation</span><span class="s">${S.rels.length} Beziehungen bekannt</span></button>
  <button class="tile" data-act="go" data-arg="timeline"><span class="t">Zeitleiste</span><span class="s">${S.timeline.length} Kapitel eingeordnet</span></button>
  <button class="tile" data-act="go" data-arg="mappe"><span class="t">Figurenmappen</span><span class="s">${Object.keys(S.traits).length} Figuren angelegt</span></button>
  <button class="tile" data-act="go" data-arg="avatars"><span class="t">Avatar-Baukasten</span><span class="s">${Object.keys(S.avatars).length} Personen gebaut</span></button>`;
  const vo=verdachtOpen(), nv=Object.keys(S.verhoer).length;
  const ex2=`<button class="tile ${vo?'':'locked'}" ${vo?'data-act="go" data-arg="verdacht"':'disabled'}><span class="t">Mein Verdacht</span><span class="s">${!vo?'Öffnet sich in Akte 13':(S.verdacht?PERSONS[S.verdacht.p].name+' · jederzeit änderbar':'Noch niemand ausgewählt')}</span></button>
  <button class="tile ${nv?'':'locked'}" ${nv?'data-act="go" data-arg="verhoer"':'disabled'}><span class="t">Verhörraum</span><span class="s">${nv?(nv===1?'1 Protokoll':nv+' Protokolle'):'Öffnet sich in Akte 16'}</span></button>`;
  return topBar()+(TEAM()?teamAuftrag():'')+`<h2>Akten</h2><div class="grid" style="margin-bottom:26px">${tiles}</div><h2>Ermittlung</h2><div class="grid">${ex}${ex2}</div>`;
}
function viewAkte(aid){
  const a=A(aid), st=AS(aid);
  const isAV=!a.noQuiz && level()==='av' && LEVELS[aid] && LEVELS[aid].av; let n0=1;
  let tiles='';
  if(isAV){ tiles+=`<button class="tile ${st.kurz?'done':'next'}" data-act="go" data-arg="kurz:${aid}"><span class="t">1 · Kurzfassung lesen</span><span class="s">${st.kurz?'Gelesen ✓':'Zuerst lesen'}</span></button>`; n0=2; }
  const qLocked = isAV && !st.kurz;
  if(a.noQuiz) n0=0; else tiles += `<button class="tile ${qLocked?'locked':(st.quiz.done?'done':'next')}" ${qLocked?'disabled':`data-act="go" data-arg="quiz:${aid}"`}><span class="t">${n0} · Lesecheck</span><span class="s">${qLocked?'Gesperrt – erst die Kurzfassung lesen':(st.quiz.done?'Geschafft ✓':`${quizItems(a).length} Fragen · öffnet die Akte`)}</span></button>`;
  tasksFor(aid).forEach((t,i)=>{
    const ts=TS(aid,t.id);
    const locked = (!a.noQuiz && !st.quiz.done) || (t.needs && !PV() && !TS(aid,t.needs).done);
    const why = !a.noQuiz && !st.quiz.done ? 'Gesperrt – erst den Lesecheck lösen' : (TK(aid,t.needs)||{}).type==='traits' ? 'Gesperrt – erst die Figurenmappe füllen' : (TK(aid,t.needs)||{}).store==='motive' ? 'Gesperrt – erst die Motive zuordnen' : (TK(aid,t.needs)||{}).store==='none' ? 'Gesperrt – erst die Aussagen zuordnen' : 'Gesperrt – erst die Handlungsschritte ordnen';
    tiles += `<button class="tile ${locked?'locked':(ts.done?'done':'')}" ${locked?'disabled':`data-act="go" data-arg="task:${aid}:${t.id}"`}><span class="t">${i+n0+1} · ${t.title}</span><span class="s">${locked?why:(ts.done?'Erledigt ✓':frei(t)?'Freiwillig':'Offen')}</span></button>`;
  });
  return topBar()+back('hub','Alle Akten')+`<h1>${a.title} · ${a.sub}</h1><p class="muted">${a.pages}</p>`+izzy(a[speaker()])+(a.hinweis&&st.hinweis?`<p><button class="btn ghost small" data-act="hinweisZeigen" data-arg="${aid}">Wichtiger Hinweis</button></p>`:'')+`<div class="grid">${tiles}</div>`+(TEAM()&&aid==='a20'&&a20Fertig()?`<div class="fb ok" style="margin-top:22px">Akte 20 ist gelöst.</div><button class="btn" data-act="go" data-arg="team:ende">Fall übergeben</button>`:'');
}

// ---------- Lesecheck ----------
function viewQuiz(aid){
  const a=A(aid), q=AS(aid).quiz;
  const QS=quizItems(a);
  if(q.done && !T.quizEnd && !T.practice) return topBar()+back('akte:'+aid,a.title)+(ZEIG(aid)?`<h1>Lesecheck</h1>`+ergebnisListe(QS):'')+`<div class="fb ok">Lesecheck geschafft.</div><button class="btn" data-act="redoQuiz" data-arg="${aid}">Noch einmal üben</button>`;
  if(T.quizEnd){ return topBar()+`<h2>Lesecheck geschafft</h2><div class="fb ok">Du hast alle Fragen geschafft. ${a.title} ist jetzt offen.</div><button class="btn" data-act="go" data-arg="akte:${aid}">Zu den Aufgaben</button>`; }
  if(a.merkRepeat && T.merkSeen!==aid) T.merkSeen=aid;
  if(!T.merkSeen || T.merkSeen!==aid) return topBar()+back('akte:'+aid,a.title)+merkBox(a.merk)+`<button class="btn" data-act="merkOk" data-arg="${aid}">Verstanden – los geht's</button>`;
  const i=Math.min(T.practice?T.pi:q.i, QS.length-1), item=QS[i];
  if(!T.order || T.oi!==aid+i+level()){ T.order=shuffle(item.o.map((_,k)=>k)); T.oi=aid+i+level(); T.tries=0; T.wrong=[]; T.solved=false; T.hide=[]; T.helpNote=''; }
  const opts = T.order.filter(k=>!(T.hide||[]).includes(k)).map(k=>{
    const cls = T.solved && k===0 ? 'right' : (T.wrong.includes(k)?'wrong':'');
    return `<button class="opt ${cls}" ${T.solved||T.wrong.includes(k)?'disabled':`data-act="answer" data-arg="${aid}:${k}"`}>${item.o[k]}</button>`;
  }).join('');
  let fb='';
  if(T.solved) fb=`<div class="fb ok"><b>Richtig.</b> ${item.x}</div><button class="btn" data-act="nextQ" data-arg="${aid}">Weiter</button>`;
  else if(T.wrong.length) fb=`<div class="fb no"><b>Noch nicht.</b> ${item.p?`Lies ${item.p} noch einmal und versuche es erneut.`:(/Seite/.test(item.q)?'Schau noch einmal im Buch nach.':'Lies die Kurzfassung noch einmal.')}</div>`;
  if(T.helpNote && !T.solved) fb+=`<div class="fb" style="background:#2e241c;border:1px solid #6b4a2a">${T.helpNote}</div>`;
  return topBar()+`<div class="row" style="justify-content:space-between;margin-bottom:10px"><button class="btn ghost small" data-act="go" data-arg="akte:${aid}">‹ ${a.title}</button><span class="row">${T.solved?'':`<button class="btn ghost small" data-act="askHelp" data-arg="opt:${aid}:quiz">Hilfekarte</button>`}<button class="btn ghost small" data-act="tip" data-arg="${aid}">Tipp</button></span></div>
  <div class="prog">Lesecheck · Frage ${i+1} von ${QS.length}</div><div class="bar"><i style="width:${(i/QS.length)*100}%"></i></div>
  <p class="q">${item.q}</p><div class="opts">${opts}</div>${fb}`;
}

// ---------- Aufgaben ----------
function viewTask(aid,tid){ return viewTask1(aid,tid)+(ZEIG(aid)?ergebnis(aid,TK(aid,tid)):''); }
function viewTask1(aid,tid){
  const a=A(aid), t=TK(aid,tid);
  const head = topBar()+back('akte:'+aid,a.title)+`<h1>${t.title}</h1>`+(frei(t)?'<p class="muted">Diese Aufgabe ist freiwillig.</p>':'');
  if(t.type==='steps') return head+viewSteps(aid,t);
  if(t.type==='summary') return head+viewSummary(aid,t);
  if(t.type==='bericht') return head+viewBericht(aid,t);
  if(t.type==='mc') return head+viewMc(aid,t);
  if(t.type==='fehler') return head+viewFehler(aid,t);
  if(t.type==='verhoer') return head+viewVerhoer(aid,t);
  if(t.type==='verdacht') return head+viewVerdacht(aid,t);
  if(t.type==='schreib') return head+viewSchreib(aid,t);
  if(t.type==='endverdacht') return head+viewEnd(aid,t);
  if(t.type==='blatt') return head+viewBlatt(aid,t);
  if(t.type==='char') return head+viewChar(aid,t);
  if(t.type==='clues') return head+viewClues(aid,t);
  if(t.type==='rels') return head+viewRels(aid,t);
  if(t.type==='build') return head+viewBuildList(aid,t);
  if(t.type==='time') return head+viewTime(aid,t);
  if(t.type==='link') return head+viewLink(aid,t);
  if(t.type==='traits') return head+viewTraits(aid,t);
  if(t.type==='cloze') return head+viewCloze(aid,t);
  return head;
}
function viewSteps(aid,t){
  const ts=TS(aid,t.id);
  if(ts.done) return `<div class="fb ok">Richtig geordnet.</div><div class="cards">${t.items.map((s,i)=>`<div class="card placed"><span class="num">${i+1}</span><span>${t.zeit?`<b>${t.zeit[s]}:</b> `:''}${s}</span></div>`).join('')}</div><p></p>${(n=>n&&frei(n)?`<div class="row"><button class="btn" data-act="go" data-arg="akte:${aid}">Zurück zur Akte</button><button class="btn ghost" data-act="go" data-arg="task:${aid}:${n.id}">Freiwillig: Inhaltsangabe</button></div>`:n?`<button class="btn" data-act="go" data-arg="task:${aid}:${n.id}">Weiter zur Inhaltsangabe</button>`:`<button class="btn" data-act="go" data-arg="akte:${aid}">Zurück zur Akte</button>`)(tasksFor(aid).find(x=>x.needs===t.id))}`;
  if(!T.steps || T.stepsFor!==aid+t.id){ T.steps=[]; T.pool=shuffle(t.items.map((_,i)=>i)); T.stepsFor=aid+t.id; T.stepFb=''; }
  const placed = T.steps.map((k,n)=>`<button class="card placed" data-act="unstep" data-arg="${n}"><span class="num">${n+1}</span><span>${t.items[k]}</span></button>`).join('');
  const pool = T.pool.filter(k=>!T.steps.includes(k)).map(k=>`<button class="card" data-act="step" data-arg="${k}">${t.items[k]}</button>`).join('');
  return izzy(t.izzy)+`<div class="prog">Deine Reihenfolge · ${T.steps.length} von ${t.items.length}</div><div class="cards" style="margin-bottom:16px">${placed||'<p class="muted">Tippe unten die Karte an, die zuerst passiert.</p>'}</div>
  ${T.stepFb}
  <div class="row" style="margin-bottom:16px"><button class="btn ghost small" data-act="undoStep" ${T.steps.length?'':'disabled'}>Rückgängig</button><button class="btn ghost small" data-act="askHelp" data-arg="step:${aid}:${t.id}">Hilfekarte</button><button class="btn" data-act="checkSteps" data-arg="${aid}:${t.id}" ${T.steps.length===t.items.length?'':'disabled'}>Prüfen</button></div>
  <div class="cards">${pool}</div>`;
}
function viewSummary(aid,t){
  const ts=TS(aid,t.id), steps=TK(aid,t.needs);
  const checks=['Einleitung: Titel, Autorin, Kapitel und worum es geht','Die wichtigsten Ereignisse in der richtigen Reihenfolge','Im Präsens geschrieben','Keine wörtliche Rede','Keine eigene Meinung'];
  if(!ts.checks) ts.checks=[];
  return izzy('Jetzt bist du dran. Nimm dir ein Inhaltsangabe-Blatt und schreibe eine Inhaltsangabe zu diesem Kapitel. Nutze die '+steps.items.length+' Handlungsschritte als Orientierung. Danach kommt das Blatt in deine Mappe.')+schwerpunkt(aid,t)+
  merkBox({title:'Merkkasten: Inhaltsangabe schreiben', items:['<b>Einleitung:</b> Titel, Autorin, Kapitel und worum es geht. <em>In '+A(aid).sub+' des Romans „Suddenly a Murder“ von Lauren Muñoz geht es um …</em>','<b>Hauptteil:</b> Erzähle das Wichtigste in der richtigen Reihenfolge, mit eigenen Worten.','Schreibe im <b>Präsens</b>: <em>Izzy fährt</em>, nicht <em>Izzy fuhr</em>.','<b>Keine</b> wörtliche Rede, <b>keine</b> eigene Meinung.','Hilfreiche Satzanfänge: <em>Zuerst … · Danach … · Als …, … · Währenddessen … · Am Ende …</em>']})+
  `<div class="panel"><h3>Deine Handlungsschritte</h3>${steps.items.map((s,i)=>`<div class="card placed" style="margin-bottom:8px"><span class="num">${i+1}</span><span>${s}</span></div>`).join('')}</div>
  ${starthilfeW(aid,t)}<div class="panel"><h3>Checkliste</h3><p class="muted">Hake ab, wenn deine Inhaltsangabe das erfüllt.</p>${checks.map((c,i)=>`<button class="check ${ts.checks.includes(i)?'on':''}" data-act="tick" data-arg="${aid}:${t.id}:${i}"><span class="box">${ts.checks.includes(i)?'✓':''}</span><span>${c}</span></button>`).join('')}</div>
  ${ts.done?'<div class="fb ok">Erledigt. Lege das Blatt in deine Mappe.</div>':`<button class="btn" data-act="summaryDone" data-arg="${aid}:${t.id}" ${ts.checks.length===checks.length?'':'disabled'}>Inhaltsangabe fertig</button>`}`;
}
function viewBericht(aid,t){
  const ts=TS(aid,t.id), checks=['Einleitung: Titel, Autorin, Kapitel und worum es geht','Das Wichtigste aus allen Kapiteln in der richtigen Reihenfolge','8 bis 10 Sätze','Im Präsens geschrieben','Keine wörtliche Rede und keine eigene Meinung'];
  if(!ts.checks) ts.checks=[];
  return izzy(['Die Akte braucht einen Bericht. Nimm dir ein Blatt und fasse mehrere Kapitel in einem Text zusammen.','Die Punkte unten helfen dir. Danach kommt das Blatt in deine Mappe.'])+
  merkBox({title:'Merkkasten: Ermittlungsbericht', items:['<b>Einleitung:</b> <em>'+t.kap+' des Romans „Suddenly a Murder“ von Lauren Muñoz handeln von '+t.um+'.</em>','<b>Hauptteil:</b> Schreibe 8 bis 10 Sätze mit eigenen Worten.','Verbinde die Kapitel zu <b>einem</b> Text: <em>Zuerst … · Danach … · Später … · Am Ende …</em>','Schreibe im <b>Präsens</b>.','<b>Keine</b> wörtliche Rede, <b>keine</b> eigene Meinung.']})+
  `<div class="panel"><h3>Das Wichtigste aus den Kapiteln</h3>${t.punkte.map(([k,l])=>`<p class="muted" style="margin:14px 0 6px">Kapitel ${k}</p>${l.map(x=>`<div class="card placed" style="margin-bottom:8px"><span>${x}</span></div>`).join('')}`).join('')}</div>
  <div class="panel"><h3>Checkliste</h3><p class="muted">Hake ab, wenn dein Bericht das erfüllt.</p>${checks.map((c,i)=>`<button class="check ${ts.checks.includes(i)?'on':''}" data-act="tick" data-arg="${aid}:${t.id}:${i}"><span class="box">${ts.checks.includes(i)?'✓':''}</span><span>${c}</span></button>`).join('')}</div>
  ${ts.done?'<div class="fb ok">Erledigt. Lege das Blatt in deine Mappe.</div>':`<button class="btn" data-act="summaryDone" data-arg="${aid}:${t.id}" ${ts.checks.length===checks.length?'':'disabled'}>Bericht fertig</button>`}`;
}
function tipRow(help,merk){ return `<div class="row" style="justify-content:flex-end;margin-bottom:10px">${help?`<button class="btn ghost small" data-act="askHelp" data-arg="${help}">Hilfekarte</button>`:''}${merk?`<button class="btn ghost small" data-act="tipMerk" data-arg="${merk}">Tipp</button>`:''}</div>`; }
function viewMc(aid,t){
  const ts=TS(aid,t.id); if(ts.i==null) ts.i=0;
  if(ts.done) return `<div class="fb ok">Alle Fragen geschafft.</div><button class="btn" data-act="go" data-arg="akte:${aid}">Weiter</button>`;
  const item=t.items[ts.i], key=aid+t.id+ts.i+level();
  if(T.li!==key){ T.lorder=shuffle(item.o.map((_,k)=>k)); T.li=key; T.lwrong=[]; T.lsolved=false; T.hide=[]; T.helpNote=''; T.shown=!t.reveal; }
  const top=`<div class="prog">Frage ${ts.i+1} von ${t.items.length}</div><div class="bar"><i style="width:${ts.i/t.items.length*100}%"></i></div><p class="q">${item.q}</p>`;
  if(!T.shown) return tipRow('',t.merk)+(ts.i?'':izzy(t.izzy))+top+`<p class="muted">Überlege zuerst selbst: Was ist die Antwort?</p><button class="btn" data-act="showOpts">Antworten zeigen</button>`;
  const opts=T.lorder.filter(k=>!T.hide.includes(k)).map(k=>`<button class="opt ${T.lsolved&&k===0?'right':(T.lwrong.includes(k)?'wrong':'')}" ${T.lsolved||T.lwrong.includes(k)?'disabled':`data-act="mcAns" data-arg="${aid}:${t.id}:${k}"`}>${item.o[k]}</button>`).join('');
  let fb='';
  if(T.lsolved) fb=`<div class="fb ok"><b>Richtig.</b> ${item.x}</div><button class="btn" data-act="linkNext" data-arg="${aid}:${t.id}">Weiter</button>`;
  else if(T.lwrong.length) fb=`<div class="fb no"><b>Noch nicht.</b> ${item.p?`Lies ${item.p} noch einmal und versuche es erneut.`:(t.merk?'Überlege: Welche Textstelle zeigt genau diese Eigenschaft?':'Versuche es noch einmal.')}</div>`;
  if(T.helpNote&&!T.lsolved) fb+=helpNoteBox();
  return tipRow(T.lsolved?'':`opt:${aid}:mc:${t.id}`,t.merk)+(ts.i?'':izzy(t.izzy))+top+`<div class="opts">${opts}</div>${fb}`;
}
function viewFehler(aid,t){
  const ts=TS(aid,t.id); if(!ts.found) ts.found=[];
  if(T.feFor!==aid+t.id){ T.feFor=aid+t.id; T.feSel=null; T.feFb=''; T.feWrong=[]; }
  const total=t.text.filter(x=>x.e).length;
  const row=(x,i)=>{
    if(x.e && ts.found.includes(i)) return `<div class="card" style="border-color:#2d6b4a;background:#173325"><s class="muted">${x.s}</s>${x.fix?`<br>${x.fix}`:'<br><span class="muted">(Satz gestrichen)</span>'}</div>`;
    if(ts.done) return `<div class="card">${x.s}</div>`;
    const mk=t.marked&&x.e;
    return `<button class="card ${T.feSel===i?'sel':''}" ${t.marked&&!x.e?'disabled style="opacity:.75"':`data-act="feTap" data-arg="${aid}:${t.id}:${i}"`} ${mk?'style="border-color:var(--bad)"':''}>${x.s}</button>`;
  };
  const list=`<div class="cards">${t.text.map(row).join('')}</div>`;
  if(ts.done) return (T.feFb||'')+`<div class="fb ok">Alle Fehler gefunden. So ist der Text richtig:</div>${list}<p></p><button class="btn" data-act="go" data-arg="akte:${aid}">Weiter</button>`;
  const ask=T.feSel!=null?`<div class="panel"><div class="prog">Was ist hier falsch?</div><p class="q">${t.text[T.feSel].s}</p><div class="opts" style="margin-bottom:0">${t.types.map(k=>`<button class="opt ${T.feWrong.includes(k)?'wrong':''}" ${T.feWrong.includes(k)?'disabled':`data-act="feType" data-arg="${aid}:${t.id}:${k}"`}>${FEHLER[k]}</button>`).join('')}</div></div>`:'';
  return tipRow(t.marked?'':`fehler:${aid}:${t.id}`,t.merk)+izzy([t.izzy,t.marked?'Die falschen Sätze sind rot umrandet. Tippe sie an und wähle aus, was falsch ist.':'Tippe die falschen Sätze an. Wähle dann aus, was falsch ist.'])+`<div class="prog">Gefunden: ${ts.found.length} von ${total}</div>${T.feFb||''}${ask}${list}`;
}
function viewEnd(aid,t){
  const ts=TS(aid,t.id), L=level(), av=L==='av', v=S.verdacht||{}, e=v.end;
  if(e) return `<div class="fb ok">Dein endgültiger Verdacht ist gespeichert.</div>${endBox(e)}<button class="btn" data-act="go" data-arg="akte:${aid}">Weiter</button>`;
  const s=av?['Ich glaube: Es war …','Der Grund ist: …']:L==='foerder'?['Ich verdächtige …, weil …','Ein wichtiges Indiz ist, dass … (S. …).','Außerdem …']:null;
  return izzy(t.izzy)+`<div class="grid" style="margin-bottom:16px">${suspectCards(t.persons)}</div>
  <div class="panel"><h3>Begründe deinen Verdacht</h3><p>${av?'Schreibe zwei Sätze. Warum glaubst du das?':`Warum war es diese Person? Nenne das Motiv und ${L==='foerder'?'ein Indiz':'mindestens zwei Indizien'} mit Seitenzahl.`}</p>${s?s.map(x=>`<div class="card" style="margin-bottom:8px">${x}</div>`).join(''):''}
  <textarea class="txt" id="endtxt" data-in="endTxt" data-arg="${aid}:${t.id}" rows="7" maxlength="1500" placeholder="Schreibe hier …" aria-label="Begründung">${esc(ts.txt||'')}</textarea>
  <p class="muted">Deine Lehrkraft kann deinen Text lesen. Schreibe keine Namen von echten Personen hinein.</p></div>${T.endFb||''}<button class="btn" data-act="endAsk" data-arg="${aid}:${t.id}">Verdacht festlegen</button>`;
}
function viewBlatt(aid,t){
  const ts=TS(aid,t.id), L=level(), s=L==='av'?t.av:L==='foerder'?t.foerder:null, e=S.verdacht&&S.verdacht.end; if(!ts.checks) ts.checks=[];
  const vgl=!t.vergleich?'':(e?endBox(e):'<div class="panel"><h3>Dein endgültiger Verdacht</h3><p class="muted">Es ist kein Verdacht gespeichert. Schau in deiner Mappe nach.</p></div>')+(e?`<div class="fb ok">${e.p===t.vergleich?t.ja:t.nein}</div>`:'')+`<div class="panel" style="border-color:var(--ok)"><h3>Die Lösung</h3>${t.loesung.map(x=>`<p>${x}</p>`).join('')}</div>`;
  return izzy(t.izzy)+vgl+`<div class="panel"><h3>${t.h}</h3><ul style="padding-left:22px">${t.aufg.map(x=>`<li style="margin-bottom:8px">${x}</li>`).join('')}</ul>${s?s.map(x=>`<div class="card" style="margin-bottom:8px">${x}</div>`).join(''):''}<p class="muted">Lege das Blatt danach in deine Mappe.</p></div>
  <div class="panel"><h3>Checkliste</h3>${t.hak.map((c,i)=>`<button class="check ${ts.checks.includes(i)?'on':''}" data-act="tick" data-arg="${aid}:${t.id}:${i}"><span class="box">${ts.checks.includes(i)?'✓':''}</span><span>${c}</span></button>`).join('')}</div>
  ${ts.done?'<div class="fb ok">Erledigt. Lege das Blatt in deine Mappe.</div>':`<button class="btn" data-act="summaryDone" data-arg="${aid}:${t.id}" ${ts.checks.length===t.hak.length?'':'disabled'}>Fertig</button>`}`;
}
function esc(s){ return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }
function endBox(e){ return `<div class="panel"><h3>Dein endgültiger Verdacht</h3><span class="chip" style="display:inline-flex">${chip(e.p)}</span><p style="white-space:pre-wrap;margin:12px 0 0">${esc(e.txt)}</p></div>`; }
function verdachtOpen(){ return !!(PV() || S.verdacht || TS('a13','m13').done); }
function lastAkte(){ let n='Akte 13'; AKTEN.forEach(a=>{ if(AS(a.id).quiz.done) n=a.title; }); return n; }
function viewVerdachtRoom(){
  const log=(S.verdacht&&S.verdacht.log)||[];
  const hist=log.length?`<div class="panel"><h3>So hat sich dein Verdacht entwickelt</h3><div class="row">${log.map((x,i)=>`${i?'<span class="muted">→</span>':''}<span class="chip">${chip(x.p)} <span class="muted">(${x.nach})</span></span>`).join('')}</div>${log.length>1?'<p class="muted" style="margin:10px 0 0">Warum hast du deine Meinung geändert? Notiere den Grund in deiner Mappe.</p>':''}</div>`:'';
  return topBar()+back('hub','Alle Akten')+`<h1>Mein Verdacht</h1><p class="muted">Wen verdächtigst du? Du kannst deine Meinung jederzeit ändern.</p>${S.verdacht&&S.verdacht.end?endBox(S.verdacht.end):''}${hist}<div class="grid">${suspectCards(TK('a13','v13').persons)}</div>`;
}
function viewVerhoerRoom(){
  const ps=Object.keys(S.verhoer);
  return topBar()+back('hub','Alle Akten')+`<h1>Verhörraum</h1><p class="muted">Hier findest du alle Protokolle.</p>${ps.map(p=>`<div class="panel"><h2 style="display:flex;align-items:center;gap:10px"><span style="width:48px;height:48px;display:inline-block">${avatarSVG(p,true)}</span>${PERSONS[p].name}</h2>${protokoll(S.verhoer[p])}</div>`).join('')}`;
}
function protokoll(list){ return list.map(x=>`<div class="card" style="margin-bottom:10px;border-color:${x.ok?'#2d6b4a':x.offen?'var(--info)':'#6b4a2a'}"><b>${x.q}</b><br>„${x.ans}“<br><span style="color:${x.ok?'var(--ok)':x.offen?'var(--info)':'var(--acc)'}">${x.ok?'✓ Passt:':x.offen?'? Noch offen:':x.weg?'! Verschweigt etwas:':x.anders?'! Gestern anders:':'! Stimmt nicht:'}</span> ${x.x} <span class="muted">(${x.p})</span></div>`).join(''); }
function viewVerhoer(aid,t){
  const ts=TS(aid,t.id), name=PERSONS[t.person].name; if(!ts.got) ts.got=[];
  if(T.vFor!==aid+t.id){ T.vFor=aid+t.id; T.vq=null; }
  const done=ts.got.length===t.items.length;
  const face=say=>`<div class="panel"><div class="row" style="flex-wrap:nowrap;align-items:flex-start"><span style="width:92px;height:92px;flex:0 0 92px">${avatarSVG(t.person,true)}</span><div><div class="who" style="font-weight:800;letter-spacing:.08em;color:${PERSONS[t.person].color}">${name.toUpperCase()}</div>${say}</div></div></div>`;
  if(T.vq==null){
    const prot=ts.got.length?`<h3>Protokoll</h3>${protokoll(ts.got.map(i=>t.items[i]))}`:'';
    if(done){
      const faz=t.easy?`<p>Schreibe zwei Sätze auf dein Verhör-Blatt.</p>`:t.fazit?`<p>Schreibe zwei bis drei Sätze auf dein Verhör-Blatt: ${t.fazit}</p>`:`<p>Schreibe zwei bis drei Sätze auf dein Verhör-Blatt: Was verschweigt ${name}? Warum könnte ${['marlowe','fergus','ellison'].includes(t.person)?'er':'sie'} das tun?</p>`;
      return `<div class="fb ok">Das Verhör ist beendet. Du findest das Protokoll jederzeit im Verhörraum.</div>${prot}<div class="panel"><h3>Dein Fazit</h3>${faz}${t.starts?t.starts.map(s=>`<div class="card" style="margin-bottom:8px">${s}</div>`).join(''):''}<p class="muted">Lege das Blatt danach in deine Mappe.</p></div>${ts.done?`<div class="fb ok">Erledigt.</div>`:`<button class="btn" data-act="summaryDone" data-arg="${aid}:${t.id}">Fazit fertig</button>`}`;
    }
    const open=t.items.map((x,i)=>i).filter(i=>!ts.got.includes(i));
    return izzy(t.izzy)+face('<p class="q" style="margin:6px 0 0">Was willst du wissen?</p>')+`<div class="prog">Fragen · ${ts.got.length} von ${t.items.length} gestellt</div><div class="opts">${open.map(i=>`<button class="opt" data-act="vAsk" data-arg="${i}">${t.items[i].q}</button>`).join('')}</div>${prot}`;
  }
  const x=t.items[T.vq], arg=aid+':'+t.id;
  const say=face(`<p class="muted" style="margin:4px 0">${x.q}</p><p class="q" style="margin:0">„${x.ans}“</p>`);
  const tip=T.vStep==='end'?'':helpBtn(`opt:${aid}:vh:${t.id}`);
  const note=T.helpNote&&T.vStep!=='end'?helpNoteBox():'';
  if(T.vStep==='judge') return tip+say+`<p class="q">${t.easy?'Stimmt das?':x.anders?'Vergleiche mit dem ersten Verhör. Was fällt dir auf?':'Was denkst du?'}${t.showP||t.easy?` <span class="muted">(${x.p})</span>`:''}</p><div class="opts"><button class="opt" data-act="vJudge" data-arg="${arg}:1">${t.easy?'Das stimmt.':x.anders?`Das hat ${name} gestern auch gesagt.`:'Das passt zu dem, was wir wissen.'}</button><button class="opt" data-act="vJudge" data-arg="${arg}:0">${t.easy?'Das stimmt nicht.':x.anders?`Gestern hat ${name} etwas anderes gesagt.`:t.drei?'Hier stimmt etwas nicht oder es fehlt etwas.':'Hier stimmt etwas nicht.'}</button>${t.drei&&!t.easy&&!x.anders?`<button class="opt" data-act="vJudge" data-arg="${arg}:2">Das können wir noch nicht prüfen.</button>`:''}</div>${T.vFb||''}${note}`;
  if(T.vStep==='beleg') return tip+say+`<div class="fb ok"><b>Gut aufgepasst.</b> ${x.weg?'Hier wird etwas verschwiegen.':x.anders?`${name} hat die Aussage geändert.`:'Hier stimmt etwas nicht.'}</div><p class="q">${x.anders?`Was hat ${name} gestern gesagt?`:'Welche Spur zeigt das?'}</p><div class="opts">${T.vorder.filter(k=>!T.hide.includes(k)).map(k=>`<button class="opt ${T.vwrong.includes(k)?'wrong':''}" ${T.vwrong.includes(k)?'disabled':`data-act="vBeleg" data-arg="${arg}:${k}"`}>${x.o[k]}</button>`).join('')}</div>${T.vwrong.length?'<div class="fb no"><b>Passt nicht.</b> Diese Spur hat nichts mit der Antwort zu tun.</div>':''}${note}`;
  return say+`<div class="fb ok"><b>${x.ok?'Das passt.':x.offen?'Noch offen.':x.weg?'Hier wird etwas verschwiegen.':(t.easy?'Das stimmt nicht.':x.anders?'Widerspruch zu gestern gefunden.':'Widerspruch gefunden.')}</b> ${x.x} <span class="muted">(${x.p})</span></div><button class="btn" data-act="vNext">${done?'Zum Protokoll':'Nächste Frage'}</button>`;
}
function suspectCards(persons){
  const sel=S.verdacht&&S.verdacht.p;
  const li=arr=>arr.map(c=>`<li style="margin-bottom:6px">${c.t} <span class="muted">(${c.p})</span></li>`).join('');
  return persons.map(p=>{ const m=S.motive[p]||[], mo=m.filter(x=>x.k==='m'), sp=m.filter(x=>x.k!=='m'), cl=S.clues[p]||[];
    return `<div class="tile" style="${sel===p?'border-color:var(--acc);background:#2e241c':''}"><span class="row" style="flex-wrap:nowrap"><span style="width:52px;height:52px;flex:0 0 52px">${avatarSVG(p,true)}</span><span class="t">${PERSONS[p].name}</span></span>
    ${mo.length?`<b>Motiv</b><ul style="margin:0;padding-left:20px">${li(mo)}</ul>`:''}${sp.length?`<b>Hinweis</b><ul style="margin:0;padding-left:20px">${li(sp)}</ul>`:''}
    ${cl.length?`<details style="width:100%"><summary style="min-height:44px;display:flex;align-items:center;cursor:pointer;color:var(--info)">Alle Indizien ansehen (${cl.length})</summary><ul style="margin:0;padding-left:20px">${li(cl)}</ul></details>`:''}
    <button class="btn small ${sel===p?'':'ghost'}" style="margin-top:auto" data-act="suspect" data-arg="${p}">${sel===p?'Dein Verdacht ✓':'Verdächtigen'}</button></div>`; }).join('');
}
function viewVerdacht(aid,t){
  const ts=TS(aid,t.id), L=level(), av=L==='av', starts=((LEVELS[aid]||{})[av?'av':'f']||{}).vstarts, sel=S.verdacht&&S.verdacht.p, cards=suspectCards(t.persons);
  if(!ts.checks) ts.checks=[];
  let tasks=av?['Schreibe zwei Sätze auf ein Blatt. Lege das Blatt danach in deine Mappe.']:['<b>Wen verdächtigst du?</b> Nenne die Person und ihr Motiv.',`<b>Welche Belege hast du?</b> Nenne ${L==='foerder'?'zwei':'drei'} Textstellen mit Seitenzahl.`,'<b>Wer ist das „Ich“ im Prolog?</b> Lies S. 7–8 noch einmal. Schreibe deine Vermutung und begründe sie.'];
  if(t.aufg&&!av) tasks=t.aufg;
  let checks=av?['Ich habe eine Person ausgewählt','Ich habe zwei Sätze geschrieben']:['Eine Person und ihr Motiv genannt',`${L==='foerder'?'Zwei':'Drei'} Belege mit Seitenzahl`,'Vermutung zum „Ich“ im Prolog begründet'];
  if(t.hak&&!av) checks=t.hak;
  return izzy(t.izzy)+`<div class="grid" style="margin-bottom:16px">${cards}</div>
  <div class="panel"><h3>${t.head||'Schreibe deine Vermutung auf'}</h3>${av?'':'<p>Nimm dir ein Blatt. Danach kommt es in deine Mappe.</p>'}<ul style="padding-left:22px">${tasks.map(x=>`<li style="margin-bottom:8px">${x}</li>`).join('')}</ul>${starts&&L!=='regel'?`<h3>Satzanfänge</h3>${starts.map(s=>`<div class="card" style="margin-bottom:8px">${s}</div>`).join('')}`:''}</div>
  <div class="panel"><h3>Checkliste</h3>${checks.map((c,i)=>`<button class="check ${ts.checks.includes(i)?'on':''}" data-act="tick" data-arg="${aid}:${t.id}:${i}"><span class="box">${ts.checks.includes(i)?'✓':''}</span><span>${c}</span></button>`).join('')}</div>
  ${ts.done?'<div class="fb ok">Gespeichert. Lege das Blatt in deine Mappe. Unter „Mein Verdacht“ kannst du deine Meinung jederzeit ändern.</div>':`<button class="btn" data-act="summaryDone" data-arg="${aid}:${t.id}" ${sel&&ts.checks.length===checks.length?'':'disabled'}>Vermutung fertig</button>`}`;
}
function viewChar(aid,t){
  const ts=TS(aid,t.id), m=S.traits[t.person]||{}, name=PERSONS[t.person].name, starts=level()==='foerder'?((LEVELS[aid]||{}).f||{}).starts:null;
  const checks=['Einleitung: Titel, Autorin, Name und Rolle der Figur','Mindestens drei verschiedene Bereiche der Figurenmappe benutzt',starts?'Zwei Eigenschaften mit Beleg und Erklärung':'Mindestens drei Behauptungen mit Beleg und Erklärung','Seitenzahlen angegeben','Im Präsens geschrieben','Schluss mit Gesamteindruck'];
  if(!ts.checks) ts.checks=[];
  const cards=TRAIT_CATS.map(([k,l])=>`<div class="tile" style="min-height:0"><span class="t">${l}</span>${(m[k]||[]).length?m[k].map(x=>`<span>${x.t} <span class="muted">(${x.p})</span></span>`).join(''):`<span class="s">${k==='entw'?'Kommt später im Buch':'Noch nichts gesammelt'}</span>`}</div>`).join('');
  return izzy('Jetzt schreibst du über mich. Nimm dir ein Blatt und schreibe deine erste Charakterisierung. Deine Figurenmappe hilft dir. Danach kommt das Blatt in deine Mappe.')+merkBox(MERK_CHARAKTER2)+
  (starts?`<div class="panel"><h3>Satzanfänge</h3>${starts.map(s=>`<div class="card" style="margin-bottom:8px">${s}</div>`).join('')}</div>`:'')+
  `<div class="panel"><h3>Deine Figurenmappe: ${name}</h3><p class="muted">Du musst nicht alles benutzen. Wähle die Stellen aus, die am besten passen.</p><div class="grid">${cards}</div></div>
  <div class="panel"><h3>Checkliste</h3><p class="muted">Hake ab, wenn deine Charakterisierung das erfüllt.</p>${checks.map((c,i)=>`<button class="check ${ts.checks.includes(i)?'on':''}" data-act="tick" data-arg="${aid}:${t.id}:${i}"><span class="box">${ts.checks.includes(i)?'✓':''}</span><span>${c}</span></button>`).join('')}</div>
  ${ts.done?'<div class="fb ok">Erledigt. Lege das Blatt in deine Mappe.</div>':`<button class="btn" data-act="summaryDone" data-arg="${aid}:${t.id}" ${ts.checks.length===checks.length?'':'disabled'}>Charakterisierung fertig</button>`}`;
}
function uebersetzen(txt){ return `<a class="btn ghost" href="https://translate.google.com/?sl=de&op=translate&text=${encodeURIComponent(txt.join('\n').replace(/<[^>]+>/g,''))}" target="_blank" rel="noopener">Übersetzen</a>`; }
function merkIndiz(){ return level()==='av' ? merkBox(MERK_INDIZ_AV)+`<p>${uebersetzen(MERK_INDIZ_AV.items)}</p>` : merkBox(MERK_INDIZ); }
const INDIZ_BTN='<button class="btn ghost small" data-act="tipMerk" data-arg="indiz">Was ist ein Indiz?</button>';
function afterBox(t){ const a=t.after, L=level(); if(!a) return ''; const s=L==='av'?a.avs:L==='foerder'?a.foerder:null;
  return `<div class="panel"><h3>${a.h}</h3><p>${L==='av'?a.av:a.text}</p>${s?s.map(x=>`<div class="card" style="margin-bottom:8px">${x}</div>`).join(''):''}</div>`; }
function viewClues(aid,t){
  const ts=TS(aid,t.id); if(!ts.got) ts.got=[];
  if(!t.store && !S.seenIndiz && !ts.got.length) return merkIndiz()+`<button class="btn" data-act="indizOk">Verstanden – los geht's</button>`;
  const open = t.items.map((c,i)=>i).filter(i=>!ts.got.includes(i));
  if(!open.length) ts.done=true;
  const cards = open.map(i=>`<button class="card ${T.clueSel===i?'sel':''}" data-act="pickClue" data-arg="${i}">${t.items[i].t}</button>`).join('');
  const chips = t.persons.map(p=>`<button class="chip" data-act="assign" data-arg="${aid}:${t.id}:${p}" ${T.clueSel==null||(T.chipHide||[]).includes(p)?'disabled':''} ${(T.chipHide||[]).includes(p)?'style="opacity:.25"':''}>${chip(p)}</button>`).join('');
  return (open.length?`<div class="row" style="justify-content:flex-end;margin-bottom:8px;gap:10px">${t.store?'':INDIZ_BTN}<button class="btn ghost small" data-act="askHelp" data-arg="chip:${aid}:clue:${t.id}">Hilfekarte</button></div>`:'')+izzy(t.izzy)+(T.clueFb||'')+(open.length?`<div class="prog">1 · ${t.store?'Karte':'Indiz'} antippen</div><div class="cards">${cards}</div><div class="prog" style="margin-top:18px">2 · Person antippen</div><div class="chips">${chips}</div>`:t.store==='motive'?`<div class="fb ok">Alle Karten zugeordnet. Jede Person im Haus ist verdächtig.</div><button class="btn" data-act="go" data-arg="task:${aid}:${(tasksFor(aid).find(x=>x.needs===t.id)||{}).id}">Weiter zu deiner Vermutung</button>`:t.store==='none'?`<div class="fb ok">Alle Karten richtig zugeordnet.</div>${afterBox(t)}<button class="btn" data-act="go" data-arg="akte:${aid}">Weiter</button>`:`<div class="fb ok">Alle Indizien gesichert. Du findest sie auf dem Indizienbrett.</div><button class="btn" data-act="go" data-arg="board">Zum Indizienbrett</button>`);
}
function viewRels(aid,t){
  const ts=TS(aid,t.id); if(ts.i==null) ts.i=0;
  if(ts.done) return `<div class="fb ok">Alle Beziehungen geklärt.</div><button class="btn" data-act="go" data-arg="figs">Zur Figurenkonstellation</button>`;
  const item=t.items[ts.i];
  if(!T.rorder || T.ri!==aid+t.id+ts.i){ T.rorder=shuffle(item.o.map((_,k)=>k)); T.ri=aid+t.id+ts.i; T.rwrong=[]; T.rsolved=false; T.hide=[]; T.helpNote=''; }
  const opts=T.rorder.filter(k=>!T.hide.includes(k)).map(k=>`<button class="opt ${T.rsolved&&k===0?'right':(T.rwrong.includes(k)?'wrong':'')}" ${T.rsolved||T.rwrong.includes(k)?'disabled':`data-act="relAns" data-arg="${aid}:${t.id}:${k}"`}>${item.o[k]}</button>`).join('');
  let fb='';
  if(T.rsolved) fb=`<div class="fb ok"><b>Richtig.</b> Die Beziehung ist jetzt in der Figurenkonstellation. Die Linie ist ${({g:'grün: gute Beziehung',y:'gelb: weder gut noch schlecht',r:'rot: schlechte Beziehung'})[ampel(item.a,item.b,item.l)]}.</div><button class="btn" data-act="relNext" data-arg="${aid}:${t.id}">Weiter</button>`;
  else if(T.rwrong.length) fb=`<div class="fb no"><b>Noch nicht.</b> Lies ${item.p} noch einmal.</div>`;
  if(T.helpNote&&!T.rsolved) fb+=helpNoteBox();
  return (T.rsolved?'':helpBtn(`opt:${aid}:rel:${t.id}`))+izzy(t.izzy)+`<div class="prog">Beziehung ${ts.i+1} von ${t.items.length}</div><div class="chips"><span class="chip">${chip(item.a)}</span><span class="chip">${chip(item.b)}</span></div><p class="q">${item.q}</p><div class="opts">${opts}</div>${fb}`;
}
function viewBuildList(aid,t){
  const ts=TS(aid,t.id); if(!ts.built) ts.built=[];
  const rows=t.persons.map(p=>`<button class="tile ${ts.built.includes(p)?'done':''}" data-act="go" data-arg="build:${p}:${aid}:${t.id}" style="flex-direction:row;align-items:center;gap:14px"><span style="width:64px;height:64px;flex:0 0 64px">${avatarSVG(p,true)}</span><span><span class="t">${PERSONS[p].name}</span><br><span class="s">${ts.built.includes(p)?'Gebaut ✓':'Beschreibung auf '+REQ(p,aid,t.id).p}</span></span></button>`).join('');
  return izzy('In diesem Kapitel werden einige Personen beschrieben. Baue sie so, wie sie im Text stehen. Was nicht im Text steht, darfst du frei wählen.')+`<div class="grid">${rows}</div>`;
}
function viewBuild(pid,aid,tid){
  const r=REQ(pid,aid,tid);
  if(!T.draft || T.draftFor!==pid){ T.draft=Object.assign({skin:'s2',hairColor:'braun',style:'kurz',top:'grau',pants:'jeans',shoes:'schwarz'}, S.avatars[pid]||{}); T.draftFor=pid; T.buildFb=''; }
  const rows=Object.keys(AV).map(g=>{
    const def=AV[g];
    const btns=def.opts.map(([k,c])=> def.kind==='sw'
      ? `<button class="sw ${T.draft[g]===k?'on':''}" style="background:${c}" data-act="setAv" data-arg="${g}:${k}" aria-label="${def.label} ${AV_NAMES[k]||k}"></button>`
      : `<button class="st ${T.draft[g]===k?'on':''}" data-act="setAv" data-arg="${g}:${k}">${c}</button>`).join('');
    return `<div class="optrow"><div class="lbl">${def.label}</div><div class="swrow">${btns}</div></div>`;
  }).join('');
  return topBar()+back(aid?`task:${aid}:${tid}`:'avatars')+`<h1>${PERSONS[pid].name} bauen</h1>`+izzy(`Lies die Beschreibung auf ${r.p}. Baue ${PERSONS[pid].name} so, wie es im Text steht.`)+
  `<div class="builder"><div class="stage"><div style="width:200px;height:316px">${avatarSVG(pid,false,T.draft)}</div><div style="font-weight:800;letter-spacing:.1em;margin-top:6px">${PERSONS[pid].name.toUpperCase()}</div></div><div>${rows}${T.buildFb}<button class="btn" data-act="finishAv" data-arg="${pid}:${aid||''}:${tid||''}">Fertig</button></div></div>`;
}

function viewTime(aid,t){
  const ts=TS(aid,t.id);
  if(ts.done) return `<div class="fb ok">Eingeordnet.</div><button class="btn" data-act="go" data-arg="timeline">Zur Zeitleiste</button>`;
  if(!T.torder || T.ti!==aid+t.id){ T.torder=shuffle(t.o.map((_,k)=>k)); T.ti=aid+t.id; T.twrong=[]; T.hide=[]; T.helpNote=''; }
  const opts=T.torder.filter(k=>!T.hide.includes(k)).map(k=>`<button class="opt ${T.twrong.includes(k)?'wrong':''}" ${T.twrong.includes(k)?'disabled':`data-act="timeAns" data-arg="${aid}:${t.id}:${k}"`}>${t.o[k]}</button>`).join('');
  return helpBtn(`opt:${aid}:time:${t.id}`)+izzy(t.izzy)+`<p class="q">${t.q}</p><div class="opts">${opts}</div>${T.helpNote?helpNoteBox():''}${T.twrong.length?`<div class="fb no"><b>Noch nicht.</b> Schau dir den Anfang des Kapitels noch einmal an (${t.p}).</div>`:''}`;
}
function viewLink(aid,t){
  const ts=TS(aid,t.id); if(ts.i==null) ts.i=0;
  if(ts.done) return `<div class="fb ok">Alle Spuren verbunden. Du findest sie auf dem Indizienbrett.</div><div class="merk"><h3>Denk nach</h3><p>Was bedeuten diese Verbindungen? Notiere deine Vermutung in deiner Mappe.</p></div><button class="btn" data-act="go" data-arg="board">Zum Indizienbrett</button>`;
  const item=t.items[ts.i];
  if(!T.lorder || T.li!==aid+t.id+ts.i){ T.lorder=shuffle(item.o.map((_,k)=>k)); T.li=aid+t.id+ts.i; T.lwrong=[]; T.lsolved=false; T.hide=[]; T.helpNote=''; }
  const opts=T.lorder.filter(k=>!T.hide.includes(k)).map(k=>`<button class="opt ${T.lsolved&&k===0?'right':(T.lwrong.includes(k)?'wrong':'')}" ${T.lsolved||T.lwrong.includes(k)?'disabled':`data-act="linkAns" data-arg="${aid}:${t.id}:${k}"`}>${item.o[k]}</button>`).join('');
  let fb='';
  if(T.lsolved) fb=`<div class="fb ok"><b>Verbunden.</b> ${item.x}</div><button class="btn" data-act="linkNext" data-arg="${aid}:${t.id}">Weiter</button>`;
  else if(T.lwrong.length) fb=`<div class="fb no"><b>Passt nicht.</b> Lies die Spuren noch einmal genau. Was haben beide gemeinsam?</div>`;
  if(T.helpNote&&!T.lsolved) fb+=helpNoteBox();
  return (T.lsolved?'':helpBtn(`opt:${aid}:link:${t.id}`))+izzy(t.izzy)+`<div class="prog">Verbindung ${ts.i+1} von ${t.items.length}</div><div class="panel"><div class="prog">Neue Spur (${item.src})</div><p class="q" style="margin:0">${item.q}</p></div><p>Welche frühere Spur passt dazu?</p><div class="opts">${opts}</div>${fb}`;
}
function viewTimeline(){
  const known=S.timeline.slice().sort((a,b)=>a.t-b.t);
  const rows=known.map(e=>`<div class="card placed"><span class="num" style="width:auto;padding:0 10px;border-radius:14px;flex:0 0 auto">${e.when}</span><span><b>${e.kap}</b><br>${e.label}</span></div>`).join('');
  return topBar()+back('hub','Alle Akten')+`<h1>Zeitleiste</h1><p class="muted">Von früh nach spät. Tag 0 ist die Fahrt mit der Yacht nach Sparrow Island.</p><div class="cards">${rows||'<p class="muted">Noch nichts eingeordnet.</p>'}</div>`;
}

function viewTraits(aid,t){
  const ts=TS(aid,t.id); if(!ts.got) ts.got=[];
  if(T.traitMerk!==aid+t.id && !ts.got.length) return merkBox(MERK_CHARAKTER1)+`<button class="btn" data-act="traitMerkOk" data-arg="${aid+t.id}">Verstanden – los geht's</button>`;
  const open=t.items.map((c,i)=>i).filter(i=>!ts.got.includes(i));
  if(!open.length){ ts.done=true; return `<div class="fb ok">Alle Textstellen zugeordnet.</div><button class="btn" data-act="go" data-arg="mappe">Zur Figurenmappe</button>`; }
  const cards=open.map(i=>`<button class="card ${T.clueSel===i?'sel':''}" data-act="pickClue" data-arg="${i}">${t.items[i].t} <span class="muted">(${t.items[i].p})</span></button>`).join('');
  const cats=TRAIT_CATS.map(([k,l])=>`<button class="chip" style="padding-left:14px" data-act="assignTrait" data-arg="${aid}:${t.id}:${k}" ${T.clueSel==null||(T.chipHide||[]).includes(k)?'disabled':''} ${(T.chipHide||[]).includes(k)?'style="opacity:.25;padding-left:14px"':''}>${l}</button>`).join('');
  return `<div class="row" style="justify-content:flex-end;margin-bottom:10px;gap:10px"><button class="btn ghost small" data-act="askHelp" data-arg="chip:${aid}:trait:${t.id}">Hilfekarte</button><button class="btn ghost small" data-act="tipMerk" data-arg="char1">Tipp</button></div>`+izzy(t.izzy)+(T.clueFb||'')+`<div class="prog">1 · Textstelle antippen</div><div class="cards">${cards}</div><div class="prog" style="margin-top:18px">2 · Bereich antippen</div><div class="chips">${cats}</div>`;
}
function viewMappe(){
  const ps=Object.keys(S.traits);
  const blocks=ps.map(p=>`<div class="panel"><h2 style="display:flex;align-items:center;gap:10px"><span style="width:48px;height:48px;display:inline-block">${avatarSVG(p,true)}</span>${PERSONS[p].name}</h2><div class="grid">${TRAIT_CATS.map(([k,l])=>{ const list=(S.traits[p][k]||[]); return `<div class="tile" style="min-height:0"><span class="t">${l}</span>${list.length?list.map(x=>`<span>${x.t} <span class="muted">(${x.p})</span></span>`).join(''):'<span class="s">Noch nichts gesammelt</span>'}</div>`; }).join('')}</div></div>`).join('');
  return topBar()+back('hub','Alle Akten')+`<h1>Figurenmappen</h1><p class="muted">Hier sammelst du Belege für eine Charakterisierung.</p>${blocks||'<p class="muted">Noch keine Figurenmappe angelegt.</p>'}`;
}

function helpBtn(arg){ return `<div class="row" style="justify-content:flex-end;margin-bottom:8px"><button class="btn ghost small" data-act="askHelp" data-arg="${arg}">Hilfekarte</button></div>`; }
function helpNoteBox(){ return `<div class="fb" style="background:#2e241c;border:1px solid #6b4a2a">${T.helpNote}</div>`; }
function viewCloze(aid,t){
  const ts=TS(aid,t.id), c=t.cloze;
  if(T.czFor!==aid+t.id){ { const all=shuffle(c.gaps); T.cz={sel:c.gaps.map(()=>-1), pools:c.gaps.map((g,i)=>c.wrong?shuffle([g,c.wrong[i]]):all), wrong:[], ok:false}; } T.czFor=aid+t.id; }
  const pic=c.person?`<div style="width:130px;height:130px;margin:0 auto 12px">${avatarSVG(c.person,true)}</div>`:'', z=T.cz, parts=c.text.split(/\{(\d+)\}/);
  const full=parts.map((x,i)=>i%2? `<b>${c.gaps[+x]}</b>` : x).join('');
  if(ts.done) return `<div class="panel" style="font-size:20px;line-height:1.7">${pic}${full}</div><div class="fb ok">Erledigt. Lege das Blatt in deine Mappe.</div>`;
  if(z.ok) return `<div class="fb ok"><b>Richtig!</b> Alle Lücken stimmen.</div><div class="panel" style="font-size:20px;line-height:1.7">${pic}${full}</div>`+izzy(c.sheet||'Schreibe diesen Text jetzt auf dein Inhaltsangabe-Blatt. Lege das Blatt danach in deine Mappe.')+`<button class="btn" data-act="summaryDone" data-arg="${aid}:${t.id}">${c.doneLabel||'Inhaltsangabe fertig'}</button>`;
  const html=parts.map((x,i)=>{ if(!(i%2)) return x; const g=+x; const w=z.sel[g]<0?'antippen':z.pools[g][z.sel[g]]; return `<button class="gap ${z.wrong.includes(g)?'bad':''} ${z.sel[g]<0?'empty':''}" data-act="gapTap" data-arg="${g}">${w}</button>`; }).join('');
  return izzy('Tippe auf eine Lücke, bis das richtige Wort dasteht.')+`<div class="panel" style="font-size:20px;line-height:2.3">${pic}${html}</div>${z.wrong.length?`<div class="fb no"><b>Noch nicht.</b> Die rot markierten Lücken stimmen noch nicht. Tippe sie weiter an.</div>`:''}<button class="btn" data-act="checkCloze" data-arg="${aid}:${t.id}" ${z.sel.includes(-1)?'disabled':''}>Prüfen</button>`;
}
function viewKurz(aid){
  const a=A(aid), av=LEVELS[aid].av;
  if(!T.wk) T.wk=[];
  return topBar()+back('akte:'+aid,a.title)+`<h1>Kurzfassung · ${a.sub}</h1><div class="panel" style="font-size:21px;line-height:1.6"><ol style="margin:0;padding-left:26px">${av.kurz.map(x=>`<li style="margin-bottom:8px">${x}</li>`).join('')}</ol></div><h3>Wortkarten</h3><p class="muted">Tippe auf ein Wort.</p><div class="cards" style="margin-bottom:18px">${av.words.map(([w,e],i)=>`<button class="card" data-act="wk" data-arg="${i}"><b>${w}</b>${T.wk.includes(i)?`<br><span class="muted">${e}</span>`:''}</button>`).join('')}</div><div class="panel"><h3>In deine Sprache übersetzen</h3><p class="muted">Die Kurzfassung öffnet sich im Google-Übersetzer. Wähle dort deine Sprache.</p><a class="btn ghost" href="https://translate.google.com/?sl=de&op=translate&text=${encodeURIComponent(av.kurz.join('\n'))}" target="_blank" rel="noopener">Übersetzen</a></div><button class="btn" data-act="kurzDone" data-arg="${aid}">Ich habe die Kurzfassung gelesen</button>`;
}
function viewAvatars(){
  const b=buildable();
  const cards=knownPersons().filter(p=>p!=='unbekannt').map(p=>{
    const e=b.filter(x=>x.p===p).pop();
    return `<div class="tile" style="align-items:center;text-align:center"><span style="width:90px;height:142px">${avatarSVG(p,false)}</span><span class="t">${PERSONS[p].name}</span><span class="s">${PERSONS[p].role}</span>${e?`<button class="btn small" data-act="go" data-arg="build:${p}:${e.aid}:${e.tid}">${S.avatars[p]?'Ändern':'Bauen'}</button>`:'<span class="s">Noch keine Beschreibung</span>'}</div>`;
  }).join('');
  return topBar()+back('hub','Alle Akten')+`<h1>Avatar-Baukasten</h1><div class="grid">${cards}</div>`;
}
function viewBoard(){
  const groups=Object.keys(PERSONS).filter(p=>(S.clues[p]||[]).length).map(p=>`<div class="grp panel"><h3><span style="width:40px;height:40px;display:inline-block">${avatarSVG(p,true)}</span>${PERSONS[p].name}</h3>${S.clues[p].map(c=>`<div class="clue">${c.t} <small>(${c.a}, ${c.p})</small></div>`).join('')}</div>`).join('');
  const links=S.links.length?`<div class="panel"><h3>Verbundene Spuren</h3>${S.links.map(l=>`<div class="clue">${l.a} <b>↔</b> ${l.b}</div>`).join('')}</div>`:'';
  return topBar()+back('hub','Alle Akten')+`<h1>Indizienbrett</h1><p>${INDIZ_BTN}</p>${S.verdacht?`<div class="panel"><h3>Dein Verdacht</h3><span class="chip" style="display:inline-flex">${chip(S.verdacht.p)}</span></div>`:''}${links}<div class="board">${groups||'<p class="muted">Noch keine Indizien. Löse zuerst einen Lesecheck.</p>'}</div>`;
}
function viewFigs(){
  const ps=knownPersons().filter(p=>p!=='unbekannt');
  const W=900,H=690;
  const pos={kassidy:[90,360],marlowe:[125,130],izzy:[450,70],ellison:[775,130],fergus:[810,360],blaine:[640,570],chloe:[260,570],unbekannt:[660,235]};
  const lab={'marlowe-blaine':.68,'izzy-blaine':.3,'izzy-kassidy':.35,'fergus-kassidy':.46};
  const edges=S.rels.filter(r=>pos[r.a]&&pos[r.b]).map(r=>{ const [x1,y1]=pos[r.a],[x2,y2]=pos[r.b]; return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${AMPEL[ampel(r.a,r.b,r.l)][0]}" stroke-dasharray="${AMPEL[ampel(r.a,r.b,r.l)][1]}" stroke-width="6" stroke-linecap="round"/><text x="${x1+(x2-x1)*(lab[r.a+'-'+r.b]||.5)}" y="${y1+(y2-y1)*(lab[r.a+'-'+r.b]||.5)-8}" text-anchor="middle" font-size="17" fill="#e9edf2" stroke="#1b1e25" stroke-width="5" paint-order="stroke">${r.l}</text>`; }).join('');
  const nodes=[...ps, ...(knownPersons().includes('unbekannt')?['unbekannt']:[])].map(p=>{ const [x,y]=pos[p]; return `<g data-act="figInfo" data-arg="${p}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="44" fill="#22262e" stroke="${PERSONS[p].color}" stroke-width="3" ${p==='unbekannt'?'stroke-dasharray="6 6"':''}/><svg x="${x-40}" y="${y-40}" width="80" height="80">${avatarSVG(p,true)}</svg><text x="${x}" y="${y+66}" text-anchor="middle" font-size="19" font-weight="800" fill="#e9edf2" letter-spacing="1.5" stroke="#1b1e25" stroke-width="7" paint-order="stroke">${PERSONS[p].name.toUpperCase()}</text></g>`; }).join('');
  return topBar()+back('hub','Alle Akten')+`<h1>Figurenkonstellation</h1><p class="muted">Die Linien zeigen, wie die Personen zueinander stehen. Eine Beziehung kann sich im Lauf des Buches ändern. Dann ändert sich auch die Farbe.</p><div class="row" style="gap:22px;margin-bottom:10px">${Object.values(AMPEL).map(([c,d,n])=>`<span style="display:inline-flex;align-items:center;gap:10px"><svg width="64" height="10" aria-hidden="true"><line x1="4" y1="5" x2="60" y2="5" stroke="${c}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${d}"/></svg>${n}</span>`).join('')}</div><svg class="figsvg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Figurenkonstellation">${edges}${nodes}</svg><p class="muted">Tippe eine Person an, um ihre Indizien zu sehen.</p>`;
}

// ---------- Aktionen ----------
const ACT = {
  go(arg){ if(!arg.startsWith('quiz')) T.quizEnd=false; T.clueFb=''; T.clueSel=null; if(!arg.startsWith('build')) T.draftFor=null; V=arg; render(); },
  introDone(){ S.intro=true; save(); V='hub'; render(); },
  askReset(){ T.modal=`<div class="modal"><div class="panel"><h2>Neu starten?</h2><p>Alle Eingaben in dieser Vorschau werden gelöscht.</p><div class="row"><button class="btn" data-act="doReset">Ja, alles löschen</button><button class="btn ghost" data-act="closeModal">Abbrechen</button></div></div></div>`; render(); },
  doReset(){ lsDel(KEY+S.code); T={}; if(TEAM()) teamStart(); else startPreview(); render(); },
  closeModal(){ T.modal=''; render(); },
  merkOk(aid){ T.merkSeen=aid; render(); },
  tip(aid){ T.modal=`<div class="modal"><div class="panel">${merkBox(A(aid).merk)}<button class="btn" data-act="closeModal">Schließen</button></div></div>`; render(); },
  redoQuiz(aid){ T.practice=true; T.pi=0; T.merkSeen=aid; T.order=null; V='quiz:'+aid; render(); },
  answer(arg){
    const [aid,k]=arg.split(':'); const q=AS(aid).quiz;
    if(+k===0){ T.solved=true; }
    else { T.tries++; T.wrong.push(+k); if(!T.practice){ q.fails++; const f=q.f=q.f||{}, i=qKey(aid,q.i); f[i]=(f[i]||0)+1; save(); } }
    render();
  },
  nextQ(aid){
    const a=A(aid), q=AS(aid).quiz;
    const QS=quizItems(a);
    if(T.practice){ T.pi++; if(T.pi>=QS.length){ T.practice=false; V='akte:'+aid; } render(); return; }
    q.i++; if(q.i>=QS.length){ q.done=true; T.quizEnd=true; } save(); render();
  },
  step(k){ T.steps.push(+k); T.stepFb=''; render(); },
  unstep(n){ T.steps.splice(+n,1); T.stepFb=''; render(); },
  undoStep(){ T.steps.pop(); T.stepFb=''; render(); },
  checkSteps(arg){
    const [aid,tid]=arg.split(':'); const ts=TS(aid,tid); let n=0; while(n<T.steps.length && T.steps[n]===n) n++;
    if(n===T.steps.length){ ts.done=true; save(); render(); return; }
    ts.fails++; save(); T.steps=T.steps.slice(0,n);
    T.stepFb=`<div class="fb no"><b>Noch nicht ganz.</b> ${n?(n===1?'Der erste Schritt stimmt und bleibt stehen.':`Die ersten ${n} Schritte stimmen und bleiben stehen.`):'Schon der erste Schritt stimmt noch nicht.'} Überlege: Was passiert als Nächstes? Blättere im Kapitel nach.</div>`;
    render();
  },
  tick(arg){ const [aid,tid,i]=arg.split(':'); const ts=TS(aid,tid); const n=+i; ts.checks = ts.checks.includes(n)?ts.checks.filter(x=>x!==n):[...ts.checks,n]; save(); render(); },
  summaryDone(arg){ const [aid,tid]=arg.split(':'); TS(aid,tid).done=true; save(); render(); },
  showOpts(){ T.shown=true; render(); },
  mcAns(arg){ const [aid,tid,k]=arg.split(':'); const ts=TS(aid,tid); if(+k===0) T.lsolved=true; else { T.lwrong.push(+k); ts.fails++; } save(); render(); },
  feTap(arg){ const [aid,tid,i]=arg.split(':'); const x=TK(aid,tid).text[+i], ts=TS(aid,tid); T.feWrong=[];
    if(x.e){ T.feSel=+i; T.feFb=''; } else { T.feSel=null; ts.fails++; save(); T.feFb=`<div class="fb no"><b>Dieser Satz ist richtig:</b> ${x.s} Suche weiter.</div>`; } render(); },
  feType(arg){ const [aid,tid,k]=arg.split(':'); const t=TK(aid,tid), ts=TS(aid,tid), x=t.text[T.feSel];
    if(x.e===k){ ts.found.push(T.feSel); T.feSel=null; T.feWrong=[]; T.feFb=`<div class="fb ok"><b>${FEHLER[k]}.</b> ${x.x}</div>`; if(ts.found.length===t.text.filter(y=>y.e).length) ts.done=true; }
    else if(x.also===k){ T.feWrong.push(k); T.feFb='<div class="fb" style="background:#2e241c;border:1px solid #6b4a2a"><b>Das stimmt auch.</b> Es gibt aber einen wichtigeren Fehler. Welchen?</div>'; }
    else { T.feWrong.push(k); ts.fails++; T.feFb='<div class="fb no"><b>Noch nicht.</b> Lies den Satz noch einmal genau. Der Tipp hilft dir.</div>'; }
    save(); render(); },
  suspect(p){ const y=window.scrollY; const v=S.verdacht||{}, log=v.log||(v.p?[{p:v.p,nach:'Akte 13'}]:[]), nach=lastAkte(), last=log[log.length-1];
    if(last && last.nach===nach) last.p=p; else if(!last || last.p!==p) log.push({p,nach});
    const clean=log.filter((x,i)=>!i||x.p!==log[i-1].p);
    S.verdacht=Object.assign({},v,{p,at:new Date().toISOString(),log:clean}); save(); render(); window.scrollTo(0,y); },
  endAsk(arg){ const [aid,tid]=arg.split(':'), txt=(TS(aid,tid).txt||'').trim(), min=level()==='regel'?60:20;
    T.endFb=!(S.verdacht&&S.verdacht.p)?'<div class="fb no"><b>Es fehlt noch etwas.</b> Tippe zuerst bei einer Person auf „Verdächtigen“.</div>':txt.length<min?'<div class="fb no"><b>Es fehlt noch etwas.</b> Schreibe deine Begründung in das Textfeld.</div>':'';
    if(!T.endFb) T.modal=`<div class="modal"><div class="panel"><h2>Verdacht festlegen?</h2><p>Du verdächtigst <b>${PERSONS[S.verdacht.p].name}</b>. Danach kannst du diesen Text nicht mehr ändern.</p><div class="row"><button class="btn" data-act="endOk" data-arg="${arg}">Ja, festlegen</button><button class="btn ghost" data-act="closeModal">Noch einmal lesen</button></div></div></div>`;
    render(); },
  endOk(arg){ const [aid,tid]=arg.split(':'), ts=TS(aid,tid); S.verdacht.end={p:S.verdacht.p,txt:(ts.txt||'').trim(),at:new Date().toISOString()}; ts.done=true; T.modal=''; T.endFb=''; save(); render(); },
  vAsk(i){ T.vq=+i; T.vStep='judge'; T.vFb=''; T.helpNote=''; T.hide=[]; T.vorder=[0]; T.vwrong=[]; render(); },
  vJudge(arg){ const [aid,tid,j]=arg.split(':'); const t=TK(aid,tid), ts=TS(aid,tid), x=t.items[T.vq], soll=x.offen?'2':x.ok?'1':'0';
    if(j===soll){ T.helpNote=''; if(x.ok||x.offen||t.easy) ACT.vSave(aid,tid); else { T.vStep='beleg'; T.vorder=shuffle(x.o.map((_,k)=>k)); T.vwrong=[]; T.hide=[]; } }
    else { ts.fails++; T.vFb=`<div class="fb no"><b>Noch nicht.</b> Lies ${x.p} noch einmal und vergleiche.</div>`; }
    save(); render(); },
  vBeleg(arg){ const [aid,tid,k]=arg.split(':'); if(+k===0) ACT.vSave(aid,tid); else { T.vwrong.push(+k); TS(aid,tid).fails++; } save(); render(); },
  vSave(aid,tid){ const t=TK(aid,tid), ts=TS(aid,tid), x=t.items[T.vq], p=t.person; T.vStep='end'; if(ts.got.includes(T.vq)) return; ts.got.push(T.vq);
    einmal(S.verhoer[p]=S.verhoer[p]||[],{q:x.q,ans:x.ans,ok:!!x.ok,offen:!!x.offen,weg:!!x.weg,anders:!!x.anders,x:x.x,p:x.p,a:A(aid).title}); if(x.c) einmal(S.clues[p]=S.clues[p]||[],{t:x.c,a:A(aid).title,p:x.cp}); },
  vNext(){ T.vq=null; render(); },
  pickClue(i){ T.clueSel=+i; T.clueFb=''; T.chipHide=[]; render(); },
  assign(arg){
    const [aid,tid,p]=arg.split(':'); const t=TK(aid,tid), ts=TS(aid,tid), item=t.items[T.clueSel];
    if(item.a===p){ ts.got.push(T.clueSel); if(t.store==='motive') einmal(S.motive[p]=S.motive[p]||[],{t:item.t,p:item.p,k:item.k}); else if(!t.store) einmal(S.clues[p]=S.clues[p]||[],{t:item.t,a:A(aid).title,p:item.p}); T.clueFb=`<div class="fb ok"><b>${t.store?'Richtig':'Gesichert'}:</b> ${item.t} → ${PERSONS[p].name}</div>`; T.clueSel=null; T.chipHide=[]; if(ts.got.length===t.items.length) ts.done=true; }
    else { ts.fails++; T.clueFb=`<div class="fb no"><b>Passt nicht.</b> Lies ${item.p} noch einmal. Wer ist hier gemeint?</div>`; }
    save(); render();
  },
  relAns(arg){
    const [aid,tid,k]=arg.split(':'); const ts=TS(aid,tid), item=TK(aid,tid).items[ts.i];
    if(+k===0){ T.rsolved=true; const old=S.rels.find(r=>r.a===item.a&&r.b===item.b); if(old){ if(old.l!==item.l){ old.before=old.l; old.l=item.l; old.c=item.c; } } else S.rels.push({a:item.a,b:item.b,c:item.c,l:item.l}); }
    else { T.rwrong.push(+k); ts.fails++; }
    save(); render();
  },
  relNext(arg){ const [aid,tid]=arg.split(':'); const t=TK(aid,tid), ts=TS(aid,tid); ts.i++; if(ts.i>=t.items.length) ts.done=true; save(); render(); },
  timeAns(arg){
    const [aid,tid,k]=arg.split(':'); const t=TK(aid,tid), ts=TS(aid,tid);
    if(+k===0){ ts.done=true; if(!S.timeline.find(e=>e.kap===t.kap)) S.timeline.push({kap:t.kap,label:t.label,when:t.when,t:t.t}); }
    else { T.twrong.push(+k); ts.fails++; }
    save(); render();
  },
  linkAns(arg){
    const [aid,tid,k]=arg.split(':'); const ts=TS(aid,tid), item=TK(aid,tid).items[ts.i];
    if(+k===0){ T.lsolved=true; if(!S.links.find(l=>l.a===item.q)) S.links.push({a:item.q,b:item.o[0]}); }
    else { T.lwrong.push(+k); ts.fails++; }
    save(); render();
  },
  linkNext(arg){ const [aid,tid]=arg.split(':'); const t=TK(aid,tid), ts=TS(aid,tid); ts.i++; if(ts.i>=t.items.length){ ts.done=true; if(t.merge) ACT.zusammen(t.merge); } save(); render(); },
  zusammen([von,nach]){ if((S.weg||[]).includes(von)) return; S.weg=[...(S.weg||[]),von]; S.clues[nach]=[...(S.clues[nach]||[]),...(S.clues[von]||[])]; delete S.clues[von]; },
  hinweisOk(aid){ AS(aid).hinweis=true; T.hinweis=null; save(); render(); },
  hinweisZeigen(aid){ T.hinweis=aid; render(); },
  gloss(k){ ACT.glossClose(); const g=GLOSSAR[k], d=document.createElement('div'); d.className='modal'; d.id='gloss'; d.dataset.act='glossBg';
    d.innerHTML=`<div class="panel" role="dialog" aria-label="Worterklärung"><h3 style="color:var(--info)">${g.w}</h3>${g.text.map(x=>`<p>${x}</p>`).join('')}<div class="row"><button class="btn small" data-act="glossClose">Schließen</button>${level()==='av'?uebersetzen(g.text):''}</div></div>`; document.body.appendChild(d); },
  glossClose(){ const d=document.getElementById('gloss'); if(d) d.remove(); },
  glossBg(){ ACT.glossClose(); },
  indizOk(){ S.seenIndiz=true; save(); render(); },
  traitMerkOk(k){ T.traitMerk=k; render(); },
  tipMerk(k){ T.modal=`<div class="modal"><div class="panel">${k==='indiz'?merkIndiz():merkBox(k==='inhalt'?MERK_INHALT:k==='char2'?MERK_CHARAKTER2:MERK_CHARAKTER1)}<button class="btn" data-act="closeModal">Schließen</button></div></div>`; render(); },
  assignTrait(arg){
    const [aid,tid,k]=arg.split(':'); const t=TK(aid,tid), ts=TS(aid,tid), item=t.items[T.clueSel];
    const lbl=TRAIT_CATS.find(c=>c[0]===item.a)[1];
    if(item.a===k){ ts.got.push(T.clueSel); const m=(S.traits[t.person]=S.traits[t.person]||{}); einmal(m[k]=m[k]||[],{t:item.t,p:item.p}); T.clueFb=`<div class="fb ok"><b>Richtig:</b> ${item.t} → ${lbl}</div>`; T.clueSel=null; T.chipHide=[]; if(ts.got.length===t.items.length) ts.done=true; }
    else { ts.fails++; T.clueFb=`<div class="fb no"><b>Passt nicht.</b> Schau in den Merkkasten (Tipp): Zu welchem Bereich gehört diese Textstelle?</div>`; }
    save(); render();
  },
  askHelp(arg){
    if(level()==='regel'){ T.modal=`<div class="modal"><div class="panel"><h2>Hilfekarte</h2><p>Bist du dir sicher, dass du die Hilfe in Anspruch nehmen möchtest?</p><div class="row"><button class="btn" data-act="doHelp" data-arg="${arg}">Ja, Hilfe zeigen</button><button class="btn ghost" data-act="closeModal">Nein, ich versuche es allein</button></div></div></div>`; render(); return; }
    ACT.doHelp(arg);
  },
  doHelp(arg){
    T.modal='';
    const [kind,aid,ctx,tid]=arg.split(':');
    if(kind==='opt'){
      let order,wrong,p;
      if(ctx==='quiz'){ const QS=quizItems(A(aid)), q=AS(aid).quiz, i=Math.min(T.practice?T.pi:q.i,QS.length-1); order=T.order; wrong=T.wrong; p=QS[i].p; }
      else { const t=TK(aid,tid), ts=TS(aid,tid);
        if(ctx==='rel'){ order=T.rorder; wrong=T.rwrong; p=t.items[ts.i].p; }
        if(ctx==='time'){ order=T.torder; wrong=T.twrong; p=t.p; }
        if(ctx==='vh'){ order=T.vorder; wrong=T.vwrong; p=t.items[T.vq].p; }
        if(ctx==='mc'){ order=T.lorder; wrong=T.lwrong; p=t.items[ts.i].p; }
        if(ctx==='link'){ order=T.lorder; wrong=T.lwrong; p=null; } }
      T.hide=T.hide||[];
      const cand=order.filter(k=>k!==0 && !wrong.includes(k) && !T.hide.includes(k));
      if(cand.length>1) T.hide.push(cand[Math.floor(Math.random()*cand.length)]);
      T.helpNote=`<b>Hilfekarte:</b> ${cand.length>1?'Eine falsche Antwort ist weg. ':''}${p?`Lies noch einmal ${p}.`:ctx==='mc'?'Lies die Antworten noch einmal genau.':'Lies beide Spuren genau. Was haben beide gemeinsam?'}`;
    }
    if(kind==='fehler'){ const t=TK(aid,ctx), ts=TS(aid,ctx); T.feSel=t.text.findIndex((x,i)=>x.e&&!ts.found.includes(i)); T.feWrong=[]; T.feFb='<div class="fb" style="background:#2e241c;border:1px solid #6b4a2a"><b>Hilfekarte:</b> Dieser Satz hat einen Fehler. Was ist falsch?</div>'; logHelp(aid,'fehler:'+ctx); render(); return; }
    if(kind==='step'){ const tidd=ctx; let n=0; while(n<T.steps.length && T.steps[n]===n) n++; T.steps=T.steps.slice(0,n); T.steps.push(n); T.stepFb=`<div class="fb" style="background:#2e241c;border:1px solid #6b4a2a"><b>Hilfekarte:</b> Schritt ${n+1} liegt jetzt richtig.</div>`; logHelp(aid,'steps:'+tidd); render(); return; }
    if(kind==='chip'){
      const t=TK(aid,tid), ts=TS(aid,tid);
      if(T.clueSel==null){ const open=t.items.map((_,i)=>i).filter(i=>!(ts.got||[]).includes(i)); T.clueSel=open[0]; }
      const right=t.items[T.clueSel].a, all= ctx==='trait'? TRAIT_CATS.map(c=>c[0]) : t.persons;
      const others=shuffle(all.filter(x=>x!==right)); T.chipHide=others.slice(1);
      T.clueFb=`<div class="fb" style="background:#2e241c;border:1px solid #6b4a2a"><b>Hilfekarte:</b> Nur noch zwei Möglichkeiten sind übrig. Lies noch einmal ${t.items[T.clueSel].p}.</div>`;
    }
    logHelp(aid, ctx+(tid?':'+tid:'')); render();
  },
  gapTap(i){ const z=T.cz, g=+i; z.sel[g]=(z.sel[g]+1)%z.pools[g].length; z.wrong=z.wrong.filter(x=>x!==g); render(); },
  checkCloze(arg){ const [aid,tid]=arg.split(':'); const t=TK(aid,tid), z=T.cz, ts=TS(aid,tid); z.wrong=t.cloze.gaps.map((g,i)=>z.pools[i][z.sel[i]]===g?-1:i).filter(i=>i>=0); if(!z.wrong.length) z.ok=true; else { ts.fails++; save(); } render(); },
  wk(i){ const n=+i; T.wk=T.wk.includes(n)?T.wk.filter(x=>x!==n):[...T.wk,n]; render(); },
  kurzDone(aid){ AS(aid).kurz=true; save(); V='akte:'+aid; render(); },
  setAv(arg){ const [g,k]=arg.split(':'); T.draft[g]=k; T.buildFb=''; render(); },
  finishAv(arg){
    const [pid,aid,tid]=arg.split(':'); const r=REQ(pid,aid,tid);
    const wrong=Object.keys(r.req).filter(g=>{ const w=r.req[g]; return Array.isArray(w)? !w.includes(T.draft[g]) : T.draft[g]!==w; });
    const ts = aid ? TS(aid,tid) : null;
    if(wrong.length){ if(ts){ ts.fails++; save(); } T.buildFb=`<div class="fb no"><b>Noch nicht ganz.</b> Lies ${r.p} noch einmal:<ul style="margin:6px 0 0;padding-left:22px">${wrong.map(g=>`<li>${r.hint[g]}</li>`).join('')}</ul></div>`; render(); return; }
    S.avatars[pid]=Object.assign({},T.draft);
    if(ts){ if(!ts.built) ts.built=[]; if(!ts.built.includes(pid)) ts.built.push(pid); const t=TK(aid,tid); if(t.persons.every(p=>ts.built.includes(p))) ts.done=true; }
    save(); T.draftFor=null; V = aid?`task:${aid}:${tid}`:'avatars'; render();
  },
  figInfo(p){
    const cl=S.clues[p]||[];
    T.modal=`<div class="modal"><div class="panel"><div class="row" style="flex-wrap:nowrap"><span style="width:70px;height:70px;flex:0 0 70px">${avatarSVG(p,true)}</span><div><h2 style="margin:0">${PERSONS[p].name}</h2><p class="muted" style="margin:0">${PERSONS[p].role}</p></div></div><h3 style="margin-top:14px">Indizien</h3>${cl.length?cl.map(c=>`<div class="card" style="margin-bottom:8px">${c.t}</div>`).join(''):'<p class="muted">Noch keine Indizien.</p>'}<button class="btn" data-act="closeModal">Schließen</button></div></div>`;
    render();
  }
};

document.addEventListener('click', e=>{
  const el=e.target.closest('[data-act]'); if(!el || el.disabled) return;
  if(el.id==='gloss' && (e.target!==el || e.target.closest('a'))) return;
  const fn=ACT[el.dataset.act]; if(fn){ e.preventDefault(); fn(el.dataset.arg||''); }
});
document.addEventListener('input', e=>{ if(e.target.dataset.in!=='endTxt') return; const [aid,tid]=e.target.dataset.arg.split(':'); TS(aid,tid).txt=e.target.value; save(); });
document.addEventListener('submit', async e=>{
  if(e.target.dataset.form!=='code') return; e.preventDefault();
  const b=e.target.querySelector('button'); b.disabled=true; b.textContent='Moment …';
  const c=await aufschliessen(document.getElementById('keyin').value);
  if(c){ T.codeErr=''; if(PV()){ ssSet('sm9schluessel',c); startPreview(); } else { S.schluessel=c; save(); } V='hub'; }
  else T.codeErr='<b>Der Code stimmt nicht.</b> Prüfe jeden Buchstaben und jede Zahl.';
  render();
});
