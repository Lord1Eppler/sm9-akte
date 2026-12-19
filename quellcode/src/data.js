// ===== Inhalte: Suddenly a Murder – Pilot (Akte 0 + 1) =====
const PERSONS = {
  unbekannt:{name:'Unbekannt', role:'Das „Ich“ aus dem Prolog', color:'#9aa3ae'},
  blaine:{name:'Blaine', role:'Kassidys Freund', color:'#ff5d5d'},
  kassidy:{name:'Kassidy', role:'Die Freundin', color:'#3dd6f5'},
  izzy:{name:'Izzy', role:'Diejenige, die das Messer mitgebracht hat', color:'#ff8a3d'},
  chloe:{name:'Chloe', role:'Die verschmähte Liebhaberin', color:'#f06bd0'},
  fergus:{name:'Fergus', role:'Der eifersüchtige beste Freund', color:'#9be15d'},
  ellison:{name:'Ellison', role:'Derjenige, der alles zu verlieren hat', color:'#ffd23d'},
  marlowe:{name:'Marlowe', role:'Der mysteriöse Denker', color:'#b39bff'}
};

const INTRO = [
  'Hey. Ich bin Izzy Morales.',
  'Ich habe gerade meinen Schulabschluss gemacht. Meine beste Freundin Kassidy lädt uns auf eine Insel ein. Sechs Freunde, ein altes Herrenhaus, eine Woche Party.',
  'Kassidy sagt: „Das wird die beste Woche unseres Lebens.“',
  'Sie hatte nicht recht.',
  'Lies mit. Beobachte genau. Und vertraue niemandem. Auch mir nicht.'
];
const HOWTO = [
  'Jede Akte gehört zu einem Kapitel.',
  'Zuerst kommt der Lesecheck. Erst wenn du ihn schaffst, öffnen sich die anderen Aufgaben.',
  'Sammle Indizien und ordne sie den Personen zu.',
  'Baue die Personen im Avatar-Baukasten.',
  'Schreibaufträge erledigst du im Heft.'
];

