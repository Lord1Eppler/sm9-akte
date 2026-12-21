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
  'Inhaltsangaben und Schreibaufträge schreibst du auf Papier. Sie kommen in deine Mappe.'
];


const MERK_PERSPEKTIVE = {title:'Merkkasten: Erzählperspektiven', items:[
    '<b>Ich-Erzähler:</b> Eine Figur erzählt selbst. <em>Ich rücke das Armband zurecht.</em> (Kapitel 1, Izzy) Wir wissen nur, was diese Figur sieht, denkt und fühlt.',
    '<b>Er/Sie-Erzähler:</b> Jemand von außen erzählt über die Figuren. <em>Kassidy und Izzy saßen im Heimkino.</em> (Kapitel 2) Der Erzähler ist keine Figur in der Geschichte.',
    '<b>So erkennst du es:</b> Steht in den Sätzen ohne wörtliche Rede <em>ich</em>, ist es ein Ich-Erzähler. Steht dort <em>er</em> oder <em>sie</em> und ein Name, ist es ein Er/Sie-Erzähler.',
    '<b>Achtung:</b> In diesem Buch wechselt die Erzählperspektive. Achte bei jedem Kapitel darauf!']};
const MERK_CHARAKTER1 = {title:'Merkkasten: Die Charakterisierung (Teil 1)', items:[
    'Eine Charakterisierung stellt eine Figur vor: wie sie aussieht, wie sie ist und warum sie so handelt. Du sammelst dafür Angaben zu diesen Bereichen:',
    '<b>1. Äußere Merkmale:</b> Name, Alter, Geschlecht, Aussehen (Körper, Gesicht, Haare), Kleidung',
    '<b>2. Lebensumstände:</b> Herkunft, Wohnort, Familie, Freunde, Schule oder Beruf, soziale Lage',
    '<b>3. Innere Merkmale:</b> Eigenschaften (z. B. mutig, schüchtern), Gefühle, Gedanken, Wünsche, Ängste',
    '<b>4. Verhalten:</b> Wie handelt die Figur? Wie spricht sie? Wie reagiert sie in schwierigen Situationen?',
    '<b>5. Beziehungen:</b> Wie verhält sich die Figur zu anderen? Wie sehen andere Figuren sie?',
    '<b>6. Entwicklung:</b> Verändert sich die Figur im Laufe der Handlung? Wodurch?',
    '<b>Tipp:</b> Nicht alles steht direkt im Text. <b>Direkt</b> = der Erzähler oder eine Figur sagt es (<em>Marlowe hat dunkle Locken.</em>). <b>Indirekt</b> = du schließt es aus dem Verhalten oder der Sprache der Figur.']};
