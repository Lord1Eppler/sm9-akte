// ===== Lehrer-Vorschau ohne Login =====
function pvLink(v,l){ return '?vorschau='+v+(l==='regel'?'':'&stufe='+l); }
function pvLeiste(){
  const v=URLP('vorschau'), L=level(), k=(an,h,t)=>`<a class="btn small ${an?'':'ghost'}" href="${h}">${t}</a>`;
  return `<div class="fb" style="background:#2a2440;border:1px solid #5b4a8a;margin:0 0 12px"><b>Vorschau für Lehrkräfte</b><div class="row" style="margin-top:10px">${k(v==='offen',pvLink('offen',L),'Selbst ausprobieren')}${k(v==='fertig',pvLink('fertig',L),'Alles gelöst')}</div><div class="row" style="margin-top:10px">${[['regel','Regel'],['foerder','Förder'],['av','AV']].map(([x,t])=>k(L===x,pvLink(v,x),t)).join('')}</div></div>`;
}
function startPreview(){
  let st=null; if(!FERTIG()) try{ st=JSON.parse(lsGet(KEY+'VORSCHAU')||'null'); }catch(e){}
  S=st?fixState(st):newState('VORSCHAU'); S.intro=true; V='hub';
  if(FERTIG()){ allesLoesen(); return; }
  AKTEN.forEach(a=>{ const x=AS(a.id); x.quiz.done=true; x.kurz=true; }); save();
}
// Löst alle Aufgaben über dieselben Aktionen wie ein Kind. So sieht das Ergebnis genauso aus.
function allesLoesen(bis){
  STILL=true; const alle=[]; AKTEN.forEach(a=>{ alle.push(a); EXTRA.filter(x=>x.after===a.id).forEach(x=>alle.push(x)); });
  S.seenIndiz=true;
  alle.slice(0,bis||alle.length).forEach(a=>{ const st=AS(a.id); st.kurz=true; st.hinweis=true; st.quiz.i=a.noQuiz?0:quizItems(a).length; st.quiz.done=true;
    tasksFor(a.id).forEach(t=>{ const k=a.id+':'+t.id, ts=TS(a.id,t.id), n=(t.items||[]).length;
      if(t.type==='time') ACT.timeAns(k+':0');
      else if(t.type==='clues'||t.type==='traits'){ ts.got=[]; for(let i=0;i<n;i++){ T.clueSel=i; ACT[t.type==='clues'?'assign':'assignTrait'](k+':'+t.items[i].a); } }
      else if(t.type==='rels'){ ts.i=0; for(let i=0;i<n;i++){ ACT.relAns(k+':0'); ACT.relNext(k); } }
      else if(t.type==='link'){ ts.i=0; for(let i=0;i<n;i++){ ACT.linkAns(k+':0'); ACT.linkNext(k); } }
      else if(t.type==='mc'){ ts.i=0; for(let i=0;i<n;i++) ACT.linkNext(k); }
      else if(t.type==='fehler') ts.found=t.text.map((x,i)=>x.e?i:-1).filter(i=>i>=0);
      else if(t.type==='verhoer'){ ts.got=[]; for(let i=0;i<n;i++){ T.vq=i; ACT.vSave(a.id,t.id); } }
      else if(t.type==='build') t.persons.forEach(p=>{ const r=REQ(p,a.id,t.id).req; T.draft=Object.assign({skin:'s2',hairColor:'braun',style:'kurz',top:'grau',pants:'jeans',shoes:'schwarz'},S.avatars[p]||{}); Object.keys(r).forEach(g=>{ T.draft[g]=Array.isArray(r[g])?r[g][0]:r[g]; }); ACT.finishAv(p+':'+k); });
      else if(t.type==='verdacht'){ ACT.suspect(a.id==='a13'?'fergus':a.id==='a24'?'ellison':'chloe'); ts.checks=[0,1,2,3,4,5]; }
      else if(t.type==='endverdacht'){ ACT.suspect('chloe'); ts.txt=BEISPIEL_VERDACHT[level()]; ACT.endOk(k); }
      if(t.type==='schreib'&&t.wahl.length>1) ts.w=t.wahl[0];
      if(['summary','bericht','blatt','char','schreib'].includes(t.type)) ts.checks=[0,1,2,3,4,5,6,7];
      ts.done=true; }); });
  T={}; STILL=false; V='hub';
}
const BEISPIEL_VERDACHT={
  regel:'Ich verdächtige Chloe. Sie hatte eine heimliche Affäre mit Blaine (S. 86). Er hat sie verlassen (S. 113–114). Das ist ihr Motiv. Außerdem hatte sie eine kleine rote Ampulle in der Tasche (S. 34). Im Gespräch mit Izzy sagt sie darüber nicht die Wahrheit (S. 225).',
  foerder:'Ich verdächtige Chloe, weil Blaine sie verlassen hat. Ein wichtiges Indiz ist, dass sie eine rote Ampulle in der Tasche hatte (S. 34).',
  av:'Ich glaube: Es war Chloe. Der Grund ist: Blaine hat sie verlassen.'};
// Zeigt in „Alles gelöst“ die richtigen Antworten zu Aufgaben, die sonst nur „geschafft“ melden
function ergebnisListe(items){ return `<div class="cards" style="margin:16px 0">${items.map((x,i)=>`<div class="card"><b>${i+1}. ${x.q}</b><br><span style="color:var(--ok)">✓ ${x.o[0]}</span>${x.x?`<br><span class="muted">${x.x}${x.p?` (${x.p})`:''}</span>`:''}</div>`).join('')}</div>`; }
function ergebnis(aid,t){
  if(t.type==='time') return ergebnisListe([{q:t.q,o:t.o,x:t.when+': '+t.label,p:t.p}]);
  if(['mc','link','rels'].includes(t.type)) return ergebnisListe(t.items.map(x=>Object.assign({},x,{x:x.x||(x.l?'Linie: '+x.l:'')})));
  if(t.type==='clues'||t.type==='traits') return `<div class="cards" style="margin:16px 0">${t.items.map(x=>`<div class="card">${x.t} <span class="muted">(${x.p})</span><br><span style="color:var(--ok)">✓ ${t.type==='clues'?PERSONS[x.a].name:TRAIT_CATS.find(c=>c[0]===x.a)[1]}</span></div>`).join('')}</div>`;
  return '';
}
