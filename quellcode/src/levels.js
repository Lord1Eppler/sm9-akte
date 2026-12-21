// ===== Fassungen für Gruppe 2 (Förder: f) und Gruppe 3 (AV: av) =====
// f.quiz: Nummern der Regel-Fragen (es werden nur die ersten 2 Antworten gezeigt)
// f.steps / f.clues / f.traits / f.links: Nummern der Regel-Karten
// f.cloze: Lückentext statt freier Inhaltsangabe
const LEVELS = {
 a0:{
  f:{quiz:[0,1,2,5,6,7], clues:[0,3,4]},
  av:{
   clues:[{t:'Die Person hat ein Messer.', a:'unbekannt', p:'S. 7'},{t:'Er hat rote Haare.', a:'blaine', p:'S. 8'}],
   kurz:['Jemand ist in Blaines Zimmer. Wir wissen nicht, wer.','Diese Person hat ein Messer in der Hand.','Die Hand zittert. Die Person hat Angst.','Blaine steht unter der Dusche.','Die Person kennt Blaine schon lange.','Die Person denkt: „Blaine macht mein Leben kaputt.“','Die Person geht durch die Tür zu Blaine.'],
   words:[['zittern','sich schnell hin und her bewegen, zum Beispiel vor Angst'],['das Messer','damit schneidet man'],['die Dusche','dort wäscht man sich mit Wasser von oben']],
   quiz:[
    {q:'Richtig oder falsch? Die Person hat ein Messer.', o:['Richtig','Falsch'], x:'Richtig. Die Person hat ein Messer in der Hand.'},
    {q:'Richtig oder falsch? Wir wissen den Namen der Person.', o:['Falsch','Richtig'], x:'Falsch. Der Name steht nicht im Text.'},
    {q:'Richtig oder falsch? Blaine ist in der Küche.', o:['Falsch','Richtig'], x:'Falsch. Blaine steht unter der Dusche.'},
    {q:'Welche Farbe hat die Badewanne? Schau auf Seite 7 nach.', o:['gelb','blau','weiß'], x:'Die Badewanne ist kanariengelb, also gelb.'},
    {q:'Welche Farbe haben Blaines Haare? Schau auf Seite 8 nach.', o:['rot','schwarz','blond'], x:'Blaine hat rote Haare.'}
   ]}
 },
 a1:{
  f:{quiz:[0,1,4,5,6,7,9,13], steps:[0,1,4,5,6], clues:[0,2,5],
     cloze:{text:'In Kapitel 1 des Romans „Suddenly a Murder“ von Lauren Muñoz fährt Izzy mit ihren Freunden auf Kassidys {0}. In ihrem Rucksack versteckt sie ein {1}. Kassidy lästert über {2} und ihre Rede. Dann kommen Fergus, Ellison und Blaine dazu. Am Ende erreichen sie {3}, und Kassidy kündigt eine {4} an.',
            gaps:['Yacht','Messer','Chloe','Sparrow Island','Überraschung']}},
  av:{
   clues:[{t:'Sie hat ein Messer im Rucksack.', a:'izzy', p:'S. 11'},{t:'Sie plant eine Überraschung.', a:'kassidy', p:'S. 18'}],
   kurz:['Izzy fährt mit ihren Freunden auf einem Schiff. Das Schiff ist eine Yacht.','Die Yacht gehört Kassidy. Kassidy ist Izzys beste Freundin.','Die Freunde sind gerade mit der Schule fertig.','Sie fahren zu einer Insel. Die Insel heißt Sparrow Island.','Izzy hat einen Rucksack. Im Rucksack ist ein Messer.','Blaine ist Kassidys Freund.','Fergus, Ellison und Chloe sind auch auf der Yacht.','Marlowe liest unten ein Buch.','Die Yacht kommt an der Insel an.','Kassidy sagt zu Izzy: „Ich habe eine Überraschung.“'],
   words:[['die Yacht','ein teures Schiff'],['die Insel','Land mitten im Wasser'],['der Rucksack','eine Tasche für den Rücken'],['die Überraschung','etwas Schönes, das man vorher nicht weiß']],
   quiz:[
    {q:'Richtig oder falsch? Im Rucksack ist ein Messer.', o:['Richtig','Falsch'], x:'Richtig. Izzy hat ein Messer im Rucksack.'},
    {q:'Richtig oder falsch? Die Freunde fahren mit dem Bus.', o:['Falsch','Richtig'], x:'Falsch. Sie fahren mit einer Yacht.'},
    {q:'Richtig oder falsch? Marlowe liest ein Buch.', o:['Richtig','Falsch'], x:'Richtig. Marlowe liest unten ein Buch.'},
    {q:'Wie heißt die Yacht? Schau auf Seite 9 nach.', o:['Blood Rose','Sparrow','Ashwood'], x:'Die Yacht heißt „Blood Rose“.'},
    {q:'Was trinken die Freunde? Schau auf Seite 10 nach.', o:['Sekt','Milch','Tee'], x:'Die Freunde trinken Sekt.'}
   ]}
 },
 a2:{
  f:{quiz:[0,1,4,5,7,9,11,14], steps:[0,2,3,5,6], clues:[0,2,4], links:[0,1],
     cloze:{text:'In Kapitel 2 des Romans „Suddenly a Murder“ von Lauren Muñoz springt die Handlung drei Tage {0}. Kassidy schenkt Izzy eine Woche auf {1}. Auch {2} kommt mit. In ihn ist Izzy heimlich verliebt. Zu Hause bringt Izzy ihre Schwester {3} ins Bett. Izzy will unbedingt aus der kleinen {4} heraus.',
            gaps:['zurück','Ashwood Manor','Marlowe','Caye','Wohnung']}},
  av:{
   clues:[{t:'Sie hat ein Geheimnis vor Kassidy.', a:'izzy', p:'S. 22'},{t:'Ihre Eltern streiten.', a:'kassidy', p:'S. 26'}],
   kurz:['Dieses Kapitel spielt drei Tage vorher.','Kassidy und Izzy schauen einen alten Film.','Kassidy schenkt Izzy etwas: eine Woche in Ashwood Manor.','Ashwood Manor ist ein großes, altes Haus auf einer Insel.','Marlowe kommt auch mit. Izzy ist heimlich in Marlowe verliebt.','Izzy fährt nach Hause. Ihre Familie hat nicht viel Geld.','Izzy hat eine kleine Schwester. Sie heißt Caye.','Izzy bringt Caye ins Bett und singt ein Lied.','Izzy schläft auf dem Sofa.','Izzy will später ein besseres Leben haben.'],
   words:[['heimlich verliebt','man liebt jemanden, aber sagt es nicht'],['die Schwester','ein Mädchen mit denselben Eltern'],['schenken','jemandem etwas geben, das er behalten darf']],
   quiz:[
    {q:'Richtig oder falsch? Izzy hat eine Schwester.', o:['Richtig','Falsch'], x:'Richtig. Ihre Schwester heißt Caye.'},
    {q:'Richtig oder falsch? Izzy hat ein eigenes Zimmer.', o:['Falsch','Richtig'], x:'Falsch. Izzy schläft auf dem Sofa.'},
    {q:'Wie heißt der Lieblingsfilm von Izzy und Kassidy? Schau auf Seite 19 nach.', o:['The Secret of the Ruby Dagger','Anna Karenina','Downton Abbey'], x:'Der Film heißt „The Secret of the Ruby Dagger“.'},
    {q:'Wie nennt die Mutter Izzy? Schau auf Seite 27 nach.', o:['Isadora','Isabel','Ida'], x:'Die Mutter sagt „Isadora“.'}
   ]}
 },
 a3:{
  f:{quiz:[0,1,4,5,6,9,10,14], steps:[0,2,4,5,6], clues:[0,1,3], links:[0], traits:[0,1,4,6],
     cloze:{text:'In Kapitel 3 des Romans „Suddenly a Murder“ von Lauren Muñoz kommt die Gruppe auf der {0} an. Blaine reißt an Izzys {1}, und sie fällt hin. Zwei alte Autos bringen alle zum {2}. Aus Chloes Tasche fällt eine kleine rote {3}. Izzy gibt ihren Rucksack nicht ab, denn niemand darf das {4} sehen.',
            gaps:['Insel','Rucksack','Haus','Ampulle','Messer']}},
  av:{
   clues:[{t:'Sie hat eine kleine rote Flasche.', a:'chloe', p:'S. 34'},{t:'Er kennt das Haus schon.', a:'marlowe', p:'S. 35'}],
   kurz:['Die Freunde kommen auf der Insel an.','Blaine zieht an Izzys Rucksack. Izzy fällt hin.','Zwei alte, schöne Autos warten.','Izzy fährt mit Chloe und Marlowe.','Marlowe liest ein Buch.','Chloe hat eine kleine rote Flasche in der Tasche. Sie ist nervös.','Sie kommen am Haus an. Das Haus heißt Ashwood Manor.','Izzy fühlt sich nicht wohl. Sie hat weniger Geld als die anderen.','Izzy gibt ihren Rucksack nicht ab. Niemand soll das Messer sehen.'],
   words:[['nervös','unruhig, man hat ein bisschen Angst'],['hinfallen','auf den Boden fallen'],['die Ampulle','eine sehr kleine Flasche']],
   quiz:[
    {q:'Richtig oder falsch? Izzy fährt mit Kassidy im Auto.', o:['Falsch','Richtig'], x:'Falsch. Izzy fährt mit Chloe und Marlowe.'},
    {q:'Richtig oder falsch? Chloe hat eine kleine rote Flasche.', o:['Richtig','Falsch'], x:'Richtig. Sie fällt aus Chloes Tasche.'},
    {q:'Welches Buch liest Marlowe? Schau auf Seite 33 nach.', o:['Anna Karenina','Harry Potter','Romeo und Julia'], x:'Marlowe liest „Anna Karenina“.'},
    {q:'Was will Kassidy werden? Schau auf Seite 33 nach.', o:['Kostümdesignerin','Lehrerin','Ärztin'], x:'Kassidy will Kostümdesignerin werden.'}
   ]}
 },
 a4:{
  f:{quiz:[0,2,5,6,11,12,13,14], steps:[0,2,3,4,6], clues:[0,2,3], links:[1], traits:[0,2,3],
     cloze:{text:'In Kapitel 4 des Romans „Suddenly a Murder“ von Lauren Muñoz kommt die Gruppe im {0} an. Kassidy erzählt die Geschichte von {1} und seiner Tochter Cara. Dann verkündet sie: Die Woche wird eine {2} wie in den 1920er-Jahren. Alle müssen ihre {3} abgeben. Am Ende schenkt Kassidy Izzy ein {4} aus ihrem Lieblingsfilm.',
            gaps:['Ashwood Manor','Theodore Ashwood','Mottoparty','Handys','Kleid']}},
  av:{
   clues:[{t:'Er will sein Handy nicht abgeben.', a:'blaine', p:'S. 43'},{t:'Sie denkt: Blaine hat eine andere Freundin.', a:'kassidy', p:'S. 47'}],
   kurz:['Die Jugendlichen gehen in das Haus Ashwood Manor.','Das Haus ist sehr alt und sehr schön.','Kassidy erzählt: Früher hat hier Theodore Ashwood gewohnt.','Seine Tochter Cara ist weggelaufen. Sie ist allein gestorben.','Kassidy sagt: „Wir feiern eine Woche lang eine Party wie vor 100 Jahren.“','Alle tragen alte Kleider.','Alle müssen ihr Handy abgeben.','Blaine ist wütend. Er will sein Handy behalten.','Izzy und Kassidy schlafen in einem Zimmer.','Kassidy schenkt Izzy ein sehr teures Kleid.'],
   words:[['das Handy abgeben','jemandem das Handy geben'],['die Party','das Fest'],['wütend','sehr böse'],['teuer','kostet viel Geld']],
   quiz:[
    {q:'Richtig oder falsch? Alle müssen ihr Handy abgeben.', o:['Richtig','Falsch'], x:'Richtig. Die Handys kommen aufs Festland.'},
    {q:'Richtig oder falsch? Blaine freut sich darüber.', o:['Falsch','Richtig'], x:'Falsch. Blaine ist wütend.'},
    {q:'Richtig oder falsch? Izzy und Kassidy schlafen in einem Zimmer.', o:['Richtig','Falsch'], x:'Richtig. Sie teilen sich ein Zimmer.'},
    {q:'Richtig oder falsch? Das Haus ist ganz neu.', o:['Falsch','Richtig'], x:'Falsch. Das Haus ist sehr alt.'},
    {q:'Wie heißt der Butler? Schau auf Seite 42 nach.', o:['Mr Jimenez','Mr Ashwood','Mr Ricci'], x:'Der Butler heißt Mr Jimenez.'},
    {q:'Wie heißt Izzys Schwester? Schau auf Seite 44 nach.', o:['Caye','Cara','Chloe'], x:'Izzy schreibt: „Sag Caye, dass ich sie ♥.“'},
    {q:'Welche Farbe hat das Kleid? Schau auf Seite 49 nach.', o:['grün','rot','blau'], x:'Das Kleid ist smaragdgrün.'}
   ]}
 }
};