const TRAIT_CATS = [['aussen','Äußere Merkmale'],['leben','Lebensumstände'],['innen','Innere Merkmale'],['verhalten','Verhalten'],['bez','Beziehungen'],['entw','Entwicklung']];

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
    ]},
   {type:'time', id:'z0', title:'Zeitleiste', izzy:'Wann passiert das, was im Prolog steht? Lies genau, wo das „Ich“ ist.',
    q:'Wann spielt der Prolog?', o:['Während der Woche auf Ashwood Manor','Vor der Abschlussfeier','Viele Jahre später'], p:'S. 7',
    kap:'Prolog', label:'Jemand schleicht mit einem Messer zu Blaines Badezimmer. Der genaue Tag ist noch unklar.', when:'Woche auf Ashwood Manor', t:5}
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
   {type:'time', id:'z1', title:'Zeitleiste', izzy:'Wann sind wir auf der Yacht? Denk an die Abschlussfeier.',
    q:'Wann spielt Kapitel 1?', o:['Am Tag der Abschlussfeier','Drei Tage vor der Abschlussfeier','Ein Jahr nach der Abschlussfeier'], p:'S. 11',
    kap:'Kapitel 1', label:'Fahrt mit Kassidys Yacht nach Sparrow Island, wenige Stunden nach der Abschlussfeier.', when:'Tag 0', t:0},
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
  ]},
 {id:'a2', title:'Akte 2', sub:'Kapitel 2', pages:'S. 19–29', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe','unbekannt'],
  izzy:['Jetzt springt die Geschichte zurück. Drei Tage vor der Fahrt mit der Yacht.','Und diesmal erzähle nicht ich.'],
  merk:[
   MERK_PERSPEKTIVE,
   {title:'Merkkasten: Zeitsprung', items:[
    'Über Kapitel 2 steht: <em>Kassidys Haus – Vor drei Tagen</em>.',
    'Die Handlung springt also <b>zurück</b>. Das nennt man <b>Rückblende</b>.',
    'Kapitel 2 spielt drei Tage <b>vor</b> der Fahrt mit der Yacht.',
    'Achte bei jedem Kapitel auf die Überschrift: Wo und wann spielt es?']}
  ],
  quiz:[
   {q:'Wann spielt der erste Teil von Kapitel 2?', o:['Drei Tage vor der Fahrt mit der Yacht','Am selben Tag wie Kapitel 1','Eine Woche nach Kapitel 1'], p:'S. 19', x:'Über dem Kapitel steht: „Vor drei Tagen“.'},
   {q:'Wer erzählt in Kapitel 2?', o:['Ein Erzähler von außen, in der Er/Sie-Form','Izzy in der Ich-Form','Kassidy in der Ich-Form'], p:'S. 19', x:'Hier steht „Kassidy und Izzy saßen …“. Ein Erzähler von außen erzählt.'},
   {q:'Was machen Kassidy und Izzy jeden Mittwoch?', o:['Sie schauen alte Filme in Kassidys Heimkino.','Sie spielen Tennis.','Sie lernen für die Schule.'], p:'S. 19', x:'Jeden Mittwoch nach der Schule sehen sie alte Filme im Heimkino.'},
   {q:'Wie heißt ihr Lieblingsfilm?', o:['„The Secret of the Ruby Dagger“','„Almost, Maine“','„Querida Luna“'], p:'S. 19–20', x:'Im Hintergrund läuft „The Secret of the Ruby Dagger“, ihr Lieblingsfilm.'},
   {q:'Was ist Kassidys Geschenk zum Schulabschluss?', o:['Eine Woche auf Ashwood Manor','Eine Reise nach Paris','Ein Motorrad'], p:'S. 23', x:'Sie übernachten eine Woche lang auf Ashwood Manor.'},
   {q:'Warum dürfen sie dort wohnen?', o:['Kassidys Eltern haben viel Geld für die Renovierung gespendet.','Das Haus gehört Kassidys Eltern.','Izzy hat einen Wettbewerb gewonnen.'], p:'S. 23', x:'Die Eltern haben so viel gespendet, dass man ihnen einen Gefallen schuldet.'},
   {q:'Warum ist die Insel für Izzy besonders?', o:['Dort wurde ihr Lieblingsfilm gedreht.','Dort wohnt ihr Vater.','Dort war sie als Kind im Urlaub.'], p:'S. 24', x:'Auf der Insel wurde ihr allerliebster Lieblingsfilm gedreht.'},
   {q:'Welchen Gast verrät Kassidy zuerst?', o:['Marlowe','Blaine','Nestor'], p:'S. 22', x:'Kassidy sagt zuerst: „Ich habe Marlowe nach Ashwood Manor eingeladen.“'},
   {q:'Warum kommt Nestor nicht mit?', o:['Er fliegt mit seinen Eltern nach Monaco.','Er ist krank.','Er mag Kassidy nicht.'], p:'S. 24', x:'Nestor fliegt nach der Abschlussfeier mit seinen Eltern zu seinen Großeltern nach Monaco.'},
   {q:'Was fühlt Izzy für Marlowe?', o:['Sie ist in ihn verliebt, will es aber nicht zugeben.','Sie hasst ihn.','Sie kennt ihn gar nicht.'], p:'S. 23', x:'Izzy hat versucht zu ignorieren, dass sie in Marlowe verliebt ist – erfolglos.'},
   {q:'Wer kümmert sich um Caye, während Izzy weg ist?', o:['Izzys Mutter','Kassidy','Eine Nachbarin'], p:'S. 24', x:'Kassidy sagt: Izzys Mom kümmert sich um Caye.'},
   {q:'Wo wohnt Izzy?', o:['In einer kleinen Wohnung in einem Apartmenthaus am Stadtrand','In einer Villa','Im Internat'], p:'S. 26', x:'Kassidys Fahrer bringt Izzy zu dem Apartmenthaus am Stadtrand.'},
   {q:'Wo schläft Izzy zu Hause?', o:['Auf dem Ausziehsofa im Wohnzimmer','In ihrem eigenen Zimmer','Bei Caye im Zimmer'], p:'S. 29', x:'Die Wohnung hat nur zwei Schlafzimmer. Izzy schläft auf dem Ausziehsofa.'},
   {q:'Was hat Izzy für das College bekommen?', o:['Ein Stipendium für die Brown University','Ein Auto','Einen Job in Paris'], p:'S. 29', x:'Ihr Stipendium für die Brown University enthält sogar ein Einzelzimmer.'},
   {q:'Wie nennt Izzys Mutter sie?', o:['Isadora','Izz','Bella'], p:'S. 27', x:'Ihre Mutter ruft: „Isadora, hörst du mir zu?“'}
  ],
  tasks:[
   {type:'time', id:'z2', title:'Zeitleiste', izzy:'Achte auf die Überschrift über dem Kapitel.',
    q:'Wann spielt Kapitel 2?', o:['Drei Tage vor Kapitel 1','Am selben Tag wie Kapitel 1','Eine Woche nach Kapitel 1'], p:'S. 19',
    kap:'Kapitel 2', label:'Kassidy schenkt Izzy die Woche auf Ashwood Manor. Abends ist Izzy zu Hause bei Caye.', when:'Tag −3', t:-3},
   {type:'steps', id:'s2', title:'Handlungsschritte ordnen', izzy:'Bring die Ereignisse in die richtige Reihenfolge. Tippe die Karten nacheinander an.',
    items:[
     'Kassidy und Izzy schauen im Heimkino ihren Lieblingsfilm.',
     'Kassidy kündigt ein Geschenk an und lässt Izzy raten.',
     'Kassidy verrät, dass sie Marlowe nach Ashwood Manor eingeladen hat.',
     'Izzy erfährt: Sie bleiben eine Woche, und auch Blaine, Chloe, Fergus und Ellison kommen mit.',
     'Izzy denkt, dass sie Blaine auf der Insel von den anderen trennen könnte.',
     'Zu Hause bringt Izzy ihre Schwester Caye ins Bett.',
     'Auf dem Sofa beschließt Izzy, alles zu tun, um aus der Wohnung herauszukommen.'
    ]},
   {type:'summary', id:'w2', title:'Inhaltsangabe schreiben', needs:'s2'},
   {type:'clues', id:'c2', title:'Indizien sichern', izzy:'Ordne jede Beobachtung der richtigen Person zu.',
    persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe'],
    items:[
     {t:'Verschweigt ihrer besten Freundin ein Geheimnis', a:'izzy', p:'S. 22'},
     {t:'Hofft, Blaine auf der Insel von den anderen zu trennen', a:'izzy', p:'S. 25'},
     {t:'Wohnt in einem Apartmenthaus am Stadtrand', a:'izzy', p:'S. 26'},
     {t:'Für sie ist die Woche „die Lösung“ – wenn sie den Mut hat', a:'izzy', p:'S. 29'},
     {t:'Ihre Eltern schreien sich an. Sie sagt nur: „Nur Drama bei Dads Arbeit.“', a:'kassidy', p:'S. 26'}
    ]},
   {type:'link', id:'l2', title:'Spuren verbinden', izzy:'Manche Spuren aus verschiedenen Kapiteln gehören zusammen. Finde sie.',
    items:[
     {src:'Kapitel 2, S. 26', q:'Izzy wohnt in einem Apartmenthaus am Stadtrand.', o:['Prolog: Das „Ich“ kennt Blaine aus einem Apartmenthaus.','Prolog: Blaine hat rote Haare und Sommersprossen.','Kapitel 1: Chloe flirtet mit Ellison.'], x:'In beiden Spuren geht es um ein Apartmenthaus.'},
     {src:'Kapitel 1, S. 11', q:'Izzy hat ein Messer im Rucksack.', o:['Prolog: Das „Ich“ hält ein Messer mit goldener Klinge.','Kapitel 1: Kassidy plant eine Überraschung.','Kapitel 1: Fergus beobachtet Ellison und Chloe verbittert.'], x:'In beiden Spuren geht es um ein Messer.'},
     {src:'Kapitel 2, S. 29', q:'Für Izzy ist die Woche „die Lösung“ – wenn sie den Mut hat.', o:['Kapitel 1: Izzy fragt sich, ob sie mutig genug sein wird.','Kapitel 1: Ellison trainiert für Olympia.','Prolog: Kassidy hat ein Geheimnis anvertraut.'], x:'In beiden Spuren geht es um Izzys Mut.'}
    ]},
   {type:'rels', id:'r2', title:'Beziehungen klären', izzy:'Wie stehen die Personen zueinander? Jede richtige Antwort kommt in die Figurenkonstellation.',
    items:[
     {a:'izzy', b:'marlowe', q:'Was fühlt Izzy für Marlowe?', o:['Sie ist heimlich in ihn verliebt.','Sie sind Geschwister.','Sie sind Feinde.'], c:'n', l:'heimlich verliebt', p:'S. 23'},
     {a:'kassidy', b:'marlowe', q:'Wie steht Kassidy zu Marlowe?', o:['Sie mag ihn nicht.','Sie ist in ihn verliebt.','Er ist ihr Bruder.'], c:'n', l:'mag ihn nicht', p:'S. 24'}
    ]}
  ]},
 {id:'a3', title:'Akte 3', sub:'Kapitel 3', pages:'S. 30–37', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe','unbekannt'],
  izzy:['Wir sind da. Sparrow Island. Ashwood Manor.','Und ich habe meinen Rucksack immer noch fest im Griff.'],
  merk:MERK_PERSPEKTIVE, merkRepeat:true,
  quiz:[
   {q:'Wer erzählt in Kapitel 3?', o:['Izzy in der Ich-Form','Ein Er/Sie-Erzähler','Kassidy in der Ich-Form'], p:'S. 30', x:'Hier steht wieder „ich“: Izzy erzählt selbst, im Präsens.'},
   {q:'Was macht Blaine am Steg?', o:['Er reißt an Izzys Rucksack, und sie fällt hin.','Er schubst Kassidy ins Wasser.','Er wirft Izzys Handy weg.'], p:'S. 30', x:'Blaine ruft „Bumerang!“ und reißt an Izzys Rucksack. Izzy fällt auf den Steg.'},
   {q:'Warum war Blaines Vater nicht bei der Abschlussfeier?', o:['Er sucht in Europa neue Basketballtalente.','Er war krank.','Er hatte Streit mit Blaine.'], p:'S. 31', x:'Kassidy sagt: Blaines Dad war zu beschäftigt, in Europa Basketballtalente zu suchen.'},
   {q:'Was machen Chloe und Ellison am Steg?', o:['Sie schauen durch ein Fernglas.','Sie streiten sich.','Sie machen Fotos.'], p:'S. 30', x:'Chloe und Ellison betrachten irgendetwas durch ein Fernglas.'},
   {q:'Womit fährt die Gruppe zum Haus?', o:['Mit zwei alten Rolls-Royce wie aus Izzys Lieblingsfilm','Mit Fahrrädern','Mit einem Bus'], p:'S. 32', x:'Vor der Station stehen zwei Rolls-Royce Silver Ghosts aus „The Secret of the Ruby Dagger“.'},
   {q:'Mit wem sitzt Izzy im Auto?', o:['Mit Chloe und Marlowe','Mit Kassidy und Blaine','Allein'], p:'S. 32–33', x:'Kassidy fährt mit Blaine, Fergus und Ellison. Izzy setzt sich zu Chloe und Marlowe.'},
   {q:'Welches Buch liest Marlowe?', o:['„Anna Karenina“','„The Secret of the Ruby Dagger“','Ein Schulbuch'], p:'S. 33', x:'Chloe liest den goldgeprägten Titel: „Anna Karenina“.'},
   {q:'Was möchte Kassidy werden?', o:['Kostümdesignerin','Ärztin','Schauspielerin'], p:'S. 33', x:'Izzy erzählt: Kassidy liebt das Jazzzeitalter und will Kostümdesignerin werden.'},
   {q:'Was weiß Izzy über Chloe?', o:['Sie ist Klassenbeste und spielt Lacrosse.','Sie ist Kassidys Cousine.','Sie wohnt neben Izzy.'], p:'S. 34', x:'Chloe ist seit dem ersten Jahr Klassenbeste, spielt Lacrosse, und ihre Mutter arbeitet bei einer Investmentfirma.'},
   {q:'Was fällt aus Chloes Handtasche?', o:['Eine kleine rote Ampulle ohne Etikett','Ein Messer','Ein Brief'], p:'S. 34', x:'Neben Lippenstift und Portemonnaie rollt eine kleine rote Ampulle ohne Etikett heraus.'},
   {q:'Warum kennt Marlowe das Haus schon von innen?', o:['Seine Mutter sitzt mit Mrs Logan im Museumsvorstand. Er hat eine Privattour bekommen.','Er hat dort als Kind gewohnt.','Er hat dort in den Ferien gearbeitet.'], p:'S. 35–36', x:'Die Eigentümerin hat Marlowe und seiner Mutter eine Privattour gegeben.'},
   {q:'Warum fühlt Izzy sich fehl am Platz?', o:['Die Angestellten erinnern sie an ihre Eltern. Ihre Familie hat wenig Geld.','Das Haus ist ihr zu kalt.','Sie hat Streit mit Kassidy.'], p:'S. 36', x:'Die Angestellten sehen aus wie Izzys Eltern. Ihre Freunde reisen um die Welt, Izzys Familie war nur einmal im Urlaub.'},
   {q:'Woher kommt Izzy?', o:['Aus Harker','Aus Boston','Aus Bar Harbor'], p:'S. 36', x:'Die Vorfreude ist Izzy „von Harker bis nach Sparrow Island“ gefolgt.'},
   {q:'Richtig oder falsch? Izzys Familie war schon oft im Urlaub.', o:['Falsch','Richtig'], p:'S. 36', x:'Falsch: Die Familie war nur einmal im Urlaub, und dann wurde Caye krank.'},
   {q:'Warum gibt Izzy ihren Rucksack nicht ab?', o:['Niemand darf das Messer sehen.','Der Rucksack ist ihr zu schwer.','Sie will dem Kofferträger kein Trinkgeld geben.'], p:'S. 37', x:'Izzy denkt: „Niemand darf das Messer sehen.“'}
  ],
  tasks:[
   {type:'time', id:'z3', title:'Zeitleiste', izzy:'Wann kommen wir an? Denk an die Fahrt mit der Yacht.',
    q:'Wann spielt Kapitel 3?', o:['Am selben Tag wie Kapitel 1, direkt danach','Drei Tage vor Kapitel 1','Eine Woche nach Kapitel 1'], p:'S. 30',
    kap:'Kapitel 3', label:'Ankunft auf Sparrow Island und Fahrt zum Ashwood Manor.', when:'Tag 0', t:0.5},
   {type:'steps', id:'s3', title:'Handlungsschritte ordnen', izzy:'Bring die Ereignisse in die richtige Reihenfolge. Tippe die Karten nacheinander an.',
    items:[
     'Blaine reißt an Izzys Rucksack, und Izzy fällt hin.',
     'Kassidy erklärt, warum es auf der Insel eine Fährstation gibt.',
     'Vor der Station warten zwei alte Rolls-Royce aus Izzys Lieblingsfilm.',
     'Im Auto unterhält sich Izzy mit Chloe und Marlowe.',
     'Aus Chloes Tasche fällt eine kleine rote Ampulle.',
     'Die Gruppe kommt am Ashwood Manor an.',
     'Izzy gibt ihren Rucksack nicht ab: Niemand darf das Messer sehen.'
    ]},
   {type:'summary', id:'w3', title:'Inhaltsangabe schreiben', needs:'s3'},
   {type:'clues', id:'c3', title:'Indizien sichern', izzy:'Ordne jede Beobachtung der richtigen Person zu.',
    persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe'],
    items:[
     {t:'Hat eine kleine rote Ampulle ohne Etikett und reißt sie Izzy aus der Hand', a:'chloe', p:'S. 34'},
     {t:'Piesackt Izzy ständig, seit sie Streit hatten', a:'blaine', p:'S. 31'},
     {t:'Kennt das Haus schon von innen', a:'marlowe', p:'S. 35'},
     {t:'„Ich habe nur einen Versuch. Ich habe nur eine Chance.“', a:'izzy', p:'S. 37'}
    ]},
   {type:'link', id:'l3', title:'Spuren verbinden', izzy:'Manche Spuren aus verschiedenen Kapiteln gehören zusammen. Finde sie.',
    items:[
     {src:'Kapitel 3, S. 37', q:'Izzy denkt: „Ich habe nur eine Chance.“', o:['Kapitel 2: Für Izzy ist die Woche „die Lösung“ – wenn sie den Mut hat.','Kapitel 1: Ellison trainiert für Olympia.','Kapitel 2: Kassidys Eltern streiten.'], x:'In beiden Spuren plant Izzy etwas für diese Woche.'},
     {src:'Kapitel 3, S. 31', q:'Izzy und Blaine hatten Streit. Seitdem piesackt er sie.', o:['Kapitel 1: Blaine schaut Izzy schuldbewusst an.','Kapitel 1: Fergus bringt Sektgläser.','Prolog: Das „Ich“ hält ein Messer mit goldener Klinge.'], x:'Beide Spuren zeigen: Zwischen Izzy und Blaine stimmt etwas nicht.'}
    ]},
   {type:'traits', id:'f3', title:'Figurenmappe: Izzy', person:'izzy', izzy:'Jetzt geht es um mich. Ordne jede Textstelle einem Bereich der Charakterisierung zu.',
    items:[
     {t:'Hat lange Locken', a:'aussen', p:'S. 11'},
     {t:'Wohnt mit Mutter und Schwester in einer kleinen Wohnung am Stadtrand', a:'leben', p:'S. 26'},
     {t:'Ihre Familie hat wenig Geld und streitet mit Krankenhäusern um Kosten', a:'leben', p:'S. 36–37'},
     {t:'Wünscht sich ein eigenes Zimmer und will aufs College', a:'innen', p:'S. 29'},
     {t:'Hat Angst und fühlt sich fehl am Platz', a:'innen', p:'S. 36'},
     {t:'Antwortet ihrer Mutter auf Englisch, obwohl die Mutter Spanisch fragt', a:'verhalten', p:'S. 26'},
     {t:'Gibt ihren Rucksack nicht aus der Hand', a:'verhalten', p:'S. 37'},
     {t:'Kassidy ist ihre beste Freundin', a:'bez', p:'S. 23'}
    ]}
  ]},
 {id:'a4', title:'Akte 4', sub:'Kapitel 4', pages:'S. 38–50', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe','unbekannt'],
  izzy:['Wir sind drin. Ashwood Manor ist wie eine Zeitreise.','Und Kassidy hat noch mehr Überraschungen.'],
  merk:MERK_PERSPEKTIVE, merkRepeat:true,
  quiz:[
   {q:'Wer erzählt in Kapitel 4?', o:['Izzy in der Ich-Form','Ein Er/Sie-Erzähler','Kassidy in der Ich-Form'], p:'S. 38', x:'Hier steht „ich“: Izzy erzählt selbst, im Präsens.'},
   {q:'Wie wirkt das Haus von innen?', o:['Warm und einladend','Kalt und leer','Ganz modern'], p:'S. 38', x:'Anders als die Fassade wirkt das Haus innen warm und einladend.'},
   {q:'Womit hat Theodore Ashwood sein Geld verdient?', o:['Mit dem Verkauf von Alkohol während der Prohibition','Mit Filmen','Mit Fischfang'], p:'S. 40', x:'Er baute das Haus 1926 mit Geld aus dem Alkoholverkauf während der Prohibition.'},
   {q:'Wer war Cara Ashwood?', o:['Theodores Tochter. Sie wollte Schauspielerin werden.','Theodores Frau','Theodores Haushälterin'], p:'S. 40', x:'Cara, genannt „Sparrow“, war Theodores Tochter und wollte Schauspielerin werden.'},
   {q:'Was wurde aus Cara?', o:['Sie lief weg und starb allein in einem Motel in Boston.','Sie wurde ein berühmter Filmstar.','Sie heiratete den Regisseur.'], p:'S. 40–41', x:'Cara lief weg, begann zu trinken und starb allein in einem Motel in Boston.'},
   {q:'Was ist Kassidys Überraschung für alle?', o:['Eine Mottoparty wie in den 1920er-Jahren','Eine Bootstour','Ein Konzert'], p:'S. 41', x:'Die ganze Woche wird eine Mottoparty: Alle leben wie in den 1920er-Jahren.'},
   {q:'Was müssen alle abgeben?', o:['Ihre Handys und ihre normale Kleidung','Ihr Geld','Ihre Zimmerschlüssel'], p:'S. 42', x:'Butler Mr Jimenez schickt Handys und Kleidung mit den Fahrern aufs Festland.'},
   {q:'Wie reagiert Blaine?', o:['Er will sein Handy und seine teure Uhr nicht abgeben.','Er freut sich sehr.','Er fährt sofort nach Hause.'], p:'S. 43–44', x:'Blaine sagt: „Auf keinen Fall gebe ich mein Handy her.“ Auch seine Uhr will er behalten.'},
   {q:'Wie können die Eltern sie erreichen?', o:['Über eine Festnetznummer, nur im Notfall','Per E-Mail','Gar nicht'], p:'S. 43', x:'Kassidy hat den Eltern eine Festnetznummer gegeben, nur für Notfälle.'},
   {q:'An wen denkt Izzy in der Nachricht an ihre Mutter?', o:['An Caye','An Marlowe','An ihren Vater'], p:'S. 44', x:'Izzy schreibt: „Sag Caye, dass ich sie ♥ und bald wieder da bin.“'},
   {q:'Wie fühlt sich Izzy, als ihr Handy weg ist?', o:['Erleichtert: Ihre Mutter kann sie nicht erreichen.','Traurig','Wütend'], p:'S. 44', x:'Izzy fällt ein Stein vom Herzen. Zum ersten Mal kann ihre Mutter sie nicht erreichen.'},
   {q:'Mit wem teilt Izzy das Zimmer?', o:['Mit Kassidy','Mit Chloe','Mit niemandem'], p:'S. 45', x:'Kassidy sagt: „Izzy, wir teilen uns ein Zimmer.“'},
   {q:'Warum hat Kassidy Chloe eingeladen?', o:['Ihr Vater hat sie gezwungen, wegen eines Geschäfts mit Chloes Mutter.','Chloe ist ihre beste Freundin.','Blaine wollte es so.'], p:'S. 48', x:'Kassidys Vater arbeitet an einem Deal mit Chloes Mutter. Chloe soll glauben, dass sie befreundet sind.'},
   {q:'Was vermutet Kassidy über Blaine?', o:['Dass er vielleicht wieder eine andere hat','Dass er krank ist','Dass er abreisen will'], p:'S. 47', x:'Kassidy zeichnet ein Herz mit einem Riss und sagt: „Vielleicht hat er wieder eine andere.“'},
   {q:'Was schenkt Kassidy Izzy?', o:['Das Kleid von Marla Nevercross aus dem Film','Eine Perlenkette','Ein neues Handy'], p:'S. 49–50', x:'Es ist das grüne Kleid, das Marla Nevercross im Film getragen hat.'}
  ],
  tasks:[
   {type:'time', id:'z4', title:'Zeitleiste', izzy:'Wann sind wir hier? Denk an die Ankunft.',
    q:'Wann spielt Kapitel 4?', o:['Am Abend der Ankunft, wie Kapitel 3','Drei Tage vor Kapitel 1','Am letzten Tag der Woche'], p:'S. 38',
    kap:'Kapitel 4', label:'Kassidy verkündet die Mottoparty. Alle geben ihre Handys ab.', when:'Tag 0', t:0.7},
   {type:'steps', id:'s4', title:'Handlungsschritte ordnen', izzy:'Bring die Ereignisse in die richtige Reihenfolge. Tippe die Karten nacheinander an.',
    items:[
     'Die Gruppe betritt Ashwood Manor.',
     'Kassidy erzählt die Geschichte von Theodore und Cara Ashwood.',
     'Kassidy verkündet die 1920er-Mottoparty.',
     'Alle müssen ihre Handys abgeben.',
     'Izzy und Kassidy beziehen ihr gemeinsames Zimmer.',
     'Kassidy erzählt, dass ihr Vater sie gezwungen hat, Chloe einzuladen.',
     'Kassidy schenkt Izzy das Kleid von Marla Nevercross.'
    ]},
   {type:'summary', id:'w4', title:'Inhaltsangabe schreiben', needs:'s4'},
   {type:'clues', id:'c4', title:'Indizien sichern', izzy:'Ordne jede Beobachtung der richtigen Person zu.',
    persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe'],
    items:[
     {t:'Vermutet, dass Blaine „wieder eine andere“ hat', a:'kassidy', p:'S. 47'},
     {t:'Bekommt Schuldgefühle, als es um Blaines Untreue geht', a:'izzy', p:'S. 47'},
     {t:'Hat Chloe nur eingeladen, weil der Vater es verlangt hat', a:'kassidy', p:'S. 48'},
     {t:'Will sein Handy und seine teure Uhr nicht abgeben', a:'blaine', p:'S. 43–44'},
     {t:'War dieses Jahr nicht mehr unter den Jahrgangsbesten', a:'blaine', p:'S. 47'}
    ]},
   {type:'link', id:'l4', title:'Spuren verbinden', izzy:'Manche Spuren aus verschiedenen Kapiteln gehören zusammen. Finde sie.',
    items:[
     {src:'Kapitel 4, S. 47', q:'Izzy bekommt Schuldgefühle, als es um Blaines Untreue geht.', o:['Kapitel 2: Izzy verschweigt ihrer besten Freundin ein Geheimnis.','Kapitel 3: Marlowe kennt das Haus schon von innen.','Kapitel 1: Ellison trainiert für Olympia.'], x:'In beiden Spuren geht es um etwas, das Izzy vor Kassidy verbirgt.'},
     {src:'Kapitel 4, S. 48', q:'Kassidy hat Chloe nur eingeladen, weil ihr Vater es verlangt hat.', o:['Kapitel 1: Kassidy lästert über Chloes Rede.','Kapitel 3: Chloe hat eine rote Ampulle.','Prolog: Blaine hat rote Haare.'], x:'Beide Spuren zeigen: Kassidy mag Chloe nicht.'}
    ]},
   {type:'traits', id:'f4', title:'Figurenmappe: Izzy', person:'izzy', izzy:'Ordne jede Textstelle einem Bereich der Charakterisierung zu.',
    items:[
     {t:'Kommt sich in Jeans und T-Shirt schäbig vor', a:'innen', p:'S. 38'},
     {t:'Ist erleichtert, dass ihre Mutter sie nicht erreichen kann', a:'innen', p:'S. 44'},
     {t:'Will das teure Kleid zuerst nicht annehmen', a:'verhalten', p:'S. 50'},
     {t:'Ist seit dem ersten Highschool-Jahr Kassidys beste Freundin', a:'bez', p:'S. 50'}
    ]}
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
