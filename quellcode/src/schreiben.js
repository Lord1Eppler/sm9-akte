// ===== Schreibaufträge (Typ „schreib“), Schwerpunkte und Starthilfen für die Pflicht-Inhaltsangaben =====
const PFLICHT_W=[1,4,7,8,12]; // diese Inhaltsangaben sind Pflicht, alle anderen freiwillig
const IN=(k,t)=>'In Kapitel '+k+' des Romans „Suddenly a Murder“ von Lauren Muñoz'+t;
const SCHWERPUNKT={
  1:{h:'Der Reihe nach',t:'Schreibe die Ereignisse in der richtigen Reihenfolge auf. Verbinde deine Sätze mit <em>zuerst, danach, dann</em> und <em>am Ende</em>.',start:IN(1,' geht es um eine Gruppe von Jugendlichen, die mit einer Yacht zu einer Insel fährt. Zuerst lästert Kassidy über …')},
  4:{h:'Aus „ich“ wird „Izzy“',t:'Izzy erzählt in der Ich-Form. Du schreibst in der Er/Sie-Form. Lass Einzelheiten zum Haus weg.',start:IN(4,' geht es um die Ankunft in Ashwood Manor. Zuerst betritt die Gruppe das Haus. Danach erzählt Kassidy …')},
  7:{h:'Rückblende',t:'Dieses Kapitel spielt neun Monate früher. Schreibe das in deine Einleitung. Bleibe trotzdem im Präsens.',start:IN(7,' geht es um eine Begegnung zwischen Marlowe und Izzy. Das Kapitel spielt neun Monate vor der Reise. Zuerst kommt Marlowe …')},
  8:{h:'Gespräche zusammenfassen',t:'Hier wird viel geredet und gestritten. Schreibe keine wörtliche Rede. Beispiel: <em>Izzy belauscht, wie Fergus und Blaine streiten.</em>',start:IN(8,' geht es um ein Tennisspiel und einen heimlichen Streit. Am Morgen ist Kassidys Bett leer. Beim Frühstück schlägt sie vor, …')},
  12:{h:'Kürzen',t:'Hier passiert sehr viel. Schreibe höchstens zehn Sätze. Überlege bei jedem Ereignis: Ist das wichtig für den Fall?',start:IN(12,' geht es um einen gefährlichen Tag auf der Insel. Zuerst gerät Kassidy im Meer …')}
};
const FORM={
  monolog:{n:'Innerer Monolog',merk:['Du bist die Figur. Schreibe in der <b>Ich-Form</b>.','Schreibe auf, was die Figur <b>denkt und fühlt</b>.','Die Figur spricht nur mit sich selbst. Fragen und kurze Sätze sind erlaubt: <em>Was soll ich nur tun?</em>'],hak:['Ich schreibe in der Ich-Form.','Alle drei Fragen sind beantwortet.','Man erfährt Gedanken und Gefühle.','Mein Text passt zum Buch.']},
  tagebuch:{n:'Tagebucheintrag',merk:['Du bist die Figur. Schreibe in der <b>Ich-Form</b>.','Beginne mit <b>Liebes Tagebuch</b>.','Erzähle, was passiert ist und wie du dich <b>fühlst</b>. Im Tagebuch darf die Figur ganz ehrlich sein.'],hak:['Mein Text beginnt mit „Liebes Tagebuch“.','Ich schreibe in der Ich-Form.','Alle drei Fragen sind beantwortet.','Man erfährt Gedanken und Gefühle.']},
  weiter:{n:'Weiterschreiben',merk:['Schreibe aus Izzys Sicht in der <b>Ich-Form</b> und im <b>Präsens</b>.','Die Figuren <b>verhalten sich wie im Buch</b>.','Benutze <b>wörtliche Rede</b>: <em>„Woher weißt du das?“, fragt er.</em>','Löse den Mordfall <b>nicht</b> auf.'],hak:['Ich schreibe in der Ich-Form und im Präsens.','Es gibt wörtliche Rede mit Anführungszeichen.','Die Figuren verhalten sich wie im Buch.','Der Mordfall ist nicht aufgelöst.']}
};
const AUFTRAG={
  marlowe13:{form:'monolog',wer:'Marlowe',sit:'Blaine ist tot. Marlowe hat die Polizei gerufen und steht allein im Flur. Was geht ihm durch den Kopf?',
    fr:['Was hast du für Blaine empfunden?','Du hast gesehen, wie Izzy aus Blaines Zimmer kam. Was denkst du darüber?','Wirst du es der Polizei sagen?'],an:'Er ist wirklich tot. Und ich …',
    f:['Ich habe Blaine gehasst, weil …','Als Izzy aus dem Zimmer kam, …','Der Polizei sage ich …'],av:['Blaine ist …','Ich fühle …','Izzy war …'],
    start:'Er ist wirklich tot. Und ich stehe hier und weiß nicht, was ich fühlen soll. Eben habe ich die Polizei gerufen. Eigentlich müsste ich traurig sein, aber …',
    plan:[['Einleitung','Was ist gerade passiert?'],['1. Absatz · Blaine','Was hast du für ihn empfunden?'],['2. Absatz · Izzy','Was hast du gesehen? Was denkst du darüber?'],['3. Absatz · Die Polizei','Was sagst du ihr, was verschweigst du?'],['Schluss','Was nimmst du dir vor?']],
    wort:['erleichtert','schuldig','verwirrt','wütend','misstrauisch','Einerseits … andererseits …','Was ist, wenn …?','Ich darf nicht …']},
  chloe17:{form:'tagebuch',wer:'Chloe',sit:'Chloe liegt abends im Bett. Ihre Mutter hat sie gewarnt.',
    fr:['Was bedeutet dir Blaine?','Warum hast du deine Mutter belogen?','Worauf hoffst du auf der Insel?'],an:'Liebes Tagebuch, Mama ahnt etwas …',
    f:['Ich mag Blaine, weil …','Ich habe gelogen, weil …','Auf der Insel möchte ich …'],av:['Ich mag …','Meine Mutter sagt …','Ich hoffe …'],
    start:'Liebes Tagebuch, Mama ahnt etwas. Sie ist spät von der Arbeit gekommen, und wir haben über Blaine geredet. Ich habe gesagt, dass wir nur befreundet sind. In Wahrheit …',
    plan:[['Einleitung','Was ist heute Abend passiert?'],['1. Absatz · Blaine','Was bedeutet er dir?'],['2. Absatz · Meine Lüge','Warum sagst du deiner Mutter nicht die Wahrheit?'],['3. Absatz · Die Insel','Was hat Blaine dir versprochen? Worauf hoffst du?'],['Schluss','Welche Frage lässt dich nicht einschlafen?']],
    wort:['verliebt','heimlich','nervös','hoffnungsvoll','peinlich','Hoffentlich …','Ich wünsche mir, dass …','Niemand darf wissen, dass …']},
  ellison19:{form:'monolog',wer:'Ellison',sit:'Ellison ist nach dem Streit mit seiner Mutter allein.',
    fr:['Wie fühlst du dich, wenn deine Mutter über dich bestimmt?','Wofür schämst du dich?','Was soll sich ändern?'],an:'Für sie bin ich nur ein Bankkonto …',
    f:['Meine Mutter will immer …','Ich schäme mich, weil …','In Zukunft will ich …'],av:['Meine Mutter ist …','Ich bin wütend, weil …','Ich will …'],
    start:'Für sie bin ich nur ein Bankkonto. Heute hat sie schon wieder bestimmt, wer mich trainieren soll. Hat sie mich überhaupt gefragt? Ich …',
    plan:[['Einleitung','Was ist gerade im Restaurant passiert?'],['1. Absatz · Meine Mutter','Wie behandelt sie dich? Wie fühlt sich das an?'],['2. Absatz · Meine Scham','Was hast du getan? Warum schämst du dich?'],['3. Absatz · Meine Zukunft','Was soll sich ändern?'],['Schluss','Was versprichst du dir selbst?']],
    wort:['enttäuscht','unter Druck','wütend','beschämt','entschlossen','Immer muss ich …','Warum kann sie nicht …?','Ab jetzt …']},
  weiter30:{form:'weiter',wer:'Izzy',sit:'Izzy hat Marlowe im Flur zugeflüstert, dass die Polizei seinen Manschettenknopf hat. Marlowe muss gleich zum Verhör. Wie geht es weiter? Lies nicht weiter, bevor du fertig bist!',
    fr:['Wie reagiert Marlowe?','Was erklärt er, und glaubst du ihm?','Wie endet das Gespräch?'],an:null,
    f:['Marlowe bleibt stehen und …','„Woher …?“, fragt er.','Ich glaube ihm (nicht), weil …'],av:['Marlowe sagt: „…“','Izzy fragt: „…“','Dann …'],
    start:'Marlowes Lächeln verschwindet. Er sieht schnell zur Tür der Bibliothek. „Wo haben sie ihn gefunden?“, flüstert er. Ich …',
    plan:[['Anfang','Wie reagiert Marlowe auf die Nachricht?'],['1. Absatz · Das Gespräch','Was fragst du? Was antwortet er?'],['2. Absatz · Seine Erklärung','Wie kam der Knopf in Blaines Zimmer?'],['3. Absatz · Meine Gedanken','Glaubst du ihm?'],['Schluss','Marlowe muss ins Verhör. Wie geht ihr auseinander?']],
    wort:['flüstern','zögern','erschrecken','ausweichen','misstrauisch','„…“, antwortet er leise.','Mein Herz klopft.','Plötzlich …']},
  izzy40:{form:'tagebuch',wer:'Izzy',sit:'Izzy hat von Pilar die Wahrheit über ihren Vater erfahren.',
    fr:['Was hast du bisher über deinen Vater gedacht?','Was fühlst du jetzt?','Was möchtest du deiner Mutter sagen?'],an:'Liebes Tagebuch, acht Jahre lang habe ich geglaubt …',
    f:['Ich habe immer gedacht, …','Jetzt bin ich …','Mama, warum …'],av:['Mein Vater ist …','Ich bin …','Meine Mutter hat …'],
    start:'Liebes Tagebuch, acht Jahre lang habe ich geglaubt, dass mein Vater nichts mehr von uns wissen will. Heute hat mir Pilar die Wahrheit gesagt. Er …',
    plan:[['Einleitung','Was hast du heute von Pilar erfahren?'],['1. Absatz · Mein Vater','Was hast du früher über ihn gedacht?'],['2. Absatz · Meine Gefühle','Was fühlst du jetzt?'],['3. Absatz · Meine Mutter','Was möchtest du ihr sagen oder sie fragen?'],['Schluss','Was gibt dir Hoffnung?']],
    wort:['traurig','fassungslos','wütend','allein','getröstet','Ich hätte so gern …','Warum hat sie …?','Trotzdem …']},
  marlowe39:{form:'tagebuch',wer:'Marlowe',sit:'Marlowe und Izzy haben sich versöhnt. Schreibe seinen Tagebucheintrag.',
    fr:['Warum hast du dich entschuldigt?','Was bedeutet dir Izzy?','Wovor hast du Angst?'],an:'Liebes Tagebuch, heute war ich endlich ehrlich zu ihr …',
    f:['Ich habe mich entschuldigt, weil …','Izzy ist für mich …','Ich habe Angst, dass …'],av:['Izzy ist …','Ich fühle …','Ich habe Angst …'],
    start:'Liebes Tagebuch, heute war ich endlich ehrlich zu ihr. Gestern Abend habe ich über Izzy geurteilt wie ein Richter. Das war falsch, weil …',
    plan:[['Einleitung','Was ist heute zwischen dir und Izzy passiert?'],['1. Absatz · Meine Entschuldigung','Was tut dir leid?'],['2. Absatz · Izzy','Was bedeutet sie dir?'],['3. Absatz · Meine Angst','Was macht dir Sorgen?'],['Schluss','Was wünschst du dir für euch beide?']],
    wort:['erleichtert','glücklich','besorgt','ehrlich','verliebt','Es tut mir leid, dass …','Zum ersten Mal …','Hoffentlich …']}
};
const SCHREIB=[['a13','marlowe13'],['a17','chloe17'],['a19','ellison19'],['a30','weiter30'],['a40','izzy40','marlowe39']];
SCHREIB.forEach(([a,...k])=>AKTEN.find(x=>x.id===a).tasks.push({type:'schreib',id:'x'+a.slice(1),title:'Schreibauftrag: '+FORM[AUFTRAG[k[0]].form].n,wahl:k}));

