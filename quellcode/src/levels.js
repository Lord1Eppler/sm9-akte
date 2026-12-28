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
 },
 a9:{
  f:{quiz:[0,1,2,3,5,7,8,9], steps:[0,1,3,5,6], clues:[0,2,3], links:[0], traits:[0,2,3],
     cloze:{text:'In Kapitel 9 des Romans „Suddenly a Murder“ von Lauren Muñoz springt die Handlung fünf {0} zurück. Chloe schreibt sich heimlich mit {1}. Die beiden haben eine {2}, obwohl er noch eine Freundin hat. Er kündigt an, dass er bald mit {3} Schluss macht. Am Ende fragt Chloe nach dem {4} am nächsten Tag.',
            gaps:['Wochen','Blaine','Affäre','Kassidy','Treffen']}},
  av:{
   clues:[{t:'Sie schreibt heimlich mit Blaine.', a:'chloe', p:'S. 84'},{t:'Er betrügt seine Freundin Kassidy.', a:'blaine', p:'S. 86'}],
   kurz:['Dieses Kapitel spielt fünf Wochen vorher.','Chloe sitzt auf ihrem Bett. Sie hat ihr Handy in der Hand.','Sie schreibt mit Blaine.','Blaine ist der Freund von Kassidy. Aber er trifft auch Chloe. Das ist ein Geheimnis.','Chloe ist sehr verliebt in Blaine.','Blaine schreibt: Er will bald mit Kassidy Schluss machen.','Chloe ist auch eifersüchtig. Sie denkt: Vielleicht trifft Blaine noch andere Mädchen.','Chloe fragt: Treffen wir uns morgen?','Blaine schickt nur einen Daumen nach oben.'],
   words:[['Schluss machen','eine Beziehung beenden'],['eifersüchtig','man hat Angst, dass der Partner jemand anderen liebt'],['betrügen','heimlich noch eine andere Person lieben oder küssen'],['der Daumen','der dicke, kurze Finger an der Hand']],
   quiz:[
    {q:'Richtig oder falsch? Chloe schreibt mit Blaine.', o:['Richtig','Falsch'], x:'Richtig. Chloe und Blaine schreiben sich Nachrichten.'},
    {q:'Richtig oder falsch? Chloe ist in Blaine verliebt.', o:['Richtig','Falsch'], x:'Richtig. Chloe ist sehr verliebt.'},
    {q:'Richtig oder falsch? Blaine schickt am Ende eine lange Nachricht.', o:['Falsch','Richtig'], x:'Falsch. Er schickt nur einen Daumen nach oben.'},
    {q:'Welchen Sport macht Chloe? Schau auf Seite 87 nach.', o:['Lacrosse','Fußball','Schwimmen'], x:'Chloe spielt Lacrosse.'},
    {q:'Wo wollen sich Chloe und Blaine treffen? Schau auf Seite 88 nach.', o:['am Aussichtspunkt','im Kino','am Hafen'], x:'Sie wollen sich am Aussichtspunkt treffen.'}
   ]}
 },
 a10:{
  f:{quiz:[0,1,2,3,7,8,11,13], steps:[0,2,4,5,6], clues:[0,1,2,3], links:[0], traits:[0,1,2,3],
     cloze:{text:'In Kapitel 10 des Romans „Suddenly a Murder“ von Lauren Muñoz setzt sich Izzy zu dem betrunkenen {0} ans Klavier. Beim Abendessen gibt es einen {1}. Es kommt heraus, dass {2} ein Gerücht über Ellison verbreitet hat. Deshalb wurde Ellison von der {3} verhört. Nach dem Essen redet Izzy mit {4} in der Bibliothek.',
            gaps:['Fergus','Streit','Blaine','Polizei','Marlowe']},
     starts:['<b>Einleitung:</b> In dem Roman „Suddenly a Murder“ von Lauren Muñoz ist Izzy …','<b>Aussehen:</b> Izzy hat … (S. …).','<b>Leben:</b> Sie wohnt mit … in … (S. …).','<b>Eigenschaft 1:</b> Izzy ist … Das sieht man daran, dass sie … (S. …). Das zeigt, dass …','<b>Eigenschaft 2:</b> Außerdem ist Izzy … Das sieht man daran, dass sie … (S. …). Das zeigt, dass …','<b>Schluss:</b> Insgesamt wirkt Izzy auf mich …, weil …']},
  av:{
   steck:{person:'izzy', sheet:'Schreibe den Steckbrief jetzt auf ein Blatt. Lege das Blatt danach in deine Mappe.', doneLabel:'Steckbrief fertig',
    text:'Das ist <b>Izzy</b>.<br>Ihre Haare sind {0}.<br>Izzy wohnt in einer {1}.<br>Ihre Schwester heißt {2}.<br>Ihre beste Freundin heißt {3}.<br>Izzy arbeitet in einer {4}.<br>Izzy hat Angst um {5}.',
    gaps:['lang und lockig','kleinen Wohnung','Caye','Kassidy','Buchhandlung','ihre Familie'],
    wrong:['kurz und glatt','großen Villa','Gia','June','Bäckerei','ihr Auto']},
   clues:[{t:'Er ist betrunken und traurig.', a:'fergus', p:'S. 91'},{t:'Die Polizei hat ihn befragt.', a:'ellison', p:'S. 97'}],
   kurz:['Es ist der zweite Abend im Haus.','Fergus hat viel Wein getrunken. Er ist traurig.','Fergus sagt zu Izzy: Marlowe mag dich.','Beim Essen gibt es einen großen Streit.','Fergus spricht über einen toten Lehrer. Der Lehrer heißt Mr Benson.','Früher hat Blaine eine Lüge erzählt: Ellison hat den Lehrer getötet.','Das war nicht wahr. Aber die Polizei hat Ellison Fragen gestellt.','Ellison ist sehr wütend auf Blaine. Blaine sagt: Es tut mir leid.','Danach redet Izzy mit Marlowe. Marlowes Bruder ist gestorben. Der Grund waren Drogen.','Izzy erzählt von ihrer Familie. Ihr Vater musste das Land verlassen.','Izzy hat Angst: Wer hilft ihrer Mutter und Caye, wenn sie weg ist?'],
   words:[['betrunken','man hat zu viel Alkohol getrunken'],['die Lüge','etwas, das nicht wahr ist'],['der Streit','Menschen reden laut und böse miteinander'],['Es tut mir leid.','das sagt man, wenn man einen Fehler gemacht hat']],
   quiz:[
    {q:'Richtig oder falsch? Beim Essen gibt es einen Streit.', o:['Richtig','Falsch'], x:'Richtig. Es gibt einen großen Streit.'},
    {q:'Richtig oder falsch? Ellison hat den Lehrer getötet.', o:['Falsch','Richtig'], x:'Falsch. Das war eine Lüge von Blaine.'},
    {q:'Richtig oder falsch? Marlowes Bruder ist gestorben.', o:['Richtig','Falsch'], x:'Richtig. Marlowe erzählt Izzy davon.'},
    {q:'Welche Farbe hat Izzys Kleid? Schau auf Seite 89 nach.', o:['schwarz','grün','gelb'], x:'An diesem Abend ist Izzys Kleid schwarz.'},
    {q:'An welchem Instrument sitzt Fergus? Schau auf Seite 90 nach.', o:['am Klavier','am Schlagzeug','an der Gitarre'], x:'Fergus sitzt am Klavier.'},
    {q:'Wo liest Marlowe am Abend? Schau auf Seite 99 nach.', o:['in der Bibliothek','im Garten','in der Küche'], x:'Marlowe liest in der Bibliothek.'}
   ]}
 },
 a11:{
  f:{quiz:[0,1,2,3,5,7,8,9], clues:[0,1,2], links:[0], traits:[0,1,2], items:{s11:[0,2,3,5,6], zt11:[0,2,3,5,6]},
     cloze:{text:'In Kapitel 11 des Romans „Suddenly a Murder“ von Lauren Muñoz springt die Handlung zwei Monate zurück. {0} kommt zu Izzys Wohnung und bringt ihr {1} für den Ball. Er füttert Izzys Schwester {2} mit Apfelmus. Danach tanzt er im {3}. Am Ende sagt die {4}, dass Izzy nicht mit ihm allein sein soll.',
            gaps:['Blaine','Blumen','Caye','Regen','Mutter']}},
  av:{
   clues:[{t:'Er tanzt im Regen.', a:'blaine', p:'S. 107'},{t:'Ihre Mutter ist wütend auf sie.', a:'izzy', p:'S. 107'}],
   kurz:['Dieses Kapitel spielt zwei Monate vorher.','Izzy ist zu Hause. Sie hilft ihrer Schwester Caye beim Essen.','Blaine kommt. Er bringt Blumen für den Ball.','Caye mag Blaine sehr. Blaine gibt ihr Apfelmus.','Alle lachen. Dann kommt Izzys Mutter nach Hause.','Es regnet und donnert. Caye liebt den Regen.','Blaine geht in den Hof und tanzt im Regen. Caye freut sich sehr.','Blaine fährt weg. Die Mutter ist wütend.','Sie sagt: Izzy soll nicht mit Blaine allein sein.'],
   words:[['der Ball','hier: ein Fest, auf dem man tanzt'],['das Apfelmus','weiches Essen aus Äpfeln'],['der Hof','ein freier Platz bei einem Haus'],['es donnert','man hört das laute Geräusch bei einem Gewitter']],
   quiz:[
    {q:'Richtig oder falsch? Blaine bringt Blumen.', o:['Richtig','Falsch'], x:'Richtig. Die Blumen sind für den Ball.'},
    {q:'Richtig oder falsch? Caye hat Angst vor Blaine.', o:['Falsch','Richtig'], x:'Falsch. Caye mag Blaine sehr.'},
    {q:'Richtig oder falsch? Blaine tanzt im Regen.', o:['Richtig','Falsch'], x:'Richtig. Er tanzt im Hof.'},
    {q:'Was isst Caye? Schau auf Seite 103 nach.', o:['Apfelmus','Suppe','Brot'], x:'Caye isst Apfelmus.'},
    {q:'Welches Auto hat Blaine? Schau auf Seite 107 nach.', o:['einen Jaguar','einen Porsche','einen Ferrari'], x:'Blaine hat einen Jaguar.'}
   ]}
 },
 a12:{
  f:{quiz:[2,3,6,7,8,9,11,12], steps:[0,1,3,5,6], clues:[0,2,3,4], links:[0], traits:[0,1,2],
     cloze:{text:'In Kapitel 12 des Romans „Suddenly a Murder“ von Lauren Muñoz gerät Kassidy beim Schwimmen in eine {0}. Später entdeckt Izzy einen {1}. Dort belauscht sie, wie {2} die Affäre mit Chloe beendet. Danach schleicht Izzy mit einem {3} in sein Zimmer. Als sie wieder herauskommt, steht {4} vor ihr.',
            gaps:['Strömung','Geheimgang','Blaine','Messer','Marlowe']}},
  av:{
   clues:[{t:'Sie geht mit einem Messer in Blaines Zimmer.', a:'izzy', p:'S. 116–117'},{t:'Er sieht Izzy vor Blaines Zimmer.', a:'marlowe', p:'S. 117'}],
   kurz:['Die Freunde sind am Strand. Kassidy schwimmt im Meer.','Das Wasser zieht Kassidy weg. Das ist gefährlich.','Blaine springt ins Meer. Er will Kassidy helfen.','Kassidy kommt allein wieder an den Strand.','Später findet Izzy im Haus einen geheimen Gang.','Izzy hört Blaine und Chloe. Blaine macht mit Chloe Schluss.','Chloe ist sehr wütend. Blaine hat sie mit einer Geschlechtskrankheit angesteckt.','Izzy ist auch wütend auf Blaine.','Izzy nimmt das goldene Messer. Sie geht leise in Blaines Zimmer.','Izzy kommt wieder heraus. Vor der Tür steht Marlowe. Er hat sie gesehen.'],
   words:[['der geheime Gang','ein Weg im Haus, den fast niemand kennt'],['Schluss machen','eine Beziehung beenden'],['die Geschlechtskrankheit','eine Krankheit, die man beim Sex bekommen kann'],['anstecken','eine Krankheit an eine andere Person weitergeben']],
   quiz:[
    {q:'Richtig oder falsch? Kassidy ist im Meer in Gefahr.', o:['Richtig','Falsch'], x:'Richtig. Das Wasser zieht sie weg.'},
    {q:'Richtig oder falsch? Blaine macht mit Chloe Schluss.', o:['Richtig','Falsch'], x:'Richtig. Izzy hört das Gespräch.'},
    {q:'Richtig oder falsch? Niemand sieht Izzy vor Blaines Zimmer.', o:['Falsch','Richtig'], x:'Falsch. Marlowe sieht sie.'},
    {q:'Welche Farbe hat Kassidys Badeanzug? Schau auf Seite 110 nach.', o:['grün','rot','blau'], x:'Kassidys Badeanzug ist grün.'},
    {q:'Was fällt aus Blaines Hosentasche? Schau auf Seite 114 nach.', o:['ein Handy','ein Schlüssel','ein Ring'], x:'Aus der Tasche fällt ein Handy.'}
   ]}
 },
 a13:{
  f:{quiz:[2,3,4,5,7,8,9,12], steps:[0,1,2,4,5], clues:[0,1,2,3], links:[0], traits:[0,1,2], items:{m13:[0,1,2,3,4,5]},
     vstarts:['Ich verdächtige …, weil …','Ein Beleg dafür ist: … (S. …).','Außerdem steht auf Seite …, dass …','Das „Ich“ im Prolog ist vielleicht …, weil …'],
     cloze:{text:'In Kapitel 13 des Romans „Suddenly a Murder“ von Lauren Muñoz warten alle im {0}, aber Blaine fehlt. {1} geht nach oben, um ihn zu holen. Dann hören die anderen einen {2}. Blaine wurde in seinem Zimmer {3}. Zwei Stunden später kommt die {4}.',
            gaps:['Salon','Kassidy','Schrei','erstochen','Polizei']}},
  av:{
   vstarts:['Ich glaube, … war es.','Der Grund ist: …'],
   motive:[
    {t:'Er war Blaines bester Freund. Jetzt ist Blaine gemein zu ihm.', a:'fergus', p:'S. 54', k:'m'},
    {t:'Sein Bruder ist tot. Er ist sehr wütend auf Blaine.', a:'marlowe', p:'S. 70', k:'m'},
    {t:'Sie hatte ein goldenes Messer.', a:'izzy', p:'S. 116', k:'s'},
    {t:'Blaine hat eine Lüge über ihn erzählt. Dann kam die Polizei zu ihm.', a:'ellison', p:'S. 97', k:'m'},
    {t:'Blaine hat mit ihr heimlich eine Beziehung gehabt und dann Schluss gemacht.', a:'chloe', p:'S. 113', k:'m'},
    {t:'Sie ist Blaines Freundin. Er hat sie betrogen.', a:'kassidy', p:'S. 86', k:'m'}],
   clues:[{t:'Er steckt schnell etwas in seine Tasche.', a:'ellison', p:'S. 124'},{t:'Er hat die Polizei gerufen.', a:'marlowe', p:'S. 125'}],
   kurz:['Es ist Abend. Alle warten auf das Essen.','Blaine ist nicht da.','Kassidy geht nach oben. Sie will Blaine holen.','Dann hören alle einen lauten Schrei.','Izzy rennt nach oben. Kassidy weint sehr.','Blaine liegt in seinem Zimmer auf dem Boden. Er ist tot.','Jemand hat ihn mit einem Messer getötet. Das Messer ist weg.','Marlowe ruft die Polizei.','Nach zwei Stunden kommt die Polizei auf die Insel.','Alle müssen im Haus bleiben. Wer war es?'],
   words:[['der Schrei','ein sehr lauter Ruf, zum Beispiel aus Angst'],['tot','nicht mehr am Leben'],['töten','jemanden totmachen'],['das Motiv','der Grund, warum jemand etwas tut'],['verdächtig','man glaubt: Diese Person war es vielleicht']],
   quiz:[
    {q:'Richtig oder falsch? Blaine ist tot.', o:['Richtig','Falsch'], x:'Richtig. Jemand hat ihn getötet.'},
    {q:'Richtig oder falsch? Das Messer liegt neben Blaine.', o:['Falsch','Richtig'], x:'Falsch. Das Messer ist weg.'},
    {q:'Richtig oder falsch? Marlowe ruft die Polizei.', o:['Richtig','Falsch'], x:'Richtig. Marlowe hat angerufen.'},
    {q:'Wie heißt die Polizistin? Schau auf Seite 128 nach.', o:['Officer Merin','Officer Mary','Officer Logan'], x:'Die Polizistin heißt Officer Merin.'},
    {q:'Wie viele Hausangestellte sind im Haus? Schau auf Seite 129 nach.', o:['vier','zwei','zehn'], x:'Es sind vier Hausangestellte.'}
   ]}
 },
 a14:{
  f:{quiz:[0,1,2,3,6,8,9,10], steps:[0,1,3,4,6], clues:[0,2,3], links:[0], traits:[0,1,2,3],
     cloze:{text:'In Kapitel 14 des Romans „Suddenly a Murder“ von Lauren Muñoz springt die Handlung drei {0} zurück. Fergus und Blaine schauen bei einer {1} zu. Als Ellison Fergus entdeckt, verliert er die Kontrolle über sein {2}. Nach dem Rennen geht Fergus in die {3}. Dort packt {4} ihn an der Kehle.',
            gaps:['Monate','Ruderregatta','Boot','Umkleide','Ellison']}},
  av:{
   clues:[{t:'Er verkauft Tabletten an Schüler.', a:'blaine', p:'S. 132'},{t:'Er tut Fergus weh.', a:'ellison', p:'S. 136–137'}],
   kurz:['Dieses Kapitel spielt drei Monate vorher.','Fergus und Blaine sind an einem See. Dort gibt es ein Rennen mit Booten.','Blaine sagt zu Marlowe: Setz dich zu uns. Marlowe will nicht.','Blaine verkauft Tabletten an jüngere Schüler. Das ist verboten.','Ellison fährt mit seinem Boot. Er ist sehr schnell.','Fergus ruft laut: Ellison!','Ellison sieht Fergus. Er macht einen Fehler und wird langsamer.','Fergus will sich entschuldigen. Er geht zu Ellison.','Ellison ist sehr wütend. Er packt Fergus am Hals.','Ellison sagt: Ich habe kein Interesse an dir. Fergus ist sehr traurig.'],
   words:[['das Rennen','ein Wettkampf: Wer ist am schnellsten?'],['die Tablette','eine kleine, feste Medizin'],['verboten','man darf es nicht tun'],['sich entschuldigen','sagen, dass einem etwas leidtut']],
   quiz:[
    {q:'Richtig oder falsch? Blaine verkauft Tabletten.', o:['Richtig','Falsch'], x:'Richtig. Er verkauft sie an jüngere Schüler.'},
    {q:'Richtig oder falsch? Ellison freut sich über Fergus.', o:['Falsch','Richtig'], x:'Falsch. Ellison ist sehr wütend.'},
    {q:'Richtig oder falsch? Ellison packt Fergus am Hals.', o:['Richtig','Falsch'], x:'Richtig. Das passiert in der Umkleide.'},
    {q:'Wie heißt der See? Schau auf Seite 131 nach.', o:['Pine Lake','Blue Lake','Moon Lake'], x:'Der See heißt Pine Lake.'},
    {q:'Welche Farbe haben die Jogginganzüge? Schau auf Seite 132 nach.', o:['blau','rot','gelb'], x:'Die Jogginganzüge sind blau.'}
   ]}
 },
 a15:{
  f:{quiz:[2,3,4,6,8,9,11,13], steps:[0,1,3,4,6], clues:[0,1,2,3], links:[0],
     cloze:{text:'In Kapitel 15 des Romans „Suddenly a Murder“ von Lauren Muñoz warten alle nach dem Mord im {0}. Ellison will seine {1} nicht abgeben. In der Nacht schleicht Izzy in Blaines Zimmer, aber ihr {2} ist weg. Dann kommt {3} und sucht dort etwas. Am nächsten Morgen kommt die Detektivin {4} auf die Insel.',
            gaps:['Salon','Kleidung','Messer','Marlowe','Pilar']}},
  av:{
   clues:[{t:'Ihr Messer ist weg.', a:'izzy', p:'S. 143'},{t:'Er sucht nachts etwas in Blaines Zimmer.', a:'marlowe', p:'S. 144'}],
   kurz:['Es ist Nacht. Blaine ist tot. Alle sind im Salon.','Männer tragen Blaine aus dem Haus. Alle weinen oder schweigen.','Die Polizei möchte die Kleidung von allen haben. Ellison sagt: Nein.','In der Nacht schlafen alle. Nur Izzy schläft nicht.','Izzy geht leise in Blaines Zimmer. Sie sucht ihr goldenes Messer.','Das Messer ist weg! Izzy hat große Angst.','Dann kommt Marlowe in das Zimmer. Izzy versteckt sich im Schrank.','Marlowe sucht etwas auf dem Boden. Dann geht er schnell weg.','Am Morgen kommen zwei neue Personen: Detective Cates und Pilar de León.','Pilar ist Detektivin. Sie sagt: Fünf von euch sind unschuldig.'],
   words:[['die Detektivin','eine Frau, die Verbrechen aufklärt'],['sich verstecken','an einen Ort gehen, wo andere mich nicht sehen'],['der Schrank','ein großes Möbelstück für Kleidung'],['unschuldig','man hat nichts Böses getan']],
   quiz:[
    {q:'Richtig oder falsch? Izzy findet ihr Messer.', o:['Falsch','Richtig'], x:'Falsch. Das Messer ist weg.'},
    {q:'Richtig oder falsch? Marlowe ist nachts in Blaines Zimmer.', o:['Richtig','Falsch'], x:'Richtig. Er sucht etwas.'},
    {q:'Richtig oder falsch? Pilar de León ist Detektivin.', o:['Richtig','Falsch'], x:'Richtig. Sie hilft der Polizei.'},
    {q:'Welches Musikinstrument spielt Fergus? Schau auf Seite 139 nach.', o:['Klavier','Gitarre','Flöte'], x:'Fergus spielt Klavier.'},
    {q:'Welche Farbe hat Pilars Kleid? Schau auf Seite 146 nach.', o:['schwarz','rot','weiß'], x:'Pilars Kleid ist schwarz.'}
   ]}
 },
 a16:{
  f:{quiz:[1,2,3,5,7,8,10,11], steps:[0,1,3,4,5], traits:[0,1],
     verh:{v16k:['Kassidy sagt, dass …','Das stimmt nicht, weil …','Vielleicht verschweigt sie das, weil …'], v16i:['Izzy sagt, dass …','Das stimmt nicht, weil …','Vielleicht verschweigt sie das, weil …']},
     cloze:{text:'In Kapitel 16 des Romans „Suddenly a Murder“ von Lauren Muñoz beginnen die {0}. {1} kommt zuerst an die Reihe. Sie glaubt, dass ein {2} Blaine getötet hat. Danach wird Izzy allein befragt. Sie {3}, wann sie Blaine zuletzt gesehen hat. Sie sagt auch, dass der Schlüssel bei ihr im {4} war.',
            gaps:['Verhöre','Kassidy','Einbrecher','lügt','Badezimmer']}},
  av:{
   verh:{
    v16k:{izzy:'Tippe eine Frage an. Lies die Antwort. Stimmt das?', starts:['Kassidy sagt: …','Das stimmt nicht. …'], items:[
     {q:'Wer hatte die Idee für die Woche?', ans:'Das war meine Idee.', ok:true, p:'S. 23', x:'Ja. Die Woche war ein Geschenk von Kassidy.'},
     {q:'War jemand böse auf Blaine?', ans:'Nein. Alle lieben Blaine.', p:'S. 95–98', x:'Beim Abendessen gab es einen großen Streit mit Blaine.', c:'Sie sagt: Alle lieben Blaine. Das stimmt nicht.', cp:'S. 155'}]},
    v16i:{izzy:'Jetzt antwortet Izzy. Stimmt das?', starts:['Izzy sagt: …','Das stimmt nicht. …'], items:[
     {q:'Hatte Blaine noch eine andere Freundin?', ans:'Das weiß ich nicht.', p:'S. 113–114', x:'Izzy hat Blaine und Chloe gehört. Sie weiß es.', c:'Sie weiß von Blaine und Chloe. Sie sagt es nicht.', cp:'S. 159'},
     {q:'Was hast du vor dem Essen gemacht?', ans:'Ich habe gelesen und gebadet.', p:'S. 116–117', x:'Izzy war auch in Blaines Zimmer. Das sagt sie nicht.', c:'Sie war in Blaines Zimmer. Sie sagt es nicht.', cp:'S. 161'},
     {q:'Wo war der Schlüssel?', ans:'Bei mir im Badezimmer.', ok:true, p:'S. 120', x:'Ja. Der Schlüssel war in Izzys Jacke.'}]}},
   kurz:['Heute stellt die Polizei viele Fragen. Das nennt man Verhör.','Zuerst kommt Kassidy. Sie ist sehr traurig und müde.','Kassidy sagt: Izzy soll mitkommen.','Kassidy erzählt: Ich habe Blaine gefunden. Er war tot.','Sie sagt: Ein fremder Mensch hat Blaine getötet.','Dann ist Izzy dran. Sie ist allein.','Izzy sagt nicht die ganze Wahrheit.','Sie sagt: Ich habe Blaine zuletzt am Strand gesehen. Das ist falsch.','Izzy war mit einem Messer in Blaines Zimmer. Das sagt sie nicht.','Pilar hört genau zu.'],
   words:[['das Verhör','die Polizei stellt jemandem viele Fragen'],['die Wahrheit','das, was wirklich passiert ist'],['lügen','etwas sagen, das nicht wahr ist'],['fremd','man kennt die Person nicht']],
   quiz:[
    {q:'Richtig oder falsch? Kassidy geht allein zum Verhör.', o:['Falsch','Richtig'], x:'Falsch. Izzy kommt mit.'},
    {q:'Richtig oder falsch? Izzy sagt der Polizei alles.', o:['Falsch','Richtig'], x:'Falsch. Sie sagt nicht die ganze Wahrheit.'},
    {q:'Richtig oder falsch? Kassidy hat Blaine gefunden.', o:['Richtig','Falsch'], x:'Richtig. Das erzählt sie der Polizei.'},
    {q:'Welche Farbe hat Kassidys Nachthemd? Schau auf Seite 150 nach.', o:['weiß','schwarz','blau'], x:'Das Nachthemd ist weiß.'},
    {q:'Was möchte Pilar trinken? Schau auf Seite 152 nach.', o:['Tee','Kaffee','Wasser'], x:'Pilar möchte einen starken Tee.'}
   ]}
 },
 a17:{
  f:{quiz:[0,1,2,3,4,5,6,7], clues:[0,1], links:[0], traits:[0,1,3],
     cloze:{text:'In Kapitel 17 des Romans „Suddenly a Murder“ von Lauren Muñoz springt die Handlung fünf {0} zurück. Chloe denkt an ihren Ausflug mit {1}. Ihre {2} kommt spät von der Arbeit nach Hause. Chloe behauptet, dass sie mit ihm nur {3} ist. Am Ende wird Chloe {4}: Männer verlassen ihre Frau nicht für die Geliebte.',
            gaps:['Wochen','Blaine','Mutter','befreundet','gewarnt']}},
  av:{
   clues:[{t:'Sie sagt ihrer Mutter nicht die Wahrheit.', a:'chloe', p:'S. 165'},{t:'Er will Chloe auf der Insel heimlich treffen.', a:'blaine', p:'S. 165'}],
   kurz:['Dieses Kapitel spielt fünf Wochen vorher.','Chloe ist zu Hause. Sie denkt an Blaine.','Ihre Mutter kommt spät nach Hause. Sie arbeitet sehr viel.','Sie arbeitet für den Vater von Kassidy.','Chloe freut sich auf die Insel. Dort will sie Blaine heimlich treffen.','Die Mutter fragt: Bist du mit Blaine zusammen?','Chloe sagt: Nein, wir sind nur Freunde. Das ist nicht wahr.','Die Mutter glaubt ihr nicht.','Sie sagt: Blaine wird Kassidy nicht verlassen. Das wird dir wehtun.'],
   words:[['heimlich','niemand soll es wissen'],['jemanden verlassen','die Beziehung mit jemandem beenden'],['wehtun','Schmerzen machen, auch im Herzen'],['zusammen sein','ein Paar sein']],
   quiz:[
    {q:'Richtig oder falsch? Chloe denkt an Blaine.', o:['Richtig','Falsch'], x:'Richtig. Sie denkt den ganzen Abend an ihn.'},
    {q:'Richtig oder falsch? Chloe sagt ihrer Mutter die Wahrheit.', o:['Falsch','Richtig'], x:'Falsch. Sie sagt: Wir sind nur Freunde.'},
    {q:'Richtig oder falsch? Die Mutter arbeitet viel.', o:['Richtig','Falsch'], x:'Richtig. Sie kommt spät nach Hause.'},
    {q:'Welchen Sport machen Chloes Brüder? Schau auf Seite 164 nach.', o:['Fußball','Tennis','Schwimmen'], x:'Die Zwillinge spielen Fußball.'},
    {q:'Was trinkt die Mutter? Schau auf Seite 165 nach.', o:['Weißwein','Milch','Tee'], x:'Die Mutter trinkt Weißwein.'}
   ]}
 },
 a18:{
  f:{quiz:[0,2,3,4,6,7,8,9], steps:[0,2,3,5,6], links:[0], traits:[0,1,3],
     verh:{v18m:['Marlowe sagt, dass …','Das stimmt nicht, weil …','Vielleicht verschweigt er das, weil …']},
     cloze:{text:'In Kapitel 18 des Romans „Suddenly a Murder“ von Lauren Muñoz belauscht Izzy die Ermittler aus dem {0}. Detective Cates sagt, dass niemand in das Haus {1} ist. Dann wird {2} verhört. Er erzählt, dass Blaine mit {3} gehandelt hat. Er verrät aber nicht, dass er {4} vor Blaines Zimmer gesehen hat.',
            gaps:['Geheimgang','eingebrochen','Marlowe','Drogen','Izzy']}},
  av:{
   verh:{
    v18m:{izzy:'Marlowe antwortet ganz ruhig. Stimmt das?', starts:['Marlowe sagt: …','Das stimmt nicht. …'], items:[
     {q:'War Blaine nett?', ans:'Ja. Er war immer nett zu mir.', p:'S. 70', x:'Marlowe ist sehr wütend auf Blaine. Das sagt er nicht.', c:'Er ist wütend auf Blaine. Er sagt es nicht.', cp:'S. 172'},
     {q:'Wer war allein in Blaines Zimmer?', ans:'Ellison.', p:'S. 144', x:'Marlowe war nachts auch dort. Das sagt er nicht.', c:'Er war nachts in Blaines Zimmer. Er sagt es nicht.', cp:'S. 173'},
     {q:'Hat Blaine Drogen verkauft?', ans:'Ja. Das wussten viele in der Schule.', ok:true, p:'S. 132', x:'Ja. Blaine hat Tabletten verkauft.'}]}},
   kurz:['Izzy ist im geheimen Gang. Sie hört die Polizei.','Detective Cates sagt: Niemand ist in das Haus eingebrochen.','Also war es eine Person aus dem Haus.','Pilar sagt: Diese Person ist kein böser Mensch. Sie hatte große Not.','Dann kommt Marlowe zum Verhör.','Marlowe sagt: Blaine hat in der Schule Drogen verkauft.','Er sagt auch: Ellison war allein mit Blaine.','Marlowe hat Izzy vor Blaines Zimmer gesehen. Das sagt er nicht.','Er sagt: Izzy ist sehr klug und nett.','Izzy hört alles. Sie ist froh.'],
   words:[['einbrechen','in ein Haus gehen, das mir nicht gehört, und etwas kaputt machen'],['große Not','ein sehr großes Problem'],['klug','man kann gut denken'],['froh','ein bisschen glücklich']],
   quiz:[
    {q:'Richtig oder falsch? Ein fremder Mensch ist in das Haus eingebrochen.', o:['Falsch','Richtig'], x:'Falsch. Es war eine Person aus dem Haus.'},
    {q:'Richtig oder falsch? Izzy hört die Polizei.', o:['Richtig','Falsch'], x:'Richtig. Sie sitzt im geheimen Gang.'},
    {q:'Richtig oder falsch? Marlowe findet Izzy klug.', o:['Richtig','Falsch'], x:'Richtig. Er sagt viel Gutes über sie.'},
    {q:'Wie alt ist der Gärtner? Schau auf Seite 168 nach.', o:['achtzig','dreißig','fünfzig'], x:'Der Gärtner ist achtzig Jahre alt.'},
    {q:'An welche Universität geht Marlowe? Schau auf Seite 174 nach.', o:['Yale','Princeton','Brown'], x:'Marlowe geht nach Yale.'}
   ]}
 },
 a19:{
  f:{quiz:[0,1,2,3,4,5,6,8], steps:[0,2,3,4,6], links:[1], traits:[0,1,2,3],
     cloze:{text:'In Kapitel 19 des Romans „Suddenly a Murder“ von Lauren Muñoz isst Ellison mit seiner Mutter in einem {0}. Sie streiten, weil die Mutter ohne ihn einen {1} ausgesucht hat. Ellison möchte, dass sie nicht mehr seine {2} ist. Er hat schon mit Blaines {3} gesprochen. Am Ende schämt sich Ellison für seine {4}.',
            gaps:['Restaurant','Trainer','Agentin','Vater','Wut']}},
  av:{
   clues:[{t:'Er wird schnell wütend.', a:'ellison', p:'S. 183'},{t:'Sein Vater arbeitet mit Sportlern.', a:'blaine', p:'S. 181'}],
   kurz:['Dieses Kapitel spielt drei Monate vorher.','Ellison isst mit seiner Mutter in einem Restaurant.','Die Mutter ist bekannt. Sie ist oft im Fernsehen.','Sie hilft Ellison auch beim Sport. Sie ist seine Agentin.','Die Mutter hat einen Trainer für Ellison gesucht. Ellison will diesen Trainer nicht.','Ellison sagt: Ich will eine neue Agentin.','Er möchte mit dem Vater von Blaine arbeiten.','Die Mutter ist sehr verletzt. Sie weint.','Ellison sagt: Es tut mir leid.','Er denkt: Ich will nicht mehr so wütend sein.'],
   words:[['die Agentin','eine Frau, die einem Sportler bei der Arbeit und beim Geld hilft'],['der Trainer','er übt mit einem Sportler'],['bekannt','viele Menschen kennen die Person'],['verletzt','hier: sehr traurig, weil jemand etwas Böses gesagt hat']],
   quiz:[
    {q:'Richtig oder falsch? Ellisons Mutter ist oft im Fernsehen.', o:['Richtig','Falsch'], x:'Richtig. Viele Menschen kennen sie.'},
    {q:'Richtig oder falsch? Ellison mag den neuen Trainer.', o:['Falsch','Richtig'], x:'Falsch. Er will einen anderen Trainer.'},
    {q:'Richtig oder falsch? Die Mutter weint.', o:['Richtig','Falsch'], x:'Richtig. Sie ist sehr verletzt.'},
    {q:'Wie heißt das Restaurant? Schau auf Seite 177 nach.', o:['Toro’s','Mario’s','Pegasus'], x:'Das Restaurant heißt Toro’s.'},
    {q:'Wie alt ist Ellison? Schau auf Seite 180 nach.', o:['achtzehn','fünfzehn','zwanzig'], x:'Ellison ist achtzehn Jahre alt.'}
   ]}
 },
 a20:{
  f:{quiz:[0,1,2,3,4,5,6], steps:[0,1,3,4,6], clues:[0,1], links:[0], traits:[0,1,2],
     verh:{v20f:['Fergus sagt, dass …','Das stimmt nicht, weil …','Vielleicht verschweigt er das, weil …']},
     cloze:{text:'In Kapitel 20 des Romans „Suddenly a Murder“ von Lauren Muñoz wird {0} verhört. Er sagt, dass Blaine mit {1} Schluss machen wollte. Vor der Cocktailstunde war er angeblich im {2}. Zuerst behauptet er, dass Blaine kein {3} war. Später gibt er es zu. {4} hört im Geheimgang heimlich zu.',
            gaps:['Fergus','Kassidy','Pinienwäldchen','Dealer','Izzy']}},
  av:{
   clues:[{t:'Sie denkt an ihr goldenes Messer.', a:'izzy', p:'S. 185'},{t:'Er wollte mit Kassidy Schluss machen.', a:'blaine', p:'S. 184'}],
   verh:{
    v20f:{izzy:'Fergus ist nervös. Stimmt das, was er sagt?', starts:['Fergus sagt: …','Das stimmt nicht. …'], items:[
     {q:'Was wollte Blaine tun?', ans:'Er wollte mit Kassidy Schluss machen.', ok:true, p:'S. 81', x:'Ja. Fergus und Blaine haben am Brunnen darüber geredet.'},
     {q:'Waren Sie wütend auf Blaine?', ans:'Nein.', p:'S. 55', x:'Fergus war sehr wütend auf Blaine. Das sagt er nicht.', c:'Er war wütend auf Blaine. Er sagt es nicht.', cp:'S. 185'},
     {q:'Hat Blaine Drogen verkauft?', ans:'Nein!', p:'S. 132', x:'Blaine hat Tabletten verkauft. Fergus weiß das.', c:'Er sagt zuerst: Blaine hat keine Drogen verkauft. Das stimmt nicht.', cp:'S. 187'}]}},
   kurz:['Jetzt ist Fergus im Verhör. Izzy hört heimlich zu.','Fergus sagt: Blaine war mein bester Freund.','Er sagt: Blaine wollte mit Kassidy Schluss machen.','Er glaubt: Blaine hatte noch eine andere Freundin. Er kennt ihren Namen nicht.','Die Polizei fragt: Wo waren Sie vor dem Essen?','Fergus sagt: Ich war allein im Wald.','Die Polizei fragt: Hat Blaine Drogen verkauft?','Zuerst sagt Fergus: Nein. Dann sagt er: Ja, manchmal.','Izzy will auch die anderen Verhöre hören.'],
   words:[['Schluss machen','eine Beziehung beenden'],['nervös','sehr unruhig, oft aus Angst'],['allein','ohne andere Menschen'],['verkaufen','etwas für Geld geben']],
   quiz:[
    {q:'Richtig oder falsch? Fergus war Blaines bester Freund.', o:['Richtig','Falsch'], x:'Richtig. Sie kannten sich sehr lange.'},
    {q:'Richtig oder falsch? Blaine wollte Kassidy heiraten.', o:['Falsch','Richtig'], x:'Falsch. Er wollte mit ihr Schluss machen.'},
    {q:'Richtig oder falsch? Izzy hört heimlich zu.', o:['Richtig','Falsch'], x:'Richtig. Sie sitzt im geheimen Gang.'},
    {q:'Seit wann kennt Fergus Blaine? Schau auf Seite 187 nach.', o:['seit der ersten Klasse','seit der fünften Klasse','seit einem Jahr'], x:'Sie kennen sich seit der ersten Klasse.'}
   ]}
 },
 a21:{
  f:{quiz:[0,1,2,3,4,5,6,7], steps:[0,2,3,4,6], clues:[0,1,2], links:[0], traits:[0,1,2],
     cloze:{text:'In Kapitel 21 des Romans „Suddenly a Murder“ von Lauren Muñoz springt die Handlung drei {0} zurück. Chloe fährt {1} zu Izzys Wohnung. Danach wartet sie heimlich im {2}. Sie sieht, wie Blaine und Izzy {3}. Am Ende holt {4} Blaine ab.',
            gaps:['Wochen','Blaine','Auto','streiten','Fergus']}},
  av:{
   clues:[{t:'Sie wartet heimlich im Auto.', a:'chloe', p:'S. 191–192'},{t:'Sie schubst Blaine.', a:'izzy', p:'S. 193'}],
   kurz:['Dieses Kapitel spielt drei Wochen vorher.','Blaine sagt zu Chloe: Fahr mich bitte zu Izzys Wohnung.','Er sagt: Izzys Mutter hilft mir bei Mathe.','Chloe glaubt ihm nicht. Aber sie fährt ihn.','Dann wartet Chloe heimlich in ihrem Auto.','Sie denkt: Vielleicht ist Blaine auch mit Izzy zusammen.','Später kommen Izzy und Blaine aus dem Haus. Sie streiten laut.','Izzy sagt: Ich sage es Kassidy!','Izzy schubst Blaine. Sie ist sehr wütend.','Fergus kommt mit dem Auto und holt Blaine ab.'],
   words:[['heimlich','niemand soll es wissen'],['streiten','böse miteinander reden'],['schubsen','jemanden mit den Händen wegstoßen'],['abholen','kommen und jemanden mitnehmen']],
   quiz:[
    {q:'Richtig oder falsch? Chloe glaubt Blaine.', o:['Falsch','Richtig'], x:'Falsch. Sie denkt, dass er lügt.'},
    {q:'Richtig oder falsch? Izzy und Blaine streiten.', o:['Richtig','Falsch'], x:'Richtig. Izzy ist sehr wütend.'},
    {q:'Richtig oder falsch? Chloe fährt sofort nach Hause.', o:['Falsch','Richtig'], x:'Falsch. Sie wartet heimlich im Auto.'},
    {q:'Welche Farbe hat Chloes Auto? Schau auf Seite 190 nach.', o:['schwarz','weiß','rot'], x:'Chloe hat ein schwarzes Auto.'},
    {q:'Welche Farbe hat das Auto von Fergus? Schau auf Seite 193 nach.', o:['grün','blau','gelb'], x:'Das Auto von Fergus ist grün.'}
   ]}
 },
 a22:{
  f:{quiz:[0,1,2,3,4,5,6,7], steps:[0,1,4,5,6], items:{m22:[0,1]},
     verh:{v22e:['Ellison sagt, dass …','Das stimmt nicht, weil …','Vielleicht verschweigt er das, weil …']},
     cloze:{text:'In Kapitel 22 des Romans „Suddenly a Murder“ von Lauren Muñoz wird {0} verhört. Er sagt, dass er Blaine nicht {1} hat. Von Chloe weiß er, dass Blaine etwas mit {2} hatte. Er behauptet, dass er in Blaines {3} nichts berührt hat. Am Ende sagt er, dass Izzy aussah, als wollte sie {4}.',
            gaps:['Ellison','ermordet','Izzy','Zimmer','lächeln']}},
  av:{
   verh:{
    v22e:{izzy:'Ellison antwortet nur kurz. Stimmt das?', starts:['Ellison sagt: …','Das stimmt nicht. …'], items:[
     {q:'Haben Sie mit Blaine gestritten?', ans:'Ja. Beim Abendessen. Er war gemein zu mir.', ok:true, p:'S. 95–98', x:'Ja. Beim Abendessen gab es einen großen Streit.'},
     {q:'Haben Sie etwas in Blaines Zimmer angefasst?', ans:'Nein, ich glaube nicht.', p:'S. 124', x:'Izzy hat es gesehen: Ellison hat etwas in seine Tasche gesteckt.', c:'Er hat etwas eingesteckt. Er sagt es nicht.', cp:'S. 198'}]}},
   kurz:['Jetzt ist Ellison im Verhör. Izzy hört wieder zu.','Ellison sagt: Ich habe Blaine nicht getötet.','Er sagt: Ich nehme keine Drogen. Ich mache Sport.','Die Polizei fragt nach dem Streit beim Abendessen.','Ellison will nicht viel darüber sagen.','Er sagt: Blaine war vielleicht auch mit Izzy zusammen.','Izzy hört das. Sie ist sehr wütend.','Ellison sagt auch: Ich habe in Blaines Zimmer nichts angefasst.','Aber Izzy weiß: Ellison hat etwas eingesteckt.','Ellison sagt: Izzy wollte fast lächeln. Das war seltsam.'],
   words:[['anfassen','etwas mit der Hand berühren'],['einstecken','etwas in die Tasche tun'],['seltsam','komisch, nicht normal'],['lächeln','leise und freundlich lachen']],
   quiz:[
    {q:'Richtig oder falsch? Ellison sagt: Ich habe Blaine getötet.', o:['Falsch','Richtig'], x:'Falsch. Er sagt: Ich war es nicht.'},
    {q:'Richtig oder falsch? Ellison spricht über Izzy.', o:['Richtig','Falsch'], x:'Richtig. Izzy hört das und ist wütend.'},
    {q:'Richtig oder falsch? Ellison hat etwas eingesteckt.', o:['Richtig','Falsch'], x:'Richtig. Izzy hat es gesehen.'},
    {q:'Welche Note hatte Ellison am Ende in Physik? Schau auf Seite 196 nach.', o:['eine Zwei','eine Fünf','eine Eins'], x:'Ellison sagt, dass er eine Zwei hatte.'},
    {q:'Wer hat Ellison beim Lernen geholfen? Schau auf Seite 197 nach.', o:['Fergus','Marlowe','Blaine'], x:'Ellison sagt, dass Fergus ihm geholfen hat.'}
   ]}
 },
 a23:{
  f:{quiz:[0,1,2,3,4,5,6,7], steps:[1,2,3,4,5], clues:[0,1], links:[1], traits:[0,1,2],
     cloze:{text:'In Kapitel 23 des Romans „Suddenly a Murder“ von Lauren Muñoz ist Kassidy auf einer {0}. Ihr {1} sieht blass und müde aus. Trotzdem schenkt er ihr eine {2}. Danach bekommt Blaine eine schlechte Nachricht: Er hat die {3} nicht bestanden. Er muss jetzt zur Nachhilfe bei Izzys {4}.',
            gaps:['Weihnachtsfeier','Vater','Yacht','Matheklausur','Mutter']}},
  av:{
   clues:[{t:'Ihr Freund hat sie schon früher betrogen.', a:'kassidy', p:'S. 204'},{t:'Er sagt seinem Vater nicht die Wahrheit.', a:'blaine', p:'S. 205'}],
   kurz:['Dieses Kapitel spielt sechs Monate vorher. Es ist Weihnachten.','Kassidys Familie macht ein großes Fest.','Kassidys Vater sieht müde aus. Kassidy macht sich Sorgen.','Der Vater schenkt Kassidy ein großes Schiff. Das ist die Yacht.','Er sagt: Du darfst nur Izzy mitnehmen.','Er mag Blaine nicht.','Dann bekommt Blaine eine Nachricht. Kassidy hat Angst.','Sie denkt: Ist es ein anderes Mädchen?','Aber es ist eine E-Mail von der Schule. Blaine war schlecht in Mathe.','Jetzt muss er zu Izzys Mutter in die Nachhilfe.'],
   words:[['die Yacht','ein großes, teures Schiff'],['schenken','jemandem etwas geben, ohne Geld zu wollen'],['sich Sorgen machen','Angst um jemanden haben'],['die Nachhilfe','extra Unterricht, wenn man schlechte Noten hat']],
   quiz:[
    {q:'Richtig oder falsch? Kassidy bekommt ein Schiff.', o:['Richtig','Falsch'], x:'Richtig. Ihr Vater schenkt ihr eine Yacht.'},
    {q:'Richtig oder falsch? Kassidys Vater mag Blaine.', o:['Falsch','Richtig'], x:'Falsch. Er mag Blaine nicht.'},
    {q:'Richtig oder falsch? Blaine ist gut in Mathe.', o:['Falsch','Richtig'], x:'Falsch. Er muss zur Nachhilfe.'},
    {q:'Welche Farbe hat der Schlüssel für die Yacht? Schau auf Seite 202 nach.', o:['schwarz','silber','rot'], x:'Der Schlüssel ist schwarz.'},
    {q:'Wann kommt die Yacht? Schau auf Seite 203 nach.', o:['im März','im Juli','im Dezember'], x:'Die Yacht kommt im März.'}
   ]}
 },
 a24:{
  f:{quiz:[0,1,2,3,4,5,7,8], steps:[0,2,3,5,6], clues:[0,1,2], items:{q24:[0,1,2,3,4,5]},
     verh:{v24c:['Chloe sagt, dass …','Das stimmt nicht, weil …','Vielleicht verschweigt sie das, weil …']},
     vstarts:['Jetzt verdächtige ich …, weil …','Ich bleibe bei meiner Meinung, weil …','Ich habe meine Meinung geändert, weil …','Wichtig war die Aussage von …: „…“ (S. …).'],
     cloze:{text:'In Kapitel 24 des Romans „Suddenly a Murder“ von Lauren Muñoz wird {0} verhört. Sie will nicht über ihre Beziehung mit {1} reden. Sie verdächtigt {2}. Danach versteckt sich Izzy hinter einem {3}. Am Ende sitzt sie mit {4} auf der Terrasse.',
            gaps:['Chloe','Blaine','Fergus','Sofa','Kassidy']}},
  av:{
   vstarts:['Ich glaube, … war es.','Der Grund ist: …'],
   clues:[{t:'Sie hat Angst: Die Polizei findet ihr Messer.', a:'izzy', p:'S. 213'},{t:'Sie wollte mit Blaine in einem Haus leben.', a:'kassidy', p:'S. 213'}],
   verh:{
    v24c:{izzy:'Chloe ist sehr traurig. Stimmt das, was sie sagt?', starts:['Chloe sagt: …','Das stimmt nicht. …'], items:[
     {q:'Was ist am Strand passiert?', ans:'Kassidy war in Gefahr. Blaine ist ins Meer gesprungen.', ok:true, p:'S. 110', x:'Ja. Blaine wollte Kassidy helfen.'},
     {q:'Haben Sie Blaine danach noch gesehen?', ans:'Nein. Nur am Strand.', p:'S. 113–114', x:'Chloe und Blaine haben später noch in der Bibliothek gestritten.', c:'Sie hat Blaine nach dem Strand noch gesehen. Sie sagt es nicht.', cp:'S. 208'}]}},
   aussagen:[
    {t:'„Alle lieben Blaine.“', a:'kassidy', p:'S. 155'},
    {t:'„Ich war im Wald spazieren.“', a:'fergus', p:'S. 185'},
    {t:'„Blaine hat Drogen verkauft. Das wussten alle in der Schule.“', a:'marlowe', p:'S. 174'},
    {t:'„Ich nehme keine Drogen. Ich bin Sportler.“', a:'ellison', p:'S. 195'}],
   kurz:['Chloe ist die letzte Person im Verhör.','Sie weint. Sie ist sehr traurig.','Sie erzählt vom Strand. Kassidy war in Gefahr, und Blaine wollte helfen.','Die Polizei fragt: Waren Sie mit Blaine zusammen?','Chloe sagt: Darüber will ich nicht reden.','Sie sagt: Vielleicht war es Fergus. Er wird schnell wütend.','Danach geht Izzy zu Kassidy.','Kassidy weint. Sie wollte ihr ganzes Leben mit Blaine zusammen sein.','Izzy hat Angst. Sie denkt an ihr Messer.','Jetzt haben alle sechs mit der Polizei geredet.'],
   words:[['die Gefahr','es kann etwas Schlimmes passieren'],['weinen','Tränen in den Augen haben, weil man traurig ist'],['vielleicht','es kann so sein, aber man weiß es nicht'],['wütend','sehr böse']],
   quiz:[
    {q:'Richtig oder falsch? Chloe weint.', o:['Richtig','Falsch'], x:'Richtig. Sie ist sehr traurig.'},
    {q:'Richtig oder falsch? Chloe erzählt alles über Blaine.', o:['Falsch','Richtig'], x:'Falsch. Sie will nicht darüber reden.'},
    {q:'Richtig oder falsch? Izzy hat Angst.', o:['Richtig','Falsch'], x:'Richtig. Sie denkt an ihr Messer.'},
    {q:'Wo wartet Kassidy auf Izzy? Schau auf Seite 211 nach.', o:['auf der Terrasse','am Strand','in der Küche'], x:'Kassidy wartet auf der Terrasse.'},
    {q:'Welches Tier wollte Kassidy mit Blaine haben? Schau auf Seite 213 nach.', o:['einen Hund','eine Katze','ein Pferd'], x:'Kassidy wollte einen jungen Hund. Das nennt man auch Welpe.'}
   ]}
 },
 a25:{
  f:{quiz:[0,1,2,3,4,5,6], steps:[0,2,3,4,6], clues:[0,1], links:[0], traits:[0,1,2],
     cloze:{text:'In Kapitel 25 des Romans „Suddenly a Murder“ von Lauren Muñoz arbeitet Izzy in einer {0}. Sie ist heimlich in {1} verliebt. Er bestellt bei ihr einen {2}. Als Izzy über Blaines {3} spricht, wird Marlowe wütend. Am Ende will Izzy ihn {4}.',
            gaps:['Buchhandlung','Marlowe','Kaffee','Partys','vergessen']}},
  av:{
   clues:[{t:'Er geht nicht auf Blaines Partys.', a:'marlowe', p:'S. 218'},{t:'Sie hat ein Herz auf einen Becher gemalt.', a:'izzy', p:'S. 214'}],
   kurz:['Dieses Kapitel spielt sechs Monate vorher.','Izzy arbeitet in der Buchhandlung. Dort gibt es auch Kaffee.','Marlowe kommt jeden Sonntag. Er liest dort Bücher.','Izzy ist in Marlowe verliebt. Sie sagt es ihm nicht.','Heute kommt Marlowe zu ihr. Er möchte einen süßen Kaffee.','Izzy fragt: Kommst du zu Blaines Party?','Marlowe sagt: Ich gehe nie auf Blaines Partys.','Er wird wütend. Er sagt nicht, warum.','Izzy denkt: Ich will Marlowe vergessen.'],
   words:[['verliebt','man mag jemanden sehr, sehr gern'],['die Buchhandlung','ein Laden, in dem man Bücher kauft'],['wütend','sehr böse'],['vergessen','nicht mehr an etwas denken']],
   quiz:[
    {q:'Richtig oder falsch? Izzy ist in Marlowe verliebt.', o:['Richtig','Falsch'], x:'Richtig. Sie sagt es ihm aber nicht.'},
    {q:'Richtig oder falsch? Marlowe geht gern auf Blaines Partys.', o:['Falsch','Richtig'], x:'Falsch. Er geht nie dorthin.'},
    {q:'Was möchte Marlowe von Izzy haben?', o:['einen Kaffee','einen Apfel','ein Handy'], x:'Marlowe möchte einen süßen Kaffee.'},
    {q:'Welche Farbe hat Izzys T-Shirt? Schau auf Seite 215 nach.', o:['blau','rot','grün'], x:'Das T-Shirt ist blau.'},
    {q:'Wann spielt das Kapitel? Schau auf Seite 214 nach.', o:['vor sechs Monaten','vor sechs Tagen','vor sechs Jahren'], x:'Das Kapitel spielt vor sechs Monaten.'}
   ]}
 },
 a26:{
  f:{quiz:[0,2,3,4,5,6,8,9], steps:[0,1,2,4,6], clues:[0,1,2], links:[0],
     cloze:{text:'In Kapitel 26 des Romans „Suddenly a Murder“ von Lauren Muñoz findet Izzy in der Nacht ein Tütchen mit {0}. Danach trifft sie {1} in der Bibliothek. Izzy fragt nach der roten {2}, aber Chloe lügt. Dann schreibt Izzy heimlich eine {3} für die Polizei. Sie will, dass die Polizei die {4} verdächtigt.',
            gaps:['Pillen','Chloe','Ampulle','Liste','anderen']}},
  av:{
   clues:[{t:'Sie schreibt heimlich eine Liste für die Polizei.', a:'izzy', p:'S. 227'},{t:'Neben ihr liegen Pillen.', a:'kassidy', p:'S. 222'}],
   kurz:['Es ist Abend. Alle essen zusammen.','Kassidys Glas geht kaputt. Plötzlich lachen alle.','In der Nacht sieht Izzy ein Tütchen mit Pillen. Es liegt neben Kassidy. Izzy hat Angst um sie.','Izzy geht in die Bibliothek. Dort sitzt Chloe.','Chloe sagt: Die Polizei redet auch mit Kassidys Vater. Seine Firma hat Probleme.','Chloe sagt auch: Blaine wollte mit mir zusammen sein.','Dann sagt sie zu Izzy: Du warst auch mit Blaine zusammen!','Izzy sagt: Nein.','Später ist Izzy allein. Sie schreibt eine Liste für die Polizei.','Die Polizei soll die anderen fragen. Niemand soll wissen, dass die Liste von Izzy ist.'],
   words:[['die Pille','eine kleine, feste Medizin'],['die Bibliothek','ein Raum mit vielen Büchern'],['die Liste','man schreibt mehrere Dinge untereinander auf'],['heimlich','niemand soll es wissen']],
   quiz:[
    {q:'Richtig oder falsch? Kassidys Glas geht kaputt.', o:['Richtig','Falsch'], x:'Richtig. Danach lachen alle.'},
    {q:'Richtig oder falsch? Izzy trifft Marlowe in der Bibliothek.', o:['Falsch','Richtig'], x:'Falsch. Sie trifft Chloe.'},
    {q:'Richtig oder falsch? Izzy schreibt eine Liste für die Polizei.', o:['Richtig','Falsch'], x:'Richtig. Niemand soll es wissen.'},
    {q:'Welche Farbe hat Chloes kleine Flasche? Schau auf Seite 225 nach.', o:['rot','blau','grün'], x:'Die kleine Flasche ist rot.'},
    {q:'Wo hat Izzy Blaines Briefe versteckt? Schau auf Seite 228 nach.', o:['in einem Kissenbezug','in einem Buch','im Garten'], x:'Die Briefe sind in einem Kissenbezug.'}
   ]}
 },
 a27:{
  f:{quiz:[0,1,2,3,4,5,6,7], steps:[0,1,3,4,6], clues:[0,1,2], links:[0],
     cloze:{text:'In Kapitel 27 des Romans „Suddenly a Murder“ von Lauren Muñoz fahren Izzy und {0} zu einer Party. Sie ist in Blaines Haus am {1}. Blaine will Izzy {2}, aber sie weicht ihm aus. Auf der Terrasse trifft Izzy {3}. Am Ende will sie mit der {4} über das Wasser fahren.',
            gaps:['Kassidy','See','umarmen','Ellison','Zipline']}},
  av:{
   clues:[{t:'Sie will Blaine nicht umarmen.', a:'izzy', p:'S. 231'},{t:'Er macht eine Party in seinem Haus.', a:'blaine', p:'S. 230'}],
   kurz:['Dieses Kapitel spielt zwei Wochen vorher.','Blaine macht eine große Party. Sein Haus liegt an einem See.','Es ist die letzte Party in der Schulzeit. Kassidy ist deshalb traurig.','Izzy und Kassidy fahren zusammen hin.','Blaine öffnet die Tür. Er will Izzy umarmen.','Izzy will das nicht. Sie geht schnell weg.','Draußen trifft Izzy Ellison.','Über dem See gibt es ein langes Seil. Daran kann man rutschen.','Izzy ist wütend auf Blaine. Sie will weit weg von ihm sein.','Sie sagt: Heute rutsche ich auch!'],
   words:[['der See','ein großes Wasser mit Land rundherum'],['umarmen','die Arme um jemanden legen'],['das Seil','eine dicke, starke Schnur'],['rutschen','schnell nach unten gleiten']],
   quiz:[
    {q:'Richtig oder falsch? Die Party ist in Blaines Haus.', o:['Richtig','Falsch'], x:'Richtig. Das Haus liegt an einem See.'},
    {q:'Richtig oder falsch? Izzy umarmt Blaine.', o:['Falsch','Richtig'], x:'Falsch. Sie geht schnell weg.'},
    {q:'Richtig oder falsch? Izzy trifft draußen Ellison.', o:['Richtig','Falsch'], x:'Richtig. Er steht auf der Terrasse.'},
    {q:'Wie heißt Blaines Katze? Schau auf Seite 229 nach.', o:['Queenie','Minka','Lucy'], x:'Die Katze heißt Queenie.'},
    {q:'Welche Farbe hat Izzys Becher? Schau auf Seite 232 nach.', o:['rot','blau','weiß'], x:'Der Becher ist rot.'}
   ]}
 },
 a28:{
  f:{quiz:[0,1,2,3,4,5,6], steps:[0,1,3,4,6], clues:[0,1], links:[0], traits:[0,1,2],
     cloze:{text:'In Kapitel 28 des Romans „Suddenly a Murder“ von Lauren Muñoz trifft Izzy am Morgen {0} im {1}. Marlowe sagt, dass er auch ein {2} hat. Izzy und Marlowe merken, dass sie sich {3}. Am Ende erfährt Izzy, dass Marlowe vom {4} weiß.',
            gaps:['Marlowe','Garten','Motiv','mögen','Geheimgang']}},
  av:{
   clues:[{t:'Er sagt: Ich habe auch ein Motiv.', a:'marlowe', p:'S. 235'},{t:'Sie hat Angst: Die Polizei findet vielleicht ihr Messer.', a:'izzy', p:'S. 234'}],
   kurz:['Es ist Morgen. Izzy geht im Garten spazieren.','Dort sitzt Marlowe auf einer Bank.','Izzy fragt: Glaubst du, dass ich Blaine getötet habe?','Marlowe sagt: Ich weiß es nicht.','Er sagt auch: Ich habe auch ein Motiv. Er sagt nicht, welches.','Dann reden sie über früher.','Marlowe mag Izzy schon lange. Izzy mag ihn auch.','Marlowe weiß: Izzy hat die Polizei heimlich belauscht.','Er sagt es niemandem. Izzy sagt: Danke.'],
   words:[['spazieren gehen','langsam zu Fuß gehen, weil es schön ist'],['das Motiv','der Grund, warum jemand etwas tut'],['belauschen','heimlich zuhören'],['verraten','ein Geheimnis weitersagen']],
   quiz:[
    {q:'Richtig oder falsch? Izzy trifft Marlowe im Garten.', o:['Richtig','Falsch'], x:'Richtig. Er sitzt auf einer Bank.'},
    {q:'Richtig oder falsch? Marlowe mag Izzy.', o:['Richtig','Falsch'], x:'Richtig. Er mag sie schon lange.'},
    {q:'Richtig oder falsch? Marlowe will Izzy verraten.', o:['Falsch','Richtig'], x:'Falsch. Er sagt es niemandem.'},
    {q:'Wie nennt Marlowe Izzy? Schau auf Seite 234 nach.', o:['Isadora','Isabella','Ms Morales'], x:'Marlowe nennt sie Isadora.'},
    {q:'Welche Vögel sind im Garten? Schau auf Seite 238 nach.', o:['Spatzen','Enten','Möwen'], x:'Im Garten sind Spatzen. Das sind kleine Vögel.'}
   ]}
 },
 a29:{
  f:{quiz:[0,1,2,3,4,5], steps:[0,2,3,4,6], clues:[0,1,2], links:[0], items:{m29:[0,1,2]},
     cloze:{text:'Kapitel 29 des Romans „Suddenly a Murder“ von Lauren Muñoz zeigt die Party aus der Sicht von {0}. Sie wundert sich, weil {1} so komisch ist. In der Küche sieht sie {2} und wird wütend. Am Ende fragt sie sich, was {3} diesmal {4} hat.',
            gaps:['Kassidy','Izzy','Chloe','Blaine','getan']}},
  av:{
   clues:[{t:'Sie denkt: Blaine hat etwas Schlimmes getan.', a:'kassidy', p:'S. 242'},{t:'Sie sieht Kassidy und geht schnell weg.', a:'chloe', p:'S. 241'}],
   kurz:['Das ist die gleiche Party. Aber jetzt sehen wir, was Kassidy denkt.','Kassidy fragt Blaine: Warum wollte Izzy dich nicht umarmen?','Blaine sagt: Ich weiß es nicht. Er sieht Kassidy nicht an.','Kassidy sagt: Izzy ist so anders. Sie redet nicht mehr viel.','Dann gehen Kassidy und Blaine in die Küche.','Dort steht Chloe. Kassidy ist wütend.','Chloe sieht das und geht schnell weg.','Kassidy denkt: Blaine lügt manchmal.','Sie fragt sich: Was hat er diesmal getan?'],
   words:[['anders sein','nicht so sein wie früher'],['lügen','nicht die Wahrheit sagen'],['diesmal','jetzt, nicht früher'],['sich fragen','über etwas nachdenken, das man nicht weiß']],
   quiz:[
    {q:'Richtig oder falsch? Kassidy macht sich Gedanken über Izzy.', o:['Richtig','Falsch'], x:'Richtig. Izzy ist anders als früher.'},
    {q:'Richtig oder falsch? Kassidy freut sich über Chloe.', o:['Falsch','Richtig'], x:'Falsch. Sie ist wütend.'},
    {q:'Richtig oder falsch? Kassidy denkt: Blaine lügt manchmal.', o:['Richtig','Falsch'], x:'Richtig. Sie traut ihm nicht ganz.'},
    {q:'Wo steht Chloe? Schau auf Seite 241 nach.', o:['in der Küche','im Bad','im Auto'], x:'Chloe steht in der Küche beim Essen.'},
    {q:'Wie sieht der braune Fleck neben Blaines Ohr aus? Schau auf Seite 242 nach.', o:['wie ein Stern','wie ein Herz','wie ein Apfel'], x:'Der Fleck sieht aus wie ein Stern.'}
   ]}
 },
 a30:{
  f:{quiz:[0,1,2,3,4,5,8,9], steps:[0,1,3,5,6], clues:[0,1,2], links:[1],
     verh:{v30f:['Fergus sagt jetzt, dass …','Im ersten Verhör hat er gesagt, dass …','Vielleicht verschweigt er etwas, weil …'], v30i:['Izzy sagt, dass …','Das stimmt nicht, weil …','Vielleicht lügt sie, weil …']},
     cloze:{text:'In Kapitel 30 des Romans „Suddenly a Murder“ von Lauren Muñoz verhört die Polizei die Gruppe noch einmal. {0} ist zuerst dran. An Blaines {1} wurde ein Haar von ihm gefunden. Danach wird {2} verhört. Ihre Fingerabdrücke waren in Blaines {3}. Am Ende warnt sie Marlowe, weil die Polizei seinen {4} hat.',
            gaps:['Fergus','Uhr','Izzy','Kleiderschrank','Manschettenknopf']}},
  av:{
   clues:[{t:'Sein Haar war an Blaines Uhr.', a:'fergus', p:'S. 248'},{t:'Ihre Finger haben Spuren in Blaines Schrank gemacht.', a:'izzy', p:'S. 252'},{t:'Sein silberner Knopf lag in Blaines Zimmer.', a:'marlowe', p:'S. 253'}],
   verh:{
    v30f:{izzy:'Fergus ist noch einmal hier. Stimmt das, was er sagt?', starts:['Fergus sagt: …','Das stimmt. / Das stimmt nicht. …'], items:[
     {q:'Hatten Sie Streit mit Blaine?', ans:'Ja. Er sollte mit Kassidy Schluss machen.', ok:true, p:'S. 80–81', x:'Ja. Fergus und Blaine haben am Brunnen gestritten.'},
     {q:'Welche Beziehung hatten Sie zu Ellison?', ans:'Wir waren kurz heimlich zusammen.', ok:true, p:'S. 53', x:'Ja. Das war im Winter. Niemand sollte es wissen.'}]},
    v30i:{izzy:'Izzy ist ganz ruhig. Stimmt das, was sie sagt?', starts:['Izzy sagt: …','Das stimmt nicht. …'], items:[
     {q:'Waren Sie mit Blaine zusammen?', ans:'Nein!', p:'S. 228', x:'Izzy hat Liebesbriefe von Blaine. Das sagt sie der Polizei nicht.', c:'Sie hat Liebesbriefe von Blaine. Sie sagt es nicht.', cp:'S. 250'},
     {q:'Kennen Sie diesen Knopf?', ans:'Nein.', p:'S. 253', x:'Izzy kennt den Knopf. Er gehört Marlowe. Sie will ihm helfen.'},
     {q:'Wie geht es Kassidy?', ans:'Nicht gut. Sie nimmt Pillen.', ok:true, p:'S. 222', x:'Ja. Izzy hat die Pillen in der Nacht gesehen.'}]}},
   kurz:['Die Polizei ist wieder da. Sie will noch einmal mit allen reden.','Die Polizei hat Izzys Liste gefunden. Sie weiß nicht, dass die Liste von Izzy ist.','Zuerst muss Fergus zum Verhör.','Die Polizei sagt: An Blaines Uhr war ein Haar von Ihnen.','Fergus sagt: Ich habe die Uhr für Blaine versteckt. Ich war nicht in seinem Zimmer.','Dann ist Izzy dran.','Die Polizei sagt: Sie haben Blaines Schrank angefasst. Wir haben Ihre Spuren gefunden.','Izzy lügt. Sie sagt: Ich habe ein Kleid gesucht.','Die Polizei zeigt einen kleinen Knopf. Er lag in Blaines Zimmer.','Der Knopf gehört Marlowe. Izzy sagt es nicht. Danach warnt sie Marlowe.'],
   words:[['die Uhr','sie zeigt die Zeit'],['der Schrank','ein Möbel für Kleidung'],['die Spur','etwas, das zurückbleibt, zum Beispiel ein Haar'],['warnen','jemandem sagen: Pass auf!']],
   quiz:[
    {q:'Richtig oder falsch? Fergus muss zuerst zum Verhör.', o:['Richtig','Falsch'], x:'Richtig. Danach kommt Izzy.'},
    {q:'Richtig oder falsch? An Blaines Uhr war ein Haar von Izzy.', o:['Falsch','Richtig'], x:'Falsch. Das Haar war von Fergus.'},
    {q:'Richtig oder falsch? Der Knopf gehört Marlowe.', o:['Richtig','Falsch'], x:'Richtig. Izzy sagt es der Polizei nicht.'},
    {q:'Welche Farbe hat Pilars Brille heute? Schau auf Seite 243 nach.', o:['rot','gelb','blau'], x:'Die Brille ist heute rot.'},
    {q:'Welches Tier sieht man an Pilars Kleidung? Schau auf Seite 243 nach.', o:['einen Vogel','eine Katze','einen Fisch'], x:'An ihrer Weste ist ein kleiner silberner Vogel.'}
   ]}
 },
 a31:{
  f:{quiz:[0,1,2,3,4,5,6], steps:[0,1,3,4,6], clues:[0,1], links:[0], traits:[0,1,2],
     cloze:{text:'Kapitel 31 des Romans „Suddenly a Murder“ von Lauren Muñoz zeigt die Party aus der Sicht von {0}. Er will {1} zur Rede stellen. Das hat er seinem toten {2} versprochen. Zuerst redet er mit {3}. Später trifft er Izzy, die ganz {4} ist.',
            gaps:['Marlowe','Blaine','Bruder','Kassidy','nass']}},
  av:{
   clues:[{t:'Er will mit Blaine über seinen toten Bruder reden.', a:'marlowe', p:'S. 254'},{t:'Sie war lange im kalten Wasser.', a:'izzy', p:'S. 257'}],
   kurz:['Das ist wieder die Party bei Blaine. Jetzt sehen wir, was Marlowe denkt.','Marlowe geht sonst nie auf Partys.','Er ist traurig. Sein Bruder Augie ist tot.','Marlowe ist wütend auf Blaine. Er will mit ihm reden.','Im Garten trifft Marlowe Kassidy.','Kassidy sagt: Izzy mag dich!','Dann trifft Marlowe Izzy. Sie ist ganz nass. Sie war im See.','Izzy fragt: Warum bist du wirklich hier?','Marlowe sagt nichts. Izzy geht weg.'],
   words:[['traurig','man möchte weinen'],['der Garten','dort wachsen Gras und Blumen beim Haus'],['nass','voll Wasser'],['wirklich','echt, nicht gelogen']],
   quiz:[
    {q:'Richtig oder falsch? Marlowe ist wütend auf Blaine.', o:['Richtig','Falsch'], x:'Richtig. Er will mit ihm reden.'},
    {q:'Richtig oder falsch? Izzy ist ganz nass.', o:['Richtig','Falsch'], x:'Richtig. Sie war im See.'},
    {q:'Richtig oder falsch? Marlowe sagt Izzy, warum er hier ist.', o:['Falsch','Richtig'], x:'Falsch. Er sagt nichts.'},
    {q:'Wie heißt Marlowes Bruder? Schau auf Seite 254 nach.', o:['Augie','Nestor','Miguel'], x:'Der Bruder heißt Augie.'},
    {q:'Wohin springen Blaine und seine Freunde? Schau auf Seite 255 nach.', o:['in den Pool','ins Meer','in ein Auto'], x:'Sie springen vom Dach in den Pool.'}
   ]}
 },
 a32:{
  f:{quiz:[0,1,2,3,4,5,6,7], steps:[0,2,3,4,5], clues:[0,1], links:[0],
     verh:{v32m:['Ich glaube Marlowe, weil …','Ich glaube Marlowe nicht, weil …','Marlowe sagt, dass …'], v32c:['Gestern hat Chloe gesagt, dass …','Heute sagt sie, dass …','Vielleicht hat sie gelogen, weil …']},
     cloze:{text:'In Kapitel 32 des Romans „Suddenly a Murder“ von Lauren Muñoz wird {0} noch einmal verhört. Er hat nachts seinen {1} in Blaines Zimmer gesucht. Er sagt, dass Blaine seinem Bruder {2} verkauft hat. Danach wird {3} verhört. Sie gibt zu, dass sie eine {4} mit Blaine hatte.',
            gaps:['Marlowe','Manschettenknopf','Drogen','Chloe','Beziehung']}},
  av:{
   clues:[{t:'An seinem Knopf fehlt ein teurer Stein.', a:'marlowe', p:'S. 263'},{t:'Sie sagt jetzt: Ich war mit Blaine zusammen.', a:'chloe', p:'S. 265'}],
   verh:{
    v32m:{izzy:'Marlowe erzählt heute mehr. Stimmt das, was er sagt?', fazit:null, starts:['Marlowe sagt: …','Das stimmt. …'], items:[
     {q:'Waren Sie nachts in Blaines Zimmer?', ans:'Ja. Ich habe meinen Knopf gesucht.', ok:true, p:'S. 144', x:'Ja. Izzy hat ihn in der Nacht gesehen.'},
     {q:'Was ist mit Ihrem Bruder passiert?', ans:'Er hat Drogen genommen und ist gestorben.', ok:true, p:'S. 100', x:'Ja. Das wissen wir schon aus Kapitel 10.'}]},
    v32c:{izzy:'Chloe weint. Stimmt das, was sie sagt?', fazit:null, starts:['Chloe sagt: …','Das stimmt. …'], items:[
     {q:'Waren Sie mit Blaine zusammen?', ans:'Ja.', ok:true, p:'S. 84–86', x:'Ja. Chloe und Blaine haben sich heimlich geschrieben.'},
     {q:'Haben Sie nach dem Strand mit Blaine gestritten?', ans:'Ja.', ok:true, p:'S. 113–114', x:'Ja. Aber im ersten Verhör hat Chloe das nicht gesagt.', c:'Sie hat mit Blaine gestritten. Das sagt sie erst jetzt.', cp:'S. 265'}]}},
   kurz:['Jetzt ist Marlowe wieder im Verhör. Izzy hört heimlich zu.','Marlowe sagt: Ich war nachts in Blaines Zimmer. Ich habe meinen Knopf gesucht.','Er sagt: Blaine hat meinem Bruder Drogen verkauft. Mein Bruder ist daran gestorben.','Marlowe war sehr wütend auf Blaine.','Er sagt: Ich habe mit Blaine geredet. Blaine hat geweint.','An Marlowes Knopf fehlt ein teurer Stein. Marlowe weiß nicht, wo der Stein ist.','Dann kommt Chloe ins Verhör.','Chloe weint. Sie sagt: Ja, ich war mit Blaine zusammen.','Sie sagt auch: Wir haben gestritten. Dann war ich in meinem Zimmer.'],
   words:[['das Verhör','die Polizei stellt viele Fragen'],['der Knopf','ein kleines Teil an der Kleidung, zum Zumachen'],['fehlen','nicht da sein'],['der Stein','hier: ein kleiner, sehr teurer Diamant']],
   quiz:[
    {q:'Richtig oder falsch? Marlowe hat nachts seinen Knopf gesucht.', o:['Richtig','Falsch'], x:'Richtig. Er war in Blaines Zimmer.'},
    {q:'Richtig oder falsch? Der Stein ist noch am Knopf.', o:['Falsch','Richtig'], x:'Falsch. Der Stein fehlt.'},
    {q:'Richtig oder falsch? Chloe war mit Blaine zusammen.', o:['Richtig','Falsch'], x:'Richtig. Jetzt sagt sie es der Polizei.'},
    {q:'Wie alt war Marlowes Bruder? Schau auf Seite 261 nach.', o:['sechzehn','zehn','dreißig'], x:'Der Bruder war sechzehn Jahre alt.'},
    {q:'Was soll das Zimmermädchen Kassidy bringen? Schau auf Seite 260 nach.', o:['eine Tasse Tee','ein Buch','ein Handtuch'], x:'Sie soll Kassidy eine Tasse Tee bringen.'}
   ]}
 },
 a33:{
  f:{quiz:[0,1,2,3,4,5,6], steps:[0,1,3,4,6], clues:[0,1], links:[0], traits:[0,1,2],
     cloze:{text:'Kapitel 33 des Romans „Suddenly a Murder“ von Lauren Muñoz zeigt die Party aus der Sicht von {0}. Er sitzt mit Fergus und Nestor am {1}. Dann kommt {2} dazu. Nestor redet schlecht über {3}. Deshalb drückt Ellison ganz fest seine {4}.',
            gaps:['Ellison','Feuer','Marlowe','Chloe','Hand']}},
  av:{
   clues:[{t:'Er drückt Nestors Hand. Das tut Nestor weh.', a:'ellison', p:'S. 269'},{t:'Er sagt: Ich hasse Marlowe.', a:'fergus', p:'S. 270'}],
   kurz:['Das ist immer noch die Party. Jetzt sehen wir, was Ellison denkt.','Ellison sitzt mit Fergus und Nestor am Feuer. Sie spielen ein Spiel.','Marlowe kommt dazu. Fergus mag das nicht.','Am Pool redet Chloe leise mit Blaine.','Nestor sagt etwas Gemeines über Chloe.','Ellison wird wütend. Er drückt Nestors Hand ganz fest. Das tut Nestor weh.','Marlowe sagt zu Ellison: Du warst heute sehr gut beim Rudern!','Dann geht Marlowe weg.','Fergus sagt: Ich hasse ihn.'],
   words:[['das Feuer','es brennt und ist heiß'],['gemein','nicht nett, böse'],['drücken','mit Kraft festhalten'],['hassen','jemanden gar nicht mögen']],
   quiz:[
    {q:'Richtig oder falsch? Ellison sitzt am Feuer.', o:['Richtig','Falsch'], x:'Richtig. Fergus und Nestor sind auch da.'},
    {q:'Richtig oder falsch? Nestor redet nett über Chloe.', o:['Falsch','Richtig'], x:'Falsch. Er sagt etwas Gemeines.'},
    {q:'Richtig oder falsch? Fergus mag Marlowe.', o:['Falsch','Richtig'], x:'Falsch. Er sagt: Ich hasse ihn.'},
    {q:'Welches Tier passt zu Izzys Anzug? Schau auf Seite 268 nach.', o:['ein Einhorn','ein Löwe','eine Katze'], x:'Izzy trägt einen Einhorn-Anzug von Kassidy.'},
    {q:'Was nimmt Ellison am Ende von einer Bank? Schau auf Seite 270 nach.', o:['eine Decke','eine Jacke','ein Handy'], x:'Ellison nimmt eine Decke.'}
   ]}
 },
 a34:{
  f:{quiz:[0,1,2,3,4,5,6,8], steps:[1,3,4,5,6], clues:[0,1], links:[0], traits:[0,1,2],
     verh:{v34e:['Ellison sagt, dass …','Das stimmt nicht, weil …','Vielleicht sagt er das, weil …'], v34k:['Gestern hat Kassidy gesagt, dass …','Heute sagt sie, dass …','Sie verschweigt, dass …']},
     cloze:{text:'In Kapitel 34 des Romans „Suddenly a Murder“ von Lauren Muñoz werden Ellison und {0} noch einmal verhört. Die Polizei sucht noch nach dem {1}. Kassidy gibt zu, dass sie mit Blaine wegen {2} gestritten hat. Die Polizei weiß jetzt, dass Blaine ein zweites {3} hatte. Izzy hat Angst vor den {4} darauf.',
            gaps:['Kassidy','Messer','Chloe','Handy','Nachrichten']}},
  av:{
   clues:[{t:'Sie hat mit Blaine gestritten.', a:'kassidy', p:'S. 276'},{t:'Sie hat Angst wegen Blaines Handy.', a:'izzy', p:'S. 277'}],
   verh:{
    v34e:{izzy:'Ellison ist wütend. Stimmt das, was er sagt?', starts:['Ellison sagt: …','Das stimmt nicht. …'], items:[
     {q:'War Fergus Ihnen wichtig?', ans:'Nein.', p:'S. 270', x:'Ellison fühlt noch etwas für Fergus. Er sagt es nicht.', c:'Er sagt: Fergus war mir nicht wichtig. Das stimmt nicht.', cp:'S. 273'},
     {q:'Welchen Traum haben Sie?', ans:'Ich will zu den Olympischen Spielen.', ok:true, p:'S. 12', x:'Ja. Ellison trainiert sehr viel dafür.'}]},
    v34k:{izzy:'Kassidy ist traurig. Stimmt das, was sie sagt?', fazit:null, starts:['Kassidy sagt: …','Das stimmt nicht. …'], items:[
     {q:'Wussten Sie von Chloe und Blaine?', ans:'Ja, seit ein paar Wochen.', ok:true, p:'S. 241', x:'Ja. Auf der Party war Kassidy schon wütend auf Chloe.'},
     {q:'Geht es Ihrem Vater gut?', ans:'Ja, er ist wie immer.', p:'S. 201', x:'Kassidys Vater sieht krank und müde aus. Das sagt sie nicht.', c:'Sie macht sich Sorgen um ihren Vater. Sie sagt es nicht.', cp:'S. 278'}]}},
   kurz:['Jetzt ist Ellison wieder im Verhör.','Er sagt: Niemand sollte wissen, dass ich schlecht in der Schule bin.','Er sagt: Ich will zu den Olympischen Spielen.','Die Polizei sagt: Wir haben das Messer noch nicht gefunden.','Dann kommt Kassidy ins Verhör.','Kassidy sagt: Ich habe mit Blaine gestritten. Er war heimlich mit Chloe zusammen.','Die Polizei sagt: Blaine hatte noch ein zweites Handy.','Izzy hört das im geheimen Gang. Sie hat Angst.','Sie denkt: Sind meine Nachrichten noch auf dem Handy?','Die Polizei hat das Handy noch nicht.'],
   words:[['zweites Handy','noch ein Handy, nicht nur eins'],['die Nachricht','ein kurzer Text auf dem Handy'],['finden','etwas suchen und dann haben'],['der Gang','ein langer, schmaler Weg im Haus']],
   quiz:[
    {q:'Richtig oder falsch? Die Polizei hat das Messer.', o:['Falsch','Richtig'], x:'Falsch. Sie sucht es noch.'},
    {q:'Richtig oder falsch? Kassidy hat mit Blaine gestritten.', o:['Richtig','Falsch'], x:'Richtig. Es ging um Chloe.'},
    {q:'Richtig oder falsch? Blaine hatte zwei Handys.', o:['Richtig','Falsch'], x:'Richtig. Das zweite Handy war geheim.'},
    {q:'Welchen Sport mochte Mr Benson? Schau auf Seite 272 nach.', o:['Rudern','Tennis','Fußball'], x:'Mr Benson mochte Rudern.'},
    {q:'Was will Kassidy werden? Schau auf Seite 275 nach.', o:['Kostümdesignerin','Ärztin','Polizistin'], x:'Eine Kostümdesignerin macht Kleider, zum Beispiel für Filme.'}
   ]}
 },
 a35:{
  f:{quiz:[0,1,2,3,4,5,6,7], steps:[0,2,3,4,6], items:{p35:[0,2,3,4,5]}, clues:[0,1], links:[0],
     cloze:{text:'In Kapitel 35 des Romans „Suddenly a Murder“ von Lauren Muñoz wartet {0} auf Blaine. In der {1} trifft er Kassidy. Sie hat heimlich {2}. Kassidy lädt ihn auf die {3} ein, weil Izzy ihn mag. Am Ende fühlt Marlowe {4}.',
            gaps:['Marlowe','Küche','geweint','Insel','Hoffnung']}},
  av:{
   clues:[{t:'Er will auf der Insel mit Blaine reden. Niemand soll es sehen.', a:'marlowe', p:'S. 282'},{t:'Sie weint heimlich auf der Party.', a:'kassidy', p:'S. 281'}],
   kurz:['Die Party ist fast vorbei.','Marlowe will jetzt mit Blaine reden. Er geht ins Haus.','In der Küche steht Kassidy. Sie ist allein. Sie hat geweint.','Kassidy sagt: Izzy ist schon nach Hause gegangen.','Dann sagt sie: Komm mit uns auf die Insel! Izzy mag dich.','Izzy weiß das noch nicht.','Marlowe sagt: Ja, ich komme mit.','Er freut sich auf Izzy.','Er denkt auch: Auf der Insel kann ich mit Blaine allein reden.'],
   words:[['fast','noch nicht ganz'],['einladen','jemanden bitten zu kommen'],['die Insel','Land mit Wasser rundherum'],['sich freuen','froh sein']],
   quiz:[
    {q:'Richtig oder falsch? Kassidy ist in der Küche.', o:['Richtig','Falsch'], x:'Richtig. Sie ist allein.'},
    {q:'Richtig oder falsch? Marlowe will nicht auf die Insel.', o:['Falsch','Richtig'], x:'Falsch. Er sagt: Ja, ich komme mit.'},
    {q:'Richtig oder falsch? Marlowe freut sich auf Izzy.', o:['Richtig','Falsch'], x:'Richtig. Er mag sie sehr.'},
    {q:'Welche Farbe hat Kassidys Kleid? Schau auf Seite 281 nach.', o:['schwarz','weiß','gelb'], x:'Das Kleid ist schwarz.'},
    {q:'Wie viele Personen fahren auf die Insel? Schau auf Seite 282 nach.', o:['sieben','drei','zwanzig'], x:'Kassidy sagt: Wir sind nur zu siebt. Das sind sieben Personen.'}
   ]}
 },
 a36:{
  f:{quiz:[0,1,2,3,4,5,6,7], steps:[0,1,2,4,5], clues:[0,1], links:[0,1], items:{m36:[0,1,2,3]},
     cloze:{text:'In Kapitel 36 des Romans „Suddenly a Murder“ von Lauren Muñoz gehen Izzy und {0} an den {1}. Marlowe erklärt, dass er Wörter {2} kann. Dann {3} Izzy ihn. Weil ein {4} kommt, müssen die Ermittler im Haus bleiben.',
            gaps:['Marlowe','Strand','schmecken','küsst','Sturm']}},
  av:{
   clues:[{t:'Er sagt: Ich hasse Blaine schon lange.', a:'marlowe', p:'S. 284'},{t:'Sie will Blaines Handy suchen.', a:'izzy', p:'S. 291'}],
   kurz:['Das Verhör ist vorbei. Izzy trifft Marlowe.','Marlowe sagt: Ein Sturm kommt. Wir können erst am Freitag nach Hause.','Izzy und Marlowe gehen an den Strand.','Sie reden über Filme und Bücher.','Marlowe ist besonders: Er kann Wörter schmecken.','Der Name Isadora schmeckt wie das Essen von seiner Mutter. Das ist seine liebste Erinnerung.','Izzy küsst Marlowe.','Dann gehen sie zurück ins Haus.','Die Polizei sagt: Der Sturm ist gefährlich. Wir bleiben auch hier.','Izzy hat Angst. Sie wollte Blaines Handy suchen.'],
   words:[['der Sturm','sehr starker Wind, oft mit Regen'],['schmecken','mit der Zunge merken, wie etwas ist'],['die Erinnerung','etwas von früher, an das man denkt'],['küssen','jemandem mit dem Mund zeigen, dass man ihn liebt']],
   quiz:[
    {q:'Richtig oder falsch? Ein Sturm kommt.', o:['Richtig','Falsch'], x:'Richtig. Alle müssen im Haus bleiben.'},
    {q:'Richtig oder falsch? Izzy küsst Marlowe.', o:['Richtig','Falsch'], x:'Richtig. Sie sind am Strand.'},
    {q:'Richtig oder falsch? Die Polizei fährt nach Hause.', o:['Falsch','Richtig'], x:'Falsch. Sie bleibt auch im Haus.'},
    {q:'Was trinkt Marlowe? Schau auf Seite 284 nach.', o:['Tee','Milch','Cola'], x:'Marlowe trinkt eine Tasse Tee.'},
    {q:'Welche Farbe hat das Kleid aus dem Film? Schau auf Seite 287 nach.', o:['grün','rot','blau'], x:'Das Kleid ist grün.'}
   ]}
 },
 a37:{
  f:{quiz:[0,1,2,3,4,6,7,8], steps:[0,2,3,5,6], items:{m37:[0,1,2,3]}, clues:[0,1,2], links:[0], traits:[0,1,2],
     cloze:{text:'In Kapitel 37 des Romans „Suddenly a Murder“ von Lauren Muñoz sucht Izzy nach Blaines {0}. Dabei wird sie von {1} überrascht. Abends essen alle zusammen mit der {2}. Danach streitet Izzy mit {3}. Am Ende denkt sie an das {4}, das sie mitgebracht hat.',
            gaps:['Handy','Pilar','Polizei','Marlowe','Messer']}},
  av:{
   clues:[{t:'Er läuft heimlich in den Wald.', a:'ellison', p:'S. 294'},{t:'Sie will Pilar fast ihr Geheimnis sagen.', a:'izzy', p:'S. 296'}],
   aussagen:[{t:'Die Polizei soll alles vergessen.', a:'izzy', p:'S. 304'},{t:'Geh zur Polizei!', a:'marlowe', p:'S. 304'}],
   aussagenText:'Izzy und Marlowe streiten. Wer sagt das? Tippe die Karte an. Tippe dann die Person an.',
   kurz:['Es ist Abend. Draußen ist ein Sturm.','Izzy sucht Blaines Handy. Sie findet es nicht.','Sie sieht aus dem Fenster. Ellison läuft heimlich in den Wald.','Dann steht Pilar da. Izzy hat große Angst.','Izzy sagt: Ich suche nur Handtücher. Das ist nicht wahr.','Am Abend essen alle zusammen. Die Polizei isst auch mit.','Später sitzt Izzy mit Marlowe in der Bibliothek.','Marlowe sagt: Geh zur Polizei und sag die Wahrheit!','Izzy will das nicht. Sie streiten. Marlowe geht weg.','Izzy ist traurig. Sie denkt an das Messer.'],
   words:[['der Wald','dort stehen viele Bäume'],['das Handtuch','damit macht man sich trocken'],['die Wahrheit','das, was wirklich passiert ist'],['streiten','böse miteinander reden']],
   quiz:[
    {q:'Richtig oder falsch? Izzy findet Blaines Handy.', o:['Falsch','Richtig'], x:'Falsch. Sie sucht es, aber sie findet es nicht.'},
    {q:'Richtig oder falsch? Ellison läuft in den Wald.', o:['Richtig','Falsch'], x:'Richtig. Izzy sieht ihn durch das Fenster.'},
    {q:'Richtig oder falsch? Izzy und Marlowe streiten.', o:['Richtig','Falsch'], x:'Richtig. Marlowe sagt: Geh zur Polizei!'},
    {q:'Welche Farbe hat Ellisons Regenschirm? Schau auf Seite 294 nach.', o:['schwarz','rot','gelb'], x:'Der Regenschirm ist schwarz.'},
    {q:'In welcher Stadt hat Izzy früher gewohnt? Schau auf Seite 298 nach.', o:['Chicago','Berlin','London'], x:'Izzy hat früher in Chicago gewohnt.'}
   ]}
 },
 a38:{
  f:{quiz:[0,1,2,3,4,5,6,8], steps:[1,2,3,4,5], items:{d38:[0,1,2,3,4,5]}, clues:[0,1], links:[0],
     verh:{v38:['Ich glaube Chloe, weil …','Ich glaube Fergus, weil …','Chloe sagt, dass …, aber Fergus sagt, dass …']},
     cloze:{text:'In Kapitel 38 des Romans „Suddenly a Murder“ von Lauren Muñoz werden Chloe, Fergus und {0} noch einmal verhört. {1} will keine Fragen mehr beantworten. Die Polizei fragt alle nach {2}. Kassidy erfährt, dass ein Diamant in einer {3} gefunden wurde. Am Abend soll es ein letztes {4} geben.',
            gaps:['Kassidy','Ellison','Diamanten','Wunde','Treffen']}},
  av:{
   clues:[{t:'Er hat einen Diamanten verloren.', a:'marlowe', p:'S. 312'},{t:'Sie hat Probleme in der Familie.', a:'kassidy', p:'S. 315'}],
   aussagen:[{t:'eine Kette', a:'chloe', p:'S. 310'},{t:'ein Ring vom Sport', a:'ellison', p:'S. 310'},{t:'eine Uhr', a:'blaine', p:'S. 310'},{t:'ein Armband von der Oma', a:'kassidy', p:'S. 314'}],
   aussagenText:'Wer hatte diesen Schmuck? Tippe die Karte an. Tippe dann die Person an.',
   verh:{v38:{izzy:'Die Polizei fragt Chloe nach Diamanten. Stimmt das, was sie sagt?', fazit:null, starts:['Chloe sagt: …','Das stimmt. …'], items:[
     {q:'Hatte Marlowe auch Diamanten?', ans:'Ja, an seinen Knöpfen.', ok:true, p:'S. 263', x:'Ja. An Marlowes Knopf war ein Diamant.'},
     {q:'Hatte Fergus Blaines Uhr?', ans:'Nein, nie.', p:'S. 248', x:'Fergus sagt: Ich hatte die Uhr. In der Uhr war auch ein Haar von ihm.', c:'Sie sagt: Fergus hatte die Uhr nie. Fergus sagt etwas anderes.', cp:'S. 311'}]}},
   kurz:['Es ist Morgen. Der Sturm ist noch da.','Izzy hat in der Nacht heimlich telefoniert.','Die Polizei sagt: Morgen könnt ihr nach Hause fahren.','Die Polizei hat noch Fragen. Ellison will nicht antworten.','Zuerst kommt Chloe. Die Polizei fragt: Wer hatte Diamanten?','Chloe sagt: Viele von uns hatten Diamanten.','Dann kommt Fergus. Er hat gute Laune.','Dann kommt Kassidy. Sie sagt: Mein Armband ist weg.','Die Polizei sagt: In Blaines Wunde war ein Diamant.','Am Abend wollen alle noch einmal reden.'],
   words:[['der Diamant','ein sehr teurer Stein'],['der Schmuck','zum Beispiel eine Kette oder ein Ring'],['die Wunde','dort ist die Haut kaputt'],['das Armband','Schmuck für den Arm']],
   quiz:[
    {q:'Richtig oder falsch? Ellison will nicht mehr antworten.', o:['Richtig','Falsch'], x:'Richtig. Seine Mutter hat das gesagt.'},
    {q:'Richtig oder falsch? Die Polizei fragt nach Diamanten.', o:['Richtig','Falsch'], x:'Richtig. In Blaines Wunde war ein Diamant.'},
    {q:'Richtig oder falsch? Alle dürfen heute nach Hause.', o:['Falsch','Richtig'], x:'Falsch. Sie dürfen erst morgen nach Hause.'},
    {q:'Welche Farbe hatte Chloes Kleid? Schau auf Seite 310 nach.', o:['rosa','grün','schwarz'], x:'Chloes Kleid war rosa.'},
    {q:'Wer hat Blaine die Uhr geschenkt? Schau auf Seite 311 nach.', o:['sein Vater','Kassidy','Fergus'], x:'Blaine hat die Uhr von seinem Vater bekommen.'}
   ]}
 },
 a39:{
  f:{quiz:[0,1,2,3,4,5,6,7], steps:[0,2,3,5,6], clues:[0,1], links:[0],
     verh:{v39i:['Izzy sagt, dass …','Sie verschweigt, dass …','Vielleicht tut sie das, weil …'], v39m:['Ich finde, das macht Marlowe verdächtig, weil …','Ich finde, das macht Marlowe nicht verdächtig, weil …']},
     cloze:{text:'In Kapitel 39 des Romans „Suddenly a Murder“ von Lauren Muñoz werden Izzy und {0} noch einmal verhört. Izzy erzählt von ihrer {1} Caye. Marlowe {2} sich bei Izzy. Die Polizei sagt, dass sein Diamant in Blaines {3} lag. Am Ende wird Izzy von {4} erwischt.',
            gaps:['Marlowe','Schwester','entschuldigt','Zimmer','Pilar']}},
  av:{
   clues:[{t:'Die Polizei hat seinen Diamanten.', a:'marlowe', p:'S. 321'},{t:'Sie hat in der Nacht die Polizei angerufen.', a:'izzy', p:'S. 319'}],
   verh:{
    v39i:{izzy:'Jetzt ist Izzy im Verhör. Stimmt das, was sie sagt?', starts:['Izzy sagt: …','Das stimmt nicht. …'], items:[
     {q:'Haben Sie für die Schülerzeitung gearbeitet?', ans:'Ja.', ok:true, p:'S. 53', x:'Ja. Das steht schon in Kapitel 5.'},
     {q:'Haben Sie schon einmal der Polizei etwas gemeldet?', ans:'Nein, noch nie.', p:'S. 319', x:'Izzy hat in der Nacht die Polizei angerufen.'}]},
    v39m:{izzy:'Jetzt ist Marlowe im Verhör. Stimmt das, was er sagt?', fazit:null, starts:['Marlowe sagt: …','Das stimmt. …'], items:[
     {q:'Haben Sie Ihren Diamanten verloren?', ans:'Ja.', ok:true, p:'S. 263', x:'Ja. An seinem Knopf fehlt der Diamant.'},
     {q:'Haben Sie mit Blaine über Ihren Bruder geredet?', ans:'Ja.', ok:true, p:'S. 261–262', x:'Ja. Das hat Marlowe schon im zweiten Verhör gesagt.'}]}},
   kurz:['Jetzt ist Izzy im Verhör.','Izzy erzählt von ihrer Schwester Caye. Caye hat Angst vor Blitzen.','Pilar weint ein bisschen.','Die Polizei fragt nach der Schülerzeitung.','Danach trifft Izzy Marlowe. Er sagt: Es tut mir leid.','Izzy sagt: Ich habe in der Nacht die Polizei angerufen.','Izzy und Marlowe küssen sich.','Dann ist Marlowe im Verhör. Izzy hört heimlich zu.','Die Polizei sagt: Ihr Diamant war in Blaines Zimmer.','Izzy kommt aus dem geheimen Gang. Da sitzt Pilar!'],
   words:[['der Blitz','helles Licht am Himmel bei einem Sturm'],['es tut mir leid','das sagt man, wenn man etwas falsch gemacht hat'],['die Schülerzeitung','eine Zeitung von Schülern für Schüler'],['heimlich','niemand soll es wissen']],
   quiz:[
    {q:'Richtig oder falsch? Caye hat Angst vor Blitzen.', o:['Richtig','Falsch'], x:'Richtig. Izzy singt dann ein Lied für sie.'},
    {q:'Richtig oder falsch? Marlowe sagt: Es tut mir leid.', o:['Richtig','Falsch'], x:'Richtig. Danach küssen sie sich.'},
    {q:'Richtig oder falsch? Am Ende sitzt Kassidy in der Bibliothek.', o:['Falsch','Richtig'], x:'Falsch. Pilar sitzt dort.'},
    {q:'Worum geht es in dem Lied für Caye? Schau auf Seite 316 nach.', o:['um den Mond','um die Sonne','um einen Hund'], x:'In dem Lied sucht der Mond seine Schwester.'},
    {q:'Worauf sitzt Pilar am Ende? Schau auf Seite 322 nach.', o:['auf einem Stuhl','auf einem Tisch','auf dem Boden'], x:'Pilar sitzt auf einem Stuhl und lächelt.'}
   ]}
 },
 a40:{
  f:{quiz:[0,2,3,4,5,6,7,8], steps:[0,1,3,5,6], items:{t40:[0,2,3,4,5,7]}, clues:[0,1], links:[0,1],
     verh:{v40:['Izzy sagt, dass …','Sie verschweigt, dass …','Vielleicht hat sie Angst, dass …']},
     cloze:{text:'In Kapitel 40 des Romans „Suddenly a Murder“ von Lauren Muñoz redet Izzy allein mit {0}. Sie sprechen über den Tag des {1}. Dann erfährt Izzy die Wahrheit über ihren {2}. Er hat sie jahrelang gesucht, aber die {3} hat gelogen. Am Ende erfährt Izzy, dass sie eine {4} in Mexiko hat.',
            gaps:['Pilar','Mordes','Vater','Mutter','Tante']}},
  av:{
   clues:[{t:'Er war am Morgen in Blaines Zimmer.', a:'marlowe', p:'S. 325'},{t:'Sie erzählt Pilar nicht alles.', a:'izzy', p:'S. 327'}],
   verh:{v40:{izzy:'Ich rede allein mit Izzy. Stimmt das, was sie sagt?', starts:['Izzy sagt: …','Das stimmt nicht. …'], items:[
     {q:'Haben Chloe und Blaine gestritten?', ans:'Ja.', ok:true, p:'S. 113–114', x:'Ja. Izzy hat das im geheimen Gang gehört.'},
     {q:'Sind Sie dann gleich in Ihr Zimmer gegangen?', ans:'Ja.', p:'S. 116–117', x:'Izzy war zuerst in Blaines Zimmer. Sie hatte das Messer dabei.', c:'Sie war in Blaines Zimmer. Sie sagt es Pilar nicht.', cp:'S. 327'}]}},
   kurz:['Pilar sagt: Ich weiß, dass du heimlich zuhörst.','Izzy hat Angst. Aber Pilar ist nicht böse.','Sie reden über den Tag, an dem Blaine gestorben ist.','Izzy erzählt viel. Aber sie sagt nicht: Ich war in Blaines Zimmer.','Dann sagt Pilar: Ich kannte deinen Vater.','Der Vater hat Izzy und Caye lange gesucht.','Die Mutter ist umgezogen. Sie hat dem Vater nichts gesagt.','Izzy ist sehr traurig: Ihr Vater ist vor zwei Jahren gestorben.','Aber Izzy hat eine Tante in Mexiko.','Die Tante ist die beste Freundin von Pilar.'],
   words:[['zuhören','mit den Ohren gut aufpassen'],['umziehen','in eine neue Wohnung gehen'],['suchen','etwas oder jemanden finden wollen'],['die Tante','die Schwester von Mutter oder Vater']],
   quiz:[
    {q:'Richtig oder falsch? Izzy sagt Pilar die ganze Wahrheit.', o:['Falsch','Richtig'], x:'Falsch. Sie sagt nicht, dass sie in Blaines Zimmer war.'},
    {q:'Richtig oder falsch? Izzys Vater hat Izzy und Caye gesucht.', o:['Richtig','Falsch'], x:'Richtig. Pilar hat ihm geholfen.'},
    {q:'Richtig oder falsch? Izzys Vater lebt noch.', o:['Falsch','Richtig'], x:'Falsch. Er ist vor zwei Jahren gestorben.'},
    {q:'Welche Farbe haben Pilars Fingernägel? Schau auf Seite 326 nach.', o:['rot','blau','grün'], x:'Pilars Fingernägel sind rot.'},
    {q:'Wie heißt Izzys Tante? Schau auf Seite 336 nach.', o:['Noemí','Caye','Anne'], x:'Die Tante heißt Noemí.'}
   ]}
 },
 a41:{
  f:{quiz:[0,2,3,4,5,7,8,9], steps:[0,2,3,4,6], clues:[0,1], links:[0], traits:[0,1,2],
     cloze:{text:'In Kapitel 41 des Romans „Suddenly a Murder“ von Lauren Muñoz erzählt Izzy {0} von ihrer Tante. Zum letzten Mal essen die sechs {1} zusammen. {2} entschuldigt sich bei Izzy. Plötzlich weckt ein {3} eine Erinnerung in Izzy. Sie rennt nach oben und öffnet eine {4}.',
            gaps:['Kassidy','Freunde','Chloe','Glitzern','Schublade']}},
  av:{
   clues:[{t:'Sie hat Angst: Pilar soll nicht alles wissen.', a:'izzy', p:'S. 341'},{t:'Sie hat Blaine geliebt. Jetzt schämt sie sich.', a:'chloe', p:'S. 343'}],
   kurz:['Izzy erzählt Kassidy von ihrem Vater und von ihrer Tante.','Izzy weint. Kassidy hilft ihr.','Heute ist der letzte Abend auf der Insel.','Izzy und Kassidy ziehen schöne Kleider an.','Alle sechs essen zusammen. Sie lachen wieder.','Chloe sagt zu Izzy: Es tut mir leid.','Dann sieht Izzy etwas glitzern. Es ist nur ein Glas.','Aber jetzt erinnert sie sich an etwas Wichtiges.','Die Polizei wartet in der Bibliothek. Alle gehen hin.','Izzy rennt zuerst in ihr Zimmer. Sie macht eine Schublade auf. Jetzt versteht sie alles.'],
   words:[['der letzte Abend','danach kommt kein Abend mehr auf der Insel'],['glitzern','hell leuchten wie ein Stern'],['sich erinnern','an etwas von früher denken'],['die Schublade','ein Fach im Schrank, das man herausziehen kann']],
   quiz:[
    {q:'Richtig oder falsch? Kassidy hilft Izzy.', o:['Richtig','Falsch'], x:'Richtig. Izzy weint, und Kassidy ist für sie da.'},
    {q:'Richtig oder falsch? Chloe ist böse auf Izzy.', o:['Falsch','Richtig'], x:'Falsch. Chloe sagt: Es tut mir leid.'},
    {q:'Richtig oder falsch? Am Ende macht Izzy eine Schublade auf.', o:['Richtig','Falsch'], x:'Richtig. Was darin ist, wissen wir noch nicht.'},
    {q:'Welche Farbe hat das Kleid, das Kassidy anzieht? Schau auf Seite 340 nach.', o:['silber','rot','schwarz'], x:'Kassidy zieht ein silbernes Kleid an.'},
    {q:'Um wie viel Uhr ist das Treffen mit der Polizei? Schau auf Seite 341 nach.', o:['um zehn Uhr','um sechs Uhr','um zwölf Uhr'], x:'Das Treffen ist um zehn Uhr am Abend.'}
   ]}
 },
 b1:{
  f:{items:{t1:[0,2,3,5,6,7,12,13], t2:[0,1,2,4], t4:[0,1,3]}},
  av:{tasks:[
   {type:'mc', id:'t1', title:'Was wissen wir?', izzy:'Was weißt du noch? Tippe die richtige Antwort an.', items:[
    {q:'Richtig oder falsch? Izzy und Kassidy sind beste Freundinnen.', o:['Richtig','Falsch'], x:'Richtig. Sie kennen sich seit der Schule.'},
    {q:'Richtig oder falsch? Izzy hat eine Schwester.', o:['Richtig','Falsch'], x:'Richtig. Sie heißt Caye.'},
    {q:'Richtig oder falsch? Marlowe ist der Freund von Kassidy.', o:['Falsch','Richtig'], x:'Falsch. Blaine ist der Freund von Kassidy.'},
    {q:'Wo arbeitet Izzy?', o:['in einer Buchhandlung','in einer Bäckerei','in einem Krankenhaus'], x:'Izzy arbeitet in der Pegasus-Buchhandlung.'},
    {q:'Wer ist tot?', o:['Blaine','Fergus','Chloe'], x:'Blaine ist tot. Jemand hat ihn getötet.'},
    {q:'Wer ruft die Polizei?', o:['Marlowe','Ellison','Kassidy'], x:'Marlowe ruft die Polizei.'}]},
   {type:'clues', id:'t2', title:'Wer bin ich?', store:'none', izzy:'Lies die Karte. Wer sagt das? Tippe die Karte an. Tippe dann die Person an.', persons:['izzy','kassidy','blaine','chloe','fergus','ellison','marlowe'], items:[
    {t:'Blaine ist mein Freund. Das Fest war meine Idee.', a:'kassidy', p:'S. 41'},
    {t:'Meine Schwester heißt Caye.', a:'izzy', p:'S. 101'},
    {t:'Mein Sport ist Rudern.', a:'ellison', p:'S. 12'},
    {t:'Mein Bruder ist tot.', a:'marlowe', p:'S. 70'}]},
   {type:'cloze', id:'t3', title:'Was ist bis jetzt passiert?', cloze:{sheet:'Schreibe den Text jetzt auf ein Inhaltsangabe-Blatt. Lege das Blatt danach in deine Mappe.', doneLabel:'Fertig',
    text:'Izzy und ihre Freunde fahren auf eine {0}.<br>Sie wohnen in einem alten {1}.<br>Alle müssen ihr {2} abgeben.<br>Izzy hat ein {3} im Rucksack.<br>Blaine betrügt seine Freundin {4}.<br>Am dritten Abend ist Blaine {5}.<br>Dann kommt die {6}.',
    gaps:['Insel','Haus','Handy','Messer','Kassidy','tot','Polizei'], wrong:['Baustelle','Zelt','Geld','Fahrrad','Caye','krank','Feuerwehr']}}
  ]}
 }
};