// Antwortmöglichkeiten: die ERSTE ist immer richtig (wird beim Anzeigen gemischt).
const AKTEN = [
 {id:'a0', title:'Akte 0', sub:'Prolog', pages:'S. 7–8', persons:['unbekannt','blaine','kassidy'],
  izzy:['Bevor ich dir von der Reise erzähle, lies zuerst diese zwei Seiten. Jemand steht vor Blaines Badezimmer. Mit einem Messer.','Wer ist das? Finde es heraus.'],
  merk:{title:'Merkkasten: Der Prolog', items:[
    'Ein <b>Prolog</b> steht vor dem ersten Kapitel. Er soll neugierig machen.',
    'In diesem Prolog erzählt ein <b>„Ich“</b>. Das nennt man <b>Ich-Erzähler</b>.',
    'Der Name des „Ich“ wird <b>nicht</b> genannt. Lies genau: Was erfährst du über diese Person?']},
  quiz:[
   {q:'Wo ist das „Ich“?', o:['In Blaines Zimmer auf Ashwood Manor','Auf Kassidys Yacht','In der Marian Academy'], p:'S. 7', x:'Das „Ich“ schließt Blaines Tür ab und schleicht zu seinem Badezimmer auf Ashwood Manor.'},
   {q:'Was machen die anderen gerade?', o:['Sie machen sich für die Cocktailstunde fertig.','Sie schlafen.','Sie sind am Strand.'], p:'S. 7', x:'Die anderen machen sich für die Cocktailstunde fertig.'},
   {q:'Was hält das „Ich“ in der Hand?', o:['Ein Messer mit goldener Klinge','Einen Schlüssel','Ein Sektglas'], p:'S. 7', x:'Das „Ich“ hält ein Messer. Die Klinge ist golden, wie die Spiegel im Bad.'},
   {q:'Warum schließt das „Ich“ die Tür ab?', o:['Damit niemand ihm folgen kann.','Damit Blaine nicht fliehen kann.','Weil es Angst vor Kassidy hat.'], p:'S. 7', x:'Das „Ich“ will kein Risiko eingehen: Niemand soll ins Zimmer folgen.'},
   {q:'Wie fühlt sich das „Ich“?', o:['Nervös, mit zitternden Händen und Schuldgefühl','Ruhig und sicher','Wütend und fröhlich'], p:'S. 7–8', x:'Die Hände zittern, und plötzlich kommt ein starkes Schuldgefühl.'},
   {q:'Warum will das „Ich“ handeln?', o:['Es glaubt, Blaine zerstört sein Leben.','Blaine hat Kassidy betrogen.','Blaine hat Geld gestohlen.'], p:'S. 8', x:'Das „Ich“ sagt: Es kann nicht zulassen, dass Blaine sein Leben zerstört.'},
   {q:'Richtig oder falsch? Der Name des „Ich“ wird genannt.', o:['Falsch','Richtig'], p:'S. 7–8', x:'Der Name wird nicht genannt. Genau das ist das Rätsel.'},
   {q:'Richtig oder falsch? Das „Ich“ kennt Blaine schon länger.', o:['Richtig','Falsch'], p:'S. 8', x:'Das „Ich“ erinnert sich, wie Blaine im Hof eines Apartmenthauses im Gewitter getanzt hat.'}
  ],
  tasks:[
   {type:'clues', id:'c0', title:'Indizien sichern', izzy:'Ordne jede Spur einer Person zu. Wer das „Ich“ ist, wissen wir noch nicht. Dafür gibt es die Karte „Unbekannt“.',
    persons:['unbekannt','blaine','kassidy'],
    items:[
     {t:'Hält ein Messer mit goldener Klinge', a:'unbekannt', p:'S. 7'},
     {t:'Weiß von Kassidys Geheimnis', a:'unbekannt', p:'S. 8'},
     {t:'Kennt Blaine aus einem Apartmenthaus', a:'unbekannt', p:'S. 8'},
     {t:'Hat rote Haare und Sommersprossen', a:'blaine', p:'S. 8'},
     {t:'Hat jemandem vor Wochen ein Geheimnis anvertraut', a:'kassidy', p:'S. 8'}
    ]}
  ]},
 {id:'a1', title:'Akte 1', sub:'Kapitel 1', pages:'S. 9–18', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe','unbekannt'],
  izzy:['Jetzt geht es los. Wir sind auf Kassidys Yacht. Ich habe einen Rucksack dabei.','Was darin ist? Lies selbst.'],
  merk:{title:'Merkkasten: Wer erzählt?', items:[
    'In Kapitel 1 erzählt <b>Izzy</b> selbst. Sie ist die <b>Ich-Erzählerin</b>.',
    'Sie erzählt im <b>Präsens</b>, so als würde alles gerade jetzt passieren: <em>Ich rücke das Armband zurecht.</em>',
    'Wir wissen nur, was Izzy sieht, denkt und fühlt.']},
  quiz:[
   {q:'Wo spielt das Kapitel?', o:['Auf Kassidys Yacht „Blood Rose“','Auf einer Fähre','Auf Ashwood Manor'], p:'S. 9', x:'Alle sind auf Kassidys Yacht, der „Blood Rose“.'},
   {q:'Wohin fährt die Gruppe?', o:['Nach Sparrow Island zum Ashwood Manor','Nach New York','Auf die Seychellen'], p:'S. 9 und 17', x:'Das Ziel ist Sparrow Island. Dort steht Ashwood Manor.'},
   {q:'Was ist der Anlass der Reise?', o:['Eine Reise zum Schulabschluss','Kassidys Geburtstag','Ein Ruderwettkampf'], p:'S. 17', x:'Kassidy hat eine Überraschungsreise zum Schulabschluss geplant.'},
   {q:'Was trägt Izzy am Handgelenk?', o:['Ein Armband gegen Seekrankheit','Eine teure Uhr','Ein Freundschaftsband'], p:'S. 9', x:'Das Armband soll gegen Seekrankheit helfen.'},
   {q:'Was versteckt Izzy in ihrem Rucksack?', o:['Ein Messer, eingewickelt in eine Jeans','Ein Geschenk für Kassidy','Ein Buch'], p:'S. 11', x:'Izzy hat ein Messer in eine Jeans gewickelt und im Rucksack versteckt.'},
   {q:'Wer hat die Abschlussrede gehalten?', o:['Chloe','Kassidy','Blaine'], p:'S. 9', x:'Chloe hat die Rede gehalten. Kassidy lästert darüber.'},
   {q:'Wer ist Blaines Freundin?', o:['Kassidy','Chloe','Izzy'], p:'S. 10 und 15', x:'Kassidy und Blaine sind ein Paar.'},
   {q:'Wer bringt die Sektgläser und wird „Butler“ genannt?', o:['Fergus','Marlowe','Ellison'], p:'S. 12', x:'Fergus balanciert drei Sektgläser. Er sagt selbst: „Ihr Butler ist hier.“'},
   {q:'Wofür trainiert Ellison?', o:['Für die Olympia-Qualifikation im Rudern','Für ein Tennisturnier','Für einen Marathon'], p:'S. 12', x:'Ellison will sich für Olympia im Rudern qualifizieren.'},
   {q:'Wo ist Marlowe?', o:['Unter Deck auf dem Sofa. Er liest ein Buch.','An der Reling','Noch an Land'], p:'S. 16', x:'Marlowe bleibt drinnen auf dem Sofa und liest.'},
   {q:'Was ist Izzys Mutter von Beruf?', o:['Mathelehrerin an der Marian Academy','Ärztin','Köchin auf der Yacht'], p:'S. 11', x:'Izzys Mutter unterrichtet Mathe an der Schule. Kassidy hat von ihr eine Drei bekommen.'},
   {q:'Wie reagiert Kassidy, als Chloe kommt?', o:['Sie steht von Blaines Schoß auf und geht weg.','Sie umarmt Chloe.','Sie lacht laut.'], p:'S. 15', x:'Kassidy funkelt Chloe böse an und geht auf die andere Seite des Decks.'},
   {q:'Richtig oder falsch? Kassidy ist es wichtig, dass Chloe das Lästern nicht hört.', o:['Falsch','Richtig'], p:'S. 9', x:'Falsch: Es scheint Kassidy egal zu sein, ob Chloe sie hört.'},
   {q:'Wie lautet das Schulmotto auf Deutsch?', o:['Den Mutigen hilft das Glück.','Wissen ist Macht.','Gemeinsam sind wir stark.'], p:'S. 11', x:'Das Motto heißt „Fortes Fortuna adiuvat“: Den Mutigen hilft das Glück.'}
  ],
  tasks:[
   {type:'steps', id:'s1', title:'Handlungsschritte ordnen', izzy:'Bring die Ereignisse in die richtige Reihenfolge. Tippe die Karten nacheinander an.',
    items:[
     'Auf der Yacht lästert Kassidy über Chloes Rede. Izzy ist seekrank.',
     'Blaine öffnet Sekt. Izzy denkt an das Messer in ihrem Rucksack.',
     'Fergus bringt Sektgläser. Alle stoßen an.',
     'Ellison und Blaine kommen aufs Oberdeck.',
     'Chloe kommt dazu. Kassidy verlässt verärgert Blaines Schoß.',
     'Kassidy entdeckt Sparrow Island. Die Yacht legt an.',
     'Kassidy hält Izzy zurück und kündigt eine Überraschung an.'
    ]},
   {type:'summary', id:'w1', title:'Inhaltsangabe schreiben', needs:'s1'},
   {type:'clues', id:'c1', title:'Indizien sichern', izzy:'Ordne jede Beobachtung der richtigen Person zu.',
    persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe'],
    items:[
     {t:'Hat ein Messer im Rucksack, eingewickelt in eine Jeans', a:'izzy', p:'S. 11'},
     {t:'Fragt sich, ob sie mutig genug sein wird', a:'izzy', p:'S. 11'},
     {t:'Schaut Izzy schuldbewusst an', a:'blaine', p:'S. 11'},
     {t:'Flirtet mit Ellison', a:'chloe', p:'S. 16'},
     {t:'Beobachtet Ellison und Chloe verbittert', a:'fergus', p:'S. 16'},
     {t:'Plant eine Überraschung „für uns beide“', a:'kassidy', p:'S. 18'}
    ]},
   {type:'rels', id:'r1', title:'Beziehungen klären', izzy:'Wie stehen die Personen zueinander? Jede richtige Antwort kommt in die Figurenkonstellation.',
    items:[
     {a:'kassidy', b:'blaine', q:'Wie stehen Kassidy und Blaine zueinander?', o:['Sie sind ein Paar.','Sie sind Geschwister.','Sie kennen sich kaum.'], c:'g', l:'Paar', p:'S. 10 und 15'},
     {a:'izzy', b:'kassidy', q:'Wie stehen Izzy und Kassidy zueinander?', o:['Sie sind beste Freundinnen.','Sie sind Feindinnen.','Sie sind Cousinen.'], c:'g', l:'beste Freundinnen', p:'S. 11'},
     {a:'fergus', b:'blaine', q:'Wie stehen Fergus und Blaine zueinander?', o:['Sie sind beste Freunde seit der Kindheit.','Sie sind Brüder.','Sie sind Rivalen im Rudern.'], c:'g', l:'beste Freunde', p:'S. 12'},
     {a:'fergus', b:'kassidy', q:'Wie stehen Fergus und Kassidy zueinander?', o:['Sie kämpfen um Blaines Aufmerksamkeit.','Sie sind ein Paar.','Sie sind beste Freunde.'], c:'y', l:'Konkurrenz um Blaine', p:'S. 12'},
     {a:'kassidy', b:'chloe', q:'Wie stehen Kassidy und Chloe zueinander?', o:['Kassidy lästert über Chloe und funkelt sie böse an.','Sie sind beste Freundinnen.','Chloe ist Kassidys Schwester.'], c:'r', l:'angespannt', p:'S. 9 und 15'}
    ]},
   {type:'build', id:'b1', title:'Avatar-Baukasten', persons:['fergus','chloe','blaine','kassidy','izzy']}
  ]}
];

