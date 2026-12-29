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
  'Sammle <b>Indizien</b>. Das sind Hinweise, die helfen, den Fall zu lösen.',
  'Baue die Personen im Avatar-Baukasten.',
  'Inhaltsangaben und Schreibaufträge schreibst du auf Papier. Sie kommen in deine Mappe.'
];


const MERK_PERSPEKTIVE = {title:'Merkkasten: Erzählperspektiven', items:[
    '<b>Ich-Erzähler:</b> Eine Figur erzählt selbst. <em>Ich rücke das Armband zurecht.</em> (Kapitel 1, Izzy) Wir wissen nur, was diese Figur sieht, denkt und fühlt.',
    '<b>Er/Sie-Erzähler:</b> Jemand von außen erzählt über die Figuren. <em>Kassidy und Izzy saßen im Heimkino.</em> (Kapitel 2) Der Erzähler ist keine Figur in der Geschichte.',
    '<b>So erkennst du es:</b> Steht in den Sätzen ohne wörtliche Rede <em>ich</em>, ist es ein Ich-Erzähler. Steht dort <em>er</em> oder <em>sie</em> und ein Name, ist es ein Er/Sie-Erzähler.',
    '<b>Wessen Sicht?</b> Ein Er/Sie-Erzähler kann uns die Gedanken einer bestimmten Figur zeigen. In Kapitel 5 erfahren wir, was Fergus denkt, in Kapitel 7, was Marlowe denkt.',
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
const MERK_CHARAKTER2 = {title:'Merkkasten: Die Charakterisierung (Teil 2)', items:[
    '<b>Einleitung:</b> Titel, Autorin, Name der Figur und ihre Rolle im Roman. <em>In dem Roman „Suddenly a Murder“ von Lauren Muñoz ist Izzy …</em>',
    '<b>Hauptteil:</b> Schreibe immer in drei Schritten: <b>Behauptung – Beleg – Erklärung</b>.',
    '<b>Behauptung:</b> <em>Izzy ist hilfsbereit.</em>',
    '<b>Beleg mit Seite:</b> <em>Sie setzt sich zu dem betrunkenen Fergus und redet mit ihm (S. 90).</em>',
    '<b>Erklärung:</b> <em>Das zeigt, dass ihr andere Menschen wichtig sind.</em>',
    '<b>Schluss:</b> Dein Gesamteindruck in zwei bis drei Sätzen.',
    '<b>Achtung:</b> Schreibe im <b>Präsens</b>.']};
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
   {type:'clues', id:'c0', title:'Indizien sichern', izzy:'Ordne jedes Indiz einer Person zu. Wer das „Ich“ ist, wissen wir noch nicht. Dafür gibt es die Karte „Unbekannt“.',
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
   {type:'clues', id:'c1', title:'Indizien sichern', izzy:'Ordne jedes Indiz der richtigen Person zu.',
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
   {type:'clues', id:'c2', title:'Indizien sichern', izzy:'Ordne jedes Indiz der richtigen Person zu.',
    persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe'],
    items:[
     {t:'Verschweigt ihrer besten Freundin ein Geheimnis', a:'izzy', p:'S. 22'},
     {t:'Hofft, Blaine auf der Insel von den anderen zu trennen', a:'izzy', p:'S. 25'},
     {t:'Wohnt in einem Apartmenthaus am Stadtrand', a:'izzy', p:'S. 26'},
     {t:'Für sie ist die Woche „die Lösung“ – wenn sie den Mut hat', a:'izzy', p:'S. 29'},
     {t:'Ihre Eltern schreien sich an. Sie sagt nur: „Nur Drama bei Dads Arbeit.“', a:'kassidy', p:'S. 26'}
    ]},
   {type:'link', id:'l2', title:'Spuren verbinden', izzy:'Eine Spur ist auch ein Hinweis. Manche Spuren aus verschiedenen Kapiteln gehören zusammen. Finde sie.',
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
   {type:'clues', id:'c3', title:'Indizien sichern', izzy:'Ordne jedes Indiz der richtigen Person zu.',
    persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe'],
    items:[
     {t:'Hat eine kleine rote Ampulle ohne Etikett und reißt sie Izzy aus der Hand', a:'chloe', p:'S. 34'},
     {t:'Piesackt Izzy ständig, seit sie Streit hatten', a:'blaine', p:'S. 31'},
     {t:'Kennt das Haus schon von innen', a:'marlowe', p:'S. 35'},
     {t:'„Ich habe nur einen Versuch. Ich habe nur eine Chance.“', a:'izzy', p:'S. 37'}
    ]},
   {type:'link', id:'l3', title:'Spuren verbinden', izzy:'Eine Spur ist auch ein Hinweis. Manche Spuren aus verschiedenen Kapiteln gehören zusammen. Finde sie.',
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
   {type:'clues', id:'c4', title:'Indizien sichern', izzy:'Ordne jedes Indiz der richtigen Person zu.',
    persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe'],
    items:[
     {t:'Vermutet, dass Blaine „wieder eine andere“ hat', a:'kassidy', p:'S. 47'},
     {t:'Bekommt Schuldgefühle, als es um Blaines Untreue geht', a:'izzy', p:'S. 47'},
     {t:'Hat Chloe nur eingeladen, weil der Vater es verlangt hat', a:'kassidy', p:'S. 48'},
     {t:'Will sein Handy und seine teure Uhr nicht abgeben', a:'blaine', p:'S. 43–44'},
     {t:'War dieses Jahr nicht mehr unter den Jahrgangsbesten', a:'blaine', p:'S. 47'}
    ]},
   {type:'link', id:'l4', title:'Spuren verbinden', izzy:'Eine Spur ist auch ein Hinweis. Manche Spuren aus verschiedenen Kapiteln gehören zusammen. Finde sie.',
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
  ]},
 {id:'a5', title:'Akte 5', sub:'Kapitel 5', pages:'S. 51–57', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe','unbekannt'],
  izzy:['Wieder ein Zeitsprung. Und diesmal erzählt jemand über Fergus.','Pass auf, was in seinem Kopf vorgeht.'],
  merk:MERK_PERSPEKTIVE,
  quiz:[
   {q:'Wann spielt Kapitel 5?', o:['Drei Monate vor der Fahrt nach Ashwood Manor','Am Tag der Ankunft','Ein Jahr später'], p:'S. 51', x:'Über dem Kapitel steht: „Marian Academy – Vor drei Monaten“.'},
   {q:'Aus wessen Sicht wird erzählt?', o:['Aus der Sicht von Fergus','Aus der Sicht von Izzy','Aus der Sicht von Kassidy'], p:'S. 51', x:'Ein Er/Sie-Erzähler zeigt uns, was Fergus denkt und fühlt.'},
   {q:'Wo warten Fergus und Blaine?', o:['Im Innenhof der Schule unter einer Glaskuppel','In der Mensa','Am Hafen'], p:'S. 51', x:'Sie warten im Innenhof, der wie ein Gewächshaus unter einer Glaskuppel liegt.'},
   {q:'In wen ist Fergus verliebt?', o:['In Ellison','In Chloe','In Kassidy'], p:'S. 54', x:'Blaine sagt: „Er ist in Ellison verknallt.“'},
   {q:'Was behauptet Blaine über Ellison?', o:['Er geht nur mit anderen Top-Athleten aus.','Er will Schauspieler werden.','Er mag keinen Sport.'], p:'S. 52', x:'Blaine sagt: Ellison geht nur mit anderen Top-Athleten aus.'},
   {q:'Was ist Izzy an der Schule?', o:['Chefredakteurin der Schülerzeitung','Kapitänin des Ruderteams','Klassensprecherin'], p:'S. 53', x:'Blaine sagt: Izzy ist die Chefredakteurin der Schülerzeitung.'},
   {q:'Was ist in den Winterferien passiert?', o:['Fergus und Ellison hatten eine heimliche Affäre.','Blaine und Kassidy haben sich getrennt.','Fergus hat ein Tennisturnier gewonnen.'], p:'S. 53', x:'Ellison ließ Fergus versprechen, über ihre Affäre zu schweigen.'},
   {q:'Wann hat Blaine sich verändert?', o:['Nach der Scheidung seiner Mutter. Sie kaufte ein Haus am See, und Blaine wurde Partykönig.','Nach einem Unfall','Nach einem Umzug nach Europa'], p:'S. 54', x:'Nach der Scheidung kaufte Blaines Mom ein Haus am See. Aus Blaine wurde der Partykönig.'},
   {q:'Seit wann schließen die Freunde Fergus aus?', o:['Seit etwa einem Jahr','Seit gestern','Seit der Grundschule'], p:'S. 55', x:'Seine Freunde schließen ihn schon seit einem Jahr von gemeinsamen Aktivitäten aus.'},
   {q:'Wie baut Fergus seinen Druck ab?', o:['Er zerschlägt heimlich alte Fliesen im Heizungskeller.','Er geht joggen.','Er spielt Klavier.'], p:'S. 55', x:'Im Heizungskeller wirft er alte Badezimmerfliesen gegen die Wand.'},
   {q:'Wer war Schwester Mary?', o:['Eine Nonne und Lehrerin an ihrer alten Schule','Blaines Tante','Eine Schauspielerin'], p:'S. 56', x:'Sie war ihre Lehrerin in der fünften Klasse an einer katholischen Schule.'},
   {q:'Wohin will Fergus am Wochenende?', o:['Zur Ruderregatta','Ins Theater','Zu Blaines Party'], p:'S. 51', x:'Fergus will zur Ruderregatta, weil Ellison dort rudert.'}
  ],
  tasks:[
   {type:'time', id:'z5', title:'Zeitleiste', izzy:'Achte auf die Überschrift über dem Kapitel.',
    q:'Wann spielt Kapitel 5?', o:['Drei Monate vor Kapitel 1','Drei Tage vor Kapitel 1','Am Tag nach Kapitel 1'], p:'S. 51',
    kap:'Kapitel 5', label:'Fergus und Blaine im Innenhof der Marian Academy.', when:'vor 3 Monaten', t:-90},
   {type:'steps', id:'s5', title:'Handlungsschritte ordnen', izzy:'Bring die Ereignisse in die richtige Reihenfolge. Tippe die Karten nacheinander an.',
    items:['Fergus und Blaine warten im Innenhof auf Izzy und Kassidy.','Blaine macht sich darüber lustig, dass Fergus zur Ruderregatta will.','Blaine verrät vor den Mädchen, dass Fergus in Ellison verliebt ist.','Fergus erinnert sich, wie Blaine sich verändert hat.','Fergus stellt sich vor, Blaine zu verletzen.','Blaine erzählt die Geschichte von Schwester Mary.','Fergus unterdrückt seine Wut und wartet auf die Schulglocke.']},
   {type:'summary', id:'w5', title:'Inhaltsangabe schreiben', needs:'s5'},
   {type:'clues', id:'c5', title:'Indizien sichern', izzy:'Ordne jedes Indiz der richtigen Person zu.',
    persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe'],
    items:[
     {t:'Stellt sich vor, Blaines Kopf gegen die Wand zu schlagen', a:'fergus', p:'S. 55'},
     {t:'Zerschlägt heimlich Fliesen, um Druck abzubauen', a:'fergus', p:'S. 55'},
     {t:'Fühlt sich von Blaine wie ein lästiger Hund behandelt', a:'fergus', p:'S. 54'},
     {t:'Verrät vor den Mädchen, dass Fergus in Ellison verliebt ist', a:'blaine', p:'S. 54'},
     {t:'Ließ Fergus versprechen, über ihre Affäre zu schweigen', a:'ellison', p:'S. 53'}
    ]},
   {type:'link', id:'l5', title:'Spuren verbinden', izzy:'Eine Spur ist auch ein Hinweis. Manche Spuren aus verschiedenen Kapiteln gehören zusammen. Finde sie.',
    items:[
     {src:'Kapitel 5, S. 54', q:'Fergus ist in Ellison verliebt.', o:['Kapitel 1: Fergus beobachtet Ellison und Chloe verbittert.','Kapitel 3: Chloe hat eine rote Ampulle.','Kapitel 2: Kassidys Eltern streiten.'], x:'Fergus ist eifersüchtig, weil er in Ellison verliebt ist.'}
    ]}
  ]},
 {id:'a6', title:'Akte 6', sub:'Kapitel 6', pages:'S. 58–68', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe','unbekannt'],
  izzy:['Cocktailstunde auf Ashwood Manor. Ich trage Marlas Kleid.','Und Marlowe sagt mir etwas, das ich nie vergessen werde.'],
  merk:MERK_PERSPEKTIVE, merkRepeat:true,
  quiz:[
   {q:'Was trägt Izzy zur Cocktailstunde?', o:['Das grüne Ballkleid von Marla Nevercross','Jeans und T-Shirt','Ein bronzefarbenes Abendkleid'], p:'S. 58', x:'Izzy trägt Marla Nevercross’ smaragdgrünes Ballkleid.'},
   {q:'Was hat Kassidy von ihrer Großmutter bekommen?', o:['Ein Diamantarmband aus den 1920ern','Eine Perlenkette','Ein Auto'], p:'S. 58', x:'Ein echtes Diamantarmband aus den 1920ern, als Geschenk zum Schulabschluss.'},
   {q:'Wer beobachtet heimlich Ellison?', o:['Fergus und Chloe','Kassidy und Izzy','Marlowe und Blaine'], p:'S. 59', x:'Fergus und Chloe tun so, als würden sie reden, und beobachten beide Ellison.'},
   {q:'Was fällt Izzy an Chloes Parfüm auf?', o:['Kassidy benutzt dasselbe Parfüm.','Es riecht nach Orangen.','Es ist in der roten Ampulle.'], p:'S. 61', x:'Izzy erkennt „Violet Ends“. Kassidy benutzt es im Winter. Es kommt nicht aus der roten Ampulle.'},
   {q:'Was hat Marlowe Chloe gefragt?', o:['„Ist Isadora schon unten?“','„Wo ist Kassidy?“','„Spielst du Tennis?“'], p:'S. 61', x:'Chloe erzählt: Marlowe hat gefragt, ob Isadora schon unten ist.'},
   {q:'Woher kommt der Name Isadora?', o:['Aus der Familie von Izzys Vater','Aus einem alten Film','Von Kassidy'], p:'S. 61', x:'Izzy sagt: Der Name kommt aus der Familie ihres Vaters.'},
   {q:'Wo lebt Izzys Vater?', o:['In Mexiko','In Harker','In Rom'], p:'S. 61', x:'Izzys Vater wohnt in Mexiko. Er war nicht bei der Abschlussfeier.'},
   {q:'Wo hat Izzy das Messer versteckt?', o:['Unter der Matratze','Im Kleiderschrank','Im Garten'], p:'S. 63', x:'Izzy hat das Messer aus dem Rucksack genommen und unter der Matratze versteckt.'},
   {q:'Welchen Tanz tanzen Izzy und Kassidy?', o:['Charleston','Walzer','Tango'], p:'S. 64', x:'Fergus spielt einen Charleston, und Kassidy tanzt die Choreografie aus einem Stummfilm.'},
   {q:'Wer erinnert daran, dass die Möbel wertvoll sind?', o:['Mr Jimenez, der Butler','Marlowe','Chloe'], p:'S. 65', x:'Mr Jimenez sagt: Ms Ashwood bittet daran zu erinnern, dass alles wertvoll ist.'},
   {q:'Was macht Kassidy beim Abendessen?', o:['Sie spricht betrunken einen Toast.','Sie streitet laut mit Blaine.','Sie geht früh ins Bett.'], p:'S. 67', x:'Kassidy ist betrunken und spricht einen Toast auf den Abschluss.'},
   {q:'Was flüstert Marlowe Izzy ins Ohr?', o:['Er weiß, dass sie ein Geheimnis um Blaine hat.','Er ist in Kassidy verliebt.','Er will abreisen.'], p:'S. 68', x:'Marlowe sagt: „Ich weiß, dass du ein Geheimnis hast. Es geht um Blaine.“'}
  ],
  tasks:[
   {type:'time', id:'z6', title:'Zeitleiste', izzy:'Wann ist die Cocktailstunde? Denk an Kapitel 4.',
    q:'Wann spielt Kapitel 6?', o:['Am Abend der Ankunft, bei der Cocktailstunde','Drei Monate vorher','Am letzten Abend der Woche'], p:'S. 58',
    kap:'Kapitel 6', label:'Cocktailstunde und Abendessen. Marlowe flüstert Izzy etwas zu.', when:'Tag 0', t:0.8},
   {type:'steps', id:'s6', title:'Handlungsschritte ordnen', izzy:'Bring die Ereignisse in die richtige Reihenfolge. Tippe die Karten nacheinander an.',
    items:['Izzy kommt in Marlas grünem Kleid die Treppe herunter.','Chloe erzählt Izzy, dass Marlowe nach „Isadora“ gefragt hat.','Izzy redet mit Marlowe vor den Gemälden.','Fergus spielt Klavier, und Izzy und Kassidy tanzen Charleston.','Mr Jimenez bittet alle zum Abendessen.','Kassidy spricht betrunken einen Toast.','Marlowe flüstert Izzy zu, dass er ihr Geheimnis um Blaine kennt.']},
   {type:'summary', id:'w6', title:'Inhaltsangabe schreiben', needs:'s6'},
   {type:'clues', id:'c6', title:'Indizien sichern', izzy:'Ordne jedes Indiz der richtigen Person zu.',
    persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe'],
    items:[
     {t:'Versteckt das Messer unter der Matratze', a:'izzy', p:'S. 63'},
     {t:'Weiß, dass Izzy ein Geheimnis um Blaine hat', a:'marlowe', p:'S. 68'},
     {t:'Sagt bitter: „Ellison hat jemand Besseren verdient.“', a:'kassidy', p:'S. 64'},
     {t:'Wechselt schnell das Thema, als Izzy nach dem Fläschchen aus der Tasche fragt', a:'chloe', p:'S. 61'},
     {t:'Weicht Izzys Blick aus', a:'blaine', p:'S. 59'}
    ]},
   {type:'link', id:'l6', title:'Spuren verbinden', izzy:'Eine Spur ist auch ein Hinweis. Manche Spuren aus verschiedenen Kapiteln gehören zusammen. Finde sie.',
    items:[
     {src:'Kapitel 6, S. 68', q:'Marlowe weiß, dass Izzy ein Geheimnis um Blaine hat.', o:['Kapitel 4: Izzy bekommt Schuldgefühle, als es um Blaines Untreue geht.','Kapitel 5: Fergus zerschlägt Fliesen.','Kapitel 3: Kassidy will Kostümdesignerin werden.'], x:'Beide Spuren zeigen: Izzys Geheimnis hat mit Blaine zu tun.'},
     {src:'Kapitel 6, S. 63', q:'Izzy versteckt das Messer unter der Matratze.', o:['Kapitel 3: „Niemand darf das Messer sehen.“','Kapitel 4: Blaine will sein Handy nicht abgeben.','Kapitel 2: Kassidy schenkt Izzy die Reise.'], x:'In beiden Spuren versteckt Izzy das Messer.'}
    ]},
   {type:'traits', id:'f6', title:'Figurenmappe: Kassidy', person:'kassidy', izzy:'Jetzt sammelst du Belege über Kassidy. Ordne jede Textstelle einem Bereich zu.',
    items:[
     {t:'Trägt ihre blonden Haare in lockeren Wellen', a:'aussen', p:'S. 58'},
     {t:'Ihre Mutter und ihre Großmutter reden nicht mehr miteinander', a:'leben', p:'S. 59'},
     {t:'Will Kostümdesignerin werden', a:'innen', p:'S. 33'},
     {t:'Spricht betrunken einen Toast', a:'verhalten', p:'S. 67'},
     {t:'Ist Chloe gegenüber bitter und unfreundlich', a:'bez', p:'S. 64'}
    ]},
   {type:'build', id:'b6', title:'Avatar-Baukasten', persons:['izzy','marlowe'],
    req:{
     izzy:{p:'S. 58', req:{style:'locken', hairColor:['dunkelbraun','braun']}, hint:{style:'Wie sind Izzys Haare?', hairColor:'Welche Farbe haben Izzys Locken? Sie sind „schokobraun“.'}},
     marlowe:{p:'S. 30', req:{style:'locken', hairColor:['schwarz','dunkelbraun']}, hint:{style:'Wie sind Marlowes Haare?', hairColor:'Sind Marlowes Locken hell oder dunkel?'}}
    }}
  ]},
 {id:'a7', title:'Akte 7', sub:'Kapitel 7', pages:'S. 69–74', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe','unbekannt'],
  izzy:['Noch ein Sprung zurück. Neun Monate.','Diesmal geht es um Marlowe. Und um mich.'],
  merk:MERK_PERSPEKTIVE, merkRepeat:true,
  quiz:[
   {q:'Wann spielt Kapitel 7?', o:['Neun Monate vor der Fahrt nach Ashwood Manor','Drei Tage vorher','Am Tag nach der Ankunft'], p:'S. 69', x:'Über dem Kapitel steht: „Pegasus-Buchhandlung – Vor neun Monaten“.'},
   {q:'Aus wessen Sicht wird erzählt?', o:['Aus der Sicht von Marlowe','Aus der Sicht von Izzy','Aus der Sicht von Fergus'], p:'S. 69', x:'Ein Er/Sie-Erzähler zeigt uns Marlowes Gedanken.'},
   {q:'Wo arbeitet Izzy?', o:['In der Pegasus-Buchhandlung','In einem Café','In der Schulbibliothek'], p:'S. 70', x:'Izzy trägt die Uniform der Pegasus-Buchhandlung und sortiert Bücher ein.'},
   {q:'Was macht Marlowe jeden Sonntag?', o:['Er fährt in die Stadt und liest in der Buchhandlung.','Er nimmt Flugstunden.','Er spielt Tennis.'], p:'S. 69', x:'Sonntags genießt er die Freiheit: nur ein Sessel in der Sonne und ein gutes Buch.'},
   {q:'Warum will Marlowe nichts mit Kassidy zu tun haben?', o:['Seit dem Tod seines Bruders. Und weil sie an Blaine klebt.','Weil sie ihn beleidigt hat','Weil sie in einer anderen Stadt wohnt'], p:'S. 70', x:'Seit dem Tod seines Bruders will Marlowe nichts mit Kassidy zu tun haben, die an Blaine klebt.'},
   {q:'Was fühlt Marlowe, wenn er an Blaine denkt?', o:['Wut. Er träumt davon, Blaine ins Gesicht zu schlagen.','Freude','Mitleid'], p:'S. 70', x:'Marlowe wird wütend. Er träumt davon, Blaines Gesicht zu Brei zu schlagen.'},
   {q:'Warum nennt Marlowe sie „Isadora“?', o:['Der Name steht auf ihrem Namensschild und weckt eine alte Erinnerung.','Kassidy hat es ihm gesagt.','Er verwechselt sie mit jemandem.'], p:'S. 71', x:'Auf dem Namensschild steht ISADORA MORALES. Der Name weckt eine Erinnerung in ihm.'},
   {q:'Wie hilft Marlowe Izzy bei ihrer Chefin June?', o:['Er tut so, als hätte Izzy ihm beim Suchen geholfen.','Er kauft alle Bücher.','Er beschwert sich über June.'], p:'S. 72', x:'Er sagt laut: „Du hattest recht, es war in dieser Reihe. Danke für deine Hilfe.“'},
   {q:'Wer ist Gia?', o:['Eine Kunststudentin in Rom','Marlowes Schwester','Izzys Kollegin'], p:'S. 73', x:'Marlowe hat etwas mit der Kunststudentin Gia in Rom am Laufen.'},
   {q:'Welche Regel hat Marlowe?', o:['Er datet kein Mädchen von seiner eigenen Schule.','Er liest nur Krimis.','Er geht nie in die Stadt.'], p:'S. 74', x:'Seine Regel: kein Mädchen von der eigenen Schule. Aber Regeln sind da, um gebrochen zu werden.'}
  ],
  tasks:[
   {type:'time', id:'z7', title:'Zeitleiste', izzy:'Achte auf die Überschrift über dem Kapitel.',
    q:'Wann spielt Kapitel 7?', o:['Neun Monate vor Kapitel 1','Drei Monate vor Kapitel 1','Am Tag nach Kapitel 1'], p:'S. 69',
    kap:'Kapitel 7', label:'Marlowe trifft Izzy in der Pegasus-Buchhandlung.', when:'vor 9 Monaten', t:-270},
   {type:'steps', id:'s7', title:'Handlungsschritte ordnen', izzy:'Bring die Ereignisse in die richtige Reihenfolge. Tippe die Karten nacheinander an.',
    items:['Marlowe kommt wie jeden Sonntag in die Pegasus-Buchhandlung.','Er entdeckt Izzy, die dort arbeitet.','Marlowe denkt wütend an Blaine.','Er liest „Isadora“ auf Izzys Namensschild und erinnert sich an etwas.','Marlowe hilft Izzy, damit die Chefin nicht schimpft.','An der Kasse macht Izzy einen Witz über seinen Magneten.','Im Auto denkt Marlowe an seine Regel und daran, dass Regeln gebrochen werden können.']},
   {type:'summary', id:'w7', title:'Inhaltsangabe schreiben', needs:'s7'},
   {type:'clues', id:'c7', title:'Indizien sichern', izzy:'Ordne jedes Indiz der richtigen Person zu.',
    persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe'],
    items:[
     {t:'Träumt davon, Blaine ins Gesicht zu schlagen', a:'marlowe', p:'S. 70'},
     {t:'Sein Bruder ist gestorben', a:'marlowe', p:'S. 70'},
     {t:'Der Name „Isadora“ weckt in ihm eine alte Erinnerung', a:'marlowe', p:'S. 71'},
     {t:'Arbeitet in der Pegasus-Buchhandlung', a:'izzy', p:'S. 70'}
    ]},
   {type:'link', id:'l7', title:'Spuren verbinden', izzy:'Eine Spur ist auch ein Hinweis. Manche Spuren aus verschiedenen Kapiteln gehören zusammen. Finde sie.',
    items:[
     {src:'Kapitel 7, S. 70', q:'Marlowe träumt davon, Blaine ins Gesicht zu schlagen.', o:['Kapitel 5: Fergus stellt sich vor, Blaines Kopf gegen die Wand zu schlagen.','Kapitel 6: Kassidy spricht einen Toast.','Kapitel 4: Izzy teilt ein Zimmer mit Kassidy.'], x:'Zwei Personen sind so wütend auf Blaine, dass sie an Gewalt denken.'},
     {src:'Kapitel 7, S. 71', q:'Marlowe liest „Isadora“ auf Izzys Namensschild.', o:['Kapitel 6: Marlowe fragt Chloe: „Ist Isadora schon unten?“','Kapitel 3: Marlowe liest „Anna Karenina“.','Kapitel 1: Ellison trainiert für Olympia.'], x:'Seit dem Tag in der Buchhandlung nennt Marlowe sie Isadora.'}
    ]},
   {type:'traits', id:'f7', title:'Figurenmappe: Izzy', person:'izzy', izzy:'Neue Belege über mich. Ordne jede Textstelle einem Bereich zu.',
    items:[
     {t:'Arbeitet in der Pegasus-Buchhandlung', a:'leben', p:'S. 70'},
     {t:'Ihr Vater lebt in Mexiko', a:'leben', p:'S. 61'},
     {t:'Ist Chefredakteurin der Schülerzeitung', a:'leben', p:'S. 53'},
     {t:'Macht an der Kasse einen frechen Witz über Marlowes Magneten', a:'verhalten', p:'S. 73'}
    ]}
  ]},
 {id:'a8', title:'Akte 8', sub:'Kapitel 8', pages:'S. 75–83', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe','unbekannt'],
  izzy:['Unser erster ganzer Tag auf der Insel. Tennis im Garten.','Und am Brunnen höre ich etwas, das ich nicht hören sollte.'],
  merk:MERK_PERSPEKTIVE, merkRepeat:true,
  quiz:[
   {q:'Was fällt Izzy am Morgen auf?', o:['Kassidys Bett ist leer.','Ihr Messer ist weg.','Es regnet.'], p:'S. 75', x:'Kassidys Bettseite ist leer. Izzy stellt sie sich bei Blaine vor.'},
   {q:'Was beobachtet Ellison mit dem Fernglas?', o:['Boote einer Regatta','Izzy im Garten','Die Fähre'], p:'S. 76', x:'Ellison sagt: Dieses Wochenende ist die Meerjungfrauen-Regatta. Man sieht einige Boote.'},
   {q:'Warum will Marlowe nur Einzel spielen?', o:['Er will gegen Fergus spielen.','Er hat keinen Partner.','Er ist zu müde.'], p:'S. 76', x:'Marlowe sagt: „Du gegen mich.“'},
   {q:'Wer war früher Junior-Landesmeister im Tennis?', o:['Fergus','Marlowe','Ellison'], p:'S. 77', x:'Blaine sagt: Gus war mal Junior-Landesmeister.'},
   {q:'Wie geht das Spiel aus?', o:['Marlowe gewinnt jeden Satz.','Fergus gewinnt.','Das Spiel wird abgebrochen.'], p:'S. 78', x:'Fergus macht keinen Punkt mehr und verliert jeden Satz.'},
   {q:'Warum spielt Marlowe so gut?', o:['Seine Familie hat vier Tennisplätze und einen Profitrainer.','Er war Landesmeister.','Ellison hat es ihm beigebracht.'], p:'S. 78', x:'Kassidy erzählt: Marlowes Familie hat vier Tennisplätze und einen Profi als Coach.'},
   {q:'Wie reagiert Fergus, als Blaine ihn verspottet?', o:['Er wirft den Schläger weg und stürmt davon.','Er lacht mit.','Er spielt einfach weiter.'], p:'S. 79', x:'Fergus schleudert seinen Schläger auf den Boden und stürmt in den Garten.'},
   {q:'Mit wem spielt Kassidy Tennis?', o:['Mit Ellison','Mit Chloe','Mit Izzy'], p:'S. 80', x:'Kassidy nimmt Ellison an der Hand. Chloe lässt sie stehen.'},
   {q:'Was belauscht Izzy am Brunnen?', o:['Einen Streit zwischen Fergus und Blaine','Ein Gespräch zwischen Kassidy und Chloe','Den Butler am Telefon'], p:'S. 80', x:'Hinter den Rosenbüschen streiten Fergus und Blaine.'},
   {q:'Wann will Blaine „es“ tun?', o:['Erst am Ende der Woche','Sofort','Nach dem College'], p:'S. 81', x:'Blaine sagt: „Erst am Ende der Woche. Ich will Kassidy nicht den Urlaub versauen.“'},
   {q:'Wovor hat Izzy Angst?', o:['Dass Blaine Kassidy ihr Geheimnis erzählt','Dass sie Tennis spielen muss','Dass ihre Mutter anruft'], p:'S. 81', x:'Izzy fragt sich: Will Blaine Kassidy von dem Geheimnis erzählen?'},
   {q:'Wer hat das Gespräch auch belauscht?', o:['Marlowe','Chloe','Kassidy'], p:'S. 82', x:'Marlowe saß schon vorher hinter den Büschen und hat alles gehört.'}
  ],
  tasks:[
   {type:'time', id:'z8', title:'Zeitleiste', izzy:'Ist das noch derselbe Tag?',
    q:'Wann spielt Kapitel 8?', o:['Am nächsten Morgen, dem ersten ganzen Tag auf der Insel','Am Abend der Ankunft','Neun Monate vorher'], p:'S. 75',
    kap:'Kapitel 8', label:'Tennis. Izzy belauscht Fergus und Blaine am Brunnen.', when:'Tag 1', t:1},
   {type:'steps', id:'zt8', title:'Zeitleiste ordnen', izzy:'Das Buch springt in der Zeit. Bring die Ereignisse in die richtige Reihenfolge: vom frühesten bis zum spätesten.',
    items:['Marlowe trifft Izzy in der Pegasus-Buchhandlung.','Fergus und Blaine warten im Innenhof der Schule.','Kassidy schenkt Izzy im Heimkino die Woche auf Ashwood Manor.','Die Gruppe fährt mit der Yacht nach Sparrow Island.','Beim Abendessen flüstert Marlowe Izzy etwas ins Ohr.','Marlowe gewinnt beim Tennis gegen Fergus.']},
   {type:'steps', id:'s8', title:'Handlungsschritte ordnen', izzy:'Bring die Ereignisse in die richtige Reihenfolge. Tippe die Karten nacheinander an.',
    items:['Am Morgen ist Kassidys Bett leer.','Beim Frühstück schlägt Kassidy Tennis vor.','Marlowe besiegt Fergus im Einzel.','Fergus wirft wütend seinen Schläger weg.','Kassidy spielt mit Ellison und lässt Chloe stehen.','Am Brunnen belauscht Izzy einen Streit zwischen Fergus und Blaine.','Marlowe taucht auf und stellt Izzy Fragen.']},
   {type:'summary', id:'w8', title:'Inhaltsangabe schreiben', needs:'s8'},
   {type:'clues', id:'c8', title:'Indizien sichern', izzy:'Ordne jedes Indiz der richtigen Person zu.',
    persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe'],
    items:[
     {t:'Will etwas „erst am Ende der Woche“ tun, Kassidy zuliebe', a:'blaine', p:'S. 81'},
     {t:'Drängt: „Bring es endlich hinter dich.“', a:'fergus', p:'S. 81'},
     {t:'Weiß von einem Muttermal an Blaines Oberschenkel', a:'izzy', p:'S. 75'},
     {t:'Glaubt, ihr bleibt nicht mehr viel Zeit', a:'izzy', p:'S. 83'},
     {t:'Sitzt schon vor den anderen am Brunnen und hört alles mit', a:'marlowe', p:'S. 82'}
    ]},
   {type:'link', id:'l8', title:'Spuren verbinden', izzy:'Eine Spur ist auch ein Hinweis. Manche Spuren aus verschiedenen Kapiteln gehören zusammen. Finde sie.',
    items:[
     {src:'Kapitel 8, S. 75', q:'Izzy weiß von einem Muttermal an Blaines Oberschenkel.', o:['Kapitel 4: Izzy bekommt Schuldgefühle, als es um Blaines Untreue geht.','Kapitel 7: Izzy arbeitet in einer Buchhandlung.','Kapitel 5: Fergus zerschlägt Fliesen.'], x:'Beide Spuren deuten auf eine Verbindung zwischen Izzy und Blaine.'}
    ]},
   {type:'traits', id:'f8', title:'Figurenmappe: Blaine', person:'blaine', izzy:'Jetzt sammelst du Belege über Blaine. Ordne jede Textstelle einem Bereich zu.',
    items:[
     {t:'Hat rote Haare und Sommersprossen', a:'aussen', p:'S. 8'},
     {t:'Seine Eltern sind geschieden, seine Mutter hat ein Haus am See', a:'leben', p:'S. 54'},
     {t:'Verspottet Fergus vor allen', a:'verhalten', p:'S. 79'},
     {t:'War früher Fergus’ bester Freund, heute behandelt er ihn schlecht', a:'bez', p:'S. 54'}
    ]}
  ]},
 {id:'a9', title:'Akte 9', sub:'Kapitel 9', pages:'S. 84–88', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe','unbekannt'],
  izzy:['Noch ein Zeitsprung. Diesmal geht es um Chloe und ihr Handy.','Achte darauf, wem sie schreibt.'],
  merk:MERK_PERSPEKTIVE, merkRepeat:true,
  quiz:[
   {q:'Wann spielt Kapitel 9?', o:['Fünf Wochen vor der Fahrt nach Ashwood Manor','Neun Monate vorher','Am Morgen nach dem Tennisspiel'], p:'S. 84', x:'Über dem Kapitel steht: „Chloes Haus – Vor fünf Wochen“.'},
   {q:'Aus wessen Sicht wird erzählt?', o:['Aus der Sicht von Chloe','Aus der Sicht von Kassidy','Aus der Sicht von Blaine'], p:'S. 84', x:'Ein Er/Sie-Erzähler zeigt uns, was Chloe denkt und fühlt.'},
   {q:'Mit wem schreibt Chloe?', o:['Mit Blaine','Mit Ellison','Mit Kassidy'], p:'S. 84', x:'Chloe wartet auf eine Nachricht von Blaine.'},
   {q:'Was hatte Blaine über Kassidy behauptet?', o:['Dass mit ihr Schluss ist','Dass sie krank ist','Dass sie umzieht'], p:'S. 84', x:'Chloe schreibt ihm: Du hast gesagt, mit Kassidy ist Schluss.'},
   {q:'Was erzählt Blaine über seinen Vater?', o:['Er hat früher seine Freundin mit nach Hause gebracht.','Er hat seine Arbeit verloren.','Er will Chloe kennenlernen.'], p:'S. 85', x:'Der Vater hat seine Freundin mitgebracht und es nicht einmal vor Blaines Mutter versteckt.'},
   {q:'Was kündigt Blaine an?', o:['Dass er bald mit Kassidy Schluss macht','Dass er Chloe nie wieder schreibt','Dass er Kassidy alles erzählt hat'], p:'S. 85', x:'Blaine schreibt, dass er bald mit Kassidy Schluss macht.'},
   {q:'Warum löscht Chloe eine Zeile?', o:['Blaine soll sich nicht noch schuldiger fühlen.','Sie hat sich verschrieben.','Ihre Mutter kommt ins Zimmer.'], p:'S. 86', x:'Chloe will nicht, dass Blaine sich noch schuldiger fühlt. Das Gespräch ist ihr zu wichtig.'},
   {q:'Seit wann läuft etwas zwischen Chloe und Blaine?', o:['Seit Ellisons Afterparty in Boston','Seit dem ersten Schultag','Seit der Fahrt mit der Yacht'], p:'S. 86', x:'Es begann auf Ellisons Afterparty nach dem Schulabschlussball.'},
   {q:'Welchen Verdacht hat Chloe?', o:['Dass sie nicht das einzige Mädchen ist, mit dem Blaine Kassidy betrügt','Dass Blaine ihre Nachrichten Ellison zeigt','Dass Kassidy ihr Handy gelesen hat'], p:'S. 87', x:'Chloe ist eifersüchtig. Sie glaubt, dass Blaine Kassidy noch mit anderen betrügt.'},
   {q:'Wie antwortet Blaine am Ende auf Chloes Frage?', o:['Nur mit einem Daumen-Hoch','Mit einer langen Liebesnachricht','Gar nicht'], p:'S. 88', x:'Chloe hatte auf mehr gehofft. Blaine schickt nur einen Daumen nach oben.'}
  ],
  tasks:[
   {type:'time', id:'z9', title:'Zeitleiste', izzy:'Achte auf die Überschrift über dem Kapitel.',
    q:'Wann spielt Kapitel 9?', o:['Fünf Wochen vor Kapitel 1','Drei Monate vor Kapitel 1','Am Tag nach Kapitel 1'], p:'S. 84',
    kap:'Kapitel 9', label:'Chloe und Blaine schreiben sich heimlich Nachrichten.', when:'vor 5 Wochen', t:-35},
   {type:'steps', id:'s9', title:'Handlungsschritte ordnen', izzy:'Bring die Ereignisse in die richtige Reihenfolge. Tippe die Karten nacheinander an.',
    items:['Chloe sitzt auf dem Bett und wartet auf Blaines Nachricht.','Blaine schreibt, dass er verwirrt ist.','Blaine erzählt von seinem Vater und dessen Freundin.','Blaine kündigt an, bald mit Kassidy Schluss zu machen.','Chloe löscht eine Zeile, damit Blaine sich nicht schuldiger fühlt.','Chloe schreibt, dass sie weitermachen will wie bisher.','Chloe fragt nach dem Treffen am nächsten Tag.']},
   {type:'summary', id:'w9', title:'Inhaltsangabe schreiben', needs:'s9'},
   {type:'clues', id:'c9', title:'Indizien sichern', izzy:'Ordne jedes Indiz der richtigen Person zu.',
    persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe'],
    items:[
     {t:'Hat seit der Afterparty in Boston eine heimliche Affäre mit Blaine', a:'chloe', p:'S. 86'},
     {t:'Hat den Verdacht, nicht das einzige Mädchen zu sein', a:'chloe', p:'S. 87'},
     {t:'Hat behauptet, dass mit Kassidy Schluss ist', a:'blaine', p:'S. 84'},
     {t:'Nennt sich selbst zu feige, um Kassidy die Wahrheit zu sagen', a:'blaine', p:'S. 85'}
    ]},
   {type:'link', id:'l9', title:'Spuren verbinden', izzy:'Eine Spur ist auch ein Hinweis. Manche Spuren aus verschiedenen Kapiteln gehören zusammen. Finde sie.',
    items:[
     {src:'Kapitel 9, S. 86', q:'Chloe hat eine heimliche Affäre mit Blaine.', o:['Kapitel 4: Kassidy vermutet, dass Blaine „wieder eine andere“ hat.','Kapitel 7: Marlowe liest jeden Sonntag in der Buchhandlung.','Kapitel 5: Fergus zerschlägt Fliesen.'], x:'Kassidys Vermutung stimmt: Blaine betrügt sie.'}
    ]},
   {type:'rels', id:'r9', title:'Beziehungen klären', izzy:'Wie stehen die Personen zueinander? Jede richtige Antwort kommt in die Figurenkonstellation.',
    items:[
     {a:'chloe', b:'blaine', q:'Wie stehen Chloe und Blaine zueinander?', o:['Sie haben eine heimliche Affäre.','Sie sind Geschwister.','Sie kennen sich kaum.'], c:'n', l:'heimliche Affäre', p:'S. 84–86'}
    ]},
   {type:'traits', id:'f9', title:'Figurenmappe: Blaine', person:'blaine', izzy:'Neue Belege über Blaine. Ordne jede Textstelle einem Bereich zu.',
    items:[
     {t:'Sein Vater hat früher seine Freundin mit nach Hause gebracht', a:'leben', p:'S. 85'},
     {t:'Hält sich selbst für feige', a:'innen', p:'S. 85'},
     {t:'Antwortet Chloe eine Woche lang gar nicht oder nur mit einem Wort', a:'verhalten', p:'S. 86'},
     {t:'Betrügt seine Freundin Kassidy mit Chloe', a:'bez', p:'S. 86'}
    ]}
  ]},
 {id:'a10', title:'Akte 10', sub:'Kapitel 10', pages:'S. 89–102', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe','unbekannt'],
  izzy:['Unser zweiter Abend auf Ashwood Manor. Die Stimmung ist schlecht.','Und beim Essen sagt jemand zu viel.'],
  merk:MERK_PERSPEKTIVE, merkRepeat:true,
  quiz:[
   {q:'Wer erzählt in Kapitel 10?', o:['Izzy in der Ich-Form','Ein Er/Sie-Erzähler','Marlowe in der Ich-Form'], p:'S. 89', x:'Hier steht wieder „ich“: Izzy erzählt selbst, im Präsens.'},
   {q:'Mit wem war Izzy früher kurz zusammen?', o:['Mit Ellison','Mit Fergus','Mit Marlowe'], p:'S. 90', x:'Izzy und Ellison waren im dritten Highschooljahr einige Wochen ein Paar.'},
   {q:'Was fragt Fergus am Klavier?', o:['„Warum hasst ihr mich alle?“','„Wo ist Blaine?“','„Wann fahren wir nach Hause?“'], p:'S. 91', x:'Fergus ist betrunken und traurig. Er glaubt, dass ihn alle hassen.'},
   {q:'Was verrät Fergus über Marlowe?', o:['Er steht auf Izzy.','Er will früher abreisen.','Er kann nicht Tennis spielen.'], p:'S. 92', x:'Marlowe ist jeden Tag einen Umweg gegangen, nur um Izzy zu sehen.'},
   {q:'Was deutet Kassidy beim Essen an?', o:['Dass Chloes Mutter eine Affäre mit Kassidys Vater hat','Dass Chloes Mutter ihre Arbeit verloren hat','Dass Chloes Mutter auf die Insel kommt'], p:'S. 94', x:'Kassidy erzählt vor allen, dass Chloes Mutter erst um zwei Uhr nachts nach Hause gefahren ist.'},
   {q:'In welchem Fach wäre Ellison fast durchgefallen?', o:['In Physik','In Mathe','In Geschichte'], p:'S. 95', x:'Fergus sagt vor allen, dass Ellison kurz davor war, in Physik durchzufallen.'},
   {q:'Woran ist der Lehrer Mr Benson laut Ellison gestorben?', o:['An einem Herzinfarkt','An einem Autounfall','An einer Vergiftung'], p:'S. 95', x:'Ellison sagt, dass der Tod nicht mysteriös war: Mr Benson hatte einen Herzinfarkt.'},
   {q:'Wer hat das Gerücht über Ellison und Mr Benson verbreitet?', o:['Blaine','Marlowe','Chloe'], p:'S. 96', x:'Blaine hat das Gerücht auf einer Party erfunden. Er nennt es einen Witz.'},
   {q:'Welche Folge hatte das Gerücht für Ellison?', o:['Die Polizei hat ihn verhört.','Er musste die Schule verlassen.','Er durfte nicht mehr rudern.'], p:'S. 97', x:'Die Polizei hat Ellison verhört. Seine Mutter musste der Schule mit einer Anzeige drohen.'},
   {q:'Was weiß Marlowe über Fergus?', o:['Er wäre fast in Geschichte durchgefallen.','Er hat Geld gestohlen.','Er will nicht aufs College.'], p:'S. 98', x:'Marlowe war Assistent in der Hausaufgabenbetreuung und hat den Brief von Fergus’ Eltern gesehen.'},
   {q:'Wer beendet den Streit und verlangt Entschuldigungen?', o:['Kassidy','Mr Jimenez','Chloe'], p:'S. 98', x:'Kassidy sagt: „Okay, genug jetzt.“'},
   {q:'Wo findet Izzy Marlowe nach dem Essen?', o:['In der Bibliothek','Am Strand','In der Küche'], p:'S. 99', x:'Marlowe liest in der Bibliothek bei Kerzenschein einen Gedichtband.'},
   {q:'Woran ist Marlowes Bruder gestorben?', o:['An einer Überdosis','An einem Herzinfarkt','Bei einem Bootsunfall'], p:'S. 100', x:'Der Bruder ist an einer Überdosis gestorben. Deshalb nimmt Marlowe keine Drogen mehr.'},
   {q:'Warum ist Izzy unsicher, ob sie aufs College geht?', o:['Sie macht sich Sorgen um ihre Mutter und Caye.','Sie hat kein Stipendium bekommen.','Sie will lieber reisen.'], p:'S. 101', x:'Caye braucht den ganzen Tag Betreuung. Izzy weiß nicht, wie ihre Mutter das allein schaffen soll.'}
  ],
  tasks:[
   {type:'time', id:'z10', title:'Zeitleiste', izzy:'Welcher Abend ist das? Denk an das Tennisspiel.',
    q:'Wann spielt Kapitel 10?', o:['Am Abend nach dem Tennisspiel','Am Abend der Ankunft','Fünf Wochen vor Kapitel 1'], p:'S. 89',
    kap:'Kapitel 10', label:'Streit beim Abendessen. Danach reden Izzy und Marlowe in der Bibliothek.', when:'Tag 1', t:1.5},
   {type:'steps', id:'s10', title:'Handlungsschritte ordnen', izzy:'Bring die Ereignisse in die richtige Reihenfolge. Tippe die Karten nacheinander an.',
    items:['Izzy setzt sich zu dem betrunkenen Fergus ans Klavier.','Fergus erzählt, dass Marlowe jeden Tag einen Umweg gemacht hat, um Izzy zu sehen.','Beim Essen deutet Kassidy eine Affäre von Chloes Mutter an.','Fergus spricht über den Tod von Mr Benson.','Es kommt heraus, dass Blaine das Gerücht über Ellison verbreitet hat.','Kassidy beendet den Streit und verlangt Entschuldigungen.','Izzy und Marlowe reden in der Bibliothek über ihre Familien.']},
   {type:'summary', id:'w10', title:'Inhaltsangabe schreiben', needs:'s10'},
   {type:'clues', id:'c10', title:'Indizien sichern', izzy:'Ordne jedes Indiz der richtigen Person zu.',
    persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe'],
    items:[
     {t:'Wurde wegen eines Gerüchts von der Polizei verhört', a:'ellison', p:'S. 97'},
     {t:'Hat das Gerücht über den Tod von Mr Benson erfunden', a:'blaine', p:'S. 96'},
     {t:'Glaubt, dass ihn alle hassen', a:'fergus', p:'S. 91'},
     {t:'Stellt Chloes Mutter vor allen bloß', a:'kassidy', p:'S. 94'},
     {t:'Hat den Brief von Fergus’ Eltern gesehen', a:'marlowe', p:'S. 98'},
     {t:'Denkt an den Satz: „Halte deine Freunde nah bei dir, aber deine Feinde noch näher“', a:'izzy', p:'S. 93'}
    ]},
   {type:'link', id:'l10', title:'Spuren verbinden', izzy:'Eine Spur ist auch ein Hinweis. Manche Spuren aus verschiedenen Kapiteln gehören zusammen. Finde sie.',
    items:[
     {src:'Kapitel 10, S. 100', q:'Marlowes Bruder ist an einer Überdosis gestorben.', o:['Kapitel 7: Seit dem Tod seines Bruders will Marlowe nichts mit Kassidy zu tun haben.','Kapitel 8: Marlowe gewinnt beim Tennis gegen Fergus.','Kapitel 3: Marlowe liest „Anna Karenina“.'], x:'In beiden Spuren geht es um den Tod von Marlowes Bruder.'},
     {src:'Kapitel 10, S. 92', q:'Marlowe hat jeden Tag einen Umweg gemacht, um Izzy zu sehen.', o:['Kapitel 7: Marlowe überlegt, seine Regel zu brechen: kein Mädchen von der eigenen Schule.','Kapitel 1: Ellison trainiert für Olympia.','Kapitel 4: Blaine will sein Handy nicht abgeben.'], x:'Beide Spuren zeigen: Marlowe interessiert sich für Izzy.'}
    ]},
   {type:'rels', id:'r10', title:'Beziehungen klären', izzy:'Wie stehen die Personen zueinander? Jede richtige Antwort kommt in die Figurenkonstellation.',
    items:[
     {a:'izzy', b:'ellison', q:'Was war früher zwischen Izzy und Ellison?', o:['Sie waren kurz ein Paar.','Sie waren Nachbarn.','Sie waren im selben Ruderteam.'], c:'n', l:'früher ein Paar', p:'S. 90'},
     {a:'blaine', b:'ellison', q:'Was hat Blaine Ellison angetan?', o:['Er hat ein schlimmes Gerücht über ihn verbreitet.','Er hat ihn beim Rudern verletzt.','Er hat sein Auto beschädigt.'], c:'n', l:'Gerücht', p:'S. 96'},
     {a:'fergus', b:'ellison', q:'Wie stehen Fergus und Ellison zueinander?', o:['Sie hatten eine heimliche Affäre. Jetzt streiten sie.','Sie sind ein glückliches Paar.','Sie sind Brüder.'], c:'n', l:'Affäre, jetzt Streit', p:'S. 53 und 95–97'}
    ]},
   {type:'traits', id:'f10', title:'Figurenmappe: Izzy', person:'izzy', izzy:'Neue Belege über mich. Danach schreibst du deine erste Charakterisierung.',
    items:[
     {t:'Trägt ein schwarzes Kleid und die Haare in leichten Wellen', a:'aussen', p:'S. 89'},
     {t:'Ihr Vater wurde abgeschoben, als sie noch klein war', a:'leben', p:'S. 102'},
     {t:'Macht sich Sorgen um ihre Mutter und Caye', a:'innen', p:'S. 101'},
     {t:'Schüttelt den Kopf, als Fergus ihr den Joint hinhält', a:'verhalten', p:'S. 99'}
    ]},
   {type:'char', id:'h10', title:'Charakterisierung schreiben: Izzy', person:'izzy', needs:'f10'}
  ]},
 {id:'a11', title:'Akte 11', sub:'Kapitel 11', pages:'S. 103–108', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe','unbekannt'],
  izzy:['Zwei Monate zurück. Meine Wohnung, meine Schwester. Und Blaine vor der Tür.','Merk dir, was im Hof passiert.'],
  merk:MERK_PERSPEKTIVE, merkRepeat:true,
  quiz:[
   {q:'Wann spielt Kapitel 11?', o:['Zwei Monate vor der Fahrt nach Ashwood Manor','Fünf Wochen vorher','Am zweiten Abend auf der Insel'], p:'S. 103', x:'Über dem Kapitel steht: „Izzys Wohnung – Vor zwei Monaten“.'},
   {q:'Wer erzählt in Kapitel 11?', o:['Ein Er/Sie-Erzähler, aus Izzys Sicht','Izzy in der Ich-Form','Ein Er/Sie-Erzähler, aus Blaines Sicht'], p:'S. 103', x:'Hier steht „Izzy half Caye …“, nicht „ich“. Wir erfahren, was Izzy denkt.'},
   {q:'Was bringt Blaine Izzy?', o:['Ein Anstecksträußchen für den Ball','Ein Kleid für den Ball','Eine Einladung zur Party'], p:'S. 103', x:'Kassidy hat Blaine gebeten, die Blumen für den Ball abzuholen.'},
   {q:'Mit wem geht Izzy zum Ball?', o:['Mit Fergus','Mit Ellison','Mit Marlowe'], p:'S. 104', x:'Izzy fragt: „Ist Fergus sehr genervt, dass er mit mir zum Ball gehen muss?“'},
   {q:'Warum kommt Ellison nicht zum Ball?', o:['Er macht das Haus für die Afterparty in Boston fertig.','Er hat einen Ruderwettkampf.','Er hat keine Einladung bekommen.'], p:'S. 104', x:'Ellison bereitet in Boston das Haus für die Afterparty vor.'},
   {q:'Was macht Blaine mit Caye?', o:['Er füttert sie mit Apfelmus.','Er liest ihr ein Buch vor.','Er hilft ihr bei den Hausaufgaben.'], p:'S. 105', x:'Blaine füttert Caye und macht dabei Flugzeuggeräusche.'},
   {q:'Wo sehen sich Blaine und Izzys Mutter jeden Donnerstag?', o:['Beim Nachhilfeunterricht','Im Fitnessstudio','Im Country Club'], p:'S. 105', x:'Izzys Mutter ist Lehrerin. Sie sieht Blaine donnerstags beim Nachhilfeunterricht.'},
   {q:'Welches Wetter liebt Caye?', o:['Regen','Blitze','Schnee'], p:'S. 106', x:'Izzy erklärt: Caye liebt Regen, aber Blitze hasst sie.'},
   {q:'Was macht Blaine im Hof?', o:['Er tanzt im strömenden Regen.','Er repariert sein Auto.','Er streitet mit einem Nachbarn.'], p:'S. 106–107', x:'Blaine tanzt im Regen, bis er ganz nass ist. Caye freut sich sehr.'},
   {q:'Was will Izzys Mutter am Ende?', o:['Izzy soll nicht mit Blaine allein sein.','Izzy soll nicht zum Ball gehen.','Izzy soll Blaine zum Essen einladen.'], p:'S. 107', x:'Die Mutter ist wütend. Izzy soll nicht mit Blaine allein sein, egal ob die Mutter da ist oder nicht.'}
  ],
  tasks:[
   {type:'time', id:'z11', title:'Zeitleiste', izzy:'Achte auf die Überschrift über dem Kapitel.',
    q:'Wann spielt Kapitel 11?', o:['Zwei Monate vor Kapitel 1','Fünf Wochen vor Kapitel 1','Neun Monate vor Kapitel 1'], p:'S. 103',
    kap:'Kapitel 11', label:'Am Tag vor dem Ball besucht Blaine Izzy und Caye. Er tanzt im Regen.', when:'vor 2 Monaten', t:-60},
   {type:'steps', id:'zt11', title:'Zeitleiste ordnen', izzy:'Das Buch springt in der Zeit. Bring die Ereignisse in die richtige Reihenfolge: vom frühesten bis zum spätesten.',
    items:['Marlowe trifft Izzy in der Pegasus-Buchhandlung.','Fergus und Blaine warten im Innenhof der Schule.','Blaine tanzt im Regen vor Izzy und Caye.','Chloe und Blaine schreiben sich heimlich Nachrichten.','Kassidy schenkt Izzy im Heimkino die Woche auf Ashwood Manor.','Die Gruppe fährt mit der Yacht nach Sparrow Island.','Beim Abendessen streiten sich Ellison, Fergus und Blaine.']},
   {type:'steps', id:'s11', title:'Handlungsschritte ordnen', izzy:'Bring die Ereignisse in die richtige Reihenfolge. Tippe die Karten nacheinander an.',
    items:['Blaine kommt zu Izzys Wohnung und bringt ihr die Blumen.','Blaine erzählt vom Plan für den Ball und die Afterparty.','Blaine füttert Caye mit Apfelmus.','Izzys Mutter kommt nach Hause.','Alle gehen nach draußen, weil Caye den Regen sehen will.','Blaine tanzt im Hof und fährt danach weg.','Die Mutter sagt Izzy, dass sie nicht mit Blaine allein sein soll.']},
   {type:'summary', id:'w11', title:'Inhaltsangabe schreiben', needs:'s11'},
   {type:'clues', id:'c11', title:'Indizien sichern', izzy:'Ordne jedes Indiz der richtigen Person zu.',
    persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe'],
    items:[
     {t:'Tanzt während eines Gewitters im Hof eines Apartmenthauses', a:'blaine', p:'S. 106–107'},
     {t:'Soll nicht mit Blaine allein sein', a:'izzy', p:'S. 107'},
     {t:'Bereitet in Boston das Haus für die Afterparty vor', a:'ellison', p:'S. 104'}
    ]},
   {type:'link', id:'l11', title:'Spuren verbinden', izzy:'Eine Spur ist auch ein Hinweis. Manche Spuren aus verschiedenen Kapiteln gehören zusammen. Finde sie.',
    items:[
     {src:'Kapitel 11, S. 106–107', q:'Blaine tanzt während eines Gewitters im Hof von Izzys Apartmenthaus.', o:['Prolog: Das „Ich“ erinnert sich, wie Blaine im Gewitter in einem Hof getanzt hat.','Kapitel 6: Izzy und Kassidy tanzen Charleston.','Kapitel 8: Izzy sitzt im Garten am Brunnen.'], x:'In beiden Spuren tanzt Blaine im Gewitter. Wer hat ihn dabei gesehen? Lies S. 106–107 noch einmal.'},
     {src:'Kapitel 11, S. 107', q:'Izzys Mutter will nicht, dass Izzy mit Blaine allein ist.', o:['Kapitel 8: Izzy weiß von einem Muttermal an Blaines Oberschenkel.','Kapitel 5: Izzy ist Chefredakteurin der Schülerzeitung.','Kapitel 2: Izzy schläft auf dem Ausziehsofa.'], x:'Beide Spuren werfen die Frage auf: Wie nah stehen sich Izzy und Blaine?'}
    ]},
   {type:'traits', id:'f11', title:'Figurenmappe: Blaine', person:'blaine', izzy:'Hier zeigt Blaine eine andere Seite. Ordne jede Textstelle einem Bereich zu.',
    items:[
     {t:'Fährt einen Jaguar', a:'leben', p:'S. 107'},
     {t:'Füttert Caye und macht dabei Flugzeuggeräusche', a:'verhalten', p:'S. 105'},
     {t:'Caye mag ihn sehr', a:'bez', p:'S. 104'}
    ]}
  ]},
 {id:'a12', title:'Akte 12', sub:'Kapitel 12', pages:'S. 109–120', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe','unbekannt'],
  izzy:['Ein Tag am Meer. Ein Geheimgang.','Und dann eine Tür, die ich nicht hätte öffnen sollen.'],
  merk:MERK_PERSPEKTIVE, merkRepeat:true,
  quiz:[
   {q:'Wer erzählt in Kapitel 12?', o:['Izzy in der Ich-Form','Kassidy in der Ich-Form','Ein Er/Sie-Erzähler'], p:'S. 109', x:'Hier steht wieder „ich“: Izzy erzählt selbst, im Präsens.'},
   {q:'Warum geht Izzy nicht mit an den Strand?', o:['Sie hat keine Lust auf die schlechte Laune der anderen.','Sie kann nicht schwimmen.','Sie ist krank.'], p:'S. 109', x:'Nach dem Streit vom Vorabend sind alle schlecht gelaunt. Izzy bleibt lieber auf der Terrasse und liest.'},
   {q:'Was passiert Kassidy im Meer?', o:['Eine Strömung erfasst sie.','Sie verletzt sich an einem Felsen.','Ein Boot stößt mit ihr zusammen.'], p:'S. 110', x:'Ellison erklärt Izzy, dass eine Strömung Kassidy erfasst hat.'},
   {q:'Wer springt ins Meer, um Kassidy zu helfen?', o:['Blaine','Ellison','Marlowe'], p:'S. 110', x:'Blaine rennt über den Strand und stürzt sich kopfüber ins Meer.'},
   {q:'Wie kommt Kassidy wieder ans Ufer?', o:['Sie schwimmt seitwärts und rettet sich selbst.','Blaine zieht sie an Land.','Ein Boot holt sie ab.'], p:'S. 110–111', x:'Kassidy ist seitwärts geschwommen. Dann hat die Strömung sie losgelassen.'},
   {q:'Was wünscht sich Izzy am Strand?', o:['Dass die Strömung Blaine auf den Meeresboden gezogen hätte','Dass Blaine und Kassidy heiraten','Dass alle sofort nach Hause fahren'], p:'S. 111', x:'Izzy denkt: Dann wären alle frei von Blaine und seinem Geheimnis.'},
   {q:'Was zeigt das Dienstmädchen Izzy?', o:['Einen Geheimgang','Einen Tresor','Einen Dachboden'], p:'S. 112–113', x:'Das Dienstmädchen zieht an einem Leuchter. Die Wand schwingt auf, und dahinter ist ein geheimer Flur.'},
   {q:'Wen belauscht Izzy im Geheimgang?', o:['Blaine und Chloe','Blaine und Fergus','Kassidy und Chloe'], p:'S. 113', x:'Izzy hört durch die Wand, wie Blaine und Chloe in der Bibliothek reden.'},
   {q:'Was macht Blaine in diesem Gespräch?', o:['Er beendet die Affäre mit Chloe.','Er macht Chloe einen Heiratsantrag.','Er bittet Chloe um Geld.'], p:'S. 113–114', x:'Blaine sagt, dass es nicht mehr geht. Chloe fühlt sich benutzt.'},
   {q:'Was wirft Chloe Blaine vor?', o:['Er hat sie mit einer Geschlechtskrankheit angesteckt.','Er hat ihr Handy gestohlen.','Er hat ihre Abschlussrede verspottet.'], p:'S. 114–115', x:'Chloe musste heimlich zum Arzt gehen und Medikamente nehmen. Izzy versteht, dass es eine Geschlechtskrankheit war.'},
   {q:'Was fällt Blaine aus der Hosentasche?', o:['Ein kleines schwarzes Handy','Ein Messer','Eine rote Ampulle'], p:'S. 114–115', x:'Blaine hat ein zweites Handy. Damit schreibt er Nachrichten, die Kassidy nicht sehen soll.'},
   {q:'Was holt Izzy unter der Matratze hervor?', o:['Das goldene Messer','Blaines Briefe','Den Zimmerschlüssel'], p:'S. 116', x:'Izzy holt das goldene Messer und versteckt es im Ärmel ihrer Jacke.'},
   {q:'Wer steht vor Izzy, als sie aus Blaines Zimmer kommt?', o:['Marlowe','Kassidy','Mr Jimenez'], p:'S. 117', x:'Marlowe fragt sie, was sie in Blaines Zimmer zu suchen hatte.'},
   {q:'Wo findet Izzy den fehlenden Zimmerschlüssel?', o:['In der Tasche ihrer Jacke','Unter dem Bett','In Kassidys Handtasche'], p:'S. 120', x:'Der Schlüssel steckt in Izzys Jacke, die im Badezimmer auf dem Boden liegt.'},
   {q:'Was hat Izzy zu Hause in einem Kissenbezug versteckt?', o:['Briefe von Blaine','Geld','Ein Tagebuch'], p:'S. 120', x:'In Izzys Wohnung sind Briefe in Blaines Handschrift versteckt.'}
  ],
  tasks:[
   {type:'time', id:'z12', title:'Zeitleiste', izzy:'Welcher Tag ist das? Denk an das Tennisspiel und den Streit beim Abendessen.',
    q:'Wann spielt Kapitel 12?', o:['Am Tag nach dem Streit beim Abendessen','Am Tag der Ankunft','Zwei Monate vor Kapitel 1'], p:'S. 109',
    kap:'Kapitel 12', label:'Kassidy gerät in eine Strömung. Izzy geht mit dem Messer in Blaines Zimmer.', when:'Tag 2', t:2},
   {type:'steps', id:'s12', title:'Handlungsschritte ordnen', izzy:'Bring die Ereignisse in die richtige Reihenfolge. Tippe die Karten nacheinander an.',
    items:['Kassidy gerät im Meer in eine Strömung, und Blaine springt ihr nach.','Kassidy schafft es allein ans Ufer.','Izzy sucht Handtücher und entdeckt den Geheimgang.','Izzy belauscht, wie Blaine die Affäre mit Chloe beendet.','Blaine fällt vor Izzy ein zweites Handy aus der Tasche.','Izzy schleicht mit dem Messer in Blaines Zimmer.','Marlowe sieht, wie Izzy aus Blaines Zimmer kommt.']},
   {type:'summary', id:'w12', title:'Inhaltsangabe schreiben', needs:'s12'},
   {type:'clues', id:'c12', title:'Indizien sichern', izzy:'Ordne jedes Indiz der richtigen Person zu.', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe'],
    items:[
     {t:'Schleicht mit einem goldenen Messer in Blaines Zimmer', a:'izzy', p:'S. 116–117'},
     {t:'Hatte den Zimmerschlüssel in der Jacke', a:'izzy', p:'S. 120'},
     {t:'Hat Izzy vor Blaines Zimmer erwischt', a:'marlowe', p:'S. 117'},
     {t:'Benutzt ein zweites Handy für geheime Nachrichten', a:'blaine', p:'S. 115'},
     {t:'Schreit Blaine an und stürmt weinend die Treppe hinauf', a:'chloe', p:'S. 114'},
     {t:'Wünscht sich, dass Blaine auch sein Herz für sie riskiert', a:'kassidy', p:'S. 112'}
    ]},
   {type:'link', id:'l12', title:'Spuren verbinden', izzy:'Eine Spur ist auch ein Hinweis. Manche Spuren aus verschiedenen Kapiteln gehören zusammen. Finde sie.',
    items:[
     {src:'Kapitel 12, S. 116', q:'Izzy holt das goldene Messer unter der Matratze hervor.', o:['Prolog: Das „Ich“ hält ein Messer mit goldener Klinge.','Kapitel 8: Fergus wirft seinen Tennisschläger weg.','Kapitel 4: Alle müssen ihre Handys abgeben.'], x:'In beiden Spuren gibt es ein goldenes Messer. Was könnte das bedeuten?'},
     {src:'Kapitel 12, S. 120', q:'Izzy hat Briefe von Blaine in einem Kissenbezug versteckt.', o:['Kapitel 8: Izzy weiß von einem Muttermal an Blaines Oberschenkel.','Kapitel 7: Marlowe hilft Izzy in der Buchhandlung.','Kapitel 10: Ellison wäre fast in Physik durchgefallen.'], x:'Beide Spuren deuten darauf hin: Izzy und Blaine hatten ein gemeinsames Geheimnis.'}
    ]},
   {type:'rels', id:'r12', title:'Beziehungen im Wandel', izzy:'Beziehungen können sich verändern. Was ist in diesem Kapitel neu? Deine Antwort verändert die Figurenkonstellation.',
    items:[
     {a:'chloe', b:'blaine', q:'Was hat sich zwischen Chloe und Blaine verändert?', o:['Blaine hat die Affäre beendet.','Chloe hat die Affäre beendet.','Sie sind jetzt offiziell ein Paar.'], c:'n', l:'Affäre beendet', p:'S. 113–114'},
     {a:'izzy', b:'blaine', q:'Was verbindet Izzy und Blaine?', o:['Sie haben ein gemeinsames Geheimnis vor Kassidy.','Sie sind Geschwister.','Sie sind offiziell ein Paar.'], c:'n', l:'gemeinsames Geheimnis', p:'S. 115 und 120'}
    ]},
   {type:'traits', id:'f12', title:'Figurenmappe: Izzy', person:'izzy', izzy:'Neue Belege über mich. Ordne jede Textstelle einem Bereich zu.',
    items:[
     {t:'Wünscht sich, das Meer hätte Blaine verschluckt', a:'innen', p:'S. 111'},
     {t:'Kaut an ihren Fingernägeln', a:'verhalten', p:'S. 112'},
     {t:'Fühlt Panik, als sie vor Blaines Tür steht', a:'innen', p:'S. 116'}
    ]}
  ]},
 {id:'a13', title:'Akte 13', sub:'Kapitel 13', pages:'S. 121–130', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe','unbekannt'], by:'merin',
  izzy:['Der dritte Abend. Alle warten im Salon.','Nur einer fehlt.'],
  merin:['Ich bin Officer Merin von der Polizei. Blaine ist tot. Wir brauchen deine Hilfe.','Izzy kann dir ab jetzt nicht mehr helfen. Sie gehört zu den Verdächtigen. Wie alle anderen im Haus.'],
  merk:MERK_PERSPEKTIVE, merkRepeat:true,
  quiz:[
   {q:'Wer erzählt in Kapitel 13?', o:['Izzy in der Ich-Form','Marlowe in der Ich-Form','Ein Er/Sie-Erzähler'], p:'S. 121', x:'Izzy erzählt selbst, im Präsens.'},
   {q:'Wie wirkt Ellison im Salon?', o:['Nervös, sein Bein wippt','Fröhlich und laut','Müde und gelangweilt'], p:'S. 121', x:'Ellison zuckt zusammen, und sein linkes Bein wippt. Er sagt, er habe zu viel Tee getrunken.'},
   {q:'Wer fehlt, als alle zum Abendessen gerufen werden?', o:['Blaine','Fergus','Chloe'], p:'S. 122', x:'Marlowe fragt, wo Blaine ist.'},
   {q:'Wer geht nach oben, um Blaine zu holen?', o:['Kassidy','Izzy','Marlowe'], p:'S. 123', x:'Kassidy geht allein nach oben. Die anderen gehen in den Speisesaal.'},
   {q:'Was hören die anderen im Speisesaal?', o:['Einen schrillen Schrei','Einen Schuss','Zerbrechendes Glas'], p:'S. 123', x:'Ein Schrei durchbricht die Stille. Izzy rennt sofort los.'},
   {q:'Was ist mit Blaine passiert?', o:['Jemand hat ihn erstochen.','Jemand hat ihn vergiftet.','Er ist die Treppe hinuntergefallen.'], p:'S. 124–125', x:'Blaine liegt tot in seinem Zimmer. Ellison sagt, dass jemand mehrmals zugestochen hat.'},
   {q:'Was macht Ellison, als Izzy in Blaines Zimmer kommt?', o:['Er stopft schnell etwas in seine Hosentasche.','Er ruft gerade die Polizei an.','Er schließt das Fenster.'], p:'S. 124', x:'Ellison springt auf und steckt schnell etwas ein. Izzy weiß nicht, was es ist.'},
   {q:'Was sagt Ellison über das Messer?', o:['Er hat danach gesucht, aber es ist nicht da.','Es liegt unter dem Bett.','Es gehört Izzy.'], p:'S. 125', x:'Ellison hat das Messer gesucht und nicht gefunden.'},
   {q:'Wer hat die Polizei gerufen?', o:['Marlowe','Mr Jimenez','Izzy'], p:'S. 125 und 127', x:'Marlowe hat angerufen. Das sagt er auch dem Polizisten an der Tür.'},
   {q:'Warum dauert es, bis die Polizei kommt?', o:['Sie muss die Fähre nehmen, und es soll stürmen.','Sie glaubt den Jugendlichen nicht.','Das Telefon ist kaputt.'], p:'S. 125', x:'Ashwood Manor steht auf einer Insel. Die Polizei muss mit der Fähre kommen.'},
   {q:'Was macht Izzy mit Kassidys Armband?', o:['Sie legt es in die Schublade des Nachtschranks.','Sie steckt es in ihre Jacke.','Sie gibt es der Polizei.'], p:'S. 126', x:'Das Armband hängt an der Decke fest. Izzy nimmt es Kassidy ab und legt es in die Schublade.'},
   {q:'Wie heißen die beiden Polizisten?', o:['Officer Merin und Officer Young','Officer Benson und Officer Halliwell','Officer Logan und Officer West'], p:'S. 128–129', x:'Officer Merin ist eine junge Frau, Officer Young hat einen blonden Schnurrbart.'},
   {q:'Wo ist Kassidy, als die Polizei im Haus ist?', o:['Oben im Bett','Im Salon','Im Krankenwagen'], p:'S. 129', x:'Kassidy ist erschöpft eingeschlafen. Izzy erklärt das Officer Young.'},
   {q:'Wie viele Hausangestellte sind noch im Haus?', o:['Vier','Zwei','Zehn'], p:'S. 129', x:'Mr Jimenez sagt: Mit ihm sind es vier. Die anderen sind mit der Fähre zurückgefahren.'}
  ],
  tasks:[
   {type:'time', id:'z13', title:'Zeitleiste', izzy:'Wann ist Blaine gestorben? Ordne das Kapitel ein.',
    q:'Wann spielt Kapitel 13?', o:['Am selben Tag wie Kapitel 12, am Abend','Am Abend der Ankunft','Am letzten Tag der Woche'], p:'S. 121',
    kap:'Kapitel 13', label:'Blaine wird tot in seinem Zimmer gefunden. Die Polizei kommt.', when:'Tag 2', t:2.5},
   {type:'steps', id:'s13', title:'Handlungsschritte ordnen', izzy:'Bring die Ereignisse in die richtige Reihenfolge. Tippe die Karten nacheinander an.',
    items:['Alle außer Blaine warten schweigend im Salon.','Kassidy geht nach oben, um Blaine zu holen.','Izzy hört einen Schrei und rennt zu Kassidy.','Ellison trägt Kassidy in ihr Zimmer.','Izzy sieht Blaines Leiche und erfährt, dass das Messer fehlt.','Zwei Stunden später kommt die Polizei.','Die Polizei sagt, dass alle unten bleiben müssen.']},
   {type:'summary', id:'w13', title:'Inhaltsangabe schreiben', needs:'s13'},
   {type:'clues', id:'c13', title:'Indizien sichern', izzy:'Ordne jedes Indiz der richtigen Person zu.', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe'],
    items:[
     {t:'Stopft neben der Leiche schnell etwas in die Hosentasche', a:'ellison', p:'S. 124'},
     {t:'Hat die Polizei gerufen', a:'marlowe', p:'S. 125'},
     {t:'Geht allein nach oben und schreit', a:'kassidy', p:'S. 123'},
     {t:'Denkt „Es ist besser so“, noch bevor Blaine gefunden wird', a:'izzy', p:'S. 122'},
     {t:'Sagt, dass Blaine vielleicht jemandem aus dem Weg gehen will', a:'fergus', p:'S. 122'},
     {t:'Kommt mit geröteten Augen in den Salon', a:'chloe', p:'S. 121–122'}
    ]},
   {type:'link', id:'l13', title:'Spuren verbinden', izzy:'Eine Spur ist auch ein Hinweis. Manche Spuren aus verschiedenen Kapiteln gehören zusammen. Finde sie.',
    items:[
     {src:'Kapitel 13, S. 125', q:'Blaine wurde erstochen. Das Messer ist verschwunden.', o:['Kapitel 12: Izzy schleicht mit einem Messer in Blaines Zimmer.','Kapitel 12: Kassidy gerät in eine Strömung.','Kapitel 11: Blaine füttert Caye mit Apfelmus.'], x:'In beiden Spuren geht es um ein Messer in Blaines Zimmer. Ein Beweis ist das noch nicht.'}
    ]},
   {type:'clues', id:'m13', title:'Wer hatte ein Motiv?', store:'motive', izzy:'Ein Motiv ist ein Grund für eine Tat. Lies alle Karten. Ordne jede Karte der richtigen verdächtigen Person zu.', persons:['izzy','kassidy','chloe','fergus','ellison','marlowe'],
    items:[
     {t:'War Blaines bester Freund und wird von ihm wie ein lästiger Hund behandelt', a:'fergus', p:'S. 54', k:'m'},
     {t:'Hat große Wut auf Blaine und träumt davon, ihn zu schlagen', a:'marlowe', p:'S. 70', k:'m'},
     {t:'Hat Angst, dass Blaine Kassidy das gemeinsame Geheimnis verrät', a:'izzy', p:'S. 81', k:'m'},
     {t:'Wurde wegen Blaines Gerücht von der Polizei verhört', a:'ellison', p:'S. 96–97', k:'m'},
     {t:'Wurde nach einer heimlichen Affäre von Blaine verlassen', a:'chloe', p:'S. 113–114', k:'m'},
     {t:'Ist mit Blaine zusammen und wird von ihm betrogen', a:'kassidy', p:'S. 47 und 86', k:'m'},
     {t:'Zerschlägt heimlich Fliesen im Heizungskeller', a:'fergus', p:'S. 55', k:'s'},
     {t:'Weiß, dass Izzy ein Geheimnis um Blaine hat', a:'marlowe', p:'S. 68', k:'s'},
     {t:'Hat ein goldenes Messer auf die Insel mitgebracht', a:'izzy', p:'S. 116', k:'s'},
     {t:'Steckt neben der Leiche heimlich etwas ein', a:'ellison', p:'S. 124', k:'s'},
     {t:'Hatte eine kleine rote Ampulle ohne Etikett in der Tasche', a:'chloe', p:'S. 34', k:'s'},
     {t:'Hat Blaines Leiche gefunden', a:'kassidy', p:'S. 123', k:'s'}
    ]},
   {type:'verdacht', id:'v13', title:'Deine Vermutung', needs:'m13', izzy:'Hier siehst du alles, was du bisher gesammelt hast. Wen verdächtigst du? Es gibt noch kein Richtig oder Falsch. Du darfst deine Meinung später ändern.', persons:['izzy','kassidy','chloe','fergus','ellison','marlowe']},
   {type:'traits', id:'f13', title:'Figurenmappe: Kassidy', person:'kassidy', izzy:'Sammle neue Belege über Kassidy. Ordne jede Textstelle einem Bereich zu.',
    items:[
     {t:'Trägt ein schwarzes Kleid mit Silberpailletten', a:'aussen', p:'S. 118'},
     {t:'Starrt vor dem Essen stumm ins Feuer', a:'verhalten', p:'S. 122'},
     {t:'Bricht vor Blaines Zimmer weinend zusammen', a:'verhalten', p:'S. 123'}
    ]}
  ]},
 {id:'a14', title:'Akte 14', sub:'Kapitel 14', pages:'S. 131–137', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe','unbekannt'], by:'merin',
  merin:['Hier ist Officer Merin. Wir brauchen deine Hilfe.','Lies, was vor drei Monaten bei der Regatta passiert ist.'],
  merk:MERK_PERSPEKTIVE, merkRepeat:true,
  quiz:[
   {q:'Wann spielt Kapitel 14?', o:['Drei Monate vor der Fahrt nach Ashwood Manor','Fünf Wochen vorher','Am Tag nach dem Mord'], p:'S. 131', x:'Über dem Kapitel steht: „Ruderregatta der Marian Academy – Vor drei Monaten“.'},
   {q:'Aus wessen Sicht wird erzählt?', o:['Aus der Sicht von Fergus','Aus der Sicht von Ellison','Aus der Sicht von Marlowe'], p:'S. 131', x:'Ein Er/Sie-Erzähler zeigt uns, was Fergus denkt und fühlt.'},
   {q:'Wo sind Fergus und Blaine?', o:['Bei einer Ruderregatta am See','Bei einem Tennisturnier','Auf Kassidys Yacht'], p:'S. 131', x:'Sie sitzen am Ufer des Pine Lake und warten auf das Rennen.'},
   {q:'Blaine bietet Marlowe einen Stuhl an. Wie reagiert Marlowe?', o:['Er lehnt eisig ab.','Er setzt sich dazu.','Er lacht laut.'], p:'S. 132', x:'Marlowe antwortet eisig, dass sein Vater auf ihn wartet.'},
   {q:'Warum ist Marlowe laut Fergus so kalt zu Blaine?', o:['Wegen der Party, auf der Marlowes Bruder starb','Wegen eines verlorenen Tennisspiels','Weil Marlowe in Kassidy verliebt ist'], p:'S. 132', x:'Fergus glaubt, dass Marlowe jeden hasst, der auf dieser Party war.'},
   {q:'Was sagt Blaine zu dieser Party?', o:['Er war an dem Wochenende in Boston.','Er hat die Party selbst veranstaltet.','Er war krank und lag im Bett.'], p:'S. 132', x:'Blaine sagt, dass er nicht dort war. Ob das stimmt, wissen wir nicht.'},
   {q:'Was macht Blaine mit den jüngeren Schülern?', o:['Er verkauft ihnen Tabletten vor den Klausuren.','Er gibt ihnen Nachhilfe.','Er wettet mit ihnen auf das Rennen.'], p:'S. 132', x:'Blaine verkauft jeden März Medikamente an Mitschüler.'},
   {q:'Was musste Fergus Ellison versprechen?', o:['In der Schule so zu tun, als würden sie sich nicht kennen','Nie wieder Tennis zu spielen','Nicht mehr mit Blaine zu reden'], p:'S. 133', x:'Niemand soll wissen, dass die beiden sich näher kennen.'},
   {q:'Warum verpasst Ellison den Landesrekord?', o:['Er entdeckt Fergus und kommt vom Kurs ab.','Sein Ruder bricht.','Er startet zu spät.'], p:'S. 134', x:'Fergus ruft Ellisons Namen. Ellison sieht ihn und verliert kurz die Kontrolle über sein Boot.'},
   {q:'Warum will Fergus nach dem Rennen zu Ellison?', o:['Er will sich entschuldigen.','Er will sich Geld leihen.','Er will ihm seinen Pokal bringen.'], p:'S. 135', x:'Fergus schämt sich und will sich entschuldigen.'},
   {q:'Was macht Ellison in der Umkleide?', o:['Er packt Fergus an der Kehle.','Er umarmt Fergus.','Er beachtet Fergus nicht.'], p:'S. 136–137', x:'Ellison drückt Fergus gegen einen Spind und nennt ihn vor allen einen Stalker.'}
  ],
  tasks:[
   {type:'time', id:'z14', title:'Zeitleiste', izzy:'Achte auf die Überschrift über dem Kapitel.',
    q:'Wann spielt Kapitel 14?', o:['Drei Monate vor Kapitel 1','Zwei Monate vor Kapitel 1','Neun Monate vor Kapitel 1'], p:'S. 131',
    kap:'Kapitel 14', label:'Ruderregatta am See. Ellison packt Fergus in der Umkleide an der Kehle.', when:'vor 3 Monaten', t:-88},
   {type:'steps', id:'s14', title:'Handlungsschritte ordnen', izzy:'Bring die Ereignisse in die richtige Reihenfolge. Tippe die Karten nacheinander an.',
    items:['Fergus und Blaine warten am See auf die Regatta.','Marlowe will sich nicht zu ihnen setzen.','Blaine geht zu zwei jüngeren Schülern und verkauft ihnen Tabletten.','Das Rennen beginnt, und Ellison liegt vorn.','Ellison sieht Fergus und kommt vom Kurs ab.','Fergus sucht Ellison in der Umkleide.','Ellison packt Fergus an der Kehle und weist ihn zurück.']},
   {type:'summary', id:'w14', title:'Inhaltsangabe schreiben', needs:'s14'},
   {type:'clues', id:'c14', title:'Indizien sichern', izzy:'Ordne jedes Indiz der richtigen Person zu.', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe'],
    items:[
     {t:'Verkauft Tabletten an jüngere Schüler', a:'blaine', p:'S. 132'},
     {t:'Behandelt Blaine eiskalt', a:'marlowe', p:'S. 132'},
     {t:'Packt vor allen jemanden an der Kehle', a:'ellison', p:'S. 136–137'},
     {t:'Gibt sich die Schuld an Ellisons schlechtem Rennen', a:'fergus', p:'S. 134'}
    ]},
   {type:'link', id:'l14', title:'Spuren verbinden', izzy:'Eine Spur ist auch ein Hinweis. Manche Spuren aus verschiedenen Kapiteln gehören zusammen. Finde sie.',
    items:[
     {src:'Kapitel 14, S. 136–137', q:'Ellison packt Fergus vor allen an der Kehle.', o:['Kapitel 10: Ellison schlägt beim Streit mit der Faust auf den Tisch.','Kapitel 3: Ellison schaut durch ein Fernglas.','Kapitel 11: Ellison macht das Haus für die Afterparty fertig.'], x:'Beide Spuren zeigen: Ellison kann sehr wütend werden.'},
     {src:'Kapitel 14, S. 132', q:'Marlowe ist eiskalt zu Blaine. Fergus glaubt, das liegt an der Party, auf der Marlowes Bruder starb.', o:['Kapitel 7: Marlowe träumt davon, Blaine ins Gesicht zu schlagen.','Kapitel 6: Marlowe spricht mit Izzy über Gemälde.','Kapitel 3: Marlowe liest „Anna Karenina“.'], x:'Beide Spuren zeigen: Marlowe hat eine große Wut auf Blaine.'}
    ]},
   {type:'rels', id:'r14', title:'Beziehungen klären', izzy:'Wie stehen die Personen zueinander? Jede richtige Antwort kommt in die Figurenkonstellation.',
    items:[
     {a:'marlowe', b:'blaine', q:'Wie steht Marlowe zu Blaine?', o:['Er hasst ihn.','Er ist sein bester Freund.','Er kennt ihn gar nicht.'], c:'n', l:'hasst ihn', p:'S. 70 und 132'}
    ]},
   {type:'traits', id:'f14', title:'Figurenmappe: Fergus', person:'fergus', izzy:'Wir legen eine neue Mappe an: Fergus. Ordne jede Textstelle einem Bereich zu.',
    items:[
     {t:'Ist in der Mathe-AG der Marian Academy', a:'leben', p:'S. 136'},
     {t:'Fühlt Eifersucht, als Blaine Ellison zujubelt', a:'innen', p:'S. 133'},
     {t:'Folgt anderen Ruderern in die Umkleide, um Ellison zu finden', a:'verhalten', p:'S. 135'},
     {t:'Wird von Ellison vor allen zurückgewiesen', a:'bez', p:'S. 137'}
    ]},
   {type:'build', id:'b14', title:'Avatar-Baukasten', persons:['ellison']}
  ]},
 {id:'a15', title:'Akte 15', sub:'Kapitel 15', pages:'S. 138–149', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe','unbekannt'], first:'merin', by:'pilar',
  merin:['Eine lange Nacht. Morgen früh kommt die Kriminalpolizei.','Bis dahin verlässt niemand die Insel.'],
  pilar:['Ich bin Pilar de León, Detektivin. Ich berate die Polizei.','Ich übernehme nur Fälle, die mich interessieren. Dieser interessiert mich sehr.'],
  merk:MERK_PERSPEKTIVE, merkRepeat:true,
  quiz:[
   {q:'Wer erzählt in Kapitel 15?', o:['Izzy in der Ich-Form','Chloe in der Ich-Form','Ein Er/Sie-Erzähler'], p:'S. 138', x:'Izzy erzählt selbst, im Präsens.'},
   {q:'Welchen Grund für den Mord nennt Marlowe?', o:['Drogen','Eifersucht','Geld'], p:'S. 138', x:'Marlowe sagt sofort: Drogen.'},
   {q:'Wie fühlt sich Izzy nach Blaines Tod?', o:['Schuldig, aber auch frei','Nur traurig','Gelangweilt'], p:'S. 139', x:'Izzy hat Schuldgefühle. Trotzdem freut sie sich heimlich, dass sie frei ist.'},
   {q:'Was will die Polizei mitnehmen?', o:['Die Kleidung, die alle am Abend getragen haben','Die Koffer der Jugendlichen','Den Schmuck der Mädchen'], p:'S. 141', x:'Officer Merin will die Kleidung für Tests einpacken.'},
   {q:'Wer fragt nach einem Durchsuchungsbefehl?', o:['Ellison','Marlowe','Fergus'], p:'S. 141', x:'Ellison will seine Kleidung nicht abgeben und fragt nach dem Durchsuchungsbefehl.'},
   {q:'Welchen Beruf hat Ellisons Mutter?', o:['Anwältin','Ärztin','Lehrerin'], p:'S. 141', x:'Ellisons Mutter ist Anwältin. Sie ist oft im Fernsehen.'},
   {q:'Wohin schleicht Izzy in der Nacht?', o:['In Blaines Zimmer','In die Küche','An den Strand'], p:'S. 143', x:'Izzy duckt sich unter dem gelben Absperrband hindurch.'},
   {q:'Wo hatte Izzy das Messer versteckt?', o:['In einer Hose von Blaine','Unter Blaines Bett','In Blaines Badezimmer'], p:'S. 143', x:'Das Messer war in der Hosentasche von Blaines Abendanzug.'},
   {q:'Was stellt Izzy fest?', o:['Das Messer ist weg.','Das Messer ist blutig.','Das Messer ist zerbrochen.'], p:'S. 143', x:'Izzy sucht überall, aber das Messer ist verschwunden.'},
   {q:'Wer kommt mit einer Taschenlampe ins Zimmer?', o:['Marlowe','Ellison','Officer Young'], p:'S. 144', x:'Izzy erkennt Marlowe an seinen dunklen Locken. Er sucht etwas auf dem Boden.'},
   {q:'Wo versteckt sich Izzy?', o:['Im Kleiderschrank','Unter dem Bett','Hinter dem Vorhang'], p:'S. 144', x:'Izzy schaut durch den Türspalt des Kleiderschranks.'},
   {q:'Wer ist Pilar de León?', o:['Eine Detektivin, die die Polizei berät','Eine Ärztin aus Boston','Die Tante von Blaine'], p:'S. 147', x:'Pilar ist Detektivin. Sie hilft der Polizei bei Fällen, die sie interessant findet.'},
   {q:'Wie sieht Pilar aus?', o:['Klein, schwarze Locken, runde Brille','Groß und dünn, blaue Augen','Blond und in Uniform'], p:'S. 146–147', x:'Pilar ist klein, trägt ein schwarzes Kleid und hat eine silberne Strähne im Haar.'},
   {q:'Was sagt Pilar über die sechs Jugendlichen?', o:['Fünf von ihnen sind unschuldig.','Alle sind unschuldig.','Alle haben es zusammen getan.'], p:'S. 149', x:'Fünf sind unschuldig. Das heißt: Eine Person war es.'}
  ],
  tasks:[
   {type:'time', id:'z15', title:'Zeitleiste', izzy:'Wann passiert das? Denk an die Uhrzeiten im Kapitel.',
    q:'Wann spielt Kapitel 15?', o:['In der Nacht nach dem Mord und am nächsten Morgen','Am Abend vor dem Mord','Fünf Wochen vor Kapitel 1'], p:'S. 138–146',
    kap:'Kapitel 15', label:'Izzys Messer ist weg. Detective Cates und Pilar de León kommen.', when:'Tag 3', t:3},
   {type:'steps', id:'s15', title:'Handlungsschritte ordnen', izzy:'Bring die Ereignisse in die richtige Reihenfolge. Tippe die Karten nacheinander an.',
    items:['Alle warten im Salon und überlegen, wer es war.','Blaines Leiche wird aus dem Haus getragen.','Ellison will seine Kleidung nicht abgeben.','Izzy schleicht nachts in Blaines Zimmer.','Izzy merkt, dass ihr Messer weg ist.','Marlowe kommt und sucht etwas auf dem Boden.','Am Morgen kommen Detective Cates und Pilar de León.']},
   {type:'summary', id:'w15', title:'Inhaltsangabe schreiben', needs:'s15'},
   {type:'clues', id:'c15', title:'Indizien sichern', izzy:'Ordne jedes Indiz der richtigen Person zu.', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe'],
    items:[
     {t:'Hatte das goldene Messer in Blaines Hose versteckt', a:'izzy', p:'S. 143'},
     {t:'Sucht nachts etwas auf dem Boden in Blaines Zimmer', a:'marlowe', p:'S. 144'},
     {t:'Will die eigene Kleidung nicht abgeben', a:'ellison', p:'S. 141'},
     {t:'Hatte zuletzt Streit mit dem besten Freund', a:'fergus', p:'S. 139'},
     {t:'Weint und will unbedingt nach Hause', a:'chloe', p:'S. 139'},
     {t:'Bekommt von der Ärztin ein starkes Beruhigungsmittel', a:'kassidy', p:'S. 140–141'}
    ]},
   {type:'link', id:'l15', title:'Spuren verbinden', izzy:'Eine Spur ist auch ein Hinweis. Manche Spuren aus verschiedenen Kapiteln gehören zusammen. Finde sie.',
    items:[
     {src:'Kapitel 15, S. 143', q:'Izzys Messer ist nicht mehr in Blaines Hose.', o:['Kapitel 13: Ellison findet die Tatwaffe nicht.','Kapitel 10: Fergus sitzt am Klavier.','Kapitel 12: Kassidy gerät in eine Strömung.'], x:'In beiden Spuren fehlt ein Messer. Ist es dasselbe?'},
     {src:'Kapitel 15, S. 144', q:'Marlowe sucht nachts etwas in Blaines Zimmer.', o:['Kapitel 12: Marlowe steht vor Blaines Zimmer, als Izzy herauskommt.','Kapitel 8: Marlowe gewinnt beim Tennis gegen Fergus.','Kapitel 3: Marlowe liest „Anna Karenina“.'], x:'Marlowe ist zweimal bei Blaines Zimmer. Was sucht er dort?'}
    ]},
   {type:'traits', id:'f15', title:'Figurenmappe: Izzy', person:'izzy', izzy:'Sammle Belege für die Figurenmappe. Ordne jede Textstelle einem Bereich zu.',
    items:[
     {t:'Freut sich heimlich, dass sie jetzt frei ist', a:'innen', p:'S. 139'},
     {t:'Prüft mit einer Lupe, ob Kassidy noch atmet', a:'verhalten', p:'S. 145'}
    ]}
  ]},
 {id:'a16', title:'Akte 16', sub:'Kapitel 16', pages:'S. 150–162', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe','unbekannt'], by:'pilar',
  pilar:['Die ersten Verhöre. Hör genau zu.','Menschen lügen selten ganz. Sie lassen etwas weg.'],
  merk:MERK_PERSPEKTIVE, merkRepeat:true,
  quiz:[
   {q:'Wer erzählt in Kapitel 16?', o:['Izzy in der Ich-Form','Kassidy in der Ich-Form','Ein Er/Sie-Erzähler'], p:'S. 150', x:'Izzy erzählt selbst. Sie ist auch bei Kassidys Verhör dabei.'},
   {q:'Wer wird zuerst verhört?', o:['Kassidy','Marlowe','Fergus'], p:'S. 150', x:'Detective Cates möchte zuerst mit Kassidy sprechen.'},
   {q:'Wie kommt Kassidy zu den anderen?', o:['Barfuß im weißen Nachthemd','Im Ballkleid','Im Badeanzug'], p:'S. 150', x:'Kassidy sieht aus wie ein Geist: weißes Nachthemd, zerzaustes Haar, barfuß.'},
   {q:'Wann ist Kassidy bereit zu reden?', o:['Wenn Izzy mitkommt','Wenn ihr Vater kommt','Wenn sie einen Anwalt bekommt'], p:'S. 151', x:'Kassidy nimmt Izzys Hand. Sie will nicht allein zum Verhör.'},
   {q:'Seit wann waren Kassidy und Blaine zusammen?', o:['Seit dem ersten Jahr in der Highschool','Seit dem Schulabschlussball','Seit dem letzten Sommer'], p:'S. 154', x:'Sie waren seit dem ersten Highschooljahr ein Paar.'},
   {q:'Wer war es, glaubt Kassidy?', o:['Jemand, der eingebrochen ist','Chloe','Mr Jimenez'], p:'S. 155', x:'Kassidy glaubt an einen verrückten Einbrecher.'},
   {q:'Was sagt Izzy über Blaine und Drogen?', o:['Er hat manchmal auf Partys welche genommen.','Er hat nie welche genommen.','Er hat sie in der Schule verkauft.'], p:'S. 157', x:'Izzy sagt, dass Blaine Drogen genommen, aber nicht verkauft hat.'},
   {q:'Warum ging Izzy mit dem Messer in Blaines Zimmer?', o:['Sie wollte ihr Geheimnis bewahren.','Sie wollte Kassidy rächen.','Es war ein Spiel.'], p:'S. 158', x:'Blaine hatte gedroht, die Wahrheit zu erzählen. Izzy wollte das Geheimnis schützen.'},
   {q:'Was hat ein Zimmermädchen gehört?', o:['Einen Streit zwischen Blaine und Chloe','Einen Streit zwischen Blaine und Kassidy','Einen Schuss'], p:'S. 159', x:'Das Zimmermädchen hat den Streit in der Bibliothek gehört.'},
   {q:'Wie findet Izzy es, dass ihre Mutter an der Schule unterrichtet?', o:['Demütigend','Praktisch','Lustig'], p:'S. 160', x:'Izzy fühlt sich den ganzen Tag beobachtet.'},
   {q:'Wo hat Izzy Blaine angeblich zuletzt gesehen?', o:['Am Strand','Beim Frühstück','Auf der Treppe'], p:'S. 155 und 161', x:'Izzy sagt dasselbe wie Kassidy: am Strand.'},
   {q:'Wo war der Zimmerschlüssel?', o:['Bei Izzy im Badezimmer','Im Schloss der Zimmertür','Bei Kassidy'], p:'S. 162', x:'Izzy sagt, dass sie den Schlüssel aus Versehen mitgenommen hatte.'}
  ],
  tasks:[
   {type:'time', id:'z16', title:'Zeitleiste', izzy:'Wann finden die ersten Verhöre statt?',
    q:'Wann spielt Kapitel 16?', o:['Am Tag nach dem Mord','Am Tag vor dem Mord','Zwei Monate vor Kapitel 1'], p:'S. 150',
    kap:'Kapitel 16', label:'Kassidy und Izzy werden verhört.', when:'Tag 3', t:3.2},
   {type:'steps', id:'s16', title:'Handlungsschritte ordnen', izzy:'Bring die Ereignisse in die richtige Reihenfolge. Tippe die Karten nacheinander an.',
    items:['Fergus sagt, dass jemand eingebrochen sein könnte.','Kassidy kommt im Nachthemd zu den anderen.','Kassidy und Izzy gehen zusammen zum Verhör.','Kassidy erzählt, wie sie Blaine gefunden hat.','Izzy wird allein befragt.','Izzy lügt, wann sie Blaine zuletzt gesehen hat.','Izzy sagt, dass der Schlüssel bei ihr im Bad war.']},
   {type:'summary', id:'w16', title:'Inhaltsangabe schreiben', needs:'s16'},
   {type:'verhoer', id:'v16k', title:'Verhörraum: Kassidy', person:'kassidy', izzy:'Tippe eine Frage an. Vergleiche Kassidys Antwort mit dem, was wir schon wissen.',
    items:[
     {q:'Wessen Idee war die Woche auf Ashwood Manor?', ans:'Meine. Ich wollte unseren Schulabschluss feiern.', ok:true, p:'S. 23', x:'Die Woche war Kassidys Geschenk zum Schulabschluss.'},
     {q:'Habt ihr euch gestritten, du und Blaine?', ans:'Nein. Nie wegen etwas Wichtigem.', o:['Kapitel 4: Kassidy vermutet, dass Blaine „wieder eine andere“ hat.','Kapitel 12: Kassidy trägt einen grünen Badeanzug.','Kapitel 2: Kassidy plant die Woche auf der Insel.'], p:'S. 47', x:'Kassidy glaubt schon länger, dass Blaine sie betrügt. Das sagt sie der Polizei nicht.', c:'Sagt im Verhör nicht, dass sie Blaine für untreu hält', cp:'S. 154'},
     {q:'Wollte jemand Blaine tot sehen?', ans:'Nein. Alle lieben Blaine.', o:['Kapitel 10: Beim Abendessen gibt es einen schlimmen Streit mit Blaine.','Kapitel 11: Blaine füttert Caye mit Apfelmus.','Kapitel 4: Blaine will sein Handy nicht abgeben.'], p:'S. 95–98', x:'Beim Abendessen waren mehrere wütend auf Blaine. Kassidy war dabei.', c:'Behauptet im Verhör, dass alle Blaine lieben', cp:'S. 155'}
    ]},
   {type:'verhoer', id:'v16i', title:'Verhörraum: Izzy', person:'izzy', izzy:'Jetzt ist Izzy dran. Du kennst sie gut. Sagt sie die Wahrheit?',
    items:[
     {q:'Hat Blaine Kassidy jemals betrogen?', ans:'Keine Ahnung.', o:['Kapitel 12: Izzy belauscht, wie Blaine die Affäre mit Chloe beendet.','Kapitel 6: Izzy tanzt mit Kassidy Charleston.','Kapitel 10: Izzy setzt sich zu Fergus ans Klavier.'], p:'S. 113–114', x:'Izzy weiß von Blaine und Chloe. Sie lügt.', c:'Lügt im Verhör: Sie weiß, dass Blaine Kassidy betrogen hat', cp:'S. 158–159'},
     {q:'Wann hast du Blaine zuletzt lebend gesehen?', ans:'Am Strand. Genau wie Kassidy.', o:['Kapitel 12: Nach dem Strand fällt Blaine vor Izzy ein Handy aus der Tasche.','Kapitel 12: Izzy sitzt auf der Terrasse und liest.','Kapitel 13: Izzy wartet mit den anderen im Salon.'], p:'S. 114–115', x:'Izzy hat nach dem Strand noch mit Blaine gesprochen. Sie lügt.', c:'Lügt im Verhör: Sie hat Blaine nach dem Strand noch gesehen', cp:'S. 161'},
     {q:'Was hast du vor der Cocktailstunde gemacht?', ans:'Ich habe gelesen und lange gebadet.', o:['Kapitel 12: Izzy schleicht mit dem Messer in Blaines Zimmer.','Kapitel 10: Izzy redet mit Marlowe in der Bibliothek.','Kapitel 6: Izzy versteckt das Messer unter der Matratze.'], p:'S. 116–117', x:'Das Bad stimmt. Aber Izzy lässt etwas Wichtiges weg.', c:'Verschweigt im Verhör, dass sie in Blaines Zimmer war', cp:'S. 161'},
     {q:'Wo war der Zimmerschlüssel?', ans:'Bei mir im Badezimmer. Ich hatte ihn aus Versehen mitgenommen.', ok:true, p:'S. 120', x:'Der Schlüssel steckte in Izzys Jacke. Die Jacke lag im Badezimmer.'}
    ]},
   {type:'traits', id:'f16', title:'Figurenmappe: Kassidy', person:'kassidy', izzy:'Sammle Belege für die Figurenmappe. Ordne jede Textstelle einem Bereich zu.',
    items:[
     {t:'Hat zerzaustes blondes Haar und trägt ein weißes Nachthemd', a:'aussen', p:'S. 150'},
     {t:'Vertraut Izzy und will nur mit ihr zusammen zum Verhör', a:'bez', p:'S. 151'}
    ]}
  ]},
 {id:'a17', title:'Akte 17', sub:'Kapitel 17', pages:'S. 163–166', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe','unbekannt'], by:'pilar',
  pilar:['Fünf Wochen vor der Tat. Ein Gespräch zwischen Mutter und Tochter.','Achte auf den Rat am Ende.'],
  merk:MERK_PERSPEKTIVE, merkRepeat:true,
  quiz:[
   {q:'Wann spielt Kapitel 17?', o:['Fünf Wochen vor der Fahrt nach Ashwood Manor','Drei Monate vorher','Am Tag nach dem Mord'], p:'S. 163', x:'Über dem Kapitel steht: „Chloes Haus – Vor fünf Wochen“.'},
   {q:'Aus wessen Sicht wird erzählt?', o:['Aus der Sicht von Chloe','Aus der Sicht von Chloes Mutter','Aus der Sicht von Blaine'], p:'S. 163', x:'Ein Er/Sie-Erzähler zeigt uns, was Chloe denkt.'},
   {q:'Woran denkt Chloe den ganzen Abend?', o:['An ihren Ausflug mit Blaine','An ihre Abschlussrede','An ein Lacrosse-Spiel'], p:'S. 163', x:'Chloe war mit Blaine an der Aussichtsplattform und denkt immer wieder daran.'},
   {q:'Warum arbeitet Chloes Mutter so lange?', o:['Sie prüft Dokumente für die Firma von Kassidys Vater.','Sie eröffnet ein Restaurant.','Sie schreibt ein Buch.'], p:'S. 164', x:'Seit zwei Monaten überprüft sie problematische Dokumente für Warren Logans Firma.'},
   {q:'Was hat Blaine Chloe für die Woche auf der Insel versprochen?', o:['Dass sie sich zu zweit davonschleichen','Dass Kassidy nicht mitkommt','Dass er ihr dort einen Antrag macht'], p:'S. 164–165', x:'Das Haus ist groß. Blaine will sich dort heimlich mit Chloe treffen.'},
   {q:'Was sagt Chloe über Nestor?', o:['Sie haben sich getrennt.','Sie sind verlobt.','Er kommt mit auf die Insel.'], p:'S. 165', x:'Chloe und Nestor haben sich nach dem Schulball getrennt.'},
   {q:'Was behauptet Chloe über Blaine?', o:['Sie seien nur befreundet.','Sie kenne ihn kaum.','Er sei ihr Cousin.'], p:'S. 165', x:'Chloe verschweigt ihrer Mutter die Affäre.'},
   {q:'Wovor warnt die Mutter Chloe?', o:['Männer verlassen ihre Frau nicht für die Geliebte.','Kassidy ist gefährlich.','Die Insel ist zu weit weg.'], p:'S. 166', x:'Die Mutter ahnt die Wahrheit. Sie sagt, dass es Chloe wehtun wird.'}
  ],
  tasks:[
   {type:'time', id:'z17', title:'Zeitleiste', izzy:'Achte auf die Überschrift über dem Kapitel.',
    q:'Wann spielt Kapitel 17?', o:['Fünf Wochen vor Kapitel 1','Zwei Monate vor Kapitel 1','Drei Tage vor Kapitel 1'], p:'S. 163',
    kap:'Kapitel 17', label:'Chloes Mutter warnt ihre Tochter.', when:'vor 5 Wochen', t:-34},
   {type:'steps', id:'s17', title:'Handlungsschritte ordnen', izzy:'Bring die Ereignisse in die richtige Reihenfolge. Tippe die Karten nacheinander an.',
    items:['Chloe träumt von ihrem Ausflug mit Blaine.','Ihre Mutter kommt spät nach Hause und klagt über die Arbeit.','Chloe hat Angst, dass sie nicht nach Ashwood Manor darf.','Chloe behauptet, dass sie und Blaine nur befreundet sind.','Die Mutter warnt Chloe.']},
   {type:'summary', id:'w17', title:'Inhaltsangabe schreiben', needs:'s17'},
   {type:'clues', id:'c17', title:'Indizien sichern', izzy:'Ordne jedes Indiz der richtigen Person zu.', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe'],
    items:[
     {t:'Belügt die eigene Mutter über Blaine', a:'chloe', p:'S. 165'},
     {t:'Verspricht heimliche Treffen auf der Insel', a:'blaine', p:'S. 165'},
     {t:'Hat einen Vater, dessen Firma problematische Dokumente hat', a:'kassidy', p:'S. 164'}
    ]},
   {type:'link', id:'l17', title:'Spuren verbinden', izzy:'Eine Spur ist auch ein Hinweis. Manche Spuren aus verschiedenen Kapiteln gehören zusammen. Finde sie.',
    items:[
     {src:'Kapitel 17, S. 166', q:'Die Mutter warnt Chloe: Männer verlassen ihre Frau nicht für die Geliebte.', o:['Kapitel 12: Blaine beendet die Affäre mit Chloe.','Kapitel 14: Blaine sitzt am See.','Kapitel 6: Chloe benutzt ein bekanntes Parfüm.'], x:'Die Mutter hatte recht: Blaine bleibt bei Kassidy.'},
     {src:'Kapitel 17, S. 164', q:'Die Firma von Kassidys Vater hat problematische Dokumente.', o:['Kapitel 2: Kassidys Eltern streiten. Sie sagt: „Nur Drama bei Dads Arbeit.“','Kapitel 6: Kassidy spricht einen Toast.','Kapitel 1: Kassidy lästert über Chloe.'], x:'Beide Spuren zeigen: Bei der Arbeit von Kassidys Vater gibt es Probleme.'}
    ]},
   {type:'traits', id:'f17', title:'Figurenmappe: Chloe', person:'chloe', izzy:'Wir legen eine neue Mappe an: Chloe. Ordne jede Textstelle einem Bereich zu.',
    items:[
     {t:'Hat schwarzes Haar bis zum Kinn', a:'aussen', p:'S. 15'},
     {t:'Ihre Eltern leben getrennt', a:'leben', p:'S. 164'},
     {t:'Schämt sich, wenn ihre Mutter über Jungs spricht', a:'innen', p:'S. 165'},
     {t:'Verschweigt ihrer Mutter die Affäre', a:'verhalten', p:'S. 165'}
    ]}
  ]},
 {id:'a18', title:'Akte 18', sub:'Kapitel 18', pages:'S. 167–176', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe','unbekannt'], by:'pilar',
  pilar:['Jemand hört uns heimlich zu.','Und Marlowe West wählt seine Worte sehr genau.'],
  merk:MERK_PERSPEKTIVE, merkRepeat:true,
  quiz:[
   {q:'Von wo belauscht Izzy die Ermittler?', o:['Aus dem Geheimgang','Aus einem Kleiderschrank','Vom Garten aus'], p:'S. 167', x:'Izzy öffnet die Geheimtür im Speisesaal und setzt sich an die Wand zur Bibliothek.'},
   {q:'Warum wollte Pilar diesen Fall?', o:['Sie hat etwas gefunden, das sie für verloren hielt.','Sie kannte Blaine.','Sie braucht Geld.'], p:'S. 168', x:'Pilar sagt, dass das Schicksal sie hierhergeführt hat. Was sie gefunden hat, sagt sie nicht.'},
   {q:'Warum ist das Personal unverdächtig?', o:['Alle waren zusammen in der Küche.','Alle haben geschlafen.','Niemand war auf der Insel.'], p:'S. 168', x:'Die Hausangestellten haben den ganzen Nachmittag zusammen gekocht.'},
   {q:'Gibt es Spuren eines Einbruchs?', o:['Nein, keine','Ja, ein kaputtes Fenster','Ja, ein fremdes Boot'], p:'S. 169', x:'Keine Tür und kein Fenster wurde aufgebrochen. Niemand hat ein fremdes Schiff gesehen.'},
   {q:'Was denkt Pilar über die Person, die Blaine getötet hat?', o:['Sie sah keinen anderen Ausweg.','Sie ist von Natur aus skrupellos.','Sie ist eine Fremde.'], p:'S. 170–171', x:'Pilar glaubt: Jemand fühlte sich zu dieser Tat gezwungen. Sie passt nicht zu seinem Charakter.'},
   {q:'Was waren Pilar und Detective Cates früher?', o:['Ein Paar','Geschwister','Nachbarn'], p:'S. 171', x:'Izzy hört, dass die beiden früher zusammen waren.'},
   {q:'Wer war laut Marlowe zehn Minuten allein bei Blaine?', o:['Ellison','Chloe','Fergus'], p:'S. 173', x:'Marlowe sagt: Ellison war mit Blaine allein, während die anderen im Flur waren.'},
   {q:'Was sagt Marlowe über Blaine?', o:['Er war der bekannteste Dealer der Schule.','Er war sein bester Freund.','Er war schwer krank.'], p:'S. 174', x:'Izzy ist überrascht. Sie wusste nicht, dass Blaine Drogen verkauft hat.'},
   {q:'Was verrät Marlowe <b>nicht</b>?', o:['Dass er Izzy vor Blaines Zimmer gesehen hat','Dass Kassidy teure Kleidung mag','Dass er in seinem Zimmer gelesen hat'], p:'S. 172–173', x:'Marlowe behält Izzys Geheimnis für sich. Izzy weiß nicht, warum.'},
   {q:'Wie beschreibt Marlowe Izzy?', o:['Klug, aber stolz','Faul, aber nett','Laut und frech'], p:'S. 175–176', x:'Marlowe findet Izzy sehr schlau und rücksichtsvoll. Aber sie nimmt keine Hilfe an.'}
  ],
  tasks:[
   {type:'time', id:'z18', title:'Zeitleiste', izzy:'Vergleiche mit Kapitel 16: Was ist vorher passiert?',
    q:'Wann spielt Kapitel 18?', o:['Am Tag nach dem Mord, nach Izzys Verhör','Am Tag nach dem Mord, vor Kassidys Verhör','Am Abend der Ankunft'], p:'S. 167',
    kap:'Kapitel 18', label:'Izzy belauscht die Ermittler. Marlowe wird verhört.', when:'Tag 3', t:3.4},
   {type:'steps', id:'s18', title:'Handlungsschritte ordnen', izzy:'Bring die Ereignisse in die richtige Reihenfolge. Tippe die Karten nacheinander an.',
    items:['Izzy schleicht in den Geheimgang.','Pilar erklärt Detective Cates, warum sie den Fall wollte.','Detective Cates sagt, dass niemand eingebrochen ist.','Marlowe kommt zum Verhör.','Marlowe sagt, dass Ellison allein bei Blaine war.','Marlowe nennt Blaine einen Drogendealer.','Marlowe beschreibt Izzy.']},
   {type:'summary', id:'w18', title:'Inhaltsangabe schreiben', needs:'s18'},
   {type:'verhoer', id:'v18m', title:'Verhörraum: Marlowe', person:'marlowe', izzy:'Marlowe bleibt ganz ruhig. Aber sagt er alles, was er weiß?',
    items:[
     {q:'Wie war Blaine?', ans:'Er war immer nett zu mir.', o:['Kapitel 7: Marlowe träumt davon, Blaine ins Gesicht zu schlagen.','Kapitel 8: Marlowe gewinnt beim Tennis gegen Fergus.','Kapitel 3: Marlowe liest „Anna Karenina“.'], p:'S. 70', x:'Marlowe hat große Wut auf Blaine. Das sagt er der Polizei nicht.', c:'Verschweigt im Verhör seine Wut auf Blaine', cp:'S. 172'},
     {q:'Hatte Blaine noch andere Freundinnen?', ans:'Ich kenne nur Gerüchte.', o:['Kapitel 6: Marlowe weiß, dass Izzy ein Geheimnis um Blaine hat.','Kapitel 7: Marlowe liest sonntags in der Buchhandlung.','Kapitel 13: Marlowe ruft die Polizei.'], p:'S. 68', x:'Marlowe weiß mehr. Er verrät Izzy nicht.', c:'Schützt Izzy im Verhör und verrät ihr Geheimnis nicht', cp:'S. 172–173'},
     {q:'War jemand allein in Blaines Zimmer?', ans:'Ellison. Zehn Minuten lang.', o:['Kapitel 15: Marlowe sucht nachts etwas in Blaines Zimmer.','Kapitel 10: Marlowe liest in der Bibliothek.','Kapitel 14: Marlowe geht mit seinem Vater zur Regatta.'], p:'S. 144', x:'Marlowe war in der Nacht selbst allein in Blaines Zimmer. Das lässt er weg.', c:'Verschweigt im Verhör, dass er nachts in Blaines Zimmer war', cp:'S. 173'},
     {q:'Warum wurde Blaine ermordet?', ans:'Wahrscheinlich wegen Drogen. Er war der bekannteste Dealer der Schule.', ok:true, p:'S. 132', x:'In Kapitel 14 verkauft Blaine Tabletten an jüngere Schüler. Ob das der Grund für den Mord ist, wissen wir nicht.'}
    ]},
   {type:'link', id:'l18', title:'Spuren verbinden', izzy:'Eine Spur ist auch ein Hinweis. Manche Spuren aus verschiedenen Kapiteln gehören zusammen. Finde sie.',
    items:[
     {src:'Kapitel 18, S. 168', q:'Pilar hat in diesem Fall etwas gefunden, das sie für verloren hielt.', o:['Kapitel 15: Pilar sieht Izzy länger an als die anderen.','Kapitel 15: Pilar trägt ein schwarzes Kleid.','Kapitel 16: Pilar trinkt Tee mit viel Zucker.'], x:'Pilar interessiert sich besonders für Izzy. Warum? Das wissen wir noch nicht.'}
    ]},
   {type:'traits', id:'f18', title:'Figurenmappe: Marlowe', person:'marlowe', izzy:'Wir legen eine neue Mappe an: Marlowe. Ordne jede Textstelle einem Bereich zu.',
    items:[
     {t:'Hat dunkle Locken', a:'aussen', p:'S. 30'},
     {t:'Seine Familie ist sehr reich', a:'leben', p:'S. 170'},
     {t:'Fragt sich, ob er die Schule zu ernst nimmt', a:'innen', p:'S. 174'},
     {t:'Verrät der Polizei nicht, was er über Izzy weiß', a:'verhalten', p:'S. 172–173'}
    ]}
  ]},
 {id:'a19', title:'Akte 19', sub:'Kapitel 19', pages:'S. 177–183', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe','unbekannt'], by:'pilar',
  pilar:['Ein Mittagessen mit Folgen. Ellison sagt endlich, was er will.','Aber zu welchem Preis?'],
  merk:MERK_PERSPEKTIVE, merkRepeat:true,
  quiz:[
   {q:'Wann spielt Kapitel 19?', o:['Am Tag nach der Regatta','Am Tag vor dem Schulabschlussball','Am Tag nach dem Mord'], p:'S. 177–178', x:'Das Kapitel spielt vor drei Monaten. Die Mutter fragt, was gestern bei der Regatta passiert ist.'},
   {q:'Aus wessen Sicht wird erzählt?', o:['Aus der Sicht von Ellison','Aus der Sicht von Ellisons Mutter','Aus der Sicht von Blaine'], p:'S. 177', x:'Ein Er/Sie-Erzähler zeigt uns, was Ellison denkt und fühlt.'},
   {q:'Woher kennt der Mann im Restaurant Ellisons Mutter?', o:['Aus dem Fernsehen','Aus der Schule','Vom Rudern'], p:'S. 177', x:'Der Mann sagt, dass er ihre Sendung liebt.'},
   {q:'Was ist Ellisons Mutter noch für ihn?', o:['Seine Agentin','Seine Trainerin','Seine Lehrerin'], p:'S. 178', x:'Sie kümmert sich um seine Karriere. Deshalb enttäuscht er sie immer zweimal: als Sohn und als Klient.'},
   {q:'Worüber streiten die beiden zuerst?', o:['Über den Trainer für den Sommer','Über seine Schulnoten','Über Fergus'], p:'S. 178–179', x:'Die Mutter hat Brandon Moore ausgesucht. Ellison will einen anderen Trainer.'},
   {q:'Was fordert Ellison plötzlich?', o:['Eine neue Agentin','Mehr Geld','Eine Pause vom Rudern'], p:'S. 180', x:'Ellison will nicht mehr, dass seine Mutter seine Karriere leitet.'},
   {q:'Wer könnte Ellison in Zukunft vertreten?', o:['Blaines Vater','Kassidys Vater','Marlowes Vater'], p:'S. 181', x:'Mr Gilbert vertritt schon andere Sportler. Ellison hat im Country Club mit ihm gesprochen.'},
   {q:'Was hat die Mutter früher für Ellison verhindert?', o:['Einen Eintrag in seiner Schulakte','Einen Umzug in eine andere Stadt','Eine Verletzung beim Rudern'], p:'S. 181', x:'Sie hat dafür gesorgt, dass die Sache mit Mr Benson nicht in der Schulakte steht.'},
   {q:'Was verspricht sich Ellison am Ende?', o:['Nicht mehr die Beherrschung zu verlieren','Nie wieder zu rudern','Nie wieder mit Blaine zu reden'], p:'S. 183', x:'Ellison ist aber nicht sicher, ob er dieses Versprechen halten kann.'}
  ],
  tasks:[
   {type:'time', id:'z19', title:'Zeitleiste', izzy:'Denk an Kapitel 14. Was ist am Tag vorher passiert?',
    q:'Wann spielt Kapitel 19?', o:['Vor drei Monaten, am Tag nach der Regatta','Vor drei Monaten, am Tag vor der Regatta','Vor zwei Monaten, am Tag nach dem Ball'], p:'S. 177–178',
    kap:'Kapitel 19', label:'Ellison will, dass seine Mutter nicht mehr seine Agentin ist.', when:'vor 3 Monaten', t:-87},
   {type:'steps', id:'s19', title:'Handlungsschritte ordnen', izzy:'Bring die Ereignisse in die richtige Reihenfolge. Tippe die Karten nacheinander an.',
    items:['Ellison und seine Mutter treffen sich im Restaurant.','Ein Mann erkennt die Mutter aus dem Fernsehen.','Die Mutter fragt nach dem Fehler bei der Regatta.','Die Mutter sagt, dass sie einen Trainer ausgesucht hat.','Ellison sagt, dass er eine neue Agentin will.','Ellison erzählt von Blaines Vater.','Ellison schämt sich und will sich in Zukunft beherrschen.']},
   {type:'summary', id:'w19', title:'Inhaltsangabe schreiben', needs:'s19'},
   {type:'clues', id:'c19', title:'Indizien sichern', izzy:'Ordne jedes Indiz der richtigen Person zu.', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe'],
    items:[
     {t:'Ist nicht sicher, die eigene Wut beherrschen zu können', a:'ellison', p:'S. 183'},
     {t:'Möchte, dass Blaines Vater sein Agent wird', a:'ellison', p:'S. 181–182'}
    ]},
   {type:'link', id:'l19', title:'Spuren verbinden', izzy:'Eine Spur ist auch ein Hinweis. Manche Spuren aus verschiedenen Kapiteln gehören zusammen. Finde sie.',
    items:[
     {src:'Kapitel 19, S. 181', q:'Ellisons Mutter hat einen Eintrag in der Schulakte verhindert.', o:['Kapitel 10: Blaines Gerücht über Mr Benson brachte Ellison zur Polizei.','Kapitel 3: Ellison schaut durch ein Fernglas.','Kapitel 1: Ellison trainiert für Olympia.'], x:'In beiden Spuren geht es um den Tod von Mr Benson.'},
     {src:'Kapitel 19, S. 183', q:'Ellison verspricht sich: Ab jetzt will er sich beherrschen.', o:['Kapitel 10: Ellison schlägt beim Streit mit der Faust auf den Tisch.','Kapitel 11: Ellison macht das Haus für die Afterparty fertig.','Kapitel 13: Ellison trägt Kassidy in ihr Zimmer.'], x:'Drei Monate später wird Ellison wieder sehr wütend. Sein Versprechen hält er nicht.'}
    ]},
   {type:'traits', id:'f19', title:'Figurenmappe: Ellison', person:'ellison', izzy:'Wir legen eine neue Mappe an: Ellison. Ordne jede Textstelle einem Bereich zu.',
    items:[
     {t:'Ist fast zwei Meter groß', a:'aussen', p:'S. 136'},
     {t:'Seine Mutter ist Anwältin und hat eine eigene Sendung', a:'leben', p:'S. 177–181'},
     {t:'Hat schlimme Schuldgefühle', a:'innen', p:'S. 183'},
     {t:'Fühlt sich von seiner Mutter wie ein Bankkonto behandelt', a:'bez', p:'S. 182'}
    ]}
  ]},
 {id:'a20', title:'Akte 20', sub:'Kapitel 20', pages:'S. 184–189', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe','unbekannt'], by:'pilar',
  pilar:['Fergus Barnes ist nervös. Er war Blaines bester Freund.','Glaub nicht alles sofort. Manche Aussagen können wir noch gar nicht prüfen.'],
  merk:MERK_PERSPEKTIVE, merkRepeat:true,
  quiz:[
   {q:'Warum ist Fergus laut seiner Aussage mitgekommen?', o:['Blaine hat ihn darum angefleht.','Er ist Kassidys bester Freund.','Er wollte Urlaub machen.'], p:'S. 184', x:'Fergus sagt, dass Blaine Unterstützung brauchte.'},
   {q:'Was hatte Blaine laut Fergus vor?', o:['Mit Kassidy Schluss machen','Sich mit Kassidy verloben','Früher abreisen'], p:'S. 184–185', x:'Blaine wollte damit bis zum Ende der Woche warten.'},
   {q:'Was vermutet Fergus?', o:['Blaine hatte noch eine zweite Affäre.','Blaine war krank.','Blaine hatte Schulden.'], p:'S. 185', x:'Von Chloe wusste Fergus. Er glaubt aber, dass es noch ein anderes Mädchen gab.'},
   {q:'Was sagt Fergus über Izzy?', o:['Sie war nach dem Schrei auffällig schnell oben.','Sie hat nicht geweint.','Sie hat das Messer gefunden.'], p:'S. 186', x:'Fergus sagt: Izzy war so schnell, als hätte sie mit dem Schrei gerechnet.'},
   {q:'Seit wann kennt Fergus Blaine?', o:['Seit der ersten Klasse','Seit der Highschool','Seit einem Jahr'], p:'S. 187', x:'Die beiden kannten sich seit der ersten Klasse.'},
   {q:'Was sagt Fergus zuerst über Blaine und Drogen?', o:['Blaine war kein Dealer.','Blaine nahm nie Drogen.','Blaine verkaufte Drogen.'], p:'S. 187', x:'Zuerst streitet Fergus ab, dass Blaine Drogen verkauft hat. Izzy merkt, dass er lügt.'},
   {q:'Warum redet er dann doch?', o:['Er hofft, dass der Täter von außen kam.','Er hat Angst vor dem Gefängnis.','Izzy hat ihn verraten.'], p:'S. 188', x:'Pilar spricht von einem Täter von außen. Das hört Fergus gern, und er erzählt mehr.'}
  ],
  tasks:[
   {type:'time', id:'z20', title:'Zeitleiste', izzy:'Vergleiche mit Kapitel 18: Wer war vor Fergus dran?',
    q:'Wann spielt Kapitel 20?', o:['Direkt nach dem Verhör von Marlowe','Vor dem Verhör von Izzy','Am Abend, an dem Blaine starb'], p:'S. 184',
    kap:'Kapitel 20', label:'Fergus wird verhört. Izzy hört heimlich zu.', when:'Tag 3', t:3.5},
   {type:'steps', id:'s20', title:'Handlungsschritte ordnen', izzy:'Bring die Ereignisse in die richtige Reihenfolge. Tippe die Karten nacheinander an.',
    items:['Fergus kommt zum Verhör in die Bibliothek.','Fergus sagt, dass Blaine mit Kassidy Schluss machen wollte.','Fergus vermutet, dass Blaine noch eine Affäre hatte.','Fergus sagt, dass er im Pinienwäldchen war.','Fergus erzählt, wie schnell Izzy nach dem Schrei oben war.','Fergus behauptet, dass Blaine kein Dealer war.','Fergus gibt zu, dass Blaine manchmal Drogen verkauft hat.']},
   {type:'summary', id:'w20', title:'Inhaltsangabe schreiben', needs:'s20'},
   {type:'verhoer', id:'v20f', title:'Verhörraum: Fergus', person:'fergus', drei:true, izzy:'Fergus ist nervös. Neu ist: Manche Antworten können wir noch nicht prüfen. Dafür gibt es jetzt einen dritten Knopf.',
    items:[
     {q:'Warum sind Sie mitgekommen?', ans:'Blaine wollte mit Kassidy Schluss machen. Er brauchte mich.', ok:true, p:'S. 81', x:'In Kapitel 8 streiten Fergus und Blaine am Brunnen genau darüber.'},
     {q:'Waren Sie wütend auf Blaine?', ans:'Nein.', o:['Kapitel 5: Fergus stellt sich vor, Blaines Kopf gegen die Wand zu schlagen.','Kapitel 6: Fergus spielt Klavier.','Kapitel 11: Fergus geht mit Izzy zum Ball.'], p:'S. 55', x:'Fergus hatte große Wut auf Blaine. Das sagt er der Polizei nicht.', c:'Verschweigt im Verhör seine Wut auf Blaine', cp:'S. 185'},
     {q:'Hat Blaine Drogen verkauft?', ans:'Was? Nein! Er war kein Dealer.', o:['Kapitel 14: Fergus ist dabei, als Blaine am See Tabletten verkauft.','Kapitel 8: Fergus verliert beim Tennis gegen Marlowe.','Kapitel 10: Fergus sitzt am Klavier.'], p:'S. 132', x:'Fergus war in Kapitel 14 dabei. Er lügt. Später gibt er es zu.', c:'Lügt im Verhör zuerst über Blaines Drogengeschäfte', cp:'S. 187–188'},
     {q:'Was haben Sie vor der Cocktailstunde gemacht?', ans:'Ich war im Pinienwäldchen spazieren.', offen:true, p:'S. 185–186', x:'Niemand hat Fergus dort gesehen. Es gibt keinen Beweis dafür und keinen Beweis dagegen.', c:'Hat für die Zeit vor der Cocktailstunde keinen Zeugen', cp:'S. 185–186'}
    ]},
   {type:'clues', id:'c20', title:'Indizien sichern', izzy:'Ordne jedes Indiz der richtigen Person zu.', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe'],
    items:[
     {t:'Glaubt, dass das goldene Messer eine Gefahr für immer beendet hat', a:'izzy', p:'S. 185'},
     {t:'Wollte am Ende der Woche mit Kassidy Schluss machen', a:'blaine', p:'S. 184–185'},
     {t:'Hat Blaine ständig Nachrichten geschrieben', a:'chloe', p:'S. 185'}
    ]},
   {type:'link', id:'l20', title:'Spuren verbinden', izzy:'Eine Spur ist auch ein Hinweis. Manche Spuren aus verschiedenen Kapiteln gehören zusammen. Finde sie.',
    items:[
     {src:'Kapitel 20, S. 185', q:'Blaine wollte bis zum Ende der Woche warten.', o:['Kapitel 8: Blaine will etwas „erst am Ende der Woche“ tun.','Kapitel 4: Blaine will seine teure Uhr nicht abgeben.','Kapitel 12: Blaine springt ins Meer.'], x:'Jetzt wissen wir, was Blaine am Ende der Woche tun wollte: mit Kassidy Schluss machen.'},
     {src:'Kapitel 20, S. 185', q:'Fergus glaubt, dass es noch ein anderes Mädchen gab.', o:['Kapitel 12: Izzy hat zu Hause Briefe von Blaine versteckt.','Kapitel 7: Izzy arbeitet in der Buchhandlung.','Kapitel 6: Izzy trägt das Kleid von Marla Nevercross.'], x:'Fergus kennt den Namen des Mädchens nicht. Was genau zwischen Izzy und Blaine war, wissen wir auch noch nicht.'}
    ]},
   {type:'traits', id:'f20', title:'Figurenmappe: Fergus', person:'fergus', izzy:'Sammle neue Belege über Fergus. Ordne jede Textstelle einem Bereich zu.',
    items:[
     {t:'Kennt Blaine seit der ersten Klasse', a:'bez', p:'S. 187'},
     {t:'Hätte sich mehr Zeit mit Blaine gewünscht', a:'innen', p:'S. 185'},
     {t:'Hat als Kind seiner Mutter Geld aus der Handtasche geklaut', a:'verhalten', p:'S. 187'}
    ]}
  ]},
 {id:'a21', title:'Akte 21', sub:'Kapitel 21', pages:'S. 190–193', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe','unbekannt'], by:'pilar',
  pilar:['Drei Wochen vor der Tat. Chloe folgt einem Verdacht.','Auch wer heimlich zuschaut, sieht nicht alles.'],
  merk:MERK_PERSPEKTIVE, merkRepeat:true,
  quiz:[
   {q:'Wann spielt Kapitel 21?', o:['Drei Wochen vor der Fahrt nach Ashwood Manor','Drei Monate vorher','Fünf Wochen vorher'], p:'S. 190', x:'Über dem Kapitel steht: „Izzys Wohnung – Vor drei Wochen“.'},
   {q:'Aus wessen Sicht wird erzählt?', o:['Aus der Sicht von Chloe','Aus der Sicht von Izzy','Aus der Sicht von Blaine'], p:'S. 190', x:'Ein Er/Sie-Erzähler zeigt uns, was Chloe denkt.'},
   {q:'Wohin soll Chloe Blaine bringen?', o:['Zu Izzys Wohnung','Zu Kassidy','Zum See'], p:'S. 190', x:'Blaines Auto ist kaputt. Deshalb soll Chloe ihn fahren.'},
   {q:'Welchen Grund nennt Blaine?', o:['Mathenachhilfe','Er will Caye besuchen.','Er holt ein Buch ab.'], p:'S. 190', x:'Blaine sagt, dass Izzys Mutter ihm Nachhilfe gibt.'},
   {q:'Warum glaubt Chloe ihm nicht?', o:['Keine Lehrkraft gibt Nachhilfe zu Hause.','Blaine ist sehr gut in Mathe.','Izzy hat es verraten.'], p:'S. 190', x:'Chloe weiß: Die Nachhilfe findet in der Schule statt.'},
   {q:'Was macht Chloe danach?', o:['Sie wartet heimlich im Auto.','Sie klingelt bei Izzy.','Sie fährt zu Kassidy.'], p:'S. 191–192', x:'Chloe parkt vor dem Haus und beobachtet den Eingang.'},
   {q:'Womit droht Izzy?', o:['Kassidy alles zu sagen','Die Polizei zu rufen','Blaines Vater anzurufen'], p:'S. 193', x:'Izzy schwört, dass sie es Kassidy sagt.'},
   {q:'Wer holt Blaine ab?', o:['Fergus','Ellison','Seine Mutter'], p:'S. 193', x:'Fergus kommt mit seinem grünen Audi.'}
  ],
  tasks:[
   {type:'time', id:'z21', title:'Zeitleiste', izzy:'Achte auf die Überschrift über dem Kapitel.',
    q:'Wann spielt Kapitel 21?', o:['Drei Wochen vor Kapitel 1','Drei Monate vor Kapitel 1','Drei Tage vor Kapitel 1'], p:'S. 190',
    kap:'Kapitel 21', label:'Chloe beobachtet einen Streit zwischen Izzy und Blaine.', when:'vor 3 Wochen', t:-21},
   {type:'steps', id:'s21', title:'Handlungsschritte ordnen', izzy:'Bring die Ereignisse in die richtige Reihenfolge. Tippe die Karten nacheinander an.',
    items:['Blaine möchte, dass Chloe ihn zu Izzys Wohnung bringt.','Blaine droht, die Affäre mit Chloe zu beenden.','Chloe fährt Blaine zu Izzys Apartmenthaus.','Chloe wartet heimlich im Auto und schläft kurz ein.','Izzy und Blaine kommen aus dem Haus und streiten.','Izzy schubst Blaine.','Fergus holt Blaine mit dem Auto ab.']},
   {type:'summary', id:'w21', title:'Inhaltsangabe schreiben', needs:'s21'},
   {type:'clues', id:'c21', title:'Indizien sichern', izzy:'Ordne jedes Indiz der richtigen Person zu.', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe'],
    items:[
     {t:'Spioniert Blaine heimlich aus dem Auto nach', a:'chloe', p:'S. 191–192'},
     {t:'Schubst Blaine im Streit so stark, dass er stolpert', a:'izzy', p:'S. 193'},
     {t:'Benutzt Mathenachhilfe als Ausrede', a:'blaine', p:'S. 190'}
    ]},
   {type:'link', id:'l21', title:'Spuren verbinden', izzy:'Eine Spur ist auch ein Hinweis. Manche Spuren aus verschiedenen Kapiteln gehören zusammen. Finde sie.',
    items:[
     {src:'Kapitel 21, S. 193', q:'Izzy droht Blaine: Sie will es Kassidy sagen.', o:['Kapitel 8: Izzy hat Angst, dass Blaine Kassidy ihr Geheimnis erzählt.','Kapitel 3: Izzy fährt mit Chloe und Marlowe im Auto.','Kapitel 6: Izzy tanzt mit Kassidy Charleston.'], x:'Zuerst droht Izzy. Drei Wochen später hat sie selbst Angst. Warum? Das wissen wir noch nicht.'},
     {src:'Kapitel 21, S. 191', q:'Chloe macht sich Sorgen wegen einer „medizinischen Sache“.', o:['Kapitel 12: Chloe sagt, dass Blaine sie angesteckt hat.','Kapitel 9: Chloe löscht eine Zeile.','Kapitel 17: Chloe hat sich von Nestor getrennt.'], x:'Chloe weiß schon vor der Reise, dass sie krank war. Auf der Insel wirft sie es Blaine vor.'}
    ]},
   {type:'rels', id:'r21', title:'Beziehungen klären', izzy:'Wie stehen die Personen zueinander? Deine Antwort kommt in die Figurenkonstellation.', items:[
     {a:'izzy', b:'chloe', q:'Was denkt Chloe über Izzy?', o:['Sie glaubt, dass Izzy etwas mit Blaine hat.','Sie hält Izzy für ihre beste Freundin.','Sie kennt Izzy nicht.'], c:'n', l:'Chloe misstraut Izzy', p:'S. 191–192'}]},
   {type:'traits', id:'f21', title:'Figurenmappe: Chloe', person:'chloe', izzy:'Sammle neue Belege über Chloe. Ordne jede Textstelle einem Bereich zu.',
    items:[
     {t:'Fährt einen schwarzen Mercedes', a:'leben', p:'S. 190'},
     {t:'Hat Angst, dass Blaine sie verlässt', a:'innen', p:'S. 191'},
     {t:'Versteckt sich im Auto und beobachtet Izzys Haus', a:'verhalten', p:'S. 192'}
    ]}
  ]},
 {id:'a22', title:'Akte 22', sub:'Kapitel 22', pages:'S. 194–199', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe','unbekannt'], by:'pilar',
  pilar:['Ellison Stephens kennt seine Rechte. Er gibt nur wenig preis.','Und er lenkt den Verdacht auf eine andere Person.'],
  merk:MERK_PERSPEKTIVE, merkRepeat:true,
  quiz:[
   {q:'Was fragt Ellison am Anfang?', o:['Ob er seinen Anwalt anrufen soll','Ob er nach Hause darf','Wer ihn verdächtigt'], p:'S. 194', x:'Pilar sagt ihm, dass ein Anwalt in den Medien schlecht aussieht.'},
   {q:'Wie arbeiten die Ermittler?', o:['Pilar ist freundlich, Cates fragt hart nach.','Cates ist freundlich, Pilar fragt hart nach.','Beide schreien.'], p:'S. 194', x:'Izzy versteht jetzt den Trick der beiden.'},
   {q:'Warum nimmt Ellison laut seiner Aussage keine Drogen?', o:['Beim Rudern wird getestet.','Seine Mutter kontrolliert ihn.','Er ist krank.'], p:'S. 195', x:'Ellison sagt, dass die Ruderer ständig getestet werden.'},
   {q:'Was sagt Ellison als Erster geradeheraus?', o:['Dass er Blaine nicht ermordet hat','Dass er Blaine gehasst hat','Dass er weggelaufen ist'], p:'S. 195', x:'Izzy denkt: Das hätten alle sofort sagen müssen.'},
   {q:'Wer hat Ellison laut seiner Aussage Nachhilfe gegeben?', o:['Fergus','Izzy','Marlowe'], p:'S. 196–197', x:'Ellison sagt, dass Fergus ihm in Physik geholfen hat.'},
   {q:'Was hat Chloe Ellison erzählt?', o:['Blaine hatte etwas mit Izzy.','Izzy hat gestohlen.','Izzy hat ein Messer.'], p:'S. 197', x:'Izzy hört das im Geheimgang und erschrickt.'},
   {q:'Was fiel Ellison an Izzy auf?', o:['Sie sah aus, als wollte sie lächeln.','Sie hatte Blut an den Händen.','Sie lief weg.'], p:'S. 198', x:'Ellison fand Izzys Gesicht seltsam, als sie die Leiche sah.'},
   {q:'Wer ist Izzy wichtiger als Kassidy?', o:['Caye','Marlowe','Blaine'], p:'S. 199', x:'Ellison weiß das nicht. Izzy denkt es nur.'}
  ],
  tasks:[
   {type:'time', id:'z22', title:'Zeitleiste', izzy:'Die Verhöre gehen weiter. Wer war gerade dran?',
    q:'Wann spielt Kapitel 22?', o:['Nach dem Verhör von Fergus','Vor dem Verhör von Marlowe','Nach dem Verhör von Chloe'], p:'S. 189 und 194',
    kap:'Kapitel 22', label:'Ellison wird verhört. Er macht Izzy verdächtig.', when:'Tag 3', t:3.6},
   {type:'steps', id:'s22', title:'Handlungsschritte ordnen', izzy:'Bring die Ereignisse in die richtige Reihenfolge. Tippe die Karten nacheinander an.',
    items:['Ellison fragt, ob er seinen Anwalt anrufen soll.','Ellison sagt, dass er keine Drogen nimmt.','Detective Cates spricht den Streit beim Abendessen an.','Ellison erzählt von seiner Nachhilfe.','Ellison sagt, dass Blaine etwas mit Izzy hatte.','Ellison erzählt, wie er Blaines Puls gefühlt hat.','Ellison beschreibt Izzys seltsamen Gesichtsausdruck.']},
   {type:'summary', id:'w22', title:'Inhaltsangabe schreiben', needs:'s22'},
   {type:'verhoer', id:'v22e', title:'Verhörraum: Ellison', person:'ellison', drei:true, izzy:'Ellison antwortet kurz. Achte darauf, was er sagt und was er nicht sagen will.',
    items:[
     {q:'Was hat Blaine Ihnen getan?', ans:'Das geht Sie nichts an.', weg:true, o:['Kapitel 10: Blaine hat ein schlimmes Gerücht über Ellison erfunden.','Kapitel 1: Ellison trainiert für Olympia.','Kapitel 8: Ellison spielt mit Kassidy Tennis.'], p:'S. 96–97', x:'Wegen des Gerüchts wurde Ellison von der Polizei verhört. Das erzählt er nicht.', c:'Will im Verhör nicht sagen, was Blaine ihm angetan hat', cp:'S. 196'},
     {q:'Haben Sie etwas in Blaines Zimmer berührt?', ans:'Ich glaube nicht. Es ging alles so schnell.', o:['Kapitel 13: Ellison steckt neben der Leiche schnell etwas ein.','Kapitel 13: Ellison wippt im Salon mit dem Bein.','Kapitel 15: Ellison fragt nach einem Durchsuchungsbefehl.'], p:'S. 124', x:'Izzy hat gesehen, dass Ellison etwas eingesteckt hat. Was es war, wissen wir noch nicht.', c:'Verschweigt im Verhör, dass er etwas eingesteckt hat', cp:'S. 198'},
     {q:'Sind Sie in Physik durchgefallen?', ans:'Nein. Ich hatte Nachhilfe und am Ende eine Zwei.', offen:true, p:'S. 95 und 196', x:'Fergus erzählt es in Kapitel 10 anders: Der neue Lehrer lässt Sportler nie durchfallen. Wer recht hat, wissen wir nicht.'}
    ]},
   {type:'mc', id:'m22', title:'Zwei Zeugen, zwei Aussagen', izzy:'Fergus und Ellison erzählen nicht dasselbe. Lies in Kapitel 13 nach, was wirklich passiert ist.', items:[
     {q:'Fergus sagt: Izzy war als Erste in Blaines Zimmer. Ellison sagt: Izzy kam nach allen anderen. Welche Aussage passt zu Kapitel 13?', o:['Ellisons Aussage','Fergus’ Aussage','Beide Aussagen'], p:'S. 123–124', x:'Izzy war als Erste oben. Sie blieb aber zuerst vor der Tür. Die anderen waren vor ihr im Zimmer.'},
     {q:'Was macht Izzy, während die anderen in Blaines Zimmer laufen?', o:['Sie hält Kassidy im Arm.','Sie ruft die Polizei.','Sie sucht das Messer.'], p:'S. 123', x:'Kassidy ist vor der Tür zusammengebrochen. Izzy kümmert sich um sie.'},
     {q:'Warum könnte Fergus sich irren?', o:['Izzy ist nach dem Schrei als Erste losgerannt.','Fergus ist unten geblieben.','Fergus hat den Schrei nicht gehört.'], p:'S. 123', x:'Fergus hat gesehen, wie schnell Izzy war. Zeugen können sich auch irren, ohne zu lügen.'}]}
  ]},
 {id:'a23', title:'Akte 23', sub:'Kapitel 23', pages:'S. 200–205', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe','unbekannt'], by:'pilar',
  pilar:['Eine Weihnachtsfeier, sechs Monate vor der Tat. Alles glitzert.','Aber schau genau hin: Wer macht sich Sorgen? Und wer verheimlicht etwas?'],
  merk:MERK_PERSPEKTIVE, merkRepeat:true,
  quiz:[
   {q:'Wann spielt Kapitel 23?', o:['Sechs Monate vor der Fahrt nach Ashwood Manor','Drei Monate vorher','Ein Jahr vorher'], p:'S. 200', x:'Über dem Kapitel steht: „Weihnachtsfeier bei den Logans – Vor sechs Monaten“.'},
   {q:'Aus wessen Sicht wird erzählt?', o:['Aus der Sicht von Kassidy','Aus der Sicht ihres Vaters','Aus der Sicht von Blaine'], p:'S. 200', x:'Ein Er/Sie-Erzähler zeigt uns, was Kassidy denkt und fühlt.'},
   {q:'Wie sieht Kassidys Vater aus?', o:['Blass, mit dunklen Augenringen','Braun gebrannt','Rot vor Wut'], p:'S. 201', x:'Er sieht aus, als hätte er seit Tagen nicht geschlafen.'},
   {q:'Was schenkt er Kassidy?', o:['Eine Yacht','Ein Auto','Ein Pferd'], p:'S. 202', x:'Kassidy wundert sich, weil es der Wirtschaft schlecht geht.'},
   {q:'Wen darf Kassidy auf die Reise einladen?', o:['Nur Izzy','Alle Freunde','Nur Blaine'], p:'S. 203', x:'Der Vater mag Kassidys andere Freunde nicht.'},
   {q:'Warum macht Blaines Nachricht Kassidy Angst?', o:['So haben frühere Affären angefangen.','Sie erwartet eine schlechte Note.','Ihr Vater droht ihm.'], p:'S. 204', x:'Kassidy kennt das schon: Erst kommen Nachrichten, dann kommt ein Geständnis.'},
   {q:'Was steht in der E-Mail?', o:['Blaine hat die Matheklausur nicht bestanden.','Blaine fliegt von der Schule.','Blaine bekommt ein Stipendium.'], p:'S. 204', x:'Im nächsten Halbjahr muss Blaine in die Nachhilfe bei Izzys Mutter.'},
   {q:'Was verheimlicht Blaine seinem Vater?', o:['Er hat sich nur für Theater beworben.','Er will nicht mehr mit Kassidy zusammen sein.','Er hat sein Auto verkauft.'], p:'S. 205', x:'Der Vater möchte, dass Blaine Wirtschaft studiert.'}
  ],
  tasks:[
   {type:'time', id:'z23', title:'Zeitleiste', izzy:'Achte auf die Überschrift über dem Kapitel.',
    q:'Wann spielt Kapitel 23?', o:['Sechs Monate vor Kapitel 1','Neun Monate vor Kapitel 1','Zwei Monate vor Kapitel 1'], p:'S. 200',
    kap:'Kapitel 23', label:'Weihnachtsfeier: Kassidy bekommt eine Yacht. Blaine muss zur Nachhilfe.', when:'vor 6 Monaten', t:-180},
   {type:'steps', id:'s23', title:'Handlungsschritte ordnen', izzy:'Bring die Ereignisse in die richtige Reihenfolge. Tippe die Karten nacheinander an.',
    items:['Kassidy bestellt einen Cocktail.','Kassidy macht sich Sorgen, weil ihr Vater so blass ist.','Der Vater schenkt Kassidy eine Yacht.','Der Vater erlaubt nur, dass Izzy mitfährt.','Kassidy schimpft mit Blaine, weil er sich albern benimmt.','Blaine liest, dass er die Matheklausur nicht bestanden hat.','Kassidy bietet an, mit zur Nachhilfe zu kommen.']},
   {type:'summary', id:'w23', title:'Inhaltsangabe schreiben', needs:'s23'},
   {type:'clues', id:'c23', title:'Indizien sichern', izzy:'Ordne jedes Indiz der richtigen Person zu.', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe'],
    items:[
     {t:'Wurde schon früher vom eigenen Freund betrogen', a:'kassidy', p:'S. 204'},
     {t:'Hat einen Vater, der blass ist und kaum schläft', a:'kassidy', p:'S. 201'},
     {t:'Traut sich nicht, dem eigenen Vater die Wahrheit über das Studium zu sagen', a:'blaine', p:'S. 205'}
    ]},
   {type:'link', id:'l23', title:'Spuren verbinden', izzy:'Eine Spur ist auch ein Hinweis. Manche Spuren aus verschiedenen Kapiteln gehören zusammen. Finde sie.',
    items:[
     {src:'Kapitel 23, S. 201', q:'Kassidys Vater ist blass und schläft schlecht.', o:['Kapitel 17: Die Firma von Kassidys Vater hat problematische Dokumente.','Kapitel 11: Izzys Mutter kommt nach Hause.','Kapitel 19: Ellisons Mutter ist oft im Fernsehen.'], x:'Bei der Arbeit von Kassidys Vater stimmt vielleicht schon länger etwas nicht.'},
     {src:'Kapitel 23, S. 204–205', q:'Blaine muss zur Nachhilfe bei Izzys Mutter.', o:['Kapitel 11: Blaine sieht Izzys Mutter jeden Donnerstag.','Kapitel 5: Blaine erzählt von Schwester Mary.','Kapitel 14: Blaine schaut bei der Regatta zu.'], x:'So beginnt die Nachhilfe. Später benutzt Blaine sie auch als Ausrede.'}
    ]},
   {type:'traits', id:'f23', title:'Figurenmappe: Kassidy', person:'kassidy', izzy:'Sammle neue Belege über Kassidy. Ordne jede Textstelle einem Bereich zu.',
    items:[
     {t:'Hat graue Augen wie ihr Vater', a:'aussen', p:'S. 202'},
     {t:'Hat keine Geschwister', a:'leben', p:'S. 202'},
     {t:'Macht sich Sorgen um ihren Vater', a:'innen', p:'S. 201'},
     {t:'Freut sich über die Yacht und schämt sich gleichzeitig', a:'innen', p:'S. 202–203'}
    ]}
  ]},
 {id:'a24', title:'Akte 24', sub:'Kapitel 24', pages:'S. 206–213', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe','unbekannt'], by:'pilar',
  pilar:['Chloe Li ist die Letzte. Danach haben wir alle sechs gehört.','Fast alle haben etwas verschwiegen. Jetzt bist du dran: Was glaubst du?'],
  merk:MERK_PERSPEKTIVE, merkRepeat:true,
  quiz:[
   {q:'Womit bringt Pilar Chloe zum Bleiben?', o:['Mit dem Hinweis auf die Medien','Mit Handschellen','Mit Geld'], p:'S. 206–207', x:'Pilar sagt: Es sieht schlecht aus, wenn man nicht mit der Polizei spricht.'},
   {q:'Was hat der Gärtner gehört?', o:['Lautes Geschrei','Einen Schuss','Ein Boot'], p:'S. 207', x:'Der Gärtner hat in den Stunden vor Blaines Tod Geschrei gehört.'},
   {q:'Was sagt Chloe zu ihrer Beziehung mit Blaine?', o:['Sie will nicht darüber reden.','Sie gibt alles zu.','Sie lacht darüber.'], p:'S. 208', x:'Für Detective Cates ist ihr Schweigen auch eine Antwort.'},
   {q:'Wen verdächtigt Chloe?', o:['Fergus','Ellison','Marlowe'], p:'S. 209', x:'Chloe findet, dass Fergus sich am wenigsten unter Kontrolle hat.'},
   {q:'Warum sollen alle auf der Insel bleiben?', o:['Pilar glaubt, dass sie dort eher die Wahrheit sagen.','Die Fähre ist kaputt.','Die Eltern wollen es.'], p:'S. 210', x:'Pilar meint: Auf der Insel werden die Verdächtigen jeden Tag unsicherer.'},
   {q:'Wo versteckt sich Izzy vor Detective Cates?', o:['Hinter einem Sofa','Im Schrank','Unter dem Tisch'], p:'S. 211', x:'Cates hat sein Notizbuch vergessen und kommt zurück in die Bibliothek.'},
   {q:'Wer spricht Izzy im Flur an?', o:['Marlowe','Pilar','Mr Jimenez'], p:'S. 211', x:'Marlowe wundert sich, dass Izzy noch bei der Bibliothek ist.'},
   {q:'Wovon erzählt Kassidy auf der Terrasse?', o:['Von ihrer geplanten Zukunft mit Blaine','Von einem Streit mit ihrem Vater','Von ihrem Verdacht gegen Izzy'], p:'S. 212–213', x:'Kassidy hatte schon ihr ganzes Leben mit Blaine geplant.'},
   {q:'Was fürchtet Izzy?', o:['Dass die Polizei ihr Messer findet','Dass Marlowe abreist','Dass Caye krank wird'], p:'S. 213', x:'Izzy hat Angst, dass Kassidy dann erfährt, was sie getan hat.'}
  ],
  tasks:[
   {type:'time', id:'z24', title:'Zeitleiste', izzy:'Das letzte Verhör. Wer war vorher dran?',
    q:'Wann spielt Kapitel 24?', o:['Nach dem Verhör von Ellison','Vor dem Verhör von Fergus','Eine Woche nach dem Mord'], p:'S. 206',
    kap:'Kapitel 24', label:'Chloe wird verhört. Izzy spricht mit Kassidy auf der Terrasse.', when:'Tag 3', t:3.7},
   {type:'steps', id:'s24', title:'Handlungsschritte ordnen', izzy:'Bring die Ereignisse in die richtige Reihenfolge. Tippe die Karten nacheinander an.',
    items:['Chloe will zuerst nicht mit der Polizei reden.','Chloe erzählt, wie Kassidy im Meer in Gefahr war.','Chloe will nicht über ihre Beziehung mit Blaine sprechen.','Chloe sagt, dass sie Fergus verdächtigt.','Pilar erklärt, warum alle auf der Insel bleiben sollen.','Izzy versteckt sich in der Bibliothek hinter einem Sofa.','Kassidy erzählt Izzy von ihren Plänen mit Blaine.']},
   {type:'summary', id:'w24', title:'Inhaltsangabe schreiben', needs:'s24'},
   {type:'verhoer', id:'v24c', title:'Verhörraum: Chloe', person:'chloe', drei:true, izzy:'Chloe ist sehr traurig. Trotzdem müssen wir ihre Antworten prüfen.',
    items:[
     {q:'Haben Sie Blaine vor der Cocktailstunde noch gesehen?', ans:'Nein. Seit dem Strand nicht mehr.', o:['Kapitel 12: Izzy belauscht einen Streit zwischen Chloe und Blaine in der Bibliothek.','Kapitel 6: Chloe benutzt dasselbe Parfüm wie Kassidy.','Kapitel 8: Chloe steht beim Tennis allein da.'], p:'S. 113–114', x:'Nach dem Strand hat Blaine die Affäre mit Chloe beendet. Chloe lügt.', c:'Lügt im Verhör: Sie hat Blaine nach dem Strand noch gesehen', cp:'S. 208'},
     {q:'Hatten Sie eine Beziehung mit Blaine?', ans:'Darüber will ich nicht reden.', weg:true, o:['Kapitel 9: Chloe und Blaine schreiben sich heimlich Nachrichten.','Kapitel 1: Chloe hat die Abschlussrede gehalten.','Kapitel 3: Chloe schaut mit Ellison durch ein Fernglas.'], p:'S. 84–86', x:'Chloe und Blaine hatten eine heimliche Affäre. Das will sie nicht sagen.', c:'Will im Verhör nicht über ihre Beziehung mit Blaine reden', cp:'S. 208'},
     {q:'Wer könnte es gewesen sein?', ans:'Vielleicht Fergus. Beim Tennis ist er total ausgeflippt.', ok:true, p:'S. 79', x:'Der Wutausbruch beim Tennis stimmt. Er beweist aber nicht, dass Fergus der Täter ist.'}
    ]},
   {type:'clues', id:'c24', title:'Indizien sichern', izzy:'Ordne jedes Indiz der richtigen Person zu.', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe'],
    items:[
     {t:'Hat Angst, dass die Polizei ein bestimmtes Messer findet', a:'izzy', p:'S. 213'},
     {t:'Hatte schon das ganze Leben mit Blaine geplant', a:'kassidy', p:'S. 212–213'},
     {t:'Hat laut Chloe die eigene Wut am wenigsten unter Kontrolle', a:'fergus', p:'S. 209'}
    ]},
   {type:'clues', id:'q24', title:'Wer hat das gesagt?', store:'none', izzy:'Alle sechs waren im Verhör. Lies die Aussagen. Wer hat das gesagt?', persons:['izzy','kassidy','chloe','fergus','ellison','marlowe'],
    items:[
     {t:'„Alle lieben Blaine.“', a:'kassidy', p:'S. 155'},
     {t:'„Ich habe gelesen und lange gebadet.“', a:'izzy', p:'S. 161'},
     {t:'„Blaine war der bekannteste Dealer der Schule.“', a:'marlowe', p:'S. 174'},
     {t:'„Ich war im Pinienwäldchen spazieren.“', a:'fergus', p:'S. 185'},
     {t:'„Beim Rudern werden wir ständig getestet.“', a:'ellison', p:'S. 195'},
     {t:'„Kassidy ist zu weit ins Meer hinausgeschwommen.“', a:'chloe', p:'S. 207'},
     {t:'„Ellison war zehn Minuten allein bei Blaine.“', a:'marlowe', p:'S. 173'},
     {t:'„Izzy sah aus, als wollte sie lächeln.“', a:'ellison', p:'S. 198'}
    ]},
   {type:'verdacht', id:'v24', title:'Verdacht prüfen', needs:'q24', izzy:'Alle Verhöre sind vorbei. Schau dir noch einmal alles an. Bleibst du bei deinem Verdacht? Oder änderst du ihn? Es gibt noch kein Richtig oder Falsch.', persons:['izzy','kassidy','chloe','fergus','ellison','marlowe'],
    head:'Schreibe auf, was du jetzt denkst',
    aufg:['<b>Wen verdächtigst du jetzt?</b> Nenne die Person und ihr Motiv.','<b>Hast du deine Meinung geändert?</b> Erkläre, warum oder warum nicht.','<b>Welche Aussage aus den Verhören war dafür wichtig?</b> Nenne sie mit Seitenzahl.'],
    hak:['Eine Person und ihr Motiv genannt','Erklärt, ob und warum ich meine Meinung geändert habe','Eine Aussage aus den Verhören mit Seitenzahl genannt']}
  ]},
 {id:'a25', title:'Akte 25', sub:'Kapitel 25', pages:'S. 214–219', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe','unbekannt'], by:'pilar',
  pilar:['Noch ein Blick zurück. Izzy und Marlowe treffen sich in der Buchhandlung.','Achte auf Marlowe: Was passiert, wenn Izzy über Blaine spricht?'],
  merk:MERK_PERSPEKTIVE, merkRepeat:true,
  quiz:[
   {q:'Wann spielt Kapitel 25?', o:['Sechs Monate vor der Fahrt nach Ashwood Manor','Neun Monate vorher','Zwei Monate vorher'], p:'S. 214', x:'Über dem Kapitel steht: „Pegasus-Buchhandlung – Vor sechs Monaten“.'},
   {q:'Aus wessen Sicht wird erzählt?', o:['Aus der Sicht von Izzy','Aus der Sicht von Marlowe','Aus der Sicht von Avery'], p:'S. 214', x:'Ein Er/Sie-Erzähler zeigt uns, was Izzy denkt und fühlt.'},
   {q:'Was hat Izzy zuerst auf Marlowes Becher gemalt?', o:['Ein Herz','Einen Stern','Ihren Namen'], p:'S. 214', x:'Danach hat sie schnell einen Apfel daraus gemacht. Avery hat das Herz aber gesehen.'},
   {q:'Wie verhält sich Marlowe sonst jeden Sonntag?', o:['Er beachtet Izzy nicht.','Er bringt ihr Blumen.','Er hilft ihr beim Putzen.'], p:'S. 215', x:'Marlowe kommt jede Woche, redet aber nicht mit Izzy.'},
   {q:'Was bestellt Marlowe?', o:['Einen süßen Karamell-Latte','Einen schwarzen Kaffee','Einen Tee'], p:'S. 216', x:'Izzy trinkt fast genau denselben Kaffee am liebsten.'},
   {q:'Wie reagiert Marlowe am Ende, als es um Blaines Partys geht?', o:['Er wird wütend.','Er freut sich.','Er lacht Izzy aus.'], p:'S. 218', x:'Marlowe sagt, dass er gute Gründe hat, nicht zu Blaines Partys zu gehen. Er nennt sie nicht.'},
   {q:'Was nimmt sich Izzy am Ende vor?', o:['Marlowe zu vergessen','Marlowe einzuladen','Zu kündigen'], p:'S. 219', x:'Izzy will so viel zu tun haben, dass sie nicht mehr an Marlowe denkt.'}
  ],
  tasks:[
   {type:'time', id:'z25', title:'Zeitleiste', izzy:'Achte auf die Überschrift über dem Kapitel.',
    q:'Wann spielt Kapitel 25?', o:['Sechs Monate vor Kapitel 1','Drei Wochen vor Kapitel 1','Ein Jahr vor Kapitel 1'], p:'S. 214',
    kap:'Kapitel 25', label:'Izzy und Marlowe reden in der Buchhandlung über Blaines Partys.', when:'vor 6 Monaten', t:-181},
   {type:'steps', id:'s25', title:'Handlungsschritte ordnen', izzy:'Bring die Ereignisse in die richtige Reihenfolge. Tippe die Karten nacheinander an.',
    items:['Izzy putzt die Theke und schaut heimlich zu Marlowe.','Avery sagt, dass Izzy mit Marlowe reden soll.','Marlowe steht plötzlich direkt vor Izzy.','Marlowe bestellt einen Karamell-Latte.','Izzy fragt, ob Marlowe zu Blaines Weihnachtsparty kommt.','Marlowe wird wütend, weil es um Blaine geht.','Izzy nimmt sich vor, Marlowe zu vergessen.']},
   {type:'summary', id:'w25', title:'Inhaltsangabe schreiben', needs:'s25'},
   {type:'clues', id:'c25', title:'Indizien sichern', izzy:'Ordne jedes Indiz der richtigen Person zu.', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe'],
    items:[
     {t:'Hat „gute Gründe“, nicht auf Blaines Partys zu gehen', a:'marlowe', p:'S. 218'},
     {t:'Geht immer auf Blaines Weihnachtsparty', a:'izzy', p:'S. 217'}
    ]},
   {type:'link', id:'l25', title:'Spuren verbinden', izzy:'Eine Spur ist auch ein Hinweis. Manche Spuren aus verschiedenen Kapiteln gehören zusammen. Finde sie.',
    items:[
     {src:'Kapitel 25, S. 218', q:'Marlowe hat „gute Gründe“, nicht auf Blaines Partys zu gehen.', o:['Kapitel 14: Marlowes Bruder ist auf einer Party gestorben.','Kapitel 8: Marlowe gewinnt beim Tennis.','Kapitel 6: Marlowe steht vor den Gemälden.'], x:'Marlowes Bruder ist auf einer Party gestorben. Das könnte einer seiner Gründe sein.'},
     {src:'Kapitel 25, S. 215', q:'Marlowe kommt jeden Sonntag, aber er beachtet Izzy nicht.', o:['Kapitel 7: Marlowe hat eine Regel. Er datet kein Mädchen von seiner Schule.','Kapitel 3: Marlowe kennt das Haus schon von innen.','Kapitel 18: Marlowe spricht mit der Polizei.'], x:'Izzy kennt Marlowes Regel nicht. Wir kennen sie aus Kapitel 7.'}
    ]},
   {type:'traits', id:'f25', title:'Figurenmappe: Izzy', person:'izzy', izzy:'Sammle neue Belege über Izzy. Ordne jede Textstelle einem Bereich zu.',
    items:[
     {t:'Trägt bei der Arbeit ein blaues T-Shirt und eine weite Khakihose', a:'aussen', p:'S. 215'},
     {t:'Ist so verliebt, dass sie manchmal das Alphabet vergisst', a:'innen', p:'S. 215'},
     {t:'Malt ein Herz auf einen Becher und macht schnell einen Apfel daraus', a:'verhalten', p:'S. 214'}
    ]}
  ]},
 {id:'a26', title:'Akte 26', sub:'Kapitel 26', pages:'S. 220–228', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe','unbekannt'], by:'pilar',
  pilar:['Die Verhöre sind vorbei, aber die Nacht ist noch lang.','Zwei Verdächtige reden miteinander. Eine davon schreibt danach etwas auf.'],
  merk:MERK_PERSPEKTIVE, merkRepeat:true,
  quiz:[
   {q:'Was passiert beim Abendessen, als Kassidy gegen ihr Glas klopft?', o:['Das Glas zerbricht.','Das Licht geht aus.','Alle stehen auf.'], p:'S. 220', x:'Die Scherben fallen in ihre Suppe.'},
   {q:'Wie reagiert die Gruppe?', o:['Alle müssen lachen.','Alle streiten.','Alle gehen weg.'], p:'S. 221', x:'Nach dem schlimmen Tag können sie nicht mehr aufhören zu lachen.'},
   {q:'Was findet Izzy nachts neben Kassidy?', o:['Ein Tütchen mit Pillen','Das goldene Messer','Einen Brief'], p:'S. 222', x:'Izzy kennt keine der Pillen. Sie steckt das Tütchen in ihren Rucksack.'},
   {q:'Wen trifft Izzy in der Bibliothek?', o:['Chloe','Marlowe','Pilar'], p:'S. 222–223', x:'Chloe kann auch nicht schlafen.'},
   {q:'Warum wird Kassidys Vater von der Polizei verhört?', o:['In seiner Firma wurde etwas Verdächtiges entdeckt.','Er hat Chloe bedroht.','Er hat Blaine geschlagen.'], p:'S. 224', x:'Chloes Mutter hat es entdeckt. Kassidys Familie könnte alles verlieren.'},
   {q:'Was hatte Blaine Chloe versprochen?', o:['Sich von Kassidy zu trennen','Ihr eine Yacht zu kaufen','Mit ihr nach Europa zu ziehen'], p:'S. 225', x:'Nach ein paar Wochen hat Blaine ihr aber immer weniger geschrieben.'},
   {q:'Wonach fragt Izzy Chloe?', o:['Nach der roten Ampulle','Nach dem Zimmerschlüssel','Nach Blaines Uhr'], p:'S. 225', x:'Chloe sagt „Parfüm“. Ihre Hand zuckt dabei. Izzy glaubt ihr nicht.'},
   {q:'Wie erklärt Izzy, dass Blaine bei ihr zu Hause war?', o:['Sie haben an einem Geschenk für Kassidy gearbeitet.','Er hatte Nachhilfe.','Er wollte Caye sehen.'], p:'S. 226', x:'Chloe glaubt das nicht.'},
   {q:'Was schreibt Izzy für Detective Cates?', o:['Eine Liste','Ein Geständnis','Eine Einladung'], p:'S. 227–228', x:'Izzy will den Ermittlern sagen, welche Fragen sie den anderen stellen sollen.'},
   {q:'Warum verstellt Izzy ihre Handschrift?', o:['Niemand soll wissen, dass sie es war.','Ihre Hand tut weh.','Sie macht einen Witz.'], p:'S. 227', x:'Izzy hilft der Polizei heimlich. Sie denkt dabei vor allem an sich selbst.'}
  ],
  tasks:[
   {type:'time', id:'z26', title:'Zeitleiste', izzy:'Was ist an diesem Tag schon alles passiert?',
    q:'Wann spielt Kapitel 26?', o:['Am Abend und in der Nacht nach den Verhören','Am Morgen vor den Verhören','Am ersten Abend auf der Insel'], p:'S. 220 und 222',
    kap:'Kapitel 26', label:'Izzy redet nachts mit Chloe und schreibt eine heimliche Liste.', when:'Tag 3', t:3.8},
   {type:'steps', id:'s26', title:'Handlungsschritte ordnen', izzy:'Bring die Ereignisse in die richtige Reihenfolge. Tippe die Karten nacheinander an.',
    items:['Beim Abendessen zerbricht Kassidys Glas, und alle lachen.','Izzy findet nachts ein Tütchen mit Pillen neben Kassidy.','Izzy trifft Chloe in der Bibliothek.','Chloe erzählt von der Firma von Kassidys Vater.','Izzy fragt Chloe nach der roten Ampulle.','Chloe sagt, dass Izzy etwas mit Blaine hatte.','Izzy schreibt eine Liste für Detective Cates.']},
   {type:'summary', id:'w26', title:'Inhaltsangabe schreiben', needs:'s26'},
   {type:'clues', id:'c26', title:'Indizien sichern', izzy:'Ordne jedes Indiz der richtigen Person zu.', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe'],
    items:[
     {t:'Schreibt heimlich eine Liste und will den Verdacht auf andere lenken', a:'izzy', p:'S. 227'},
     {t:'Sagt nicht die Wahrheit über die rote Ampulle', a:'chloe', p:'S. 225'},
     {t:'Hat ein Tütchen mit unbekannten Pillen neben sich liegen', a:'kassidy', p:'S. 222'},
     {t:'Ihre Familie könnte alles verlieren, weil die Polizei den Vater verhört', a:'kassidy', p:'S. 224'}
    ]},
   {type:'link', id:'l26', title:'Spuren verbinden', izzy:'Eine Spur ist auch ein Hinweis. Manche Spuren aus verschiedenen Kapiteln gehören zusammen. Finde sie.',
    items:[
     {src:'Kapitel 26, S. 225', q:'Chloes Hand zuckt, als Izzy nach der Ampulle fragt.', o:['Kapitel 3: Chloe reißt Izzy die rote Ampulle aus der Hand.','Kapitel 12: Chloe weint auf der Treppe.','Kapitel 21: Chloe wartet im Auto.'], x:'Chloe verheimlicht seit dem ersten Tag, was in der Ampulle ist. Wir wissen es noch nicht.'},
     {src:'Kapitel 26, S. 224', q:'Kassidys Vater wird von der Polizei verhört.', o:['Kapitel 23: Kassidys Vater ist blass und sieht erschöpft aus.','Kapitel 4: Kassidy erzählt die Geschichte von Cara Ashwood.','Kapitel 12: Kassidy gerät im Meer in Gefahr.'], x:'Jetzt verstehen wir, warum der Vater schon an Weihnachten so schlecht aussah.'}
    ]},
   {type:'bericht', id:'eb26', title:"Ermittlungsbericht: Die ersten Verhöre", kap:"Die Kapitel 16, 18, 20, 22, 24 und 26", um:"den ersten Verhören", punkte:[[16, ["Kassidy erzählt der Polizei, wie sie Blaine gefunden hat.", "Izzy lügt, wann sie Blaine zuletzt gesehen hat."]], [18, ["Izzy belauscht die Ermittler aus dem Geheimgang.", "Marlowe nennt Blaine einen Drogendealer."]], [20, ["Fergus sagt, dass Blaine mit Kassidy Schluss machen wollte."]], [22, ["Ellison sagt, dass Blaine etwas mit Izzy hatte."]], [24, ["Chloe sagt, dass sie Fergus verdächtigt."]], [26, ["Izzy findet nachts ein Tütchen mit Pillen neben Kassidy.", "Izzy schreibt heimlich eine Liste. Die Polizei soll die anderen verdächtigen."]]],
    foerder:{text:"Die Kapitel 16, 18, 20, 22, 24 und 26 des Romans „Suddenly a Murder“ von Lauren Muñoz handeln von den ersten {0}. Zuerst erzählt Kassidy, wie sie {1} gefunden hat. Izzy sagt der Polizei nicht die {2}. Danach versteckt sie sich im {3} und hört zu. Marlowe sagt, dass Blaine ein {4} war. Fergus sagt, dass Blaine mit Kassidy {5} machen wollte. Ellison sagt, dass Blaine etwas mit {6} hatte. Am Ende schreibt Izzy heimlich eine {7} für die Polizei.", gaps:["Verhören", "Blaine", "Wahrheit", "Geheimgang", "Drogendealer", "Schluss", "Izzy", "Liste"], wrong:["Ferien", "Fergus", "Adresse", "Auto", "Rennfahrer", "Urlaub", "Pilar", "Rede"]}}
  ]},
 {id:'a27', title:'Akte 27', sub:'Kapitel 27', pages:'S. 229–233', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe','unbekannt'], by:'pilar',
  pilar:['Zwei Wochen vor der Tat. Eine Party in Blaines Haus am See.','Merke dir gut, was an der Haustür passiert. Du wirst es noch brauchen.'],
  merk:MERK_PERSPEKTIVE, merkRepeat:true,
  quiz:[
   {q:'Wann spielt Kapitel 27?', o:['Zwei Wochen vor der Fahrt nach Ashwood Manor','Zwei Monate vorher','Sechs Monate vorher'], p:'S. 229', x:'Über dem Kapitel steht: „Blaines Haus am See – Vor zwei Wochen“.'},
   {q:'Warum ist die Party besonders?', o:['Sie ist die letzte Party der Schulzeit.','Blaine hat Geburtstag.','Ellison zieht weg.'], p:'S. 229–230', x:'Kassidy nennt sie traurig die „Lebewohl-Party“.'},
   {q:'Wer fährt Izzy und Kassidy zur Party?', o:['Der Chauffeur','Fergus','Izzys Mutter'], p:'S. 229 und 231', x:'Der Chauffeur von Kassidys Familie heißt Miguel.'},
   {q:'Wie sieht Blaines Haus aus?', o:['Modern, fast ganz aus Glas','Wie ein altes Schloss','Wie eine Holzhütte'], p:'S. 230', x:'Von draußen kann man alle Gäste sehen.'},
   {q:'Was verlangt Blaine von Gästen, die trinken wollen?', o:['Den Autoschlüssel','Das Handy','Geld'], p:'S. 231', x:'Wer trinkt, soll nicht mehr Auto fahren.'},
   {q:'Was macht Izzy, als Blaine sie umarmen will?', o:['Sie weicht ihm aus.','Sie umarmt ihn.','Sie schreit.'], p:'S. 231', x:'Kassidy sieht das und runzelt die Stirn.'},
   {q:'Wen trifft Izzy auf der Terrasse?', o:['Ellison','Marlowe','Chloe'], p:'S. 232', x:'Izzy und Ellison waren früher kurz zusammen.'},
   {q:'Warum will Izzy an diesem Abend mit der Zipline fahren?', o:['Sie will weit weg von Blaine sein.','Sie will Marlowe beeindrucken.','Sie hat eine Wette verloren.'], p:'S. 233', x:'Izzy ist wütend auf Blaine. Die Zipline führt bis zur Mitte des Sees.'}
  ],
  tasks:[
   {type:'time', id:'z27', title:'Zeitleiste', izzy:'Achte auf die Überschrift über dem Kapitel.',
    q:'Wann spielt Kapitel 27?', o:['Zwei Wochen vor Kapitel 1','Fünf Wochen vor Kapitel 1','Drei Tage vor Kapitel 1'], p:'S. 229',
    kap:'Kapitel 27', label:'Party am See: Izzy weicht Blaine aus.', when:'vor 2 Wochen', t:-14},
   {type:'steps', id:'s27', title:'Handlungsschritte ordnen', izzy:'Bring die Ereignisse in die richtige Reihenfolge. Tippe die Karten nacheinander an.',
    items:['Izzy und Kassidy fahren zusammen zum See.','Blaine öffnet den beiden die Tür.','Blaine hält zwei jüngere Schüler auf und fragt nach den Schlüsseln.','Izzy weicht Blaines Umarmung aus.','Izzy trifft Ellison auf der Terrasse.','Viele Gäste laufen zur Zipline.','Izzy beschließt, auch mit der Zipline zu fahren.']},
   {type:'summary', id:'w27', title:'Inhaltsangabe schreiben', needs:'s27'},
   {type:'clues', id:'c27', title:'Indizien sichern', izzy:'Ordne jedes Indiz der richtigen Person zu.', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe'],
    items:[
     {t:'Weicht einer Umarmung aus und ist wütend auf den Gastgeber', a:'izzy', p:'S. 231 und 233'},
     {t:'Ist schon jetzt traurig, dass die Schulzeit vorbei ist', a:'kassidy', p:'S. 230'},
     {t:'Will den Sommer bei seinem Vater verbringen', a:'blaine', p:'S. 229–230'}
    ]},
   {type:'link', id:'l27', title:'Spuren verbinden', izzy:'Eine Spur ist auch ein Hinweis. Manche Spuren aus verschiedenen Kapiteln gehören zusammen. Finde sie.',
    items:[
     {src:'Kapitel 27, S. 231', q:'Izzy will nicht, dass Blaine sie umarmt.', o:['Kapitel 21: Izzy und Blaine streiten vor Izzys Haus.','Kapitel 11: Blaine füttert Caye.','Kapitel 2: Izzy schaut mit Kassidy einen Film.'], x:'Der Streit war nur eine Woche vor der Party. Izzy ist immer noch wütend.'},
     {src:'Kapitel 27, S. 230', q:'Die Party ist in Blaines Haus am See.', o:['Kapitel 5: Blaines Mutter kaufte nach der Scheidung ein Haus am See.','Kapitel 9: Blaine schreibt Chloe Nachrichten.','Kapitel 3: Blaine reißt an Izzys Rucksack.'], x:'In diesem Haus wurde Blaine zum Partykönig.'}
    ]}
  ]},
 {id:'a28', title:'Akte 28', sub:'Kapitel 28', pages:'S. 234–239', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe','unbekannt'], by:'pilar',
  pilar:['Zwei Verdächtige sitzen im Rosengarten. Beide wissen etwas über den anderen.','Glaubst du ihnen?'],
  merk:MERK_PERSPEKTIVE, merkRepeat:true,
  quiz:[
   {q:'Wo trifft Izzy Marlowe?', o:['Auf einer Bank am Springbrunnen','Am Strand','In der Bibliothek'], p:'S. 234', x:'Marlowe sitzt allein zwischen den Rosenbüschen.'},
   {q:'Hält Marlowe Izzy für die Täterin?', o:['Er weiß nicht, was er glauben soll.','Er ist sich ganz sicher.','Er glaubt fest an ihre Unschuld.'], p:'S. 235', x:'Marlowe hat gesehen, wie Izzy aus Blaines Zimmer kam.'},
   {q:'Was sagt Marlowe über sich selbst?', o:['Er hat auch ein Motiv.','Er hat kein Motiv.','Er hat Blaine gemocht.'], p:'S. 235', x:'Er sagt aber nicht, was sein Motiv ist.'},
   {q:'Warum fragt Izzy nicht nach seinem Motiv?', o:['Sonst müsste sie entscheiden, ob sie es der Polizei sagt.','Sie kennt sein Motiv schon.','Pilar hört ihnen zu.'], p:'S. 236', x:'Diese Entscheidung will Izzy nicht treffen.'},
   {q:'Was gesteht Marlowe?', o:['Er hat in der Buchhandlung gehofft, dass Izzy zu ihm kommt.','Er hat ihr Messer genommen.','Er wollte nie mit ihr reden.'], p:'S. 236', x:'Marlowe konnte deshalb kaum lesen.'},
   {q:'Warum hat Marlowe Izzy in der Schule nicht angesprochen?', o:['Sie war fast nie allein.','Er hat sie nicht erkannt.','Ellison hat es verboten.'], p:'S. 237', x:'Außerdem dachte er, dass Izzy nicht mit ihm reden möchte.'},
   {q:'Was hat Marlowe herausgefunden?', o:['Izzy hat im Geheimgang gelauscht.','Izzy hat die Liste geschrieben.','Izzy will von der Insel fliehen.'], p:'S. 238', x:'Marlowe kennt den Gang von einer Führung. Er will Izzy nicht verraten.'}
  ],
  tasks:[
   {type:'time', id:'z28', title:'Zeitleiste', izzy:'Izzy hat in der Nacht kaum geschlafen. Was war davor?',
    q:'Wann spielt Kapitel 28?', o:['Am Morgen nach dem Gespräch mit Chloe','Am Abend, an dem Blaine starb','Zwei Wochen vor der Fahrt'], p:'S. 234',
    kap:'Kapitel 28', label:'Izzy und Marlowe reden im Rosengarten.', when:'Tag 4', t:4.1},
   {type:'steps', id:'s28', title:'Handlungsschritte ordnen', izzy:'Bring die Ereignisse in die richtige Reihenfolge. Tippe die Karten nacheinander an.',
    items:['Izzy geht allein im Garten spazieren.','Izzy trifft Marlowe am Springbrunnen.','Izzy fragt, ob Marlowe sie für die Täterin hält.','Marlowe sagt, dass er auch ein Motiv hat.','Izzy und Marlowe geben zu, dass sie oft aneinander gedacht haben.','Die beiden reden über Pilar und Detective Cates.','Marlowe sagt, dass er vom Geheimgang weiß.']},
   {type:'summary', id:'w28', title:'Inhaltsangabe schreiben', needs:'s28'},
   {type:'clues', id:'c28', title:'Indizien sichern', izzy:'Ordne jedes Indiz der richtigen Person zu.', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe'],
    items:[
     {t:'Sagt selbst: „Natürlich habe ich ein Motiv.“', a:'marlowe', p:'S. 235'},
     {t:'Hat Angst wegen der eigenen Fingerabdrücke auf dem Messer', a:'izzy', p:'S. 234'}
    ]},
   {type:'link', id:'l28', title:'Spuren verbinden', izzy:'Eine Spur ist auch ein Hinweis. Manche Spuren aus verschiedenen Kapiteln gehören zusammen. Finde sie.',
    items:[
     {src:'Kapitel 28, S. 235', q:'Marlowe sagt, dass er ein Motiv hat.', o:['Kapitel 7: Marlowe träumt davon, Blaine ins Gesicht zu schlagen.','Kapitel 3: Marlowe liest „Anna Karenina“.','Kapitel 10: Marlowe sitzt in der Bibliothek.'], x:'Marlowe hasst Blaine schon lange. Den genauen Grund nennt er Izzy nicht.'},
     {src:'Kapitel 28, S. 238', q:'Marlowe weiß, dass Izzy im Geheimgang war.', o:['Kapitel 24: Marlowe trifft Izzy im Flur bei der Bibliothek.','Kapitel 8: Marlowe sitzt am Brunnen.','Kapitel 13: Marlowe ruft die Polizei.'], x:'Izzy kam direkt nach den Ermittlern aus der Bibliothek. Da war Marlowe alles klar.'}
    ]},
   {type:'rels', id:'r28', title:'Beziehungen im Wandel', izzy:'Diese Beziehung hat sich verändert. Deine Antwort kommt in die Figurenkonstellation.', items:[
     {a:'izzy', b:'marlowe', q:'Wie stehen Izzy und Marlowe jetzt zueinander?', o:['Beide haben Gefühle füreinander.','Sie sind zerstritten.','Marlowe interessiert sich nicht für Izzy.'], c:'g', l:'mögen sich beide', p:'S. 236–237'}]},
   {type:'traits', id:'f28', title:'Figurenmappe: Marlowe', person:'marlowe', izzy:'Sammle neue Belege über Marlowe. Ordne jede Textstelle einem Bereich zu.',
    items:[
     {t:'Hat bernsteinfarbene Punkte in den Augen', a:'aussen', p:'S. 235'},
     {t:'Hat immer gehofft, dass Izzy vorbeikommt', a:'innen', p:'S. 236'},
     {t:'Verspricht Izzy, den Geheimgang nicht zu verraten', a:'verhalten', p:'S. 239'}
    ]}
  ]},
 {id:'a29', title:'Akte 29', sub:'Kapitel 29', pages:'S. 240–242', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe','unbekannt'], by:'pilar',
  pilar:['Wieder die Party am See. Aber jetzt sehen wir sie mit anderen Augen.','Vergleiche genau: Was wusstest du schon? Was ist neu?'],
  merk:MERK_PERSPEKTIVE, merkRepeat:true,
  quiz:[
   {q:'Aus wessen Sicht wird erzählt?', o:['Aus der Sicht von Kassidy','Aus der Sicht von Izzy','Aus der Sicht von Chloe'], p:'S. 240', x:'Ein Er/Sie-Erzähler zeigt uns, was Kassidy denkt und fühlt.'},
   {q:'Worüber wundert sich Kassidy?', o:['Izzy ist Blaines Umarmung ausgewichen.','Izzy ist nicht gekommen.','Izzy tanzt mit Fergus.'], p:'S. 240', x:'Kassidy fragt Blaine. Er sagt: „Keine Ahnung.“'},
   {q:'Wie hat sich Izzy in letzter Zeit verändert?', o:['Sie redet kaum noch.','Sie lacht ständig.','Sie lernt nur noch.'], p:'S. 240', x:'Izzy kommt auch oft nicht mehr zu Partys.'},
   {q:'Wen sieht Kassidy am Buffet?', o:['Chloe','Marlowe','Ihren Vater'], p:'S. 241', x:'Kassidy ist wütend, dass Chloe da ist.'},
   {q:'Was fühlt Kassidy kurz für Blaine?', o:['Abscheu','Mitleid','Angst'], p:'S. 241', x:'Der Moment geht schnell vorbei. Dann ist sie wieder verliebt.'},
   {q:'Welche Frage stellt sich Kassidy am Ende?', o:['Was hat er diesmal getan?','Wo ist Izzy?','Wann fahren wir nach Hause?'], p:'S. 242', x:'Kassidy weiß, dass Blaine manchmal lügt.'}
  ],
  tasks:[
   {type:'time', id:'z29', title:'Zeitleiste', izzy:'Vergleiche die Überschrift mit Kapitel 27.',
    q:'Wann spielt Kapitel 29?', o:['Am selben Abend wie Kapitel 27','Am Tag nach Kapitel 27','Eine Woche vor Kapitel 27'], p:'S. 229 und 240',
    kap:'Kapitel 29', label:'Dieselbe Party: Kassidy fragt sich, was Blaine getan hat.', when:'vor 2 Wochen', t:-13.9},
   {type:'steps', id:'s29', title:'Handlungsschritte ordnen', izzy:'Bring die Ereignisse in die richtige Reihenfolge. Tippe die Karten nacheinander an.',
    items:['Kassidy fragt Blaine, warum Izzy ihm ausgewichen ist.','Blaine sagt, dass Kassidy sich keine Sorgen um Izzy machen soll.','Kassidy und Blaine gehen in die Küche.','Kassidy entdeckt Chloe am Buffet.','Chloe geht schnell nach draußen.','Kassidy macht Blaine ein Getränk.','Kassidy fragt sich, was Blaine diesmal getan hat.']},
   {type:'summary', id:'w29', title:'Inhaltsangabe schreiben', needs:'s29'},
   {type:'mc', id:'m29', title:'Eine Szene, zwei Perspektiven', izzy:'Kapitel 27 zeigt Izzys Sicht. Kapitel 29 zeigt Kassidys Sicht. Lies beide Stellen und vergleiche.', items:[
     {q:'Welcher Moment kommt in beiden Kapiteln vor?', o:['Izzy weicht Blaines Umarmung aus.','Izzy geht zur Zipline.','Chloe steht am Buffet.'], p:'S. 231 und 240', x:'In Kapitel 27 erleben wir den Moment mit Izzy. In Kapitel 29 redet Kassidy darüber.'},
     {q:'Was erfahren wir nur in Kapitel 27?', o:['Izzy ekelt sich vor Blaine.','Kassidy macht sich Sorgen um Izzy.','Blaine sieht Kassidy nicht in die Augen.'], p:'S. 231', x:'Nur Izzys Sicht zeigt, was Izzy fühlt. Kassidy weiß das nicht.'},
     {q:'Was erfahren wir nur in Kapitel 29?', o:['Kassidy hat einen Verdacht gegen Blaine.','Izzy trifft Ellison.','Izzy will nicht schon wieder lügen.'], p:'S. 242', x:'Nur Kassidys Sicht zeigt, was Kassidy denkt. Izzy weiß das nicht.'},
     {q:'Warum wird derselbe Abend zweimal erzählt?', o:['So wissen wir mehr als Izzy und Kassidy.','So wissen wir, wer der Täter ist.','So ist klar, dass Izzy lügt.'], p:'S. 231 und 240–242', x:'Jede Figur kennt nur ihre eigene Sicht. Wir Leser kennen beide.'}]},
   {type:'clues', id:'c29', title:'Indizien sichern', izzy:'Ordne jedes Indiz der richtigen Person zu.', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe'],
    items:[
     {t:'Ahnt schon vor der Reise etwas von Blaine und Chloe', a:'kassidy', p:'S. 241'},
     {t:'Sieht der eigenen Freundin beim Antworten nicht in die Augen', a:'blaine', p:'S. 240'},
     {t:'Wird blass und verschwindet schnell aus der Küche', a:'chloe', p:'S. 241'}
    ]},
   {type:'link', id:'l29', title:'Spuren verbinden', izzy:'Eine Spur ist auch ein Hinweis. Manche Spuren aus verschiedenen Kapiteln gehören zusammen. Finde sie.',
    items:[
     {src:'Kapitel 29, S. 242', q:'Kassidy fragt sich: „Was hatte er diesmal getan?“', o:['Kapitel 4: Kassidy vermutet, dass Blaine „wieder eine andere“ hat.','Kapitel 6: Kassidy spricht einen Toast.','Kapitel 2: Kassidy lässt Izzy raten.'], x:'Kassidy hatte ihren Verdacht also schon vor der Reise.'}
    ]}
  ]},
 {id:'a30', title:'Akte 30', sub:'Kapitel 30', pages:'S. 243–253', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe','unbekannt'], by:'pilar',
  pilar:['Gestern haben uns fast alle etwas verschwiegen. Heute fragen wir noch einmal.','Diesmal haben wir Beweisstücke. Und eine Liste mit Fragen.'],
  merk:MERK_PERSPEKTIVE, merkRepeat:true,
  quiz:[
   {q:'Was erwartet Pilar heute?', o:['Dass alle die Wahrheit sagen','Dass alle abreisen','Dass jemand gesteht'], p:'S. 244', x:'Pilar sagt: Sonst dauert die Ermittlung noch sehr lange.'},
   {q:'Wer muss zuerst ins Verhör?', o:['Fergus','Izzy','Chloe'], p:'S. 244', x:'Fergus ist sehr nervös.'},
   {q:'Welche Hilfe haben die Ermittler?', o:['Eine Liste mit Fragen','Ein Video','Blaines Tagebuch'], p:'S. 245', x:'Die Liste ist von Izzy. Die Ermittler wissen nicht, wer sie geschrieben hat.'},
   {q:'Was gibt Fergus zu?', o:['Er hatte etwas mit Ellison.','Er war in Blaines Zimmer.','Er hat Drogen verkauft.'], p:'S. 247', x:'Izzy hört das im Geheimgang und ist überrascht.'},
   {q:'Was wurde an Blaines Uhr gefunden?', o:['Ein Haar von Fergus','Blut','Ein Fingerabdruck von Izzy'], p:'S. 248', x:'Detective Cates fragt deshalb, ob Fergus und Blaine gekämpft haben.'},
   {q:'Warum hatte Fergus die Uhr?', o:['Er sollte sie verstecken.','Er hat sie gestohlen.','Er sollte sie reparieren.'], p:'S. 248', x:'Kassidy sollte nicht wissen, dass Blaine seine Uhr behalten hat.'},
   {q:'Wer sieht Izzy aus dem Geheimgang kommen?', o:['Ein Zimmermädchen','Mr Jimenez','Ellison'], p:'S. 249', x:'Izzy bittet sie auf Spanisch, nichts zu sagen.'},
   {q:'Worum bittet Izzy die Ermittler?', o:['Um Hilfe für Kassidy','Um einen Anwalt','Um ihr Handy'], p:'S. 251', x:'Izzy hat Angst um Kassidy, weil sie Pillen nimmt.'},
   {q:'Wo waren Izzys Fingerabdrücke?', o:['In Blaines Kleiderschrank','Am Fenster','Auf der Uhr'], p:'S. 252', x:'Izzy erfindet schnell eine Erklärung.'},
   {q:'Wem gehört der Manschettenknopf?', o:['Marlowe','Ellison','Fergus'], p:'S. 253', x:'Izzy erkennt ihn sofort. Der Polizei sagt sie das nicht.'}
  ],
  tasks:[
   {type:'time', id:'z30', title:'Zeitleiste', izzy:'Die Ermittler sind zurück auf der Insel.',
    q:'Wann spielt Kapitel 30?', o:['Am Tag nach den ersten Verhören','Am selben Tag wie die ersten Verhöre','Eine Woche nach dem Mord'], p:'S. 244',
    kap:'Kapitel 30', label:'Fergus und Izzy werden zum zweiten Mal verhört.', when:'Tag 4', t:4.2},
   {type:'steps', id:'s30', title:'Handlungsschritte ordnen', izzy:'Bring die Ereignisse in die richtige Reihenfolge. Tippe die Karten nacheinander an.',
    items:['Pilar sagt, dass heute alle die Wahrheit sagen müssen.','Detective Cates liest die heimliche Liste.','Fergus gibt zu, dass er etwas mit Ellison hatte.','Detective Cates fragt nach dem Haar in Blaines Uhr.','Ein Zimmermädchen sieht Izzy aus dem Geheimgang kommen.','Izzy erfindet eine Erklärung für ihre Fingerabdrücke.','Izzy warnt Marlowe wegen seines Manschettenknopfs.']},
   {type:'summary', id:'w30', title:'Inhaltsangabe schreiben', needs:'s30'},
   {type:'verhoer', id:'v30f', title:'Verhörraum: Fergus, Teil 2', person:'fergus', drei:true, izzy:'Fergus ist zum zweiten Mal hier. Vergleiche seine Antworten mit dem, was du schon weißt.',
    items:[
     {q:'Waren Sie nach dem Streit wütend auf Blaine?', ans:'Ein bisschen.', anders:true, o:['Kapitel 20: Fergus sagt im ersten Verhör, dass er nicht wütend war.','Kapitel 20: Fergus kennt Blaine seit der ersten Klasse.','Kapitel 11: Fergus geht mit Izzy zum Ball.'], p:'S. 185', x:'Gestern hat Fergus noch Nein gesagt. Heute ändert er seine Aussage.', c:'Ändert im zweiten Verhör seine Aussage: Er war doch wütend', cp:'S. 246'},
     {q:'Welche Beziehung hatten Sie zu Ellison?', ans:'Wir hatten letzten Winter etwas miteinander.', ok:true, p:'S. 53', x:'In Kapitel 5 erinnert sich Fergus an die heimliche Affäre mit Ellison.'},
     {q:'Waren Sie in Blaines Zimmer?', ans:'Nein. Er kam zu mir, und ich habe ihm die Uhr gegeben.', offen:true, p:'S. 248–249', x:'Niemand hat die beiden gesehen, und Blaine ist tot. Es gibt keinen Beweis dafür und keinen dagegen.'}
    ]},
   {type:'verhoer', id:'v30i', title:'Verhörraum: Izzy, Teil 2', person:'izzy', drei:true, izzy:'Izzy bleibt ganz ruhig. Aber passen ihre Antworten zu dem, was du weißt?',
    items:[
     {q:'Hatten Sie eine Beziehung mit Blaine?', ans:'Wer das erzählt, liegt falsch.', o:['Kapitel 26: Izzy hat Liebesbriefe und Fotos von Blaine versteckt.','Kapitel 2: Izzy schläft zu Hause auf einem Sofa.','Kapitel 25: Izzy macht Marlowe einen Kaffee.'], p:'S. 228', x:'Izzy verheimlicht die Liebesbriefe. Was genau zwischen den beiden war, sagt sie nicht.', c:'Bestreitet im Verhör, dass etwas mit Blaine war', cp:'S. 250'},
     {q:'Warum sind Ihre Fingerabdrücke in Blaines Schrank?', ans:'Ich habe dort ein Kleid für Kassidy gesucht.', o:['Kapitel 15: Izzy versteckt sich nachts in Blaines Kleiderschrank.','Kapitel 4: Izzy bekommt das Kleid von Marla Nevercross.','Kapitel 12: Izzy sucht Handtücher.'], p:'S. 144', x:'Die Geschichte mit dem Kleid ist erfunden.'},
     {q:'Kennen Sie diesen Manschettenknopf?', ans:'Sorry, nein.', weg:true, o:['Kapitel 15: Marlowe sucht nachts etwas auf dem Boden in Blaines Zimmer.','Kapitel 18: Marlowe beschreibt Izzy der Polizei.','Kapitel 6: Marlowe fragt nach Isadora.'], p:'S. 144', x:'Izzy weiß genau, wem der Knopf gehört. Sie schützt Marlowe.', c:'Schützt Marlowe und belügt die Polizei', cp:'S. 253'},
     {q:'Wie geht es Kassidy?', ans:'Nicht gut. Ich glaube, sie nimmt Medikamente.', ok:true, p:'S. 222', x:'Izzy hat in der Nacht ein Tütchen mit Pillen bei Kassidy gefunden.'}
    ]},
   {type:'clues', id:'c30', title:'Beweisstücke zuordnen', izzy:'Die Polizei hat etwas gefunden. Zu wem gehört jedes Beweisstück? Achtung: Ein Beweisstück zeigt nur, dass es eine Verbindung gibt. Es zeigt nicht, wer der Täter ist.', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe'],
    items:[
     {t:'Ein Haar steckt in Blaines Armbanduhr', a:'fergus', p:'S. 248'},
     {t:'Fingerabdrücke in Blaines Kleiderschrank', a:'izzy', p:'S. 252'},
     {t:'Ein silberner Manschettenknopf in Blaines Zimmer', a:'marlowe', p:'S. 253'}
    ]},
   {type:'link', id:'l30', title:'Spuren verbinden', izzy:'Eine Spur ist auch ein Hinweis. Manche Spuren aus verschiedenen Kapiteln gehören zusammen. Finde sie.',
    items:[
     {src:'Kapitel 30, S. 248', q:'Fergus sollte Blaines Uhr vor Kassidy verstecken.', o:['Kapitel 4: Blaine will seine teure Uhr nicht abgeben.','Kapitel 12: Blaine hat ein zweites Handy.','Kapitel 1: Blaine öffnet eine Flasche Sekt.'], x:'Alle mussten moderne Sachen abgeben. Blaine hat seine Uhr heimlich behalten.'},
     {src:'Kapitel 30, S. 253', q:'Die Polizei hat in Blaines Zimmer Marlowes Manschettenknopf gefunden.', o:['Kapitel 15: Marlowe sucht nachts etwas in Blaines Zimmer.','Kapitel 8: Marlowe spielt Tennis gegen Fergus.','Kapitel 7: Marlowe hilft Izzy in der Buchhandlung.'], x:'Jetzt wissen wir, was Marlowe gesucht hat. Wann er den Knopf verloren hat, wissen wir noch nicht.'}
    ]}
  ]},
 {id:'a31', title:'Akte 31', sub:'Kapitel 31', pages:'S. 254–258', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe','unbekannt'], by:'pilar',
  pilar:['Noch einmal die Party am See. Diesmal folgen wir Marlowe.','Er geht nie auf Partys. Warum ist er heute hier?'],
  merk:MERK_PERSPEKTIVE, merkRepeat:true,
  quiz:[
   {q:'Aus wessen Sicht wird erzählt?', o:['Aus der Sicht von Marlowe','Aus der Sicht von Kassidy','Aus der Sicht von Izzy'], p:'S. 254', x:'Ein Er/Sie-Erzähler zeigt uns, was Marlowe denkt und fühlt.'},
   {q:'Warum kommt Marlowe wirklich zur Party?', o:['Er will Blaine zur Rede stellen.','Er will sich entschuldigen.','Er will schwimmen.'], p:'S. 254', x:'Auf diesen Moment wartet Marlowe schon seit Jahren.'},
   {q:'Wem hat Marlowe das versprochen?', o:['Seinem toten Bruder Augie','Seiner Mutter','Izzy'], p:'S. 254', x:'Augie war schon tot, als Marlowe ihm das Versprechen gab.'},
   {q:'Wie reagieren die Gäste auf Marlowe?', o:['Sie staunen und flüstern.','Sie lachen ihn aus.','Niemand bemerkt ihn.'], p:'S. 255', x:'Marlowe geht sonst nie auf Partys. Deshalb sehen ihn alle an.'},
   {q:'Was verrät Kassidy Marlowe?', o:['Izzy mag ihn.','Izzy hat einen Freund.','Izzy ist krank.'], p:'S. 256', x:'Kassidy merkt auch, dass Marlowe in Izzy verliebt ist.'},
   {q:'Wie sieht Izzy aus, als Marlowe sie findet?', o:['Sie ist nass und in eine Decke gewickelt.','Sie trägt ein Ballkleid.','Sie hat einen Verband am Arm.'], p:'S. 257', x:'Izzy ist mit der Zipline zum See gefahren und war lange im Wasser.'},
   {q:'Izzy fragt, warum Marlowe wirklich hier ist. Was macht er?', o:['Er schweigt.','Er erzählt alles.','Er wird laut.'], p:'S. 258', x:'Marlowe möchte die Wahrheit sagen, aber er schafft es nicht.'}
  ],
  tasks:[
   {type:'time', id:'z31', title:'Zeitleiste', izzy:'Achte auf die Überschrift über dem Kapitel.',
    q:'Wann spielt Kapitel 31?', o:['Am selben Abend wie Kapitel 27 und 29','Am Tag nach dem Mord','Sechs Monate vor Kapitel 1'], p:'S. 254',
    kap:'Kapitel 31', label:'Dieselbe Party: Marlowe will Blaine zur Rede stellen.', when:'vor 2 Wochen', t:-13.8},
   {type:'steps', id:'s31', title:'Handlungsschritte ordnen', izzy:'Bring die Ereignisse in die richtige Reihenfolge. Tippe die Karten nacheinander an.',
    items:['Marlowe geht traurig auf Blaines Haustür zu.','Die Gäste staunen, weil Marlowe zur Party kommt.','Marlowe findet Kassidy im Garten.','Kassidy verrät Marlowe, dass Izzy ihn mag.','Marlowe trifft Izzy, die ganz nass ist.','Izzy fragt, warum Marlowe wirklich hier ist.','Izzy geht zur Feuerstelle, weil Marlowe schweigt.']},
   {type:'summary', id:'w31', title:'Inhaltsangabe schreiben', needs:'s31'},
   {type:'clues', id:'c31', title:'Indizien sichern', izzy:'Ordne jedes Indiz der richtigen Person zu.', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe'],
    items:[
     {t:'Stellt sich seit Jahren ein Treffen mit Blaine vor. Manchmal bringt er Blaine dabei um', a:'marlowe', p:'S. 254'},
     {t:'War stundenlang im kalten See, statt bei den anderen zu sein', a:'izzy', p:'S. 257'}
    ]},
   {type:'link', id:'l31', title:'Spuren verbinden', izzy:'Eine Spur ist auch ein Hinweis. Manche Spuren aus verschiedenen Kapiteln gehören zusammen. Finde sie.',
    items:[
     {src:'Kapitel 31, S. 254', q:'Marlowe hat seinem toten Bruder versprochen, Blaine zur Rede zu stellen.', o:['Kapitel 10: Marlowes Bruder ist an einer Überdosis gestorben.','Kapitel 8: Marlowe gewinnt beim Tennis gegen Fergus.','Kapitel 25: Marlowe bestellt einen Karamell-Latte.'], x:'Marlowe glaubt also, dass Blaine etwas mit dem Tod seines Bruders zu tun hat.'}
    ]},
   {type:'traits', id:'f31', title:'Figurenmappe: Marlowe', person:'marlowe', izzy:'Sammle neue Belege über Marlowe. Ordne jede Textstelle einem Bereich zu.',
    items:[
     {t:'Seine Familie hat ein großes Haus in der Nähe vom See', a:'leben', p:'S. 254'},
     {t:'Fühlt große Trauer, als er zu Blaines Tür geht', a:'innen', p:'S. 254'},
     {t:'Geht durch das Wohnzimmer, ohne jemanden anzusehen', a:'verhalten', p:'S. 255'}
    ]}
  ]},
 {id:'a32', title:'Akte 32', sub:'Kapitel 32', pages:'S. 259–266', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe','unbekannt'], by:'pilar',
  pilar:['Marlowe West und Chloe Li sind zum zweiten Mal bei uns.','Hör genau hin: Wer erzählt heute etwas anderes als gestern?'],
  merk:MERK_PERSPEKTIVE, merkRepeat:true,
  quiz:[
   {q:'Warum warnt Izzy Marlowe?', o:['Er hat ihre Geheimnisse auch nicht verraten.','Er hat ihr Geld gegeben.','Pilar hat es verlangt.'], p:'S. 259', x:'Izzy findet das fair.'},
   {q:'Was hat Marlowe nachts in Blaines Zimmer gesucht?', o:['Seinen Manschettenknopf','Das Messer','Blaines Handy'], p:'S. 260–261', x:'Marlowe sagt, dass er den Knopf am Tag von Blaines Tod verloren hat.'},
   {q:'Woran ist Marlowes Bruder laut Marlowe gestorben?', o:['An Drogen, die Blaine verkauft hat','An den Folgen eines Autounfalls','An einer schweren Krankheit'], p:'S. 261', x:'Marlowes Bruder Augie war erst sechzehn Jahre alt.'},
   {q:'Wie hat Blaine laut Marlowe reagiert, als er das hörte?', o:['Er wurde blass und weinte.','Er lachte.','Er warf Marlowe raus.'], p:'S. 262', x:'Blaine sagte, dass er das nicht gewusst hat. Marlowe hat ihm geglaubt.'},
   {q:'Was fehlt an Marlowes Manschettenknopf?', o:['Der Diamant','Der Verschluss','Ein Buchstabe'], p:'S. 263', x:'Marlowe weiß nicht, wann der Diamant verschwunden ist.'},
   {q:'Was gibt Chloe jetzt zu?', o:['Ihre Beziehung mit Blaine','Den Diebstahl des Handys','Einen Streit mit Izzy'], p:'S. 265', x:'Gestern wollte Chloe noch nicht darüber reden.'},
   {q:'Was hat Chloe nach dem Streit mit Blaine gemacht?', o:['Sie ist in ihr Zimmer gerannt.','Sie ist zum Strand gegangen.','Sie hat mit Kassidy geredet.'], p:'S. 265', x:'Dort hat sie beschlossen, dass sie mit Blaine fertig ist.'},
   {q:'Wie beschreibt Chloe Kassidy?', o:['Als treu','Als gefährlich','Als geizig'], p:'S. 266', x:'Chloe sagt: Kassidy hält zu den Menschen, die sie liebt.'}
  ],
  tasks:[
   {type:'time', id:'z32', title:'Zeitleiste', izzy:'Die zweiten Verhöre gehen weiter. Wer war vor Marlowe dran?',
    q:'Wann spielt Kapitel 32?', o:['Nach dem zweiten Verhör von Izzy','Vor dem zweiten Verhör von Fergus','In der Nacht nach dem Mord'], p:'S. 259–260',
    kap:'Kapitel 32', label:'Marlowe und Chloe werden zum zweiten Mal verhört.', when:'Tag 4', t:4.3},
   {type:'steps', id:'s32', title:'Handlungsschritte ordnen', izzy:'Bring die Ereignisse in die richtige Reihenfolge. Tippe die Karten nacheinander an.',
    items:['Izzy erzählt Marlowe vom Manschettenknopf.','Izzy redet mit einem Zimmermädchen.','Marlowe gibt zu, dass er nachts in Blaines Zimmer war.','Marlowe erzählt vom Tod seines Bruders.','Marlowe merkt, dass an seinem Knopf der Diamant fehlt.','Chloe gibt zu, dass sie eine Beziehung mit Blaine hatte.','Chloe sagt, dass Kassidy treu ist.']},
   {type:'summary', id:'w32', title:'Inhaltsangabe schreiben', needs:'s32'},
   {type:'verhoer', id:'v32m', title:'Verhörraum: Marlowe, Teil 2', person:'marlowe', drei:true, izzy:'Marlowe redet heute mehr als gestern. Aber kann man alles prüfen, was er sagt?',
    fazit:'Glaubst du Marlowe? Begründe deine Meinung mit einer Aussage aus dem Verhör.',
    items:[
     {q:'Warum waren Sie nachts in Blaines Zimmer?', ans:'Ich habe meinen Manschettenknopf gesucht.', ok:true, p:'S. 144', x:'In Kapitel 15 sucht Marlowe mit einer Taschenlampe etwas auf dem Boden.'},
     {q:'Was ist mit Ihrem Bruder passiert?', ans:'Er ist an einer Überdosis gestorben.', ok:true, p:'S. 100', x:'Das wissen wir schon aus Kapitel 10.'},
     {q:'Wann haben Sie den Knopf verloren?', ans:'Vor dem Strand. Blaine und ich haben geredet. Dann hat er mich umarmt.', offen:true, p:'S. 261–263', x:'Niemand war dabei, und Blaine ist tot. Es gibt keinen Beweis dafür und keinen dagegen.', c:'Hat für das Gespräch in Blaines Zimmer keinen Zeugen', cp:'S. 263'}
    ]},
   {type:'verhoer', id:'v32c', title:'Verhörraum: Chloe, Teil 2', person:'chloe', drei:true, izzy:'Chloe hat gestern nicht alles erzählt. Vergleiche ihre Antworten mit dem ersten Verhör.',
    fazit:'Was hat Chloe gestern anders erzählt? Warum könnte sie das getan haben?',
    items:[
     {q:'Hatten Sie eine Beziehung mit Blaine?', ans:'Ja.', ok:true, p:'S. 84–86', x:'In Kapitel 9 schreiben sich Chloe und Blaine heimlich Nachrichten.'},
     {q:'Haben Sie sich nach dem Strand mit Blaine gestritten?', ans:'Ja. Er wollte frei sein, um andere Mädchen zu treffen.', anders:true, o:['Kapitel 24: Chloe sagt, dass sie Blaine nach dem Strand nicht mehr gesehen hat.','Kapitel 24: Chloe sagt, dass Kassidy im Meer in Gefahr war.','Kapitel 24: Chloe sagt, dass Fergus beim Tennis ausgeflippt ist.'], p:'S. 208', x:'Gestern hat Chloe gelogen. Heute gibt sie den Streit zu.', c:'Gibt erst im zweiten Verhör den Streit mit Blaine zu', cp:'S. 265'},
     {q:'Was haben Sie nach dem Streit gemacht?', ans:'Ich war in meinem Zimmer.', offen:true, p:'S. 265', x:'Chloe nennt niemanden, der sie dort gesehen hat. Wir können das noch nicht prüfen.', c:'Hat für die Zeit nach dem Streit keinen Zeugen', cp:'S. 265'}
    ]},
   {type:'clues', id:'c32', title:'Indizien sichern', izzy:'Ordne jedes Indiz der richtigen Person zu.', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe'],
    items:[
     {t:'Hat laut Marlowe die Drogen verkauft, an denen Augie gestorben ist', a:'blaine', p:'S. 261'},
     {t:'Am eigenen Manschettenknopf fehlt der Diamant', a:'marlowe', p:'S. 263'}
    ]},
   {type:'link', id:'l32', title:'Spuren verbinden', izzy:'Eine Spur ist auch ein Hinweis. Manche Spuren aus verschiedenen Kapiteln gehören zusammen. Finde sie.',
    items:[
     {src:'Kapitel 32, S. 261', q:'Marlowe sagt: Blaine hat seinem Bruder die Drogen verkauft.', o:['Kapitel 25: Marlowe hat „gute Gründe“, nicht auf Blaines Partys zu gehen.','Kapitel 18: Marlowe sagt, dass Ellison allein bei Blaine war.','Kapitel 28: Marlowe sitzt am Springbrunnen.'], x:'Jetzt kennen wir den Grund, den Marlowe in der Buchhandlung nicht nennen wollte.'}
    ]}
  ]},
 {id:'a33', title:'Akte 33', sub:'Kapitel 33', pages:'S. 267–270', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe','unbekannt'], by:'pilar',
  pilar:['Immer noch dieselbe Party. Jetzt sitzen wir mit Ellison am Feuer.','Achte darauf, wie er reagiert, wenn er wütend wird.'],
  merk:MERK_PERSPEKTIVE, merkRepeat:true,
  quiz:[
   {q:'Aus wessen Sicht wird erzählt?', o:['Aus der Sicht von Ellison','Aus der Sicht von Fergus','Aus der Sicht von Nestor'], p:'S. 267', x:'Ein Er/Sie-Erzähler zeigt uns, was Ellison denkt und fühlt.'},
   {q:'Was spielen die Jungen am Feuer?', o:['Pantomime','Karten','Schach'], p:'S. 267', x:'Fergus spielt Robin Hood vor, und die anderen raten.'},
   {q:'Was ist früher zwischen Fergus und Marlowe passiert?', o:['Fergus warf ihm ein Gummimesser an den Kopf.','Marlowe hat Fergus bestohlen.','Sie waren beste Freunde.'], p:'S. 267–268', x:'Danach hat Marlowes Bruder Fergus verprügelt.'},
   {q:'Was gefällt Ellison an Izzy und Fergus?', o:['Es war ihnen egal, dass er rudert.','Sie rudern auch.','Sie sind reich.'], p:'S. 268', x:'Viele andere sind nur nett zu Ellison, weil er so erfolgreich ist.'},
   {q:'Was macht Ellison, als Nestor schlecht über Chloe redet?', o:['Er drückt Nestors Hand ganz fest.','Er lacht mit.','Er holt Blaine.'], p:'S. 269', x:'Ellison lässt erst los, als Marlowe etwas sagt.'},
   {q:'Wozu gratuliert Marlowe Ellison?', o:['Zum Landesrekord','Zum Geburtstag','Zum Schulabschluss'], p:'S. 270', x:'Ellison hat den Rekord an diesem Tag geschafft.'},
   {q:'Was sagt Fergus über Marlowe?', o:['Er hasst ihn.','Er bewundert ihn.','Er vermisst ihn.'], p:'S. 270', x:'Ellison antwortet: Fergus soll lernen, was Neid ist und was Hass ist.'}
  ],
  tasks:[
   {type:'time', id:'z33', title:'Zeitleiste', izzy:'Achte auf die Überschrift über dem Kapitel.',
    q:'Wann spielt Kapitel 33?', o:['Auf der Party zwei Wochen vor Kapitel 1','Auf der Weihnachtsfeier vor sechs Monaten','Am Morgen nach dem Mord'], p:'S. 267',
    kap:'Kapitel 33', label:'Dieselbe Party: Ellison streitet am Feuer mit Nestor.', when:'vor 2 Wochen', t:-13.7},
   {type:'steps', id:'s33', title:'Handlungsschritte ordnen', izzy:'Bring die Ereignisse in die richtige Reihenfolge. Tippe die Karten nacheinander an.',
    items:['Fergus spielt am Feuer Pantomime.','Marlowe kommt vom Waldrand dazu.','Ellison sieht, wie Izzy und Kassidy Räder schlagen.','Chloe flüstert Blaine am Pool etwas ins Ohr.','Ellison drückt Nestors Hand ganz fest.','Marlowe gratuliert Ellison zum Landesrekord.','Fergus sagt, dass er Marlowe hasst.']},
   {type:'summary', id:'w33', title:'Inhaltsangabe schreiben', needs:'s33'},
   {type:'clues', id:'c33', title:'Indizien sichern', izzy:'Ordne jedes Indiz der richtigen Person zu.', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe'],
    items:[
     {t:'Hat Marlowe früher ein schweres Gummimesser an den Kopf geworfen', a:'fergus', p:'S. 268'},
     {t:'Tut Nestor weh, weil der schlecht über Chloe redet', a:'ellison', p:'S. 269'}
    ]},
   {type:'link', id:'l33', title:'Spuren verbinden', izzy:'Eine Spur ist auch ein Hinweis. Manche Spuren aus verschiedenen Kapiteln gehören zusammen. Finde sie.',
    items:[
     {src:'Kapitel 33, S. 269', q:'Ellison drückt Nestors Hand so fest, dass es wehtut.', o:['Kapitel 14: Ellison packt Fergus in der Umkleide an der Kehle.','Kapitel 3: Ellison schaut durch ein Fernglas.','Kapitel 19: Ellison denkt an seine Mutter.'], x:'Wenn Ellison wütend ist, wird er manchmal grob.'}
    ]},
   {type:'rels', id:'r33', title:'Beziehungen klären', izzy:'Wie stehen die Personen zueinander? Deine Antwort kommt in die Figurenkonstellation.', items:[
     {a:'fergus', b:'marlowe', q:'Wie steht Fergus zu Marlowe?', o:['Fergus hasst Marlowe.','Fergus ist in Marlowe verliebt.','Fergus kennt Marlowe nicht.'], c:'n', l:'Fergus hasst Marlowe', p:'S. 270'}]},
   {type:'traits', id:'f33', title:'Figurenmappe: Ellison', person:'ellison', izzy:'Sammle Belege über Ellison. Ordne jede Textstelle einem Bereich zu.',
    items:[
     {t:'Ist genervt, wenn Leute nur wegen seiner Rudererfolge nett sind', a:'innen', p:'S. 268'},
     {t:'Hält Nestors Faust fest und verteidigt Chloe', a:'verhalten', p:'S. 269'},
     {t:'Hat seit dem Vorfall in der Umkleide nicht mehr mit Fergus gesprochen', a:'bez', p:'S. 268'}
    ]}
  ]},
 {id:'a34', title:'Akte 34', sub:'Kapitel 34', pages:'S. 271–279', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe','unbekannt'], by:'pilar',
  pilar:['Ellison Stephens und Kassidy Logan sind die Letzten für heute.','Beide haben uns gestern nicht alles gesagt. Was fehlt noch?'],
  merk:MERK_PERSPEKTIVE, merkRepeat:true,
  quiz:[
   {q:'Was hatte Ellison gestern verschwiegen?', o:['Er war ein paar Stunden vor Mr Bensons Tod bei ihm.','Er kannte Mr Benson gar nicht.','Er hat Blaine auf der Insel geschlagen.'], p:'S. 271', x:'Mr Benson hat Ellison bei sich zu Hause Nachhilfe gegeben.'},
   {q:'Warum war die Nachhilfe bei Mr Benson zu Hause?', o:['Niemand sollte davon erfahren.','Die Schule war geschlossen.','Mr Benson hatte kein Auto.'], p:'S. 272', x:'Ellison wollte nicht, dass jemand von seinen schlechten Noten hört.'},
   {q:'Hat die Polizei das Messer gefunden?', o:['Nein, sie sucht es noch.','Ja, es lag im Garten.','Ja, es war bei Izzy.'], p:'S. 274', x:'Die Polizei darf noch nicht das ganze Haus durchsuchen.'},
   {q:'Worüber haben Kassidy und Blaine an dem Abend gestritten, an dem er starb?', o:['Über Chloe','Über das College','Über Geld'], p:'S. 275–276', x:'Kassidy sagt, dass Blaine sie mit Chloe betrogen hat.'},
   {q:'Wie hat Kassidy von Blaine und Chloe erfahren?', o:['Durch eine Nachricht auf Blaines Handy','Durch Izzy','Durch Ellison'], p:'S. 276', x:'In der Nachricht waren viele Herzen und Kuss-Emojis.'},
   {q:'Woher weiß die Polizei, dass Blaine noch ein Handy hatte?', o:['Er hat seinen Eltern geschrieben.','Sie hat es in seinem Zimmer gefunden.','Fergus hat es verraten.'], p:'S. 277', x:'Alle hatten ihr Handy abgegeben. Trotzdem kam am Morgen eine Nachricht von Blaine an.'},
   {q:'Wovor hat Izzy Angst?', o:['Vor den Nachrichten auf dem Handy','Vor Ellison','Vor dem Sturm'], p:'S. 277', x:'Izzy hofft, dass Blaine die Nachrichten gelöscht hat.'},
   {q:'Was erzählt Kassidy den Ermittlern nicht?', o:['Dass ihre Eltern gestritten haben','Dass sie traurig ist','Dass sie Blaine geliebt hat'], p:'S. 278', x:'Izzy merkt, dass Kassidy ihren Vater schützen will.'},
   {q:'Was sagt Pilar am Ende?', o:['Man muss die sechs im Auge behalten.','Der Fall ist gelöst.','Alle sind unschuldig.'], p:'S. 279', x:'Die Ermittler glauben, dass noch jemand etwas Wichtiges verschweigt.'}
  ],
  tasks:[
   {type:'time', id:'z34', title:'Zeitleiste', izzy:'Wer wurde an diesem Tag schon verhört?',
    q:'Wann spielt Kapitel 34?', o:['Nach dem zweiten Verhör von Chloe','Vor dem zweiten Verhör von Izzy','Auf der Party am See'], p:'S. 266 und 271',
    kap:'Kapitel 34', label:'Ellison und Kassidy werden zum zweiten Mal verhört.', when:'Tag 4', t:4.4},
   {type:'steps', id:'s34', title:'Handlungsschritte ordnen', izzy:'Bring die Ereignisse in die richtige Reihenfolge. Tippe die Karten nacheinander an.',
    items:['Ellison droht mit dem Fernsehsender seiner Mutter.','Ellison gibt zu, dass er bei Mr Benson zu Hause war.','Ellison redet über Fergus und seinen Ruf.','Detective Cates sagt, dass er noch nach dem Messer sucht.','Kassidy erzählt vom Streit wegen Chloe.','Detective Cates fragt nach Blaines zweitem Handy.','Pilar will die sechs im Auge behalten.']},
   {type:'summary', id:'w34', title:'Inhaltsangabe schreiben', needs:'s34'},
   {type:'verhoer', id:'v34e', title:'Verhörraum: Ellison, Teil 2', person:'ellison', drei:true, izzy:'Ellison ist genervt. Passen seine Antworten zu dem, was du über ihn weißt?',
    items:[
     {q:'Was war zwischen Ihnen und Fergus?', ans:'Mir hat es nichts bedeutet.', o:['Kapitel 33: Ellison kann Fergus nicht in die Augen sehen, ohne etwas zu fühlen.','Kapitel 33: Ellison rät beim Pantomimespiel „Peter Pan“.','Kapitel 8: Ellison spielt mit Kassidy Tennis.'], p:'S. 270', x:'Ellison fühlt noch etwas für Fergus. Er will nur nicht darüber nachdenken.', c:'Behauptet, dass Fergus ihm nichts bedeutet hat', cp:'S. 272–273'},
     {q:'Warum sollte niemand davon wissen?', ans:'Ich wollte meinen Ruf schützen.', ok:true, p:'S. 53', x:'Schon in Kapitel 5 musste Fergus versprechen, dass er über die Affäre schweigt.'},
     {q:'Haben Sie das Messer angefasst?', ans:'Nein. Meine Fingerabdrücke werden Sie darauf nicht finden.', offen:true, p:'S. 274', x:'Das Messer ist noch verschwunden. Deshalb kann niemand die Fingerabdrücke prüfen.'}
    ]},
   {type:'verhoer', id:'v34k', title:'Verhörraum: Kassidy, Teil 2', person:'kassidy', drei:true, izzy:'Kassidy war schon in Akte 16 im Verhör. Erinnerst du dich an ihre Antworten?',
    fazit:'Was hat Kassidy gestern anders erzählt? Und was verschweigt sie heute? Warum könnte sie das tun?',
    items:[
     {q:'Haben Sie sich mit Blaine gestritten?', ans:'Ja. Wir haben uns wegen Chloe gestritten.', anders:true, o:['Kapitel 16: Kassidy sagt, dass sie nie wegen etwas Wichtigem gestritten haben.','Kapitel 16: Kassidy sagt, dass die Woche auf der Insel ihre Idee war.','Kapitel 4: Kassidy erzählt die Geschichte von Cara Ashwood.'], p:'S. 154', x:'Gestern hat Kassidy den Streit verschwiegen. Heute gibt sie ihn zu.', c:'Gibt erst im zweiten Verhör den Streit mit Blaine zu', cp:'S. 276'},
     {q:'Seit wann wussten Sie von Blaine und Chloe?', ans:'Seit ein paar Wochen.', ok:true, p:'S. 241', x:'Auf der Party vor zwei Wochen war Kassidy schon wütend auf Chloe.'},
     {q:'War Ihr Vater in letzter Zeit gestresst?', ans:'Mir ist nichts aufgefallen.', weg:true, o:['Kapitel 23: Kassidy macht sich Sorgen, weil ihr Vater so erschöpft aussieht.','Kapitel 23: Kassidy bekommt eine Yacht.','Kapitel 29: Kassidy entdeckt Chloe am Buffet.'], p:'S. 201', x:'Kassidy macht sich schon lange Sorgen um ihren Vater. Der Polizei sagt sie das nicht.', c:'Verschweigt der Polizei die Sorgen um ihren Vater', cp:'S. 278'}
    ]},
   {type:'clues', id:'c34', title:'Indizien sichern', izzy:'Ordne jedes Indiz der richtigen Person zu.', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe'],
    items:[
     {t:'Hat am Abend von Blaines Tod mit ihm gestritten', a:'kassidy', p:'S. 275–276'},
     {t:'Hat Angst vor den Nachrichten auf Blaines zweitem Handy', a:'izzy', p:'S. 277'}
    ]},
   {type:'link', id:'l34', title:'Spuren verbinden', izzy:'Eine Spur ist auch ein Hinweis. Manche Spuren aus verschiedenen Kapiteln gehören zusammen. Finde sie.',
    items:[
     {src:'Kapitel 34, S. 277', q:'Die Polizei glaubt, dass Blaine noch ein zweites Handy hatte.', o:['Kapitel 12: Blaine fällt vor Izzy ein kleines schwarzes Handy aus der Tasche.','Kapitel 4: Kassidy sammelt alle Handys ein.','Kapitel 9: Chloe löscht eine Zeile.'], x:'Izzy weiß also schon lange von dem Handy. Der Polizei sagt sie das nicht.'}
    ]},
   {type:'traits', id:'f34', title:'Figurenmappe: Ellison', person:'ellison', izzy:'Im Verhör erfährst du mehr über Ellison. Ordne jede Textstelle einem Bereich zu.',
    items:[
     {t:'Will seit seiner Kindheit zu den Olympischen Spielen', a:'innen', p:'S. 273'},
     {t:'Muss doppelt so gut sein wie andere, weil es nur wenige Schwarze Ruderer gibt', a:'leben', p:'S. 273'},
     {t:'Steht im Verhör auf und läuft hin und her', a:'verhalten', p:'S. 272'}
    ]}
  ]},
 {id:'a35', title:'Akte 35', sub:'Kapitel 35', pages:'S. 280–283', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe','unbekannt'], by:'pilar',
  pilar:['Das Ende der Party. Und der Anfang von allem, was danach passiert.','Heute kannst du den ganzen Abend zusammensetzen.'],
  merk:MERK_PERSPEKTIVE, merkRepeat:true,
  quiz:[
   {q:'Aus wessen Sicht wird erzählt?', o:['Aus der Sicht von Marlowe','Aus der Sicht von Kassidy','Aus der Sicht von Blaine'], p:'S. 280', x:'Ein Er/Sie-Erzähler zeigt uns, was Marlowe denkt und fühlt.'},
   {q:'Wo trifft Marlowe Kassidy?', o:['In der Küche','Am Pool','Im Auto'], p:'S. 280', x:'Kassidy steht dort allein in einer dunklen Ecke.'},
   {q:'Wen beobachtet Kassidy durchs Fenster?', o:['Chloe und Ellison','Izzy und Blaine','Fergus und Nestor'], p:'S. 280–281', x:'Die beiden sitzen am Pool.'},
   {q:'Woran merkt man, dass es Kassidy nicht gut geht?', o:['Sie wischt eine Träne weg.','Sie schreit.','Sie fällt hin.'], p:'S. 281', x:'Kassidy sagt aber, dass alles in Ordnung ist.'},
   {q:'Wozu lädt Kassidy Marlowe ein?', o:['Zu einer Woche auf Ashwood Manor','Zu einem Filmabend','Zu einem Tennisspiel'], p:'S. 282', x:'Izzy weiß noch nichts von der Einladung.'},
   {q:'Warum lädt Kassidy ihn ein?', o:['Sie will Izzy eine Freude machen.','Blaine will es so.','Ihr Vater will es so.'], p:'S. 281–282', x:'Kassidy weiß, dass Izzy Marlowe mag.'},
   {q:'Warum folgt Marlowe Blaine jetzt nicht mehr?', o:['Auf der Insel kann er ungestört mit ihm reden.','Er hat Blaine verziehen.','Blaine ist weggefahren.'], p:'S. 282', x:'Marlowe denkt: Dort sieht niemand, wie er Blaine zur Rede stellt.'},
   {q:'Was fühlt Marlowe am Ende?', o:['Hoffnung','Langeweile','Angst'], p:'S. 283', x:'Marlowe freut sich darauf, Izzy besser kennenzulernen.'}
  ],
  tasks:[
   {type:'time', id:'z35', title:'Zeitleiste', izzy:'Wie viele Kapitel erzählen inzwischen von diesem Abend?',
    q:'Wann spielt Kapitel 35?', o:['Direkt nach Kapitel 33, auf derselben Party','Einen Monat nach Kapitel 33','Vor Kapitel 27, bei der Ankunft auf der Party'], p:'S. 280',
    kap:'Kapitel 35', label:'Ende der Party: Kassidy lädt Marlowe nach Ashwood Manor ein.', when:'vor 2 Wochen', t:-13.6},
   {type:'steps', id:'s35', title:'Handlungsschritte ordnen', izzy:'Bring die Ereignisse in die richtige Reihenfolge. Tippe die Karten nacheinander an.',
    items:['Marlowe wartet im Schatten der Bäume auf Blaine.','Marlowe folgt Blaine ins Haus.','Marlowe trifft Kassidy in der Küche.','Marlowe erfährt, dass Izzy schon gegangen ist.','Kassidy lädt Marlowe nach Ashwood Manor ein.','Kassidy droht ihm im Spaß, damit er nichts verrät.','Marlowe verlässt das Haus und fühlt Hoffnung.']},
   {type:'summary', id:'w35', title:'Inhaltsangabe schreiben', needs:'s35'},
   {type:'steps', id:'p35', title:'Ein Abend, fünf Kapitel', izzy:'Die Party am See wird in Kapitel 27, 29, 31, 33 und 35 erzählt. Setze den Abend zusammen. Was passiert zuerst, was zuletzt?',
    items:['Izzy weicht Blaines Umarmung aus. (Izzys Sicht)','Kassidy entdeckt Chloe am Buffet. (Kassidys Sicht)','Marlowe kommt auf der Party an. (Marlowes Sicht)','Marlowe trifft die nasse Izzy. (Marlowes Sicht)','Ellison drückt Nestors Hand. (Ellisons Sicht)','Kassidy lädt Marlowe nach Ashwood Manor ein. (Marlowes Sicht)']},
   {type:'clues', id:'c35', title:'Indizien sichern', izzy:'Ordne jedes Indiz der richtigen Person zu.', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe'],
    items:[
     {t:'Will Blaine auf der Insel zur Rede stellen, ohne dass es jemand sieht', a:'marlowe', p:'S. 282'},
     {t:'Weint heimlich auf Blaines Party', a:'kassidy', p:'S. 281'}
    ]},
   {type:'link', id:'l35', title:'Spuren verbinden', izzy:'Eine Spur ist auch ein Hinweis. Manche Spuren aus verschiedenen Kapiteln gehören zusammen. Finde sie.',
    items:[
     {src:'Kapitel 35, S. 282', q:'Kassidy lädt Marlowe ein. Izzy soll noch nichts davon wissen.', o:['Kapitel 2: Kassidy verrät Izzy, dass Marlowe mitkommt.','Kapitel 6: Marlowe fragt nach Isadora.','Kapitel 23: Kassidys Vater erlaubt nur, dass Izzy mitkommt.'], x:'Elf Tage nach der Party verrät Kassidy ihr Geheimnis.'}
    ]},
   {type:'bericht', id:'eb35', title:"Ermittlungsbericht: Die Party am See", kap:"Die Kapitel 27, 29, 31, 33 und 35", um:"einer Party in Blaines Haus am See", punkte:[[27, ["Izzy und Kassidy fahren zusammen zur Party am See.", "Izzy weicht Blaines Umarmung aus."]], [29, ["Kassidy entdeckt Chloe auf der Party und wird wütend.", "Kassidy fragt sich, was Blaine diesmal getan hat."]], [31, ["Marlowe kommt zur Party, weil er Blaine zur Rede stellen will.", "Kassidy verrät Marlowe, dass Izzy ihn mag."]], [33, ["Ellison sieht am Pool, wie Chloe Blaine etwas ins Ohr flüstert."]], [35, ["Kassidy lädt Marlowe nach Ashwood Manor ein.", "Marlowe verlässt das Haus und fühlt Hoffnung."]]],
    foerder:{text:"Die Kapitel 27, 29, 31, 33 und 35 des Romans „Suddenly a Murder“ von Lauren Muñoz handeln von einer {0} am See. Izzy weicht {1} aus, als er sie umarmen will. Kassidy sieht {2} in der Küche und wird wütend. Marlowe will Blaine zur Rede stellen. Das hat er seinem toten {3} versprochen. Kassidy verrät ihm, dass {4} ihn mag. Ellison sitzt mit Fergus am {5}. Am Ende lädt Kassidy Marlowe auf die {6} ein.", gaps:["Party", "Blaine", "Chloe", "Bruder", "Izzy", "Feuer", "Insel"], wrong:["Hochzeit", "Nestor", "Caye", "Onkel", "Chloe", "Klavier", "Baustelle"]}}
  ]},
 {id:'a36', title:'Akte 36', sub:'Kapitel 36', pages:'S. 284–292', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe','unbekannt'], by:'pilar',
  pilar:['Ein Sturm kommt. Bis Freitag kann niemand die Insel verlassen. Auch wir nicht.','Zeit für eine Pause. Und dann ordnen wir, was wir schon wissen.'],
  merk:MERK_PERSPEKTIVE, merkRepeat:true,
  quiz:[
   {q:'Was sagt Marlowe über Blaine?', o:['Er hasst ihn seit Jahren.','Er vermisst ihn.','Er kannte ihn kaum.'], p:'S. 284', x:'Marlowe sagt noch einmal, dass er ein Motiv hat.'},
   {q:'Warum können alle erst am Freitag nach Hause?', o:['Wegen des Sturms','Die Yacht ist weg.','Pilar hat alle Schlüssel.'], p:'S. 285', x:'Bei einem Sturm fährt keine Fähre.'},
   {q:'Woher hatte Kassidy laut Izzy die Pillen?', o:['Aus Blaines Zimmer','Von einer Ärztin','Von Chloe'], p:'S. 285', x:'Izzy hat Angst, dass Kassidy zu viel davon nimmt.'},
   {q:'Was passiert in Izzys Lieblingsfilm?', o:['Ein Mann wird erstochen.','Ein Schiff geht unter.','Ein Haus brennt ab.'], p:'S. 286–287', x:'Im Film sucht die Frau des Opfers den Mörder.'},
   {q:'Was ist an Marlowe besonders?', o:['Er kann Wörter schmecken.','Er kann keine Farben sehen.','Er vergisst alle Namen.'], p:'S. 288–289', x:'Das nennt man Synästhesie. Das Wort „Sand“ schmeckt für ihn wie ein Sandwich.'},
   {q:'Wonach schmeckt für ihn der Name „Isadora“?', o:['Nach einem Essen seiner Mutter','Nach Salzwasser','Nach Kaffee'], p:'S. 289–291', x:'Es ist seine liebste Erinnerung: ein Abend mit der ganzen Familie.'},
   {q:'Was macht Izzy am Strand?', o:['Sie küsst Marlowe.','Sie sucht das Messer.','Sie läuft weg.'], p:'S. 291', x:'Danach gehen die beiden Hand in Hand zurück.'},
   {q:'Wo bleiben die Ermittler während des Sturms?', o:['Auch in Ashwood Manor','Auf der Fähre','In der Stadt'], p:'S. 291', x:'Izzy gefällt das gar nicht.'}
  ],
  tasks:[
   {type:'time', id:'z36', title:'Zeitleiste', izzy:'Was ist kurz vorher passiert?',
    q:'Wann spielt Kapitel 36?', o:['Nach allen zweiten Verhören','Vor den ersten Verhören','Am Freitag, als die Fähre kommt'], p:'S. 284',
    kap:'Kapitel 36', label:'Izzy und Marlowe sind am Strand. Ein Sturm zieht auf.', when:'Tag 4', t:4.5},
   {type:'steps', id:'s36', title:'Handlungsschritte ordnen', izzy:'Bring die Ereignisse in die richtige Reihenfolge. Tippe die Karten nacheinander an.',
    items:['Izzy trifft Marlowe im Speisesaal.','Marlowe erzählt vom Sturm und von der Fähre.','Izzy und Marlowe gehen an den Strand.','Izzy erzählt von ihrem Lieblingsfilm.','Marlowe erklärt, dass er Wörter schmecken kann.','Izzy küsst Marlowe.','Detective Cates sagt, dass die Ermittler im Haus bleiben.']},
   {type:'summary', id:'w36', title:'Inhaltsangabe schreiben', needs:'s36'},
   {type:'mc', id:'m36', title:'Stand der Ermittlung', izzy:'Alle zweiten Verhöre sind vorbei. Was wissen wir schon? Was fehlt noch? Entscheide bei jeder Frage.', items:[
     {q:'Wem gehört der Manschettenknopf?', o:['Das ist geklärt.','Das ist noch offen.'], p:'S. 261', x:'Der Knopf gehört Marlowe. Er hat es selbst zugegeben.'},
     {q:'Wo ist das goldene Messer?', o:['Das ist noch offen.','Das ist geklärt.'], p:'S. 274', x:'Die Polizei sucht es noch. Auch Izzy weiß nicht, wo es ist.'},
     {q:'Warum hasst Marlowe Blaine?', o:['Das ist geklärt.','Das ist noch offen.'], p:'S. 261', x:'Marlowe sagt: Blaine hat seinem Bruder die Drogen verkauft, an denen er starb.'},
     {q:'Wo ist Blaines zweites Handy?', o:['Das ist noch offen.','Das ist geklärt.'], p:'S. 277', x:'Es war nicht in seinem Zimmer. Izzy will es auch finden.'},
     {q:'Wer hat die heimliche Liste geschrieben?', o:['Das ist geklärt.','Das ist noch offen.'], p:'S. 227', x:'Es war Izzy. Wir Leser wissen das. Die Polizei weiß es nicht.'},
     {q:'Was ist in Chloes roter Ampulle?', o:['Das ist noch offen.','Das ist geklärt.'], p:'S. 225', x:'Chloe sagt „Parfüm“. Izzy glaubt ihr nicht. Mehr wissen wir noch nicht.'}]},
   {type:'clues', id:'c36', title:'Indizien sichern', izzy:'Ordne jedes Indiz der richtigen Person zu.', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe'],
    items:[
     {t:'Sagt offen, dass der Hass auf Blaine schon Jahre alt ist', a:'marlowe', p:'S. 284'},
     {t:'Will Blaines zweites Handy heimlich suchen', a:'izzy', p:'S. 291'}
    ]},
   {type:'link', id:'l36', title:'Spuren verbinden', izzy:'Eine Spur ist auch ein Hinweis. Manche Spuren aus verschiedenen Kapiteln gehören zusammen. Finde sie.',
    items:[
     {src:'Kapitel 36, S. 290–291', q:'Der Name „Isadora“ schmeckt für Marlowe nach seiner liebsten Erinnerung.', o:['Kapitel 7: Der Name auf Izzys Schild weckt eine alte Erinnerung in Marlowe.','Kapitel 2: Izzys Mutter nennt sie Isadora.','Kapitel 18: Marlowe spricht mit der Polizei.'], x:'Jetzt verstehen wir, warum Marlowe sie immer Isadora nennt.'},
     {src:'Kapitel 36, S. 286–287', q:'Izzy redet über einen Film, in dem ein Mann erstochen wird.', o:['Kapitel 2: „The Secret of the Ruby Dagger“ ist der Lieblingsfilm von Izzy und Kassidy.','Kapitel 14: Blaine verkauft am See Tabletten.','Kapitel 25: Izzy malt ein Herz auf einen Becher.'], x:'Im Film und auf der Insel passiert etwas Ähnliches. Izzy bekommt davon Gänsehaut.'}
    ]},
   {type:'rels', id:'r36', title:'Beziehungen im Wandel', izzy:'Diese Beziehung hat sich wieder verändert. Deine Antwort kommt in die Figurenkonstellation.', items:[
     {a:'izzy', b:'marlowe', q:'Wie stehen Izzy und Marlowe jetzt zueinander?', o:['Sie sind verliebt und zeigen es auch.','Sie gehen sich aus dem Weg.','Sie sind nur Bekannte.'], c:'g', l:'verliebt', p:'S. 291'}]}
  ]},
 {id:'a37', title:'Akte 37', sub:'Kapitel 37', pages:'S. 293–305', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe','unbekannt'], by:'pilar',
  pilar:['Draußen tobt der Sturm. Heute Abend essen wir alle zusammen an einem Tisch.','Und später streiten zwei, die sich eigentlich mögen.'],
  merk:MERK_PERSPEKTIVE, merkRepeat:true,
  quiz:[
   {q:'Was sucht Izzy im Flur?', o:['Blaines Handy','Das Messer','Kassidys Pillen'], p:'S. 293–294', x:'Izzy sucht in den Schubladen und sogar in den Vasen.'},
   {q:'Wen sieht Izzy durchs Fenster?', o:['Ellison','Marlowe','Chloe'], p:'S. 294', x:'Ellison sieht sich um. Er will nicht, dass ihm jemand folgt.'},
   {q:'Wohin läuft er?', o:['Ins Pinienwäldchen','Zum Strand','Zur Fähre'], p:'S. 294', x:'Was er dort mitten im Sturm macht, weiß Izzy nicht.'},
   {q:'Wer überrascht Izzy an der Abstellkammer?', o:['Pilar','Detective Cates','Fergus'], p:'S. 295', x:'Izzy erschrickt so sehr, dass sie schreit.'},
   {q:'Welche Ausrede benutzt Izzy?', o:['Sie sucht Handtücher.','Sie sucht Kassidy.','Sie hat sich verlaufen.'], p:'S. 295', x:'In der Kammer liegen aber ganz viele Handtücher. Man kann sie nicht übersehen.'},
   {q:'Was haben Pilar und Izzy gemeinsam?', o:['Jemand aus ihrer Familie wurde abgeschoben.','Sie sind in Chicago geboren.','Sie wohnen in Harker.'], p:'S. 298 und 302', x:'Izzys Vater und ein Teil von Pilars Familie mussten das Land verlassen.'},
   {q:'Wann hat Izzy zuletzt mit ihrem Vater gesprochen?', o:['Vor acht Jahren','Vor acht Wochen','Letztes Weihnachten'], p:'S. 303', x:'Am Anfang hat er fast jeden Tag angerufen. Dann hat er sich nicht mehr gemeldet.'},
   {q:'Was schlägt Marlowe vor?', o:['Izzy soll zur Polizei gehen.','Sie sollen zusammen fliehen.','Sie sollen das Handy zerstören.'], p:'S. 304', x:'Izzy ist entsetzt. Genau das will sie verhindern.'},
   {q:'Was hätte Izzy am Ende lieber nicht getan?', o:['Das Messer mitgebracht','Marlowe geküsst','Nach dem Handy gesucht'], p:'S. 305', x:'Izzy denkt: Vielleicht wäre Blaine dann noch am Leben.'}
  ],
  tasks:[
   {type:'time', id:'z37', title:'Zeitleiste', izzy:'Was ist an diesem Tag schon passiert?',
    q:'Wann spielt Kapitel 37?', o:['Am Abend nach dem Spaziergang am Strand','Am Abend, an dem Blaine starb','Am Freitag, kurz vor der Abreise'], p:'S. 293',
    kap:'Kapitel 37', label:'Abendessen mit der Polizei. Izzy und Marlowe streiten.', when:'Tag 4', t:4.6},
   {type:'steps', id:'s37', title:'Handlungsschritte ordnen', izzy:'Bring die Ereignisse in die richtige Reihenfolge. Tippe die Karten nacheinander an.',
    items:['Izzy sucht im Flur nach Blaines Handy.','Izzy sieht, wie Ellison in den Wald läuft.','Pilar überrascht Izzy an der Abstellkammer.','Alle essen zusammen mit der Polizei zu Abend.','Izzy belauscht Pilar und Detective Cates.','Marlowe fragt Izzy, ob sie zur Polizei gehen will.','Marlowe geht, und Izzy bleibt allein in der Bibliothek.']},
   {type:'summary', id:'w37', title:'Inhaltsangabe schreiben', needs:'s37'},
   {type:'clues', id:'m37', title:'Zwei Meinungen', store:'none', izzy:'Izzy und Marlowe streiten: Soll Izzy zur Polizei gehen? Wer sagt was? Ordne die Karten zu.', persons:['izzy','marlowe'],
    after:{h:'Und was denkst du?', text:'Soll Izzy zur Polizei gehen? Schreibe zwei bis drei Sätze auf ein Blatt und begründe deine Meinung. Lege das Blatt danach in deine Mappe.', av:'Soll Izzy zur Polizei gehen? Schreibe zwei Sätze auf ein Blatt. Lege das Blatt danach in deine Mappe.',
     foerder:['Ich finde, Izzy soll zur Polizei gehen, weil …','Ich finde, Izzy soll nicht zur Polizei gehen, weil …'], avs:['Ich finde: Izzy soll …','Der Grund ist: …']},
    items:[
     {t:'Die Polizei soll das Ganze einfach vergessen.', a:'izzy', p:'S. 304'},
     {t:'Hast du schon daran gedacht, zur Polizei zu gehen?', a:'marlowe', p:'S. 304'},
     {t:'Du setzt die Zukunft von jemand anderem aufs Spiel.', a:'marlowe', p:'S. 304'},
     {t:'Die Wahrheit würde alles zerstören, wofür ich gearbeitet habe.', a:'izzy', p:'S. 304'}
    ]},
   {type:'clues', id:'c37', title:'Indizien sichern', izzy:'Ordne jedes Indiz der richtigen Person zu.', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe'],
    items:[
     {t:'Läuft mitten im Sturm heimlich in den Wald', a:'ellison', p:'S. 294'},
     {t:'Möchte Pilar fast etwas beichten', a:'izzy', p:'S. 296–297'},
     {t:'Wird wütend, als es um den verlorenen Diamanten geht', a:'marlowe', p:'S. 303'}
    ]},
   {type:'link', id:'l37', title:'Spuren verbinden', izzy:'Eine Spur ist auch ein Hinweis. Manche Spuren aus verschiedenen Kapiteln gehören zusammen. Finde sie.',
    items:[
     {src:'Kapitel 37, S. 295', q:'Izzy sagt zu Pilar, dass sie Handtücher sucht.', o:['Kapitel 30: Izzy sagt, dass sie in Blaines Schrank ein Kleid für Kassidy gesucht hat.','Kapitel 28: Izzy trifft Marlowe am Springbrunnen.','Kapitel 25: Izzy malt ein Herz auf einen Becher.'], x:'Beides ist erfunden. Izzy fällt schnell eine Ausrede ein, wenn jemand sie erwischt.'}
    ]},
   {type:'traits', id:'f37', title:'Figurenmappe: Izzy', person:'izzy', izzy:'Sammle neue Belege über Izzy. Ordne jede Textstelle einem Bereich zu.',
    items:[
     {t:'Hat früher in Chicago gewohnt', a:'leben', p:'S. 298'},
     {t:'Versteckt sich schnell hinter einem Vorhang', a:'verhalten', p:'S. 294'},
     {t:'Hat starke Schuldgefühle', a:'innen', p:'S. 297'}
    ]},
   {type:'bericht', id:'eb37', title:"Ermittlungsbericht: Die zweiten Verhöre", kap:"Die Kapitel 28, 30, 32, 34, 36 und 37", um:"dem vierten Tag und den zweiten Verhören", punkte:[[28, ["Izzy und Marlowe geben zu, dass sie oft aneinander gedacht haben.", "Marlowe sagt, dass er vom Geheimgang weiß."]], [30, ["Fergus gibt zu, dass er etwas mit Ellison hatte.", "Izzy erfindet eine Erklärung für ihre Fingerabdrücke."]], [32, ["Marlowe gibt zu, dass er nachts in Blaines Zimmer war.", "Chloe gibt zu, dass sie eine Beziehung mit Blaine hatte."]], [34, ["Detective Cates fragt nach Blaines zweitem Handy."]], [36, ["Izzy küsst Marlowe am Strand."]], [37, ["Izzy sucht im Haus nach Blaines Handy.", "Izzy und Marlowe streiten, und Marlowe lässt sie allein."]]],
    foerder:{text:"Die Kapitel 28, 30, 32, 34, 36 und 37 des Romans „Suddenly a Murder“ von Lauren Muñoz handeln vom vierten Tag auf der Insel. Izzy trifft {0} im Rosengarten. Die beiden merken, dass sie sich {1}. Dann verhört die {2} alle noch einmal. Marlowe gibt zu, dass er nachts in Blaines {3} war. Chloe gibt zu, dass sie eine {4} mit Blaine hatte. Am Strand {5} Izzy Marlowe. Am Abend {6} die beiden.", gaps:["Marlowe", "mögen", "Polizei", "Zimmer", "Beziehung", "küsst", "streiten"], wrong:["Nestor", "hassen", "Feuerwehr", "Auto", "Wette", "schlägt", "tanzen"]}}
  ]},
 {id:'a38', title:'Akte 38', sub:'Kapitel 38', pages:'S. 306–315', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe','unbekannt'], by:'pilar',
  pilar:['Wir haben Ergebnisse aus dem Labor. Und wir haben neue Fragen.','Diesmal geht es um etwas Kleines, das glitzert.'],
  merk:MERK_PERSPEKTIVE, merkRepeat:true,
  quiz:[
   {q:'Was hat Izzy in der Nacht getan?', o:['Sie hat heimlich telefoniert.','Sie hat das Handy gefunden.','Sie hat das Haus verlassen.'], p:'S. 306', x:'Izzy hat angerufen, ohne ihren Namen zu sagen. Das nennt man anonym.'},
   {q:'Welche gute Nachricht hat Detective Cates?', o:['Morgen können alle abreisen.','Der Täter ist gefunden.','Das Messer ist wieder da.'], p:'S. 308', x:'Der Sturm soll bis morgen früh vorbei sein.'},
   {q:'Wer will keine Fragen mehr beantworten?', o:['Ellison','Fergus','Chloe'], p:'S. 308', x:'Seine Mutter hat ihm dazu geraten.'},
   {q:'Wer meldet sich zuerst für das Verhör?', o:['Chloe','Fergus','Kassidy'], p:'S. 309', x:'Chloe will es schnell hinter sich bringen.'},
   {q:'Wonach fragt die Polizei alle drei?', o:['Nach Diamanten','Nach Drogen','Nach Schlüsseln'], p:'S. 310–314', x:'Die Polizei macht eine Liste mit allen Diamanten, die in dieser Woche im Haus waren.'},
   {q:'Was sagt Chloe über Blaines Uhr?', o:['Fergus durfte sie nicht einmal anfassen.','Fergus hat sie gekauft.','Die Uhr war kaputt.'], p:'S. 311', x:'Blaine hat die Uhr von seinem Vater zum achtzehnten Geburtstag bekommen.'},
   {q:'Was soll nach dem Abendessen passieren?', o:['Ein letztes Treffen in der Bibliothek','Eine Durchsuchung der Zimmer','Eine Party für Blaine'], p:'S. 311', x:'Die Ermittler wollen allen sagen, was sie herausgefunden haben.'},
   {q:'Wie ist die Stimmung von Fergus?', o:['Er ist voller Hoffnung.','Er ist voller Angst.','Er ist voller Wut.'], p:'S. 312', x:'Izzy wundert sich. In den letzten Tagen war Fergus ganz anders.'},
   {q:'Wo wurde ein Diamant gefunden?', o:['In einer Wunde von Blaine','Unter Blaines Bett','Im Garten'], p:'S. 314', x:'Wie er dorthin gekommen ist, sagt Detective Cates nicht.'}
  ],
  tasks:[
   {type:'time', id:'z38', title:'Zeitleiste', izzy:'Achte auf den ersten Satz im Kapitel.',
    q:'Wann spielt Kapitel 38?', o:['Am Morgen nach dem Streit zwischen Izzy und Marlowe','Am Morgen nach Blaines Tod','Am Morgen der Abreise'], p:'S. 306',
    kap:'Kapitel 38', label:'Chloe, Fergus und Kassidy werden nach Diamanten gefragt.', when:'Tag 5', t:5.1},
   {type:'steps', id:'s38', title:'Handlungsschritte ordnen', izzy:'Bring die Ereignisse in die richtige Reihenfolge. Tippe die Karten nacheinander an.',
    items:['Izzy und Kassidy schauen auf die Sturmwolken.','Detective Cates sagt, dass morgen alle abreisen können.','Ellison will keine Fragen mehr beantworten.','Chloe zählt auf, wer Diamanten hatte.','Fergus zeigt der Polizei sein Etui.','Kassidy erfährt vom Diamanten in der Wunde.','Pilar will allen auf der Insel die Wahrheit sagen.']},
   {type:'summary', id:'w38', title:'Inhaltsangabe schreiben', needs:'s38'},
   {type:'clues', id:'d38', title:'Die Spur der Diamanten', store:'none', izzy:'Die Polizei macht eine Liste mit allen Schmuckstücken. Wer hatte in dieser Woche was? Ordne die Karten zu.', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe'],
    after:{h:'Denk nach', text:'In einer Wunde von Blaine lag ein Diamant. Von welchem Schmuckstück könnte er sein? Schreibe deine Vermutung mit einer Begründung auf ein Blatt. Lege das Blatt danach in deine Mappe.', av:'In Blaines Wunde war ein Diamant. Von wem ist er? Was glaubst du? Schreibe zwei Sätze auf ein Blatt. Lege das Blatt danach in deine Mappe.',
     foerder:['Ich vermute, der Diamant ist von …','Das könnte sein, weil …'], avs:['Ich glaube: Der Diamant ist von …','Der Grund ist: …']},
    items:[
     {t:'Eine Kette mit Diamanten', a:'chloe', p:'S. 310'},
     {t:'Manschettenknöpfe mit Diamanten', a:'marlowe', p:'S. 310'},
     {t:'Ein Diamantring von einem Wettkampf', a:'ellison', p:'S. 310'},
     {t:'Eine Armbanduhr mit Diamanten', a:'blaine', p:'S. 310'},
     {t:'Ein Diamantarmband von der Großmutter', a:'kassidy', p:'S. 314'},
     {t:'Ein Etui mit unechten Steinen', a:'fergus', p:'S. 313'}
    ]},
   {type:'verhoer', id:'v38', title:'Verhörraum: Chloe, Teil 3', person:'chloe', drei:true, izzy:'Chloe will es schnell hinter sich bringen. Passt das, was sie sagt, zu den anderen Aussagen?',
    fazit:'Wem glaubst du bei der Uhr: Chloe oder Fergus? Begründe deine Meinung.',
    items:[
     {q:'Haben Sie an dem Abend Schmuck getragen?', ans:'Ja, meine Kette. Ich nehme sie nie ab.', offen:true, p:'S. 310', x:'Die Polizei sieht sich die Kette an. Ob Chloe sie wirklich nie abnimmt, wissen wir nicht.'},
     {q:'Haben Sie Fergus je mit Blaines Uhr gesehen?', ans:'Ganz sicher nicht. Fergus durfte sie nicht einmal anfassen.', o:['Kapitel 30: Fergus sagt, dass er die Uhr für Blaine verstecken sollte.','Kapitel 20: Fergus kennt Blaine seit der ersten Klasse.','Kapitel 33: Fergus sitzt mit Ellison am Feuer.'], p:'S. 248', x:'Fergus sagt etwas anderes. Außerdem steckte ein Haar von ihm in der Uhr. Vielleicht wusste Chloe nichts davon.', c:'Sagt über Blaines Uhr etwas anderes als Fergus', cp:'S. 311'},
     {q:'Wer hatte in dieser Woche noch Diamanten?', ans:'Marlowe. Er trug Manschettenknöpfe mit Diamanten.', ok:true, p:'S. 263', x:'In Kapitel 32 sagt auch Marlowe, dass an seinem Knopf ein Diamant war.'}
    ]},
   {type:'clues', id:'c38', title:'Indizien sichern', izzy:'Ordne jedes Indiz der richtigen Person zu.', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe'],
    items:[
     {t:'Will nicht gemerkt haben, dass ein Diamant verloren ging', a:'marlowe', p:'S. 312'},
     {t:'Laut Polizei stimmt auch mit der eigenen Mutter etwas nicht', a:'kassidy', p:'S. 315'}
    ]},
   {type:'link', id:'l38', title:'Spuren verbinden', izzy:'Eine Spur ist auch ein Hinweis. Manche Spuren aus verschiedenen Kapiteln gehören zusammen. Finde sie.',
    items:[
     {src:'Kapitel 38, S. 314', q:'In einer Wunde von Blaine lag ein Diamant.', o:['Kapitel 32: An Marlowes Manschettenknopf fehlt der Diamant.','Kapitel 36: Izzy und Marlowe gehen an den Strand.','Kapitel 25: Marlowe bestellt einen Karamell-Latte.'], x:'Vielleicht gehören beide Spuren zusammen. Ein Beweis ist das noch nicht. In dieser Woche waren viele Diamanten im Haus.'}
    ]}
  ]},
 {id:'a39', title:'Akte 39', sub:'Kapitel 39', pages:'S. 316–322', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe','unbekannt'], by:'pilar',
  pilar:['Die letzten beiden Verhöre: Izzy Morales und Marlowe West.','Danach wissen wir genug. Und du?'],
  merk:MERK_PERSPEKTIVE, merkRepeat:true,
  quiz:[
   {q:'Wovor hat Caye Angst?', o:['Vor Blitzen','Vor Hunden','Vor Wasser'], p:'S. 316', x:'Bei Gewitter singt Izzy ihr ein Lied vor. Das beruhigt sie.'},
   {q:'Was passiert, als Izzy von Caye erzählt?', o:['Pilar kommen die Tränen.','Detective Cates lacht.','Pilar verlässt den Raum.'], p:'S. 316–317', x:'Pilar sagt, dass Geschwister ein großes Geschenk sind.'},
   {q:'Wonach fragt Detective Cates Izzy?', o:['Nach der Schülerzeitung','Nach ihrem Schmuck','Nach Marlowe'], p:'S. 317', x:'Er will wissen, wann sich das Team getroffen hat.'},
   {q:'Hat Izzy schon einmal Anzeige bei der Polizei erstattet? Was antwortet sie?', o:['„Nein, noch nie.“','„Ja, gegen Blaine.“','Sie sagt nichts.'], p:'S. 317', x:'Bei dieser Frage wird Izzy ganz heiß.'},
   {q:'Warum glaubt Marlowe nicht, dass Izzy es war?', o:['Sie würde ihre Schwester nicht alleinlassen.','Sie ist zu ängstlich.','Sie war die ganze Nacht bei ihm.'], p:'S. 319', x:'Marlowe sagt aber auch: Izzy würde für die Menschen, die sie liebt, viel tun.'},
   {q:'Was gesteht Izzy Marlowe?', o:['Sie hat die Polizei angerufen.','Sie hat Blaines Handy.','Sie hat gelogen, wo sie wohnt.'], p:'S. 319', x:'Worum es bei dem Anruf ging, erfahren wir noch nicht genau.'},
   {q:'Wo wurde Marlowes Diamant laut Detective Cates gefunden?', o:['In Blaines Zimmer','Am Strand','In der Bibliothek'], p:'S. 321', x:'Marlowe möchte ihn zurückhaben. Aber der Diamant ist jetzt ein Beweismittel.'},
   {q:'Wer wartet am Ende auf Izzy?', o:['Pilar','Marlowe','Kassidy'], p:'S. 322', x:'Izzy kommt aus dem Geheimgang. Pilar sitzt da und lächelt.'}
  ],
  tasks:[
   {type:'time', id:'z39', title:'Zeitleiste', izzy:'Wer war direkt vorher im Verhör?',
    q:'Wann spielt Kapitel 39?', o:['Am selben Vormittag wie Kapitel 38','Am Abend vor Kapitel 38','Einen Tag nach Kapitel 38'], p:'S. 316 und 322',
    kap:'Kapitel 39', label:'Izzy und Marlowe werden befragt. Pilar erwischt Izzy.', when:'Tag 5', t:5.2},
   {type:'steps', id:'s39', title:'Handlungsschritte ordnen', izzy:'Bring die Ereignisse in die richtige Reihenfolge. Tippe die Karten nacheinander an.',
    items:['Izzy erzählt im Verhör von Caye und den Blitzen.','Detective Cates fragt nach der Schülerzeitung.','Marlowe entschuldigt sich bei Izzy.','Izzy erzählt Marlowe von ihrem Anruf bei der Polizei.','Izzy und Marlowe küssen sich.','Marlowe wird nach seinem Diamanten gefragt.','Pilar wartet in der Bibliothek auf Izzy.']},
   {type:'summary', id:'w39', title:'Inhaltsangabe schreiben', needs:'s39'},
   {type:'verhoer', id:'v39i', title:'Verhörraum: Izzy, Teil 3', person:'izzy', drei:true, izzy:'Diesmal geht es bei Izzy nicht um Diamanten. Sagt sie alles, was sie weiß?',
    items:[
     {q:'Was haben Sie bei der Schülerzeitung gemacht?', ans:'Ich war Chefredakteurin.', ok:true, p:'S. 53', x:'Das wissen wir schon aus Kapitel 5.'},
     {q:'Haben Sie je Anzeige bei der Polizei erstattet?', ans:'Nein, noch nie.', weg:true, o:['Kapitel 38: Izzy hat in der Nacht heimlich telefoniert.','Kapitel 36: Izzy geht mit Marlowe an den Strand.','Kapitel 28: Izzy geht im Garten spazieren.'], p:'S. 306', x:'Izzy hat nachts die Polizei angerufen. Den Ermittlern sagt sie das nicht.'}
    ]},
   {type:'verhoer', id:'v39m', title:'Verhörraum: Marlowe, Teil 3', person:'marlowe', drei:true, izzy:'Marlowe bleibt ganz ruhig. Was kann man prüfen und was nicht?',
    fazit:'Der Diamant lag in Blaines Zimmer. Macht das Marlowe verdächtig? Begründe deine Meinung.',
    items:[
     {q:'Wo haben Sie den Diamanten verloren?', ans:'Das weiß ich nicht. Ich habe mein ganzes Zimmer durchsucht.', offen:true, p:'S. 320', x:'Niemand hat gesehen, wie Marlowe den Diamanten verloren hat.'},
     {q:'Haben Sie mit Blaine über Ihren Bruder geredet?', ans:'Ja. Dabei habe ich aus dem Fenster gesehen.', ok:true, p:'S. 261–262', x:'Von dem Gespräch hat Marlowe schon im zweiten Verhör erzählt.'}
    ]},
   {type:'clues', id:'c39', title:'Indizien sichern', izzy:'Ordne jedes Indiz der richtigen Person zu.', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe'],
    items:[
     {t:'Der verlorene Diamant ist jetzt ein Beweismittel', a:'marlowe', p:'S. 321'},
     {t:'Hat nachts anonym die Polizei angerufen', a:'izzy', p:'S. 306 und 319'}
    ]},
   {type:'link', id:'l39', title:'Spuren verbinden', izzy:'Eine Spur ist auch ein Hinweis. Manche Spuren aus verschiedenen Kapiteln gehören zusammen. Finde sie.',
    items:[
     {src:'Kapitel 39, S. 322', q:'Pilar sitzt in der Bibliothek, als Izzy aus dem Geheimgang kommt.', o:['Kapitel 28: Marlowe weiß, dass Izzy im Geheimgang gelauscht hat.','Kapitel 25: Marlowe kommt jeden Sonntag in die Buchhandlung.','Kapitel 23: Kassidy bekommt eine Yacht.'], x:'Izzy glaubt, dass ihr Versteck geheim ist. Marlowe hat es aber schon herausgefunden. Und jetzt auch Pilar?'}
    ]}
  ]},
 {id:'a40', title:'Akte 40', sub:'Kapitel 40', pages:'S. 323–336', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe','unbekannt'], by:'pilar',
  pilar:['Ich habe Izzy erwischt. Jetzt reden wir unter vier Augen.','Sie erzählt mir vom Tag des Mordes. Und ich muss ihr auch etwas sagen.'],
  merk:MERK_PERSPEKTIVE, merkRepeat:true,
  quiz:[
   {q:'Wusste Pilar, dass Izzy die Verhöre belauscht?', o:['Ja, die ganze Zeit.','Nein, erst seit heute.','Nein, Marlowe hat es verraten.'], p:'S. 323', x:'Pilar hat Izzy gehört. Sie hat aber nichts gesagt.'},
   {q:'Woher weiß Pilar, wer die heimliche Liste geschrieben hat?', o:['Jemand hat die Handschriften verglichen.','Auf der Liste waren Fingerabdrücke.','Kassidy hat es ihr gesagt.'], p:'S. 323', x:'Alle mussten vor der Reise ein Formular ausfüllen. So hatte Pilar Izzys Handschrift.'},
   {q:'Was hilft Pilar beim Lösen von Mordfällen am meisten?', o:['Der genaue Ablauf des Tages','Geheime Motive','Gerüchte'], p:'S. 324', x:'Pilar sagt: Alles dreht sich um die Zeit.'},
   {q:'Was verschweigt Izzy Pilar?', o:['Dass sie in Blaines Zimmer war','Dass sie gebadet hat','Dass sie einen Streit gehört hat'], p:'S. 327', x:'Izzy behauptet, dass sie in ihrem Zimmer gelesen hat.'},
   {q:'Wann starb Blaine laut Izzy vermutlich?', o:['Zwischen 16:15 Uhr und 18:30 Uhr','Vor dem Ausflug an den Strand','Nach 20 Uhr'], p:'S. 328–329', x:'Blaine hatte schon geduscht, war aber noch nicht angezogen.'},
   {q:'Was sagt Pilar über das Messer?', o:['Jemand hat es mit auf die Insel gebracht.','Es stammt aus der Küche.','Die Polizei hat es gefunden.'], p:'S. 329–330', x:'Kein Messer aus Ashwood Manor fehlt. Und keins passt zu den Wunden.'},
   {q:'Wen hat Pilar vor acht Jahren gesucht?', o:['Izzy und Caye','Izzys Vater','Marlowes Bruder'], p:'S. 330–331', x:'Izzys Vater hatte Pilar darum gebeten.'},
   {q:'Warum konnte der Vater seine Töchter nicht finden?', o:['Die Mutter zog um und sagte es ihm nicht.','Er hat nie nach ihnen gesucht.','Izzy hat ihren Namen geändert.'], p:'S. 331', x:'Izzy hat immer geglaubt, dass ihr Vater nichts mehr von ihnen wissen will. Das stimmt nicht.'},
   {q:'Was ist mit Izzys Vater?', o:['Er ist vor zwei Jahren gestorben.','Er lebt in Chicago.','Er wartet an der Fähre.'], p:'S. 334', x:'Izzy wollte ihn später selbst suchen und ihm viele Fragen stellen.'},
   {q:'Warum hat Pilar trotzdem weitergesucht?', o:['Sie hat es Izzys Tante versprochen.','Sie bekam viel Geld dafür.','Detective Cates wollte es.'], p:'S. 336', x:'Izzys Tante Noemí ist Pilars beste Freundin.'}
  ],
  tasks:[
   {type:'time', id:'z40', title:'Zeitleiste', izzy:'Wie hat Kapitel 39 geendet?',
    q:'Wann spielt Kapitel 40?', o:['Direkt nach Kapitel 39, zur Mittagszeit','Am Abend vor Kapitel 39','Am Tag der Abreise'], p:'S. 322–323',
    kap:'Kapitel 40', label:'Izzy erfährt von Pilar die Wahrheit über ihren Vater.', when:'Tag 5', t:5.3},
   {type:'steps', id:'s40', title:'Handlungsschritte ordnen', izzy:'Bring die Ereignisse in die richtige Reihenfolge. Tippe die Karten nacheinander an.',
    items:['Pilar verrät, dass sie Izzy schon lange gehört hat.','Izzy erzählt, wie der Tag des Mordes abgelaufen ist.','Izzy und Pilar überlegen, wann Blaine gestorben ist.','Pilar sagt, dass sie Izzys Vater kannte.','Izzy erfährt, dass ihre Mutter sie angelogen hat.','Izzy erfährt, dass ihr Vater tot ist.','Pilar erzählt von Izzys Tante Noemí.']},
   {type:'summary', id:'w40', title:'Inhaltsangabe schreiben', needs:'s40'},
   {type:'steps', id:'t40', title:'Der Tag des Mordes', izzy:'Mir hilft es immer, einen Tag Schritt für Schritt durchzugehen. Ordne, was am Tag des Mordes passiert ist. Izzy erzählt es auf S. 325–328.',
    zeit:{'Alle frühstücken.':'ca. 9 Uhr','Marlowe redet mit Blaine in dessen Zimmer.':'nach dem Frühstück','Kassidy gerät im Meer in Gefahr.':'am Nachmittag','Alle gehen vom Strand auf ihre Zimmer.':'ca. 15 Uhr','Chloe und Blaine streiten in der Bibliothek.':'15:30 Uhr','Blaine geht duschen.':'kurz vor 16 Uhr','Izzy und Kassidy gehen nach unten.':'19:15 Uhr','Marlowe klopft bei Blaine, aber niemand öffnet.':'19:30 Uhr'},
    items:['Alle frühstücken.','Marlowe redet mit Blaine in dessen Zimmer.','Kassidy gerät im Meer in Gefahr.','Alle gehen vom Strand auf ihre Zimmer.','Chloe und Blaine streiten in der Bibliothek.','Blaine geht duschen.','Izzy und Kassidy gehen nach unten.','Marlowe klopft bei Blaine, aber niemand öffnet.']},
   {type:'verhoer', id:'v40', title:'Verhörraum: Izzy, Teil 4', person:'izzy', drei:true, izzy:'Diesmal war ich mit Izzy allein. Hat sie mir alles gesagt?',
    items:[
     {q:'Was haben Sie um halb vier gehört?', ans:'Chloe und Blaine haben sich gestritten.', ok:true, p:'S. 113–114', x:'In Kapitel 12 belauscht Izzy diesen Streit im Geheimgang.'},
     {q:'Was haben Sie danach gemacht?', ans:'Ich bin in mein Zimmer gegangen und habe gelesen.', weg:true, o:['Kapitel 12: Izzy schleicht mit dem Messer in Blaines Zimmer.','Kapitel 8: Izzy schaut beim Tennis zu.','Kapitel 36: Izzy geht mit Marlowe an den Strand.'], p:'S. 116–117', x:'Izzy war zuerst in Blaines Zimmer. Das sagt sie Pilar nicht.', c:'Verschweigt Pilar den Besuch in Blaines Zimmer', cp:'S. 327'},
     {q:'Haben Sie im Bad etwas gehört?', ans:'Nein. Die Rohre waren zu laut.', offen:true, p:'S. 328', x:'Niemand war mit Izzy im Bad. Es gibt keinen Beweis dafür und keinen dagegen.'}
    ]},
   {type:'clues', id:'c40', title:'Indizien sichern', izzy:'Ordne jedes Indiz der richtigen Person zu.', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe'],
    items:[
     {t:'War schon vor dem Strand in Blaines Zimmer', a:'marlowe', p:'S. 325'},
     {t:'Zögert lange bei der Frage nach dem Titel eines Buches', a:'izzy', p:'S. 327–328'}
    ]},
   {type:'link', id:'l40', title:'Spuren verbinden', izzy:'Eine Spur ist auch ein Hinweis. Manche Spuren aus verschiedenen Kapiteln gehören zusammen. Finde sie.',
    items:[
     {src:'Kapitel 40, S. 330–331', q:'Pilar hat jahrelang nach Izzy und Caye gesucht.', o:['Kapitel 37: Pilar erzählt von einem Fall in Chicago, bei dem jemand vermisst wurde.','Kapitel 36: Marlowe erklärt, dass er Wörter schmecken kann.','Kapitel 33: Ellison sitzt mit Fergus am Feuer.'], x:'Der Fall in Chicago war also der Fall von Izzys Familie.'},
     {src:'Kapitel 40, S. 336', q:'Izzys Tante ist Pilars beste Freundin.', o:['Kapitel 39: Pilar kommen die Tränen, als Izzy von Caye erzählt.','Kapitel 38: Chloe sagt, dass sie ihre Kette nie abnimmt.','Kapitel 35: Kassidy lädt Marlowe ein.'], x:'Jetzt verstehen wir, warum Pilar so traurig war.'}
    ]}
  ]},
 {id:'a41', title:'Akte 41', sub:'Kapitel 41', pages:'S. 337–345', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe','unbekannt'], by:'pilar',
  pilar:['Der letzte Abend in Ashwood Manor. Um zehn Uhr treffen wir uns alle in der Bibliothek.','Vorher musst du dich entscheiden: Wer war es?'],
  merk:MERK_PERSPEKTIVE, merkRepeat:true,
  quiz:[
   {q:'Wie heißt Izzys Tante?', o:['Noemí','María','Cara'], p:'S. 337', x:'Izzy wusste bis heute nicht, dass sie eine Tante hat.'},
   {q:'Wie redet Kassidy über Izzys Mutter?', o:['Sie nimmt sie in Schutz.','Sie beschimpft sie.','Sie lacht über sie.'], p:'S. 337–338', x:'Kassidy sagt, dass Izzys Mutter viel durchmachen musste.'},
   {q:'Wozu will die Tante Izzy und Caye einladen?', o:['Zu einem Sommer in Mexiko','Zu einer Hochzeit','Zu einem Studium in Mexiko'], p:'S. 338', x:'Ihr Haus soll so werden, dass Caye mit dem Rollstuhl überall hinkommt.'},
   {q:'Was sieht Kassidy zum ersten Mal?', o:['Izzy weint.','Izzy lügt.','Izzy tanzt.'], p:'S. 339', x:'Izzy weint um ihren Vater, um Caye und wegen ihrer Mutter.'},
   {q:'Wie ziehen sich Izzy und Kassidy an?', o:['Wie zwei Filmstars','Ganz in Schwarz','In Jeans und T-Shirt'], p:'S. 340–341', x:'Einen Abend lang wollen sie Marla und Cara sein.'},
   {q:'Wo erwarten die Ermittler alle um zehn Uhr?', o:['In der Bibliothek','Am Strand','Im Salon'], p:'S. 341', x:'Dort soll das letzte Treffen stattfinden.'},
   {q:'Wofür entschuldigt sich Chloe?', o:['Für ein Gespräch mit Izzy','Für den Streit beim Tennis','Für eine Lüge bei der Polizei'], p:'S. 342', x:'Auch Izzy entschuldigt sich bei Chloe.'},
   {q:'Wer lacht wieder zusammen?', o:['Fergus und Ellison','Marlowe und Fergus','Chloe und Kassidy'], p:'S. 343', x:'Chloe ist überrascht. Sie dachte, dass die beiden sich hassen.'},
   {q:'Was weckt Izzys Erinnerung?', o:['Ein Glitzern','Ein Geräusch','Ein Geruch'], p:'S. 344', x:'Das Kerzenlicht spiegelt sich in einem Glas.'},
   {q:'Wohin rennt Izzy am Ende?', o:['Zur Schublade am Nachttisch','In Blaines Zimmer','In den Geheimgang'], p:'S. 345', x:'Izzy nimmt etwas aus der Schublade. Was es ist, steht noch nicht im Text.'}
  ],
  tasks:[
   {type:'time', id:'z41', title:'Zeitleiste', izzy:'Was sollte nach dem Abendessen passieren?',
    q:'Wann spielt Kapitel 41?', o:['Am letzten Abend, vor dem Treffen in der Bibliothek','Am ersten Abend auf der Insel','Nach der Abreise von der Insel'], p:'S. 340–341',
    kap:'Kapitel 41', label:'Der letzte Abend. Izzy erinnert sich und rennt zur Schublade.', when:'Tag 5', t:5.6},
   {type:'steps', id:'s41', title:'Handlungsschritte ordnen', izzy:'Bring die Ereignisse in die richtige Reihenfolge. Tippe die Karten nacheinander an.',
    items:['Izzy erzählt Kassidy von ihrer Tante.','Izzy weint, und Kassidy tröstet sie.','Izzy und Kassidy ziehen sich schick an.','Die sechs essen zum letzten Mal zusammen.','Ein Glitzern weckt eine Erinnerung in Izzy.','Mr Jimenez ruft alle in die Bibliothek.','Izzy rennt nach oben und öffnet die Schublade.']},
   {type:'summary', id:'w41', title:'Inhaltsangabe schreiben', needs:'s41'},
   {type:'clues', id:'c41', title:'Indizien sichern', izzy:'Ordne jedes Indiz der richtigen Person zu.', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe'],
    items:[
     {t:'Hat Angst, dass Pilar die eigene Tat entdeckt', a:'izzy', p:'S. 341'},
     {t:'Schämt sich für die Liebe zu Blaine', a:'chloe', p:'S. 343'}
    ]},
   {type:'link', id:'l41', title:'Spuren verbinden', izzy:'Eine Spur ist auch ein Hinweis. Manche Spuren aus verschiedenen Kapiteln gehören zusammen. Finde sie.',
    items:[
     {src:'Kapitel 41, S. 343', q:'Fergus und Ellison lachen beim Essen zusammen.', o:['Kapitel 38: Fergus ist im Verhör plötzlich voller Hoffnung.','Kapitel 33: Fergus sagt, dass er Marlowe hasst.','Kapitel 8: Fergus spielt Tennis gegen Marlowe.'], x:'Zwischen den beiden hat sich etwas verändert. Vielleicht war Fergus deshalb so fröhlich.'}
    ]},
   {type:'rels', id:'r41', title:'Beziehungen im Wandel', izzy:'Am letzten Abend ist vieles anders als am Anfang. Deine Antworten verändern die Figurenkonstellation.', items:[
     {a:'fergus', b:'ellison', q:'Wie stehen Fergus und Ellison jetzt zueinander?', o:['Sie verstehen sich wieder.','Sie streiten laut.','Sie reden nicht miteinander.'], c:'g', l:'versöhnt', p:'S. 343'},
     {a:'izzy', b:'chloe', q:'Was ist zwischen Izzy und Chloe passiert?', o:['Sie haben sich versöhnt.','Sie haben sich neu gestritten.','Sie gehen sich aus dem Weg.'], c:'g', l:'versöhnt', p:'S. 342–343'}]},
   {type:'traits', id:'f41', title:'Figurenmappe: Izzy', person:'izzy', izzy:'Izzy hat sich verändert. Heute kommt zum ersten Mal der Bereich „Entwicklung“ dran. Er zeigt, wie sich eine Figur im Laufe der Geschichte verändert.',
    items:[
     {t:'Dachte früher, dass ihr Vater sie verlassen hat. Jetzt kennt sie die Wahrheit', a:'entw', p:'S. 339'},
     {t:'Kann ihre Mutter trotz der Lüge nicht hassen', a:'innen', p:'S. 339'},
     {t:'Rennt plötzlich die Treppe hinauf', a:'verhalten', p:'S. 345'}
    ]},
   {type:'endverdacht', id:'e41', title:'Mein endgültiger Verdacht', izzy:['Gleich beginnt das letzte Treffen. Lies noch nicht weiter! Lege dich zuerst fest: Wer hat Blaine getötet?','Izzy hat sich an etwas erinnert. Du auch?'], persons:['izzy','kassidy','chloe','fergus','ellison','marlowe']},
   {type:'bericht', id:'eb41', title:"Ermittlungsbericht: Die Spur der Diamanten", kap:"Die Kapitel 38 bis 41", um:"dem fünften Tag und der Spur der Diamanten", punkte:[[38, ["Die Polizei fragt alle nach Diamanten.", "Kassidy erfährt vom Diamanten in der Wunde."]], [39, ["Marlowe entschuldigt sich bei Izzy.", "Marlowe wird nach seinem Diamanten gefragt."]], [40, ["Izzy erzählt Pilar, wie der Tag des Mordes abgelaufen ist.", "Izzy erfährt, dass ihre Mutter gelogen hat und dass ihr Vater tot ist."]], [41, ["Die sechs essen zum letzten Mal zusammen.", "Ein Glitzern weckt eine Erinnerung in Izzy.", "Izzy rennt nach oben und öffnet die Schublade."]]],
    foerder:{text:"Die Kapitel 38 bis 41 des Romans „Suddenly a Murder“ von Lauren Muñoz handeln vom fünften Tag auf der Insel. Die Polizei fragt alle nach {0}. Marlowe {1} sich bei Izzy. Danach spricht Izzy lange mit {2}. Sie erfährt, dass ihr {3} tot ist. Am Abend essen alle zum letzten Mal {4}. Ein {5} weckt eine Erinnerung in Izzy. Sie rennt nach oben und öffnet eine {6}.", gaps:["Diamanten", "entschuldigt", "Pilar", "Vater", "zusammen", "Glitzern", "Schublade"], wrong:["Schuhen", "bewirbt", "June", "Hund", "allein", "Lied", "Flasche"]}}
  ]}
];

// Worterklärungen: Das Wort wird im Text unterstrichen, Antippen öffnet die Erklärung.
const GLOSSAR = {
 affaere:{w:'Affäre', re:/Affären?/, text:['Eine <b>Affäre</b> ist eine heimliche Liebesbeziehung.','Oft hat eine der beiden Personen schon eine feste Partnerin oder einen festen Partner.']},
 motiv:{w:'Motiv', re:/Motiv(?:en|e|s)?(?![a-zäöüß])/, text:['Ein <b>Motiv</b> ist der Grund, warum jemand eine Tat begeht.','<b>Beispiel:</b> Tim hat den Kuchen genommen, weil er Hunger hatte. Hunger ist sein Motiv.']},
 prolog:{w:"Prolog", re:/[A-Za-zÄÖÜäöüß]*Prolog[A-Za-zÄÖÜäöüß]*/, text:["Der <b>Prolog</b> ist ein kurzes Stück vor dem ersten Kapitel."]},
 yacht:{w:"Yacht", re:/[A-Za-zÄÖÜäöüß]*Yacht[A-Za-zÄÖÜäöüß]*/, text:["Eine <b>Yacht</b> ist ein großes, teures Schiff für Ausflüge."]},
 apartment:{w:"Apartmenthaus", re:/[A-Za-zÄÖÜäöüß]*Apartmenthaus[A-Za-zÄÖÜäöüß]*/, text:["Ein <b>Apartmenthaus</b> ist ein großes Haus mit vielen Wohnungen."]},
 stipendium:{w:"Stipendium", re:/[A-Za-zÄÖÜäöüß]*Stipendi[A-Za-zÄÖÜäöüß]*/, text:["Ein <b>Stipendium</b> ist Geld für die Ausbildung. Man bekommt es zum Beispiel für sehr gute Noten."]},
 verbittert:{w:"verbittert", re:/[A-Za-zÄÖÜäöüß]*[Vv]erbittert[A-Za-zÄÖÜäöüß]*/, text:["<b>Verbittert</b> heißt: enttäuscht und wütend, oft schon lange."]},
 lacrosse:{w:"Lacrosse", re:/[A-Za-zÄÖÜäöüß]*Lacrosse[A-Za-zÄÖÜäöüß]*/, text:["<b>Lacrosse</b> ist ein Ballsport aus Nordamerika. Man fängt und wirft den Ball mit einem Schläger, der ein Netz hat."]},
 ampulle:{w:"Ampulle", re:/[A-Za-zÄÖÜäöüß]*Ampulle[A-Za-zÄÖÜäöüß]*/, text:["Eine <b>Ampulle</b> ist ein kleines Glasröhrchen. Darin ist oft Medizin."]},
 piesacken:{w:"piesacken", re:/[A-Za-zÄÖÜäöüß]*piesack[A-Za-zÄÖÜäöüß]*/, text:["<b>Piesacken</b> heißt: jemanden immer wieder ärgern."]},
 prohibition:{w:"Prohibition", re:/[A-Za-zÄÖÜäöüß]*Prohibition[A-Za-zÄÖÜäöüß]*/, text:["Die <b>Prohibition</b> war eine Zeit in den USA (1920 bis 1933). Damals war Alkohol verboten."]},
 untreue:{w:"Untreue", re:/[A-Za-zÄÖÜäöüß]*[Uu]ntreu[A-Za-zÄÖÜäöüß]*/, text:["<b>Untreu</b> ist jemand, der seine Partnerin oder seinen Partner betrügt."]},
 salon:{w:"Salon", re:/[A-Za-zÄÖÜäöüß]*Salon[A-Za-zÄÖÜäöüß]*/, text:["Der <b>Salon</b> ist ein großes, schönes Wohnzimmer. Hier trifft man sich mit Gästen."]},
 cocktail:{w:"Cocktailstunde", re:/[A-Za-zÄÖÜäöüß]*Cocktailstunde[A-Za-zÄÖÜäöüß]*/, text:["Die <b>Cocktailstunde</b> ist die Zeit vor dem Abendessen. Man trifft sich schick angezogen und trinkt etwas."]},
 charleston:{w:"Charleston", re:/[A-Za-zÄÖÜäöüß]*Charleston[A-Za-zÄÖÜäöüß]*/, text:["Der <b>Charleston</b> ist ein schneller Tanz aus den 1920er-Jahren."]},
 muttermal:{w:"Muttermal", re:/[A-Za-zÄÖÜäöüß]*Muttermal[A-Za-zÄÖÜäöüß]*/, text:["Ein <b>Muttermal</b> ist ein dunkler Fleck auf der Haut. Viele Menschen haben ihn von Geburt an."]},
 geruecht:{w:"Gerücht", re:/[A-Za-zÄÖÜäöüß]*Gerücht[A-Za-zÄÖÜäöüß]*/, text:["Ein <b>Gerücht</b> ist etwas, das viele weitererzählen. Niemand weiß genau, ob es stimmt."]},
 ueberdosis:{w:"Überdosis", re:/[A-Za-zÄÖÜäöüß]*Überdosis[A-Za-zÄÖÜäöüß]*/, text:["Eine <b>Überdosis</b> ist eine zu große Menge Drogen oder Medikamente. Daran kann man sterben."]},
 joint:{w:"Joint", re:/[A-Za-zÄÖÜäöüß]*Joint[A-Za-zÄÖÜäöüß]*/, text:["Ein <b>Joint</b> ist eine selbst gedrehte Zigarette mit Cannabis."]},
 abgeschoben:{w:"abgeschoben", re:/[A-Za-zÄÖÜäöüß]*abgeschoben[A-Za-zÄÖÜäöüß]*/, text:["<b>Abgeschoben</b> heißt: Eine Person muss das Land verlassen, weil der Staat es bestimmt."]},
 ansteck:{w:"Anstecksträußchen", re:/[A-Za-zÄÖÜäöüß]*Anstecksträußchen[A-Za-zÄÖÜäöüß]*/, text:["Ein <b>Anstecksträußchen</b> sind kleine Blumen für einen Ball. Man trägt sie an der Kleidung oder am Handgelenk."]},
 stroemung:{w:"Strömung", re:/[A-Za-zÄÖÜäöüß]*Strömung[A-Za-zÄÖÜäöüß]*/, text:["Eine <b>Strömung</b> ist Wasser, das sich stark in eine Richtung bewegt. Sie kann Menschen wegziehen."]},
 gkrankheit:{w:"Geschlechtskrankheit", re:/[A-Za-zÄÖÜäöüß]*Geschlechtskrankheit[A-Za-zÄÖÜäöüß]*/, text:["Eine <b>Geschlechtskrankheit</b> ist eine Krankheit, die man beim Sex bekommen kann."]},
 blossstellen:{w:"bloßstellen", re:/bloß(?=[ .,!?]|$)/, text:["Jemanden <b>bloßstellen</b> heißt: vor anderen etwas Peinliches über die Person sagen."]},
 regatta:{w:"Regatta", re:/[A-Za-zÄÖÜäöüß]*[Rr]egatta[A-Za-zÄÖÜäöüß]*/, text:["Eine <b>Regatta</b> ist ein Wettrennen mit Booten."]},
 tatwaffe:{w:"Tatwaffe", re:/[A-Za-zÄÖÜäöüß]*Tatwaffe[A-Za-zÄÖÜäöüß]*/, text:["Die <b>Tatwaffe</b> ist der Gegenstand, mit dem jemand verletzt oder getötet wurde."]},
 durchsuchung:{w:"Durchsuchungsbefehl", re:/[A-Za-zÄÖÜäöüß]*Durchsuchungsbefehl[A-Za-zÄÖÜäöüß]*/, text:["Ein <b>Durchsuchungsbefehl</b> ist eine Erlaubnis von einem Gericht. Damit darf die Polizei Räume und Sachen durchsuchen."]},
 beruhigung:{w:"Beruhigungsmittel", re:/[A-Za-zÄÖÜäöüß]*Beruhigungsmittel[A-Za-zÄÖÜäöüß]*/, text:["Ein <b>Beruhigungsmittel</b> ist ein Medikament. Es macht ruhig und müde."]},
 verhoer:{w:"Verhör", re:/[A-Za-zÄÖÜäöüß]*[Vv]erhör[A-Za-zÄÖÜäöüß]*/, text:["Bei einem <b>Verhör</b> stellt die Polizei einer Person viele Fragen zu einem Fall."]},
 demuetigend:{w:"demütigend", re:/[A-Za-zÄÖÜäöüß]*[Dd]emütigend[A-Za-zÄÖÜäöüß]*/, text:["<b>Demütigend</b> heißt: Man fühlt sich vor anderen klein und schämt sich."]},
 skrupellos:{w:"skrupellos", re:/[A-Za-zÄÖÜäöüß]*skrupellos[A-Za-zÄÖÜäöüß]*/, text:["<b>Skrupellos</b> ist jemand, der anderen schadet und kein schlechtes Gewissen hat."]},
 dealer:{w:"Dealer", re:/[A-Za-zÄÖÜäöüß]*[Dd]ealer[A-Za-zÄÖÜäöüß]*/, text:["Ein <b>Dealer</b> verkauft Drogen. Das ist verboten."]},
 agent:{w:"Agentin, Agent", re:/[A-Za-zÄÖÜäöüß]*Agent[A-Za-zÄÖÜäöüß]*/, text:["Eine <b>Agentin</b> oder ein <b>Agent</b> hilft Sportlern oder Künstlern bei der Karriere, zum Beispiel bei Verträgen und Geld."]},
 pinien:{w:'Pinienwäldchen', re:/Pinienwäldchen/, text:['Ein <b>Pinienwäldchen</b> ist ein kleiner Wald. Pinien sind Nadelbäume.']},
 zeuge:{w:'Zeuge', re:/Zeugen?(?![a-zäöüß])/, text:['Ein <b>Zeuge</b> hat etwas gesehen oder gehört und kann der Polizei davon erzählen.']},
 puls:{w:'Puls', re:/Puls(?![a-zäöüß])/, text:['Der <b>Puls</b> ist der Herzschlag. Man kann ihn am Hals oder am Handgelenk fühlen.']},
 medien:{w:'Medien', re:/Medien(?![a-zäöüß])/, text:['<b>Medien</b> sind zum Beispiel Zeitungen, Fernsehen und Internet.']},
 anwalt:{w:'Anwalt', re:/An(?:walt|wältin)(?![a-zäöüß])/, text:['Ein <b>Anwalt</b> oder eine <b>Anwältin</b> kennt die Gesetze gut und hilft Menschen vor Gericht oder bei der Polizei.']},
 manschette:{w:'Manschettenknopf', re:/Manschettenkn[oö]pf[a-z]*/, text:['Ein <b>Manschettenknopf</b> ist ein kleiner Schmuckknopf. Er hält den Ärmel von einem feinen Hemd zusammen.']},
 finger:{w:'Fingerabdruck', re:/Fingerabdr[uü]ck[a-z]*/, text:['Ein <b>Fingerabdruck</b> bleibt zurück, wenn man etwas anfasst. Jeder Mensch hat einen anderen. So kann die Polizei Personen finden.']},
 zipline:{w:'Zipline', re:/Zipline/, text:['Eine <b>Zipline</b> ist ein langes Seil. Man hält sich an einem Griff fest und rutscht daran nach unten.']},
 chauffeur:{w:'Chauffeur', re:/Chauffeur/, text:['Ein <b>Chauffeur</b> fährt andere Menschen mit dem Auto. Das ist sein Beruf.']},
 abscheu:{w:'Abscheu', re:/Abscheu/, text:['<b>Abscheu</b> ist ein starkes Gefühl: Man findet jemanden oder etwas sehr schlimm und eklig.']},
 gestehen:{w:'Geständnis', re:/Geständnis/, text:['Bei einem <b>Geständnis</b> gibt eine Person zu, dass sie etwas getan hat.']},
 rede:{w:'jemanden zur Rede stellen', re:/zur Rede (?:zu )?stell[a-z]+/, text:['<b>Jemanden zur Rede stellen</b> heißt: Man fragt eine Person direkt, warum sie etwas Schlimmes getan hat.']},
 pantomime:{w:'Pantomime', re:/Pantomime/, text:['Bei einer <b>Pantomime</b> spielt man etwas ohne Worte vor. Die anderen raten, was es ist.']},
 rekord:{w:'Landesrekord', re:/Landesrekord/, text:['Ein <b>Landesrekord</b> ist die beste Leistung, die es in einem Land bisher gab.']},
 ruf:{w:'der Ruf', re:/(?:meinen|seinen) Ruf(?![a-zäöüß])/, text:['Der <b>Ruf</b> ist das, was andere Menschen über eine Person denken.']},
 faehre:{w:'Fähre', re:/Fähre/, text:['Eine <b>Fähre</b> ist ein Schiff. Sie bringt Menschen und Autos über das Wasser.']},
 synaesthesie:{w:'Synästhesie', re:/Synästhesie/, text:['Bei einer <b>Synästhesie</b> arbeiten zwei Sinne zusammen. Manche Menschen schmecken Wörter, andere sehen Farben, wenn sie Musik hören.']},
 ausrede:{w:'Ausrede', re:/Ausreden?(?![a-zäöüß])/, text:['Eine <b>Ausrede</b> ist ein erfundener Grund. Man benutzt sie, damit niemand die Wahrheit merkt.']},
 anonym:{w:'anonym', re:/anonym(?![a-zäöüß])/, text:['<b>Anonym</b> heißt: Man sagt seinen Namen nicht.']},
 diamant:{w:'Diamant', re:/Diamant(?:en)?(?![a-zäöüß])/, text:['Ein <b>Diamant</b> ist ein sehr harter und teurer Edelstein. Man benutzt ihn für Schmuck.']},
 etui:{w:'Etui', re:/Etui(?![a-zäöüß])/, text:['Ein <b>Etui</b> ist eine kleine, feste Hülle. Man bewahrt darin etwas auf.']},
 anzeige:{w:'Anzeige erstatten', re:/Anzeige(?![a-zäöüß])/, text:['<b>Anzeige erstatten</b> heißt: Man meldet der Polizei eine Straftat.']},
 beweismittel:{w:'Beweismittel', re:/Beweismittel/, text:['Ein <b>Beweismittel</b> ist ein Gegenstand, der bei einem Verbrechen etwas beweisen kann. Die Polizei behält ihn.']},
 kammer:{w:'Abstellkammer', re:/Abstellkammer/, text:['Eine <b>Abstellkammer</b> ist ein sehr kleiner Raum für Dinge, die man nicht immer braucht.']},
 handschrift:{w:'Handschrift', re:/Handschrift(?:en)?(?![a-zäöüß])/, text:['Die <b>Handschrift</b> ist die Art, wie jemand mit der Hand schreibt. Sie sieht bei jedem Menschen anders aus.']},
 schutz:{w:'jemanden in Schutz nehmen', re:/in Schutz/, text:['<b>Jemanden in Schutz nehmen</b> heißt: Man verteidigt eine Person, wenn andere schlecht über sie reden.']},
 versoehnt:{w:'sich versöhnen', re:/versöhnt/, text:['<b>Sich versöhnen</b> heißt: Man hört auf zu streiten und verträgt sich wieder.']},
 nachttisch:{w:'Nachttisch', re:/Nachttisch/, text:['Der <b>Nachttisch</b> ist ein kleiner Schrank oder Tisch neben dem Bett.']}
};
const MERK_INDIZ = {title:'Merkkasten: Was ist ein Indiz?', items:[
    'Ein <b>Indiz</b> ist ein Hinweis. Er kann helfen, einen Fall zu lösen. Mehrere Hinweise heißen <b>Indizien</b>.',
    '<b>Beispiel:</b> Der Kuchen ist weg. Tim hat Krümel am Pullover. <em>Die Krümel sind ein Indiz.</em>',
    '<b>Achtung:</b> Ein Indiz ist noch kein Beweis. Vielleicht hat Tim nur ein Brötchen gegessen.',
    '<b>Deine Aufgabe:</b> Du bekommst Karten mit Hinweisen aus dem Buch. Überlege: Zu welcher Person gehört der Hinweis? Tippe zuerst die Karte an, dann die Person.',
    '<b>Wozu?</b> Alle Indizien kommen auf dein <b>Indizienbrett</b>. Am Ende helfen sie dir herauszufinden, wer es war.']};
const MERK_INDIZ_AV = {title:'Merkkasten: Was ist ein Indiz?', items:[
    'Ein <b>Indiz</b> ist ein Hinweis.',
    '<b>Beispiel:</b> Der Kuchen ist weg. Tim hat Krümel am Pullover. Vielleicht hat Tim den Kuchen gegessen.',
    'Lies die Karte. Zu wem passt sie? Tippe die Karte an. Tippe dann die Person an.']};
const MERK_INHALT = {title:'Merkkasten: Inhaltsangabe', items:[
    'Schreibe im <b>Präsens</b>: <em>Izzy fährt</em>, nicht <em>Izzy fuhr</em>.',
    '<b>Keine</b> wörtliche Rede. Benutze einen dass-Satz: <em>Kassidy sagt, dass …</em>',
    '<b>Keine</b> eigene Meinung.',
    'Der <b>Inhalt</b> muss stimmen.']};
const FEHLER = {zeit:'Falsche Zeitform', meinung:'Eigene Meinung', inhalt:'Falscher Inhalt', rede:'Wörtliche Rede', beleg:'Beleg fehlt'};
// Fallbesprechungen: eigene Kacheln zwischen den Akten. Sie sperren die nächste Akte nicht.
const EXTRA = [
 {id:'b1', after:'a13', noQuiz:true, by:'merin', title:'Fallbesprechung 1', sub:'Kapitel 1–13', pages:'Pflichtaufgabe · Training für die Klassenarbeit',
  merin:['Bevor wir weiter ermitteln, prüfen wir unser Wissen.','Was wissen wir sicher? Und wer schreibt einen guten Bericht?'],
  tasks:[
   {type:'mc', id:'t1', title:'Was wissen wir?', reveal:true, izzy:'Beantworte die Fragen zu Kapitel 1 bis 13.', items:[
    {q:'Warum ist die Gruppe auf Ashwood Manor?', o:['Kassidy hat die Woche zum Schulabschluss verschenkt.','Blaine feiert dort seinen Geburtstag.','Dort wird ein Film gedreht.'], p:'S. 17 und 23', x:'Die Woche ist Kassidys Geschenk zum Schulabschluss.'},
    {q:'Welches Motto hat die Woche?', o:['Die 1920er-Jahre','Halloween','Berühmte Sportler'], p:'S. 41', x:'Alle leben eine Woche lang wie in den 1920er-Jahren.'},
    {q:'Warum können die Freunde niemandem schreiben?', o:['Sie mussten ihre Handys abgeben.','Der Strom ist ausgefallen.','Sie haben ihre Handys verloren.'], p:'S. 42', x:'Die Handys wurden aufs Festland gebracht.'},
    {q:'Warum hat Kassidy Chloe eingeladen?', o:['Ihr Vater hat es verlangt.','Chloe ist ihre beste Freundin.','Ellison hat darum gebeten.'], p:'S. 48', x:'Kassidys Vater macht ein Geschäft mit Chloes Mutter.'},
    {q:'Woher kennt Marlowe den Namen „Isadora“?', o:['Von Izzys Namensschild in der Buchhandlung','Von Kassidy','Aus einem Brief'], p:'S. 71', x:'Auf dem Namensschild steht ISADORA MORALES.'},
    {q:'In wen ist Fergus verliebt?', o:['In Ellison','In Chloe','In Marlowe'], p:'S. 54', x:'Blaine verrät es vor Izzy und Kassidy.'},
    {q:'Wer schreibt heimlich mit Blaine?', o:['Chloe','June','Gia'], p:'S. 84', x:'Chloe und Blaine haben eine heimliche Affäre.'},
    {q:'Warum hat die Polizei Ellison früher schon einmal verhört?', o:['Wegen eines Gerüchts von Blaine','Wegen eines Autounfalls','Wegen eines Diebstahls'], p:'S. 96–97', x:'Blaine hatte das Gerücht verbreitet, dass Ellison Mr Benson getötet hat.'},
    {q:'Wer ist Caye?', o:['Izzys jüngere Schwester','Kassidys Cousine','Blaines Schwester'], p:'S. 101', x:'Caye ist zwei Jahre jünger als Izzy.'},
    {q:'Wo hatte Izzy das Messer auf der Yacht versteckt?', o:['Im Rucksack','Unter der Matratze','Im Ärmel ihrer Jacke'], p:'S. 11', x:'Auf der Yacht war das Messer im Rucksack, eingewickelt in eine Jeans.'},
    {q:'Welches Kapitel erzählt Izzy <b>nicht</b> selbst?', o:['Kapitel 9','Kapitel 10','Kapitel 12'], p:'S. 84', x:'Kapitel 9 hat einen Er/Sie-Erzähler und zeigt Chloes Sicht.'},
    {q:'Was passiert zuerst?', o:['Marlowe trifft Izzy in der Buchhandlung.','Blaine tanzt im Regen.','Chloe und Blaine schreiben sich heimlich Nachrichten.'], p:'S. 69', x:'Das Treffen in der Buchhandlung ist neun Monate vor der Fahrt nach Ashwood Manor.'},
    {q:'Wer sieht Izzy aus Blaines Zimmer kommen?', o:['Marlowe','Ellison','Mr Jimenez'], p:'S. 117', x:'Marlowe steht vor der Tür und fragt, was sie dort gemacht hat.'},
    {q:'Wer findet Blaines Leiche?', o:['Kassidy','Izzy','Fergus'], p:'S. 123', x:'Kassidy will Blaine zum Essen holen.'}
   ]},
   {type:'clues', id:'t2', title:'Wer bin ich?', store:'none', izzy:'Lies jede Karte. Wer sagt das über sich?', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe'], items:[
    {t:'Ich will Kostümdesignerin werden.', a:'kassidy', p:'S. 33'},
    {t:'Ich habe die Abschlussrede gehalten.', a:'chloe', p:'S. 9'},
    {t:'Ich will mich im Rudern für Olympia qualifizieren.', a:'ellison', p:'S. 12'},
    {t:'Ich war Junior-Landesmeister im Tennis.', a:'fergus', p:'S. 77'},
    {t:'Mein Bruder ist gestorben.', a:'marlowe', p:'S. 70'},
    {t:'Meine Mutter unterrichtet Mathe an meiner Schule.', a:'izzy', p:'S. 11'}
   ]},
   {type:'fehler', id:'t3', title:'Fehler finden: Inhaltsangabe', merk:'inhalt', types:['zeit','meinung','inhalt','rede'], izzy:'Das ist eine Inhaltsangabe zu Kapitel 11. Vier Sätze haben einen Fehler.', text:[
    {s:'In Kapitel 11 des Romans „Suddenly a Murder“ von Lauren Muñoz geht es um einen Besuch von Blaine bei Izzy.'},
    {s:'Blaine bringt Izzy Blumen für den Ball.'},
    {s:'Dann fütterte er Izzys Schwester Caye mit Apfelmus.', e:'zeit', fix:'Dann füttert er Izzys Schwester Caye mit Apfelmus.', x:'Eine Inhaltsangabe steht im Präsens: füttert.'},
    {s:'Ich finde das sehr nett von ihm.', e:'meinung', fix:'', x:'Deine Meinung gehört nicht in eine Inhaltsangabe. Der Satz fällt weg.'},
    {s:'Kurz darauf kommt Izzys Mutter nach Hause.'},
    {s:'Als es regnet, gehen alle nach draußen.'},
    {s:'Blaine tanzt auf der Yacht im Regen.', e:'inhalt', fix:'Blaine tanzt im Hof im Regen.', x:'Blaine tanzt im Hof von Izzys Apartmenthaus (S. 106–107).'},
    {s:'Danach fährt er weg.'},
    {s:'Die Mutter sagt: „Du sollst nicht mit Blaine allein sein!“', e:'rede', fix:'Die Mutter sagt, dass Izzy nicht mit Blaine allein sein soll.', x:'Statt wörtlicher Rede schreibst du einen dass-Satz.'}
   ]},
   {type:'mc', id:'t4', title:'Der passende Beleg', merk:'char2', izzy:'Eine Behauptung braucht einen Beleg. Welche Textstelle beweist die Behauptung?', items:[
    {q:'Behauptung: Izzy ist vorsichtig.', o:['Sie gibt ihren Rucksack nicht ab (S. 37).','Sie arbeitet in einer Buchhandlung (S. 70).','Sie hat lange Locken (S. 11).'], x:'Izzy passt genau auf, dass niemand in ihren Rucksack schaut.'},
    {q:'Behauptung: Fergus ist eifersüchtig.', o:['Er beobachtet Ellison und Chloe verbittert (S. 16).','Er spielt Klavier (S. 64).','Er war Junior-Landesmeister im Tennis (S. 77).'], x:'Fergus ist in Ellison verliebt. Deshalb stört es ihn, dass Chloe mit Ellison flirtet.'},
    {q:'Behauptung: Kassidy ist großzügig.', o:['Sie schenkt Izzy ein wertvolles Kleid (S. 49–50).','Sie lästert über Chloe (S. 9).','Sie hat blonde Haare (S. 10).'], x:'Kassidy macht ihrer Freundin ein sehr teures Geschenk.'},
    {q:'Behauptung: Blaine ist unehrlich.', o:['Er behauptet, dass mit Kassidy Schluss ist (S. 84).','Er füttert Caye mit Apfelmus (S. 105).','Er hat rote Haare (S. 8).'], x:'Blaine lügt Chloe an. Er ist noch mit Kassidy zusammen.'},
    {q:'Behauptung: Marlowe ist hilfsbereit.', o:['Er hilft Izzy, damit ihre Chefin nicht schimpft (S. 72).','Er liest „Anna Karenina“ (S. 33).','Er hat dunkle Locken (S. 30).'], x:'Marlowe tut so, als hätte Izzy ihm beim Suchen geholfen.'}
   ]},
   {type:'fehler', id:'t5', title:'Fehler finden: Charakterisierung', merk:'char2', types:['zeit','meinung','beleg','rede'], izzy:'Das ist eine kurze Charakterisierung von Kassidy. Drei Sätze haben einen Fehler.', text:[
    {s:'In dem Roman „Suddenly a Murder“ von Lauren Muñoz ist Kassidy die beste Freundin von Izzy.'},
    {s:'Kassidy hat blonde Haare (S. 10).'},
    {s:'Sie kam aus einer reichen Familie (S. 9–10).', e:'zeit', fix:'Sie kommt aus einer reichen Familie (S. 9–10).', x:'Eine Charakterisierung steht im Präsens: kommt.'},
    {s:'Kassidy ist großzügig. Sie schenkt Izzy ein wertvolles Kleid (S. 49–50). Das zeigt, dass Izzy ihr wichtig ist.'},
    {s:'Kassidy kann auch gemein sein.', e:'beleg', fix:'Kassidy kann auch gemein sein. Beim Essen stellt sie Chloes Mutter vor allen bloß (S. 94). Das zeigt, dass sie andere verletzen will.', x:'Zu jeder Behauptung gehören ein Beleg mit Seitenzahl und eine Erklärung.'},
    {s:'Ich finde Kassidy total nervig.', e:'meinung', fix:'', also:'beleg', x:'Eine Charakterisierung ist sachlich. Der Satz fällt weg.'},
    {s:'Insgesamt wirkt Kassidy selbstbewusst, aber auch verletzlich.'}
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
    hint:{style:'Wodurch fährt der Windstoß? Wie sind Izzys Haare?'}},
  ellison:{p:'S. 132–133', req:{skin:['s4','s5','s6'], top:['dunkelblau','hellblau']},
    hint:{skin:'Woran erkennt Fergus Ellison im Team? Welche Hautfarbe hat er?', top:'Welche Farbe haben die Jogginganzüge des Teams?'}}
};
