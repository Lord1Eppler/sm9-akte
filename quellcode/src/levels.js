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
 },
 a5:{
  f:{quiz:[0,1,3,5,6,7,9,11], steps:[0,2,3,4,6], clues:[0,2,3], links:[0],
     cloze:{text:'In Kapitel 5 des Romans „Suddenly a Murder“ von Lauren Muñoz springt die Handlung drei Monate {0}. Erzählt wird aus der Sicht von {1}. Blaine verrät, dass Fergus in {2} verliebt ist. Fergus ist wütend, weil seine Freunde ihn {3}. Um Druck abzubauen, zerschlägt er heimlich alte {4}.',
            gaps:['zurück','Fergus','Ellison','ausschließen','Fliesen']}},
  av:{
   clues:[{t:'Er ist in Ellison verliebt.', a:'fergus', p:'S. 54'},{t:'Er ist gemein zu Fergus.', a:'blaine', p:'S. 54'}],
   kurz:['Dieses Kapitel spielt drei Monate vorher in der Schule.','Fergus und Blaine warten auf Izzy und Kassidy.','Fergus ist in Ellison verliebt.','Blaine sagt das laut vor den Mädchen. Fergus schämt sich.','Früher waren Fergus und Blaine beste Freunde.','Heute ist Blaine oft gemein zu Fergus.','Fergus ist sehr wütend auf Blaine.','Wenn Fergus wütend ist, macht er heimlich alte Fliesen kaputt.'],
   words:[['verliebt sein','jemanden sehr lieben'],['sich schämen','etwas ist einem peinlich'],['gemein','böse und unfair']],
   quiz:[
    {q:'Richtig oder falsch? Fergus ist in Ellison verliebt.', o:['Richtig','Falsch'], x:'Richtig. Blaine sagt es vor den Mädchen.'},
    {q:'Richtig oder falsch? Blaine ist immer nett zu Fergus.', o:['Falsch','Richtig'], x:'Falsch. Blaine ist oft gemein zu Fergus.'},
    {q:'Richtig oder falsch? Fergus ist wütend auf Blaine.', o:['Richtig','Falsch'], x:'Richtig. Fergus ist sehr wütend.'},
    {q:'Wie heißt die Nonne? Schau auf Seite 56 nach.', o:['Schwester Mary','Schwester Anna','Schwester June'], x:'Sie heißt Schwester Mary.'},
    {q:'Wohin will Fergus am Wochenende? Schau auf Seite 51 nach.', o:['zur Ruderregatta','ins Kino','nach Hause'], x:'Fergus will zur Ruderregatta.'}
   ]}
 },
 a6:{
  f:{quiz:[0,2,3,4,6,7,10,11], steps:[0,2,3,5,6], clues:[0,1,3], links:[0], traits:[0,3,4],
     cloze:{text:'In Kapitel 6 des Romans „Suddenly a Murder“ von Lauren Muñoz trägt Izzy zur Cocktailstunde das grüne {0} von Marla Nevercross. Chloe erzählt, dass Marlowe nach „{1}“ gefragt hat. Fergus spielt Klavier, und Izzy und Kassidy tanzen {2}. Beim Abendessen spricht Kassidy betrunken einen {3}. Am Ende flüstert Marlowe Izzy zu, dass er ihr {4} um Blaine kennt.',
            gaps:['Ballkleid','Isadora','Charleston','Toast','Geheimnis']}},
  av:{
   clues:[{t:'Sie versteckt das Messer.', a:'izzy', p:'S. 63'},{t:'Er kennt Izzys Geheimnis.', a:'marlowe', p:'S. 68'}],
   kurz:['Am Abend gibt es eine Party im Haus.','Izzy trägt das schöne grüne Kleid.','Alle trinken Cocktails. Fergus spielt Klavier.','Izzy und Kassidy tanzen.','Izzy hat das Messer unter der Matratze versteckt.','Beim Essen sitzt Izzy neben Marlowe.','Kassidy hat viel Alkohol getrunken.','Marlowe sagt leise zu Izzy: „Ich weiß, dass du ein Geheimnis hast. Es geht um Blaine.“'],
   words:[['die Matratze','der weiche Teil vom Bett'],['verstecken','etwas so hinlegen, dass es niemand sieht'],['leise','nicht laut'],['das Geheimnis','etwas, das niemand wissen soll']],
   quiz:[
    {q:'Richtig oder falsch? Izzy hat das Messer unter der Matratze versteckt.', o:['Richtig','Falsch'], x:'Richtig.'},
    {q:'Richtig oder falsch? Marlowe spielt Klavier.', o:['Falsch','Richtig'], x:'Falsch. Fergus spielt Klavier.'},
    {q:'Richtig oder falsch? Marlowe weiß etwas über Izzys Geheimnis.', o:['Richtig','Falsch'], x:'Richtig. Es geht um Blaine.'},
    {q:'Wo lebt Izzys Vater? Schau auf Seite 61 nach.', o:['in Mexiko','in Rom','in Boston'], x:'Izzys Vater lebt in Mexiko.'},
    {q:'Wie heißt der Butler? Schau auf Seite 65 nach.', o:['Mr Jimenez','Mr Ashwood','Mr Logan'], x:'Der Butler heißt Mr Jimenez.'}
   ]}
 },
 a7:{
  f:{quiz:[0,1,2,4,5,6,8,9], steps:[0,1,3,4,6], clues:[0,1,3], links:[0], traits:[0,1,3],
     cloze:{text:'In Kapitel 7 des Romans „Suddenly a Murder“ von Lauren Muñoz springt die Handlung neun Monate zurück. Erzählt wird aus der Sicht von {0}. Er trifft Izzy in der {1}, wo sie arbeitet. Er liest den Namen „{2}“ auf ihrem Namensschild. Marlowe hasst {3}. Seine Regel lautet: kein Mädchen von der eigenen {4}.',
            gaps:['Marlowe','Buchhandlung','Isadora','Blaine','Schule']}},
  av:{
   clues:[{t:'Er ist sehr wütend auf Blaine.', a:'marlowe', p:'S. 70'},{t:'Sie arbeitet in einer Buchhandlung.', a:'izzy', p:'S. 70'}],
   kurz:['Dieses Kapitel spielt neun Monate vorher.','Marlowe geht jeden Sonntag in eine Buchhandlung.','Dort arbeitet Izzy.','Marlowe mag Blaine nicht. Er ist sehr wütend auf ihn.','Marlowes Bruder ist tot.','Auf Izzys Namensschild steht „Isadora Morales“.','Marlowe sagt leise: „Isadora.“','Marlowe hilft Izzy, damit ihre Chefin nicht schimpft.','Marlowe denkt danach immer an Izzy.'],
   words:[['die Buchhandlung','ein Geschäft für Bücher'],['das Namensschild','eine Karte mit dem Namen'],['die Chefin','die Frau, die bei der Arbeit bestimmt'],['schimpfen','laut und böse sprechen']],
   quiz:[
    {q:'Richtig oder falsch? Izzy arbeitet in einer Buchhandlung.', o:['Richtig','Falsch'], x:'Richtig. Sie arbeitet in der Pegasus-Buchhandlung.'},
    {q:'Richtig oder falsch? Marlowe mag Blaine sehr.', o:['Falsch','Richtig'], x:'Falsch. Marlowe ist wütend auf Blaine.'},
    {q:'Richtig oder falsch? Auf dem Namensschild steht Isadora.', o:['Richtig','Falsch'], x:'Richtig. Dort steht ISADORA MORALES.'},
    {q:'Wie heißt die Chefin? Schau auf Seite 70 nach.', o:['June','Gia','Anne'], x:'Die Chefin heißt June.'},
    {q:'Wo wohnt Gia? Schau auf Seite 73 nach.', o:['in Rom','in Paris','in Harker'], x:'Gia wohnt in Rom.'}
   ]}
 },
 a8:{
  f:{quiz:[0,3,4,6,8,9,10,11], clues:[0,1,4], links:[0], traits:[0,1,2], items:{s8:[0,2,3,5,6], zt8:[0,1,3,5]},
     cloze:{text:'In Kapitel 8 des Romans „Suddenly a Murder“ von Lauren Muñoz ist am Morgen Kassidys {0} leer. Beim Tennis besiegt {1} Fergus. Fergus wird wütend und wirft seinen {2} weg. Am Brunnen belauscht Izzy einen {3} zwischen Fergus und Blaine. Blaine will etwas erst am Ende der {4} tun.',
            gaps:['Bett','Marlowe','Schläger','Streit','Woche']}},
  av:{
   clues:[{t:'Er will etwas erst am Ende der Woche tun.', a:'blaine', p:'S. 81'},{t:'Sie hat Angst um ihr Geheimnis.', a:'izzy', p:'S. 81'}],
   kurz:['Am Morgen ist Kassidy nicht im Zimmer.','Die Freunde spielen Tennis.','Marlowe spielt sehr gut. Er gewinnt gegen Fergus.','Fergus ist wütend und wirft seinen Schläger weg.','Izzy sitzt im Garten an einem Brunnen.','Sie hört, wie Fergus und Blaine streiten.','Blaine sagt: „Erst am Ende der Woche.“','Izzy hat Angst. Blaine soll Kassidy ihr Geheimnis nicht sagen.','Marlowe hat auch alles gehört.'],
   words:[['gewinnen','bei einem Spiel der Beste sein'],['der Schläger','damit schlägt man beim Tennis den Ball'],['streiten','laut und böse miteinander sprechen'],['der Brunnen','Wasser in einem Becken im Garten']],
   quiz:[
    {q:'Richtig oder falsch? Marlowe gewinnt beim Tennis.', o:['Richtig','Falsch'], x:'Richtig. Er gewinnt jeden Satz.'},
    {q:'Richtig oder falsch? Fergus ist fröhlich.', o:['Falsch','Richtig'], x:'Falsch. Fergus ist wütend.'},
    {q:'Richtig oder falsch? Izzy hört einen Streit.', o:['Richtig','Falsch'], x:'Richtig. Fergus und Blaine streiten.'},
    {q:'Wer war Junior-Landesmeister im Tennis? Schau auf Seite 77 nach.', o:['Fergus','Marlowe','Blaine'], x:'Fergus war Junior-Landesmeister.'},
    {q:'Wie viele Tennisplätze hat Marlowes Familie? Schau auf Seite 78 nach.', o:['vier','zwei','zehn'], x:'Die Familie hat vier Tennisplätze.'}
   ]}
 }
};