// Avatar-Baukasten: Bausteine
const AV = {
  skin:{label:'Hautton', kind:'sw', opts:[['s1','#f6d7c3'],['s2','#e9b894'],['s3','#c98e64'],['s4','#a06a43'],['s5','#7a4a2c'],['s6','#4f2f1c']]},
  hairColor:{label:'Haarfarbe', kind:'sw', opts:[['schwarz','#1d1a1a'],['dunkelbraun','#4a2c1d'],['braun','#7b4a2a'],['dunkelblond','#a7814d'],['blond','#e6c46b'],['rot','#c2431f']]},
  style:{label:'Frisur', kind:'st', opts:[['kurz','kurz'],['tolle','Tolle'],['locken','Locken'],['lang','lang, glatt'],['dutt','Dutt'],['bob','kinnlang mit Pony']]},
  top:{label:'Oberteil', kind:'sw', opts:[['schwarz','#1c1d21'],['weiss','#f2f2f2'],['hellblau','#a9cff2'],['dunkelblau','#1f3a6b'],['rot','#c8323c'],['gruen','#2f7a4a'],['grau','#8a9099'],['rosa','#f2a7c3']]},
  pants:{label:'Hose', kind:'sw', opts:[['jeans','#3c5a8a'],['schwarz','#1c1d21'],['oliv','#6b6b2e'],['beige','#d8c3a0'],['grau','#7a808a'],['weiss','#ececec']]},
  shoes:{label:'Schuhe', kind:'sw', opts:[['weiss','#f4f4f4'],['schwarz','#1c1d21'],['braun','#6b4226'],['rot','#d0333d'],['blau','#2f5bb8']]}
};
const AV_NAMES = {schwarz:'schwarz',dunkelbraun:'dunkelbraun',braun:'braun',dunkelblond:'dunkelblond',blond:'blond',rot:'rot',weiss:'weiß',hellblau:'hellblau',dunkelblau:'dunkelblau',gruen:'grün',grau:'grau',rosa:'rosa',jeans:'Jeans',oliv:'oliv',beige:'beige',blau:'blau'};
// Pflichtmerkmale laut Text (alles andere ist frei)
const AV_REQ = {
  fergus:{p:'S. 12', req:{hairColor:'dunkelblond', style:'tolle', pants:'oliv', shoes:'braun'},
    hint:{hairColor:'Welche Haarfarbe hat Fergus?', style:'Wie ist sein Haar frisiert?', pants:'Welche Farbe hat seine Hose?', shoes:'Welche Farbe haben seine Loafer (Schuhe)?'}},
  chloe:{p:'S. 15', req:{hairColor:'schwarz', style:'bob', shoes:'rot'},
    hint:{hairColor:'Welche Haarfarbe hat Chloe?', style:'Wie lang sind ihre Haare? Hat sie einen Pony?', shoes:'Welche Farbe haben ihre Turnschuhe?'}},
  blaine:{p:'S. 8 und 14', req:{hairColor:'rot', top:'schwarz', shoes:'weiss'},
    hint:{hairColor:'Welche Haarfarbe hat Blaine? (Prolog, S. 8)', top:'Welche Farbe hat sein T-Shirt? (S. 14)', shoes:'Welche Farbe haben seine Turnschuhe? (S. 14)'}},
  kassidy:{p:'S. 10', req:{hairColor:'blond', style:'dutt'},
    hint:{hairColor:'Welche Haarfarbe hat Kassidy?', style:'Wie steckt Kassidy ihre Haare hoch?'}},
  izzy:{p:'S. 11', req:{style:'locken'},
    hint:{style:'Wodurch fährt der Windstoß? Wie sind Izzys Haare?'}}
};
