/* Ejercicios de gramática (ruta General). La primera opción es la correcta; la app las baraja. */
(function(){
var X=function(t,o,w,q){return {t:t||'',q:q||'',o:o,a:0,w:w};};
EXR('pron',[
 X('',['i larga','i corta','ai','e'],'«ie» se lee como una «i» larga: Liebe, Bier.','¿Cómo suena «ie» en «Liebe»?'),
 X('',['como «ai»','como «i» larga','como «ei» del español','como «e»'],'«ei» suena «ai»: nein, Zeit.','¿Cómo suena «ei» en «nein»?'),
 X('',['como «ts»','como «s»','como la «z» del inglés','como «th»'],'La «z» alemana siempre es «ts»: Zeit, Zahl.','¿Cómo suena «z» en «Zeit»?'),
 X('',['como «f»','como «b»','como la «v» del inglés','como «w»'],'En palabras alemanas, «v» suele sonar «f»: Vater, viel.','¿Cómo se pronuncia «v» en «Vater»?')
]);
EXR('genero',[
 X('___ Tisch ist neu.',['Der','Die','Das'],'Tisch es masculino: der Tisch.'),
 X('___ Lampe ist schön.',['Die','Der','Das'],'Lampe es femenino: die Lampe.'),
 X('___ Kind spielt im Garten.',['Das','Der','Die'],'Kind es neutro: das Kind.'),
 X('___ Mädchen ist klein.',['Das','Die','Der'],'Los diminutivos en -chen son siempre neutros.')
]);
EXR('sein',[
 X('Ich ___ Student.',['bin','bist','ist']  ,'ich bin.'),
 X('Du ___ müde.',['bist','bin','ist'],'du bist.'),
 X('Wir ___ Hunger.',['haben','sind','hat'],'En alemán se dice «Hunger haben» (tener hambre).'),
 X('Sie ___ aus Chile.',['ist','bin','sind'],'sie (ella) ist.')
]);
EXR('verbos',[
 X('Er ___ jeden Tag Deutsch.',['lernt','lerne','lernst'],'er/sie/es → -t: lernt.'),
 X('Du ___ gut Gitarre.',['spielst','spielt','spiele'],'du → -st: spielst.'),
 X('Wir ___ in Antofagasta.',['wohnen','wohnt','wohne'],'wir → -en: wohnen.'),
 X('Ihr ___ zu viel.',['arbeitet','arbeite','arbeitest'],'ihr → -et después de -t: arbeitet.')
]);
EXR('orden',[
 X('Heute ___ ich ins Kino.',['gehe','ich gehe','gehen'],'El verbo conjugado va siempre en segunda posición: Heute gehe ich…'),
 X('___ wohnst du?',['Wo','Wer','Was'],'Wo = dónde.'),
 X('Morgen ___ wir Pizza.',['essen','esst','esse'],'wir → essen, y el verbo va en segunda posición.'),
 X('___ heißt du?',['Wie','Wo','Wann'],'Wie heißt du? = ¿Cómo te llamas?')
]);
EXR('negacion',[
 X('Ich habe ___ Zeit.',['keine','kein','nicht'],'Zeit es femenino: keine Zeit.'),
 X('Ich bin ___ müde.',['nicht','kein','keine'],'Con adjetivos se niega con nicht.'),
 X('Das ist ___ Auto.',['kein','keine','nicht'],'Auto es neutro: kein Auto.'),
 X('Er kommt heute ___.',['nicht','kein','keine'],'Al negar un verbo, nicht va al final.')
]);
EXR('akkusativ',[
 X('Ich sehe ___ Mann.',['den','der','dem'],'Acusativo masculino: der → den.'),
 X('Sie kauft ___ Tasche.',['eine','einen','einem'],'Tasche es femenino y no cambia: eine Tasche.'),
 X('Ich habe ___ Hund.',['einen','ein','einem'],'Hund es masculino: acusativo einen.'),
 X('Wir brauchen ___ Auto.',['ein','einen','eine'],'El neutro no cambia en acusativo: ein Auto.')
]);
EXR('a2-sep',[
 X('Der Zug fährt um acht Uhr ___.',['ab','weg','auf'],'abfahren es separable: fährt … ab.'),
 X('Ich ___ jeden Morgen um sechs Uhr auf.',['stehe','aufstehe','stehst'],'aufstehen: ich stehe … auf.'),
 X('Er muss heute früh ___.',['aufstehen','auf stehen','aufsteht'],'Con modal, el verbo separable queda unido al final: aufstehen.'),
 X('Kannst du bitte das Fenster ___?',['zumachen','machen zu','zugemacht'],'Con modal, el infinitivo va al final y unido: zumachen.')
]);
EXR('a2-perfekt',[
 X('Gestern habe ich Pizza ___.',['gegessen','geessen','gegessten'],'essen es irregular: gegessen.'),
 X('Er ___ nach Berlin gefahren.',['ist','hat','wird'],'Los verbos de movimiento usan sein: ist gefahren.'),
 X('Wir haben viel ___.',['gelernt','gelernen','lernt'],'Regular: ge- + raíz + -t → gelernt.'),
 X('Sie ___ gestern spät nach Hause gekommen.',['ist','hat','war'],'kommen usa sein: ist gekommen.')
]);
EXR('a2-dativ',[
 X('Ich wohne bei ___ Eltern.',['meinen','meine','meinem'],'bei + dativo; en plural el dativo termina en -n: meinen.'),
 X('Das Buch liegt auf ___ Tisch.',['dem','den','der'],'¿Dónde? → dativo: auf dem Tisch.'),
 X('Ich gehe zu ___ Arzt.',['dem','den','der'],'zu + dativo: zu dem (zum) Arzt.'),
 X('Sie fährt mit ___ Bus.',['dem','den','das'],'mit + dativo: mit dem Bus.')
]);
EXR('a2-komp',[
 X('Mein Bruder ist ___ als ich.',['älter','alt','am ältesten'],'Comparativo: alt → älter.'),
 X('Das ist der ___ Berg.',['höchste','höher','hoch'],'Superlativo con artículo: der höchste.'),
 X('Heute ist es ___ als gestern.',['wärmer','warm','am wärmsten'],'Comparativo: warm → wärmer.'),
 X('Er läuft ___ als ich.',['schneller','schnell','am schnellsten'],'Comparativo con «als»: schneller als.')
]);
EXR('b1-neben',[
 X('Ich bleibe zu Hause, ___ ich krank bin.',['weil','dass','aber'],'weil introduce la causa y manda el verbo al final.'),
 X('Wenn ich Zeit ___, rufe ich dich an.',['habe','haben','hast'],'En la subordinada el verbo conjugado va al final: habe.'),
 X('Er sagt, dass er nicht ___ kann.',['kommen','kommt','kam'],'Con modal: infinitivo + modal al final: kommen kann.'),
 X('Ich lerne Deutsch, ___ ich in Deutschland arbeiten möchte.',['weil','aber','und'],'La causa con verbo al final pide weil.')
]);
EXR('b1-praet',[
 X('Gestern ___ es den ganzen Tag.',['regnete','regnet','geregnet'],'Präteritum de regnen: regnete.'),
 X('Er ___ keine Zeit.',['hatte','hat','haben'],'Präteritum de haben: hatte.'),
 X('Wir ___ im Urlaub in Italien.',['waren','sind','war'],'Präteritum de sein con wir: waren.'),
 X('Sie ___ nach Hause.',['ging','gehte','geht'],'gehen es irregular: ging.')
]);
EXR('b1-rel',[
 X('Der Mann, ___ dort steht, ist mein Lehrer.',['der','den','dem'],'El pronombre es sujeto masculino: der.'),
 X('Die Frau, ___ ich gestern getroffen habe, ist Ärztin.',['die','der','den'],'Femenino y objeto directo: die.'),
 X('Das Buch, ___ ich lese, ist spannend.',['das','dem','der'],'Neutro y objeto directo: das.'),
 X('Das ist der Arzt, mit ___ ich gesprochen habe.',['dem','den','der'],'mit + dativo masculino: dem.')
]);
EXR('b1-konj2',[
 X('Wenn ich Zeit ___, würde ich reisen.',['hätte','habe','hatte'],'Irreal: Konjunktiv II de haben = hätte.'),
 X('Ich ___ gern ein Glas Wasser.',['hätte','habe','hatte'],'Petición cortés: Ich hätte gern…'),
 X('Könnten Sie mir bitte ___?',['helfen','geholfen','hilft'],'Con modal, infinitivo al final: helfen.'),
 X('An deiner Stelle ___ ich zum Arzt gehen.',['würde','werde','wurde'],'Consejo: würde + infinitivo.')
]);
EXR('b2-konj1',[
 X('Sie sagt, er ___ krank.',['sei','war','wurde'],'Konjunktiv I de sein (er/sie/es): sei.'),
 X('Der Arzt sagte, der Patient ___ Fieber.',['habe','hatte','hätte'],'Konjunktiv I de haben: habe.'),
 X('',['komme','käme','kam','kommt'],'Konjunktiv I: raíz + -e → er komme.','¿Cuál es el Konjunktiv I de «kommen» (er)?'),
 X('',['sei','wäre','ist','war'],'Konjunktiv I de sein: er sei.','¿Cuál es el Konjunktiv I de «sein» (er)?')
]);
EXR('b2-passiv',[
 X('Das Haus ___ 1990 gebaut.',['wurde','wird','hat'],'Passiv en pasado: wurde + participio.'),
 X('Der Patient ___ morgen operiert.',['wird','wurde','hat'],'Passiv en presente/futuro: wird + participio.'),
 X('Das Problem ___ gelöst werden.',['kann','ist','wird'],'Passiv con modal: modal + participio + werden.'),
 X('Das Geschäft ___ von 9 bis 18 Uhr geöffnet.',['ist','wird','wurde'],'Zustandspassiv (estado): ist + participio.')
]);
EXR('b2-konnekt',[
 X('___ er müde war, arbeitete er weiter.',['Obwohl','Weil','Damit'],'obwohl expresa concesión (a pesar de que).'),
 X('Sie lernt viel, ___ sie die Prüfung besteht.',['damit','obwohl','weil'],'damit expresa finalidad (para que).'),
 X('___ des Regens gingen wir spazieren.',['Trotz','Wegen','Während'],'trotz + genitivo = a pesar de.'),
 X('Er hat Erfolg, ___ er hart arbeitet.',['weil','obwohl','damit'],'weil expresa causa.')
]);
EXR('c1-nominal',[
 X('',['Wegen des Preisanstiegs','Trotz des Preisanstiegs','Während des Preisanstiegs','Nach den Preisen'],'Estilo nominal: «weil die Preise steigen» → «wegen des Preisanstiegs».','¿Cuál es la versión nominal de «Weil die Preise steigen»?'),
 X('Nach der ___ des Vertrags beginnt die Arbeit.',['Unterzeichnung','unterzeichnen','Unterzeichnet'],'Se nominaliza el verbo: unterzeichnen → die Unterzeichnung.'),
 X('Aufgrund der ___ Nachfrage steigen die Preise.',['gestiegenen','gestiegen','steigen'],'El participio perfecto funciona como adjetivo: gestiegenen.'),
 X('Bei ___ der Regeln droht eine Strafe.',['Nichtbeachtung','Nicht beachten','nicht beachtet'],'Nominalización: Nichtbeachtung = incumplimiento.')
]);
EXR('c1-partikel',[
 X('',['Una invitación amable','Una prohibición','Una duda','Una burla'],'«doch» suaviza y anima: «Komm doch mit!» = ¡Ven con nosotros!','¿Qué matiz da «doch» en «Komm doch mit!»?'),
 X('',['Sorpresa o algo ya sabido','Una pregunta','Un rechazo','Una orden'],'«ja» marca algo evidente o sorprendente.','En «Das ist ja interessant!», ¿qué indica «ja»?'),
 X('Kannst du mir ___ helfen?',['mal','nie','weil'],'«mal» suaviza el pedido: ¿me ayudas un momento?'),
 X('',['Resignación: así son las cosas','Una pregunta','El futuro','Una negación'],'«eben» indica que algo es inevitable.','¿Qué expresa «eben» en «Das ist eben so»?')
]);
EXR('c1-partizip',[
 X('Der ___ Brief liegt auf dem Tisch.',['geschriebene','schreibende','geschrieben'],'Participio de pasado como adjetivo: der geschriebene Brief.'),
 X('Die ___ Kinder sind müde.',['spielenden','gespielten','spielt'],'Participio de presente (acción en curso): spielenden.'),
 X('Das vom Arzt ___ Medikament wirkt gut.',['verschriebene','verschreibende','verschreiben'],'Participio pasado con valor pasivo: el medicamento recetado.'),
 X('',['los niños que duermen','los niños que durmieron','los niños que dormirán','los niños que no duermen'],'El participio de presente expresa una acción simultánea.','¿Qué significa «die schlafenden Kinder»?')
]);
})();