// Hilfen zum Antippen. Was geöffnet wurde, bleibt offen und erscheint im Profil des Admin-Bereichs.
const HILFEN={start:'Starthilfe',plan:'Schreibplan',wort:'Wörterkiste'};
function hilfen(aid,t,x){
  const ts=TS(aid,t.id), h=ts.hilf||{}, da=Object.keys(HILFEN).filter(k=>x[k]);
  const inhalt={start:()=>`<p class="muted">So kann dein Text anfangen. Schreibe den Anfang ab und dann selbst weiter.</p><p style="margin:0;font-style:italic">${x.start}</p>`,
    plan:()=>`<p class="muted">So kannst du deinen Text aufbauen.</p>${x.plan.map(([a,b])=>`<div class="card" style="margin-bottom:8px"><b>${a}</b><br>${b}</div>`).join('')}`,
    wort:()=>`<p class="muted">${x.start?'Diese Wörter und Satzanfänge':'Diese Wörter'} kannst du benutzen.</p><div class="row">${x.wort.map(w=>`<span class="chip">${w}</span>`).join('')}</div>`};
  return `<div class="panel"><h3>Du kommst nicht weiter?</h3><div class="row">${da.map(k=>`<button class="btn small ${h[k]?'':'ghost'}" ${h[k]?'disabled':''} data-act="hilfe" data-arg="${aid}:${t.id}:${k}">${HILFEN[k]}${h[k]?' ✓':''}</button>`).join('')}</div>${da.filter(k=>h[k]).map(k=>`<div style="margin-top:18px;border-left:4px solid var(--info);padding-left:16px"><h3>${HILFEN[k]}</h3>${inhalt[k]()}</div>`).join('')}</div>`;
}
function schwerpunkt(aid,t){ const n=+t.id.slice(1), s=PFLICHT_W.includes(n)&&SCHWERPUNKT[n]; return s?`<div class="panel" style="border-color:var(--acc)"><h3>Darauf kommt es heute an: ${s.h}</h3><p style="margin:0">${s.t}</p></div>`:''; }
function starthilfeW(aid,t){ const n=+t.id.slice(1), s=PFLICHT_W.includes(n)&&SCHWERPUNKT[n]; return s?hilfen(aid,t,{start:s.start}):''; }
function viewSchreib(aid,t){
  const ts=TS(aid,t.id), L=level(), k=t.wahl.length>1?ts.w:t.wahl[0]; if(!ts.checks) ts.checks=[];
  const ka=t.wahl.length>1?`<div class="panel"><h3>Wähle eine Aufgabe</h3><div class="row">${t.wahl.map(w=>`<button class="btn ${k===w?'':'ghost'}" data-act="schreibWahl" data-arg="${aid}:${t.id}:${w}" ${ts.done?'disabled':''}>Tagebuch von ${AUFTRAG[w].wer}</button>`).join('')}</div></div>`:'';
  if(!k) return ka;
  const x=AUFTRAG[k], F=FORM[x.form], av=L==='av', saetze=av?x.av:L==='foerder'?x.f:null, hak=av?['Ich habe drei Sätze geschrieben.','Jeder Satz hat einen Punkt am Ende.']:F.hak;
  return ka+`<div class="panel"><h3>${F.n}: ${x.wer}</h3><p>${x.sit}</p>${av?'':`<ul style="padding-left:22px">${x.fr.map(q=>`<li style="margin-bottom:6px">${q}</li>`).join('')}</ul>`}
  <p>${av?'Schreibe die drei Sätze auf ein Blatt und ergänze sie.':L==='foerder'?'Schreibe etwa eine halbe Seite. Diese Satzanfänge helfen dir:':'Schreibe etwa eine Seite.'+(x.an?' So beginnt dein Text:':'')}</p>${saetze?saetze.map(s=>`<div class="card" style="margin-bottom:8px">${s}</div>`).join(''):x.an?`<div class="card">${x.an}</div>`:''}<p class="muted" style="margin:12px 0 0">Schreibe auf Papier. Lege das Blatt danach in deine Mappe.</p></div>`+
  (av?hilfen(aid,t,{wort:x.wort.filter(w=>!/…/.test(w))}):merkBox({title:'Merkkasten: '+F.n,items:F.merk})+hilfen(aid,t,x))+
  `<div class="panel"><h3>Checkliste</h3>${hak.map((c,i)=>`<button class="check ${ts.checks.includes(i)?'on':''}" data-act="tick" data-arg="${aid}:${t.id}:${i}"><span class="box">${ts.checks.includes(i)?'✓':''}</span><span>${c}</span></button>`).join('')}</div>
  ${ts.done?'<div class="fb ok">Erledigt. Lege das Blatt in deine Mappe.</div>':`<button class="btn" data-act="summaryDone" data-arg="${aid}:${t.id}" ${hak.every((_,i)=>ts.checks.includes(i))?'':'disabled'}>Text fertig</button>`}`;
}
Object.assign(ACT,{
  hilfe(arg){ const [a,t,k]=arg.split(':'), ts=TS(a,t); (ts.hilf=ts.hilf||{})[k]=1; save(); render(); },
  schreibWahl(arg){ const [a,t,w]=arg.split(':'), ts=TS(a,t); if(ts.w!==w){ ts.w=w; ts.hilf={}; ts.checks=[]; } save(); render(); }
});

// ---------- Ampelfarben der Figurenkonstellation ----------
const AMPEL={g:['#3ddc84','','gute Beziehung'],y:['#ffd23d','18 10','dazwischen'],r:['#ff5d6a','3 12','schlechte Beziehung']};
function ampel(a,b,l){
  const p=a+'-'+b;
  if(p==='chloe-blaine') return /beendet/.test(l)?'r':'y';
  if(p==='fergus-ellison') return /Streit/.test(l)?'r':'g';
  if(p==='izzy-chloe') return /versöhnt/.test(l)?'g':'r';
  return {'izzy-kassidy':'g','izzy-marlowe':'g','kassidy-blaine':'y','fergus-blaine':'y','fergus-kassidy':'y','kassidy-chloe':'y','izzy-ellison':'y','izzy-blaine':'r','marlowe-blaine':'r','blaine-ellison':'r','kassidy-marlowe':'r','fergus-marlowe':'r'}[p];
}
