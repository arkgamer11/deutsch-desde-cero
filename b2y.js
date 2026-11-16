/* Puente B2 → C1 para ambas rutas: frases con hueco, gramática, textos, simulaciones y preguntas de test. */
(function(){
var T=function(rows){return '<div class="scroll"><table>'+rows.map(function(r,i){return '<tr>'+r.map(function(c){return (i?'<td>':'<th>')+c+(i?'</td>':'</th>');}).join('')+'</tr>';}).join('')+'</table></div>';};
var X=function(t,o,w,q){return {t:t,o:o,a:0,w:w,q:q};};
var S=function(pat,es,ask,c,w1,w2){return {pat:pat,es:es,ask:ask,opts:[{de:c},{de:w1[0],fb:w1[1]},{de:w2[0],fb:w2[1]}]};};

/* ================= General ================= */
REG('general',{
decks:[{id:'b2-frases3',name:'Frases con hueco B2: gramática clave',desc:'Relativas, infinitivo con zu, Konjunktiv II y verbos con preposición.',lv:'B2'}],
cloze:{'b2-frases3':[
'Das ist der Kollege, mit ___ ich das Projekt leite.|dem|Ese es el colega con quien dirijo el proyecto.|preposición + relativo en dativo (masculino)',
'Die Stadt, in ___ ich aufgewachsen bin, liegt im Norden.|der|La ciudad en la que crecí queda en el norte.|in + dativo femenino: in der',
'Das ist die Autorin, ___ Buch ich gerade lese.|deren|Esa es la autora cuyo libro estoy leyendo.|deren = cuyo (poseedor femenino o plural)',
'Der Mann, ___ Auto gestohlen wurde, ging zur Polizei.|dessen|El hombre cuyo auto fue robado fue a la policía.|dessen = cuyo (poseedor masculino o neutro)',
'Alles, ___ er sagt, klingt vernünftig.|was|Todo lo que dice suena razonable.|después de alles, etwas, nichts: was',
'Ich habe vergessen, die Tür ___.|abzuschließen|Olvidé cerrar la puerta con llave.|verbo separable: ab-zu-schließen',
'Sie lernt Deutsch, ___ in Deutschland zu arbeiten.|um|Aprende alemán para trabajar en Alemania.|um … zu = para',
'Er ging, ___ sich zu verabschieden.|ohne|Se fue sin despedirse.|ohne … zu = sin',
'___ zu lernen, sieht er den ganzen Tag fern.|Statt|En vez de estudiar, ve televisión todo el día.|(an)statt … zu = en vez de',
'An deiner Stelle ___ ich mit dem Chef sprechen.|würde|En tu lugar yo hablaría con el jefe.|würde + infinitivo',
'Wenn ich mehr Zeit ___, würde ich ein Instrument lernen.|hätte|Si tuviera más tiempo, aprendería un instrumento.|Konjunktiv II de haben',
'Es ___ schön, wenn du mitkommen könntest.|wäre|Sería lindo que pudieras venir.|Konjunktiv II de sein',
'___ Sie mir bitte sagen, wo der Bahnhof ist?|Könnten|¿Podría decirme dónde está la estación?|pregunta cortés',
'Worüber ärgerst du dich? – ___, dass er nie pünktlich ist.|Darüber|¿Por qué te enojas? – Porque nunca es puntual.|sich ärgern über → darüber',
'Ich freue mich ___, dich bald wiederzusehen.|darauf|Tengo ganas de volver a verte pronto.|sich freuen auf (futuro) → darauf',
'___ wartest du? – Auf den Bus.|Worauf|¿Qué esperas? – El bus.|warten auf → worauf (cosas)',
'Die Tür wurde vom Hausmeister ___.|repariert|La puerta fue reparada por el conserje.|pasiva: werden + participio',
'Bis morgen muss der Bericht geschrieben ___.|werden|El informe tiene que estar escrito para mañana.|pasiva con modal: participio + werden',
'Die Sängerin, ___ der ich dir erzählt habe, kommt nach Berlin.|von|La cantante de la que te hablé viene a Berlín.|erzählen von + relativo',
'Er tut immer das, ___ er Lust hat.|wozu|Siempre hace aquello de lo que tiene ganas.|Lust haben zu → wozu',
'Je mehr ich übe, desto sicherer ___ ich mich.|fühle|Cuanto más practico, más seguro me siento.|je … desto: verbo en segunda posición tras desto + comparativo',
'Nachdem er gegessen ___, ging er spazieren.|hatte|Después de comer salió a caminar.|nachdem + Plusquamperfekt'
]},
lessons:[
{id:'b2-bruecke',lv:'B2',title:'De B2 a C1: qué debes dominar',sub:'Lista de control antes de preparar el examen C1',html:
'<p>B2 es el nivel desde el que se construye C1. Antes de pasar a los simulacros C1, comprueba que esto te sale sin pensar:</p>'+
T([['Área','En B2 debes poder','Dónde practicarlo'],
['Subordinadas','Usar weil, obwohl, damit, während, nachdem con el verbo al final sin dudar','Gramática B1 y B2'],
['Relativas','Usar relativos con preposición y en genitivo (dessen, deren)','Lección «Relativas avanzadas»'],
['Infinitivo','Elegir entre dass e infinitivo con zu; um, ohne y statt … zu','Lección «Infinitivo con zu»'],
['Konjunktiv II','Dar consejos, pedir con cortesía y hablar de condiciones irreales','Lección «Konjunktiv II en presente»'],
['Pasiva','Formar la pasiva en presente, pasado y con modales','Lección «Passiv avanzado»'],
['Preposiciones','Saber qué preposición rige cada verbo y usar da- / wo-','Mazo y lección de verbos con preposición'],
['Opinar','Argumentar a favor y en contra con conectores','Mazo «Argumentar» y textos B2']])+
'<h3>Señales de que estás listo para C1</h3><ul><li>Entiendes un noticiero o un pódcast sin subtítulos, aunque pierdas detalles.</li><li>Escribes 150 palabras de opinión en 20 minutos con pocos errores de posición del verbo.</li><li>En el test de nivel de la app superas el 60 % en B2.</li></ul>'+
'<p class="small muted">El Goethe-Zertifikat B2 también es modular: cuatro módulos que se aprueban por separado con 60 puntos. Revisa el formato vigente en goethe.de.</p>'},
{id:'b2-relativ',lv:'B2',title:'Relativas avanzadas',sub:'Con preposición, en genitivo y con was / wo',html:
'<h3>Con preposición</h3><p>La preposición va <b>delante</b> del relativo y decide el caso.</p>'+
eg('Das ist die Firma, bei der ich arbeite.','Esa es la empresa en la que trabajo.')+eg('Die Freunde, mit denen ich reise, kommen aus Peru.','Los amigos con los que viajo vienen de Perú.')+
'<h3>Genitivo: dessen / deren</h3>'+T([['Poseedor','Relativo','Ejemplo'],['masculino o neutro','dessen','Der Arzt, dessen Praxis hier ist, …'],['femenino o plural','deren','Die Frau, deren Sohn ich kenne, …']])+
'<p>Después de dessen / deren el sustantivo va <b>sin artículo</b>.</p>'+
'<h3>was</h3><p>Se usa tras alles, nichts, etwas, vieles, das, superlativos sustantivados y cuando se refiere a toda la frase:</p>'+
eg('Das ist das Beste, was mir passieren konnte.','Es lo mejor que me podía pasar.')+eg('Er kam zu spät, was mich geärgert hat.','Llegó tarde, lo que me molestó.')+
'<h3>wo, wohin, woher</h3><p>Con lugares, sobre todo con nombres de ciudades y países:</p>'+eg('In Berlin, wo ich studiert habe, …','En Berlín, donde estudié, …')+
'<h3>wo(r) + preposición</h3>'+eg('Das ist etwas, worüber wir sprechen müssen.','Eso es algo de lo que tenemos que hablar.')},
{id:'b2-infinitiv',lv:'B2',title:'Infinitivo con zu',sub:'dass o infinitivo; um, ohne, statt … zu',html:
'<p>Si las dos frases tienen el <b>mismo sujeto</b>, el alemán prefiere el infinitivo con zu.</p>'+
T([['Con dass','Con infinitivo'],['Ich hoffe, dass ich bald komme.','Ich hoffe, bald zu kommen.'],['Er hat vor, dass er umzieht.','Er hat vor, umzuziehen.']])+
'<h3>Dónde va zu</h3><ul><li>Verbo simple: zu arbeiten</li><li>Verbo separable: an<b>zu</b>rufen, ein<b>zu</b>kaufen</li><li>Con modal: arbeiten <b>zu</b> müssen</li></ul>'+
'<h3>Expresiones que piden infinitivo con zu</h3><p>versuchen, vorhaben, anfangen, aufhören, vergessen, sich freuen, Lust haben, Zeit haben, es ist wichtig / schwierig / möglich.</p>'+
'<h3>Sin zu</h3><p>Tras verbos modales, lassen, sehen, hören, gehen, bleiben y werden.</p>'+
'<h3>Tres construcciones</h3>'+T([['Construcción','Significa','Ejemplo'],['um … zu','para','Ich spare, um ein Auto zu kaufen.'],['ohne … zu','sin','Er ging, ohne zu bezahlen.'],['(an)statt … zu','en vez de','Statt zu arbeiten, schläft er.']])+
'<p>Con sujetos distintos necesitas <b>damit</b>, <b>ohne dass</b>, <b>anstatt dass</b>:</p>'+eg('Ich erkläre es langsam, damit du es verstehst.','Lo explico despacio para que lo entiendas.')},
{id:'b2-konj2',lv:'B2',title:'Konjunktiv II en presente',sub:'Cortesía, consejos y condiciones irreales',html:
'<h3>Formas</h3>'+T([['Verbo','Konjunktiv II'],['sein','wäre'],['haben','hätte'],['werden','würde'],['können','könnte'],['müssen','müsste'],['dürfen','dürfte'],['wissen','wüsste'],['los demás verbos','würde + infinitivo']])+
'<h3>Usos</h3>'+T([['Uso','Ejemplo'],
['Petición cortés','Könnten Sie mir helfen? / Ich hätte gern einen Kaffee.'],
['Consejo','An deiner Stelle würde ich mehr schlafen. / Du solltest zum Arzt gehen.'],
['Deseo','Ich wäre jetzt gern am Meer.'],
['Condición irreal','Wenn ich reich wäre, würde ich um die Welt reisen.'],
['Propuesta','Wir könnten ins Kino gehen.']])+
'<p>En la condición irreal ambas partes van en Konjunktiv II. En alemán formal se evita «würde» en la parte con wenn cuando existe una forma propia (wäre, hätte, käme, wüsste).</p>'+
eg('Wenn ich das wüsste, würde ich es dir sagen.','Si lo supiera, te lo diría.')},
{id:'b2-verben-praep',lv:'B2',title:'Verbos con preposición y da- / wo-',sub:'Cómo preguntar y cómo referirse a algo ya dicho',html:
'<p>Muchos verbos exigen una preposición fija. Para <b>cosas</b> se usan los compuestos con wo(r)- y da(r)-; para <b>personas</b>, la preposición + pronombre.</p>'+
T([['','Cosa','Persona'],['Pregunta','Worauf wartest du?','Auf wen wartest du?'],['Respuesta','Ich warte darauf.','Ich warte auf ihn.']])+
'<p>Se añade <b>r</b> si la preposición empieza por vocal: da<b>r</b>auf, wo<b>r</b>über, da<b>r</b>an.</p>'+
'<h3>da- anticipa una frase</h3>'+eg('Ich freue mich darauf, dich zu sehen.','Tengo ganas de verte.')+eg('Er besteht darauf, dass wir pünktlich sind.','Insiste en que seamos puntuales.')+
'<h3>Parejas que cambian de sentido</h3>'+T([['Verbo','Significa'],['sich freuen auf + acus.','tener ganas de (futuro)'],['sich freuen über + acus.','alegrarse por (presente o pasado)'],['denken an + acus.','pensar en'],['denken über + acus.','opinar sobre'],['bestehen aus + dat.','constar de'],['bestehen auf + dat.','insistir en'],['leiden an + dat.','padecer (una enfermedad)'],['leiden unter + dat.','sufrir por (una situación)']])}
],
texts:[
{id:'b2-gehalt',lv:'B2',title:'Das Gehaltsgespräch',sub:'Diálogo · negociar con la jefa',lines:[
['Mitarbeiter','Frau Sommer, danke, dass Sie sich Zeit nehmen. Ich würde gern über mein Gehalt sprechen.','Sra. Sommer, gracias por darse el tiempo. Me gustaría hablar sobre mi sueldo.'],
['Chefin','Gern. Worum geht es Ihnen genau?','Con gusto. ¿De qué se trata exactamente?'],
['Mitarbeiter','Ich bin jetzt seit drei Jahren im Team und habe im letzten Jahr zwei große Projekte geleitet. Deshalb halte ich eine Gehaltserhöhung für angemessen.','Llevo tres años en el equipo y el año pasado dirigí dos proyectos grandes. Por eso considero adecuado un aumento de sueldo.'],
['Chefin','Ihre Leistung schätze ich sehr. Allerdings ist unser Budget in diesem Jahr begrenzt.','Valoro mucho su desempeño. Sin embargo, nuestro presupuesto este año es limitado.'],
['Mitarbeiter','Das verstehe ich. Wäre es denn möglich, zumindest über eine Erhöhung in zwei Schritten zu sprechen?','Lo entiendo. ¿Sería posible entonces hablar al menos de un aumento en dos etapas?'],
['Chefin','Das könnte ich mir vorstellen. Ich schlage vor, dass ich mit der Geschäftsleitung spreche und mich nächste Woche bei Ihnen melde.','Eso podría imaginármelo. Propongo hablar con la gerencia y comunicarme con usted la próxima semana.'],
['Mitarbeiter','Einverstanden. Könnten wir dafür schon einen festen Termin vereinbaren?','De acuerdo. ¿Podríamos fijar ya una fecha para eso?']]},
{id:'b2-leserbrief',lv:'B2',title:'Leserbrief: Autofreie Innenstadt',sub:'Texto de opinión · argumentar en B2',lines:[
['','Mit Interesse habe ich Ihren Artikel über die geplante autofreie Innenstadt gelesen.','Leí con interés su artículo sobre el centro sin autos que se planea.'],
['','Ich halte den Vorschlag grundsätzlich für sinnvoll, sehe aber auch einige Probleme.','Considero la propuesta razonable en principio, pero también veo algunos problemas.'],
['','Einerseits würde die Luft besser, und Fußgänger könnten sich sicherer bewegen.','Por un lado mejoraría el aire, y los peatones podrían moverse con más seguridad.'],
['','Andererseits sind viele ältere Menschen auf das Auto angewiesen, um zum Arzt oder zum Einkaufen zu kommen.','Por otro lado, muchas personas mayores dependen del auto para ir al médico o a comprar.'],
['','Bevor man die Straßen sperrt, müsste man deshalb das Busnetz deutlich ausbauen.','Antes de cerrar las calles habría que ampliar claramente la red de buses.'],
['','Ohne solche Maßnahmen würde das Projekt vor allem diejenigen treffen, die ohnehin wenig mobil sind.','Sin esas medidas, el proyecto afectaría sobre todo a quienes de por sí tienen poca movilidad.']]}
],
tests:[
{s:'gra',l:'B2',q:'Completa la frase',t:'Das ist der Kollege, mit ___ ich zusammenarbeite.',o:['dem','den','der','dessen'],a:0,w:'mit + dativo masculino: mit dem.'},
{s:'gra',l:'B2',q:'Completa la frase',t:'Er ging nach Hause, ohne sich ___.',o:['zu verabschieden','verabschieden','zu verabschiedet','verabschiedet zu'],a:0,w:'ohne … zu + infinitivo.'},
{s:'gra',l:'B2',q:'Completa la frase',t:'Wenn ich mehr Geld ___, würde ich weniger arbeiten.',o:['hätte','habe','hatte','haben würde'],a:0,w:'Condición irreal: Konjunktiv II (hätte).'},
{s:'gra',l:'B2',q:'Completa la frase',t:'___ freust du dich am meisten? – Auf die Ferien.',o:['Worauf','Auf wen','Darauf','Wofür'],a:0,w:'sich freuen auf + cosa → worauf.'},
{s:'voc',l:'B2',q:'¿Qué significa «eine Frist einhalten»?',o:['cumplir un plazo','pedir un plazo','perder un plazo','alargar un plazo'],a:0,w:'einhalten = cumplir, respetar.'},
{s:'voc',l:'B2',q:'¿Qué significa «auf etwas angewiesen sein»?',o:['depender de algo','estar atento a algo','renunciar a algo','alegrarse por algo'],a:0,w:'angewiesen sein auf = depender de.'},
{s:'lec',l:'B2',q:'¿Qué propone la jefa?',t:'Ich schlage vor, dass ich mit der Geschäftsleitung spreche und mich nächste Woche bei Ihnen melde.',o:['Hablar con la gerencia y responder la próxima semana','Aumentar el sueldo hoy','Rechazar la petición','Que el empleado hable con la gerencia'],a:0,w:'«mich bei Ihnen melden» = comunicarme con usted.'},
{s:'oir',l:'B2',q:'¿Qué dice el hablante?',t:'Eigentlich wollte ich schon längst kündigen, aber das Arbeitsklima ist einfach zu gut.',o:['Quería renunciar, pero el buen ambiente lo retiene','Renunció por el mal ambiente','Nunca pensó en renunciar','Lo despidieron'],a:0,w:'«schon längst» = hace tiempo; se queda por el ambiente laboral.'}
],
sims:[
{id:'sim-b2-reklamation',lv:'B2',title:'Reclamar por un pedido',role:'Eres el cliente',intro:'Recibiste un notebook defectuoso y llamas al servicio al cliente. Reclama con firmeza y cortesía, y consigue una solución concreta.',steps:[
 S('Kundenservice, mein Name ist Hartmann. Was kann ich für Sie tun?','Servicio al cliente, mi nombre es Hartmann. ¿En qué puedo ayudarle?','Explica el problema con precisión.','Guten Tag, ich habe letzte Woche einen Laptop bei Ihnen bestellt. Leider lässt er sich nicht einschalten.',['Ihr Laptop ist Schrott!','Agresivo y sin datos útiles.'],['Ich habe ein Problem.','Demasiado vago: di qué compraste y qué falla.']),
 S('Das tut mir leid. Haben Sie das Gerät schon aufgeladen?','Lo siento. ¿Ya cargó el equipo?','Responde y descarta lo obvio.','Ja, ich habe ihn über Nacht geladen und auch ein anderes Netzteil ausprobiert, leider ohne Erfolg.',['Natürlich, ich bin doch nicht dumm.','Fuera de registro; no aporta información.'],['Nein, warum?','Lo esperable es haber probado lo básico antes de reclamar.']),
 S('Verstehe. Dann könnten wir Ihnen eine Reparatur anbieten. Das dauert etwa drei Wochen.','Entiendo. Entonces podríamos ofrecerle una reparación. Tarda unas tres semanas.','Rechaza con cortesía y pide lo que quieres.','Das ist mir leider zu lang, da ich das Gerät beruflich brauche. Wäre es möglich, es gegen ein neues umzutauschen?',['Drei Wochen? Niemals!','Rechazas sin proponer nada.'],['Okay, danke.','Aceptas algo que no te sirve sin negociar.']),
 S('Ein Umtausch ist normalerweise nur innerhalb von vierzehn Tagen möglich.','Un cambio normalmente solo es posible dentro de catorce días.','Argumenta con los hechos.','Ich habe das Gerät vor acht Tagen erhalten, die Frist ist also noch nicht abgelaufen. Die Rechnung kann ich Ihnen gern zuschicken.',['Das ist mir egal.','No argumentas y pierdes fuerza.'],['Dann behalte ich ihn eben.','Renuncias a tu derecho sin motivo.']),
 S('In dem Fall haben Sie recht. Ich veranlasse den Umtausch.','En ese caso tiene razón. Gestiono el cambio.','Asegura los pasos concretos.','Vielen Dank. Könnten Sie mir bitte schriftlich bestätigen, wann das neue Gerät geliefert wird und wie ich das defekte zurückschicke?',['Na endlich.','Descortés y sin cerrar los detalles.'],['Gut, tschüss.','Te vas sin confirmación ni instrucciones de devolución.'])
],end:'Describiste el defecto, descartaste lo obvio, rechazaste con cortesía, argumentaste con plazos y cerraste pidiendo confirmación por escrito.'}
]
});

EXR('b2-bruecke',[
 X('',['Usar subordinadas con el verbo al final sin dudar','Conocer todos los dialectos','Escribir sin ningún error','Hablar sin acento'],'En B2 la estructura de la frase debe estar automatizada.','¿Qué es imprescindible dominar antes de preparar C1?'),
 X('',['Superar el 60 % en B2 en el test de nivel','Haber leído diez novelas','Conocer 10 000 palabras','Vivir en Alemania'],'Es una de las señales que propone la lección.','¿Qué señal indica que puedes pasar a C1?'),
 X('Ich hoffe, bald wieder gesund ___.',['zu sein','sein','bin','zu bin'],'Mismo sujeto: infinitivo con zu.'),
 X('Das ist das Schönste, ___ ich je gesehen habe.',['was','das','welches','wo'],'Tras un superlativo sustantivado se usa was.')
]);
EXR('b2-relativ',[
 X('Das ist die Kollegin, mit ___ ich das Büro teile.',['der','die','dem','deren'],'mit + dativo femenino: mit der.'),
 X('Der Autor, ___ Roman ich lese, kommt aus Wien.',['dessen','deren','dem','der'],'Poseedor masculino: dessen.'),
 X('Es gibt nichts, ___ mich mehr freut.',['was','das','dass','wo'],'Tras nichts: was.'),
 X('Die Leute, bei ___ ich wohne, sind sehr nett.',['denen','den','die','deren'],'bei + dativo plural: denen.'),
 X('Er hat die Prüfung bestanden, ___ alle überrascht hat.',['was','das','die','wer'],'was se refiere a toda la frase anterior.')
]);
EXR('b2-infinitiv',[
 X('Ich habe vergessen, dich ___.',['anzurufen','zu anrufen','anrufen','anzurufe'],'Separable: an-zu-rufen.'),
 X('Sie spart Geld, ___ eine Reise zu machen.',['um','damit','für','ohne'],'Mismo sujeto y finalidad: um … zu.'),
 X('Er verließ das Haus, ___ ein Wort zu sagen.',['ohne','statt','um','damit'],'ohne … zu = sin.'),
 X('Ich erkläre es noch einmal, ___ alle es verstehen.',['damit','um','ohne','statt'],'Sujetos distintos: damit + verbo al final.'),
 X('Ich muss heute lange ___.',['arbeiten','zu arbeiten','gearbeitet','arbeite'],'Tras un verbo modal, infinitivo sin zu.')
]);
EXR('b2-konj2',[
 X('___ Sie bitte das Fenster schließen?',['Könnten','Können hätten','Würde','Hätten'],'Petición cortés con könnten.'),
 X('An deiner Stelle ___ ich zum Arzt gehen.',['würde','hätte','wäre','wird'],'Consejo: würde + infinitivo.'),
 X('Wenn ich Zeit ___, käme ich mit.',['hätte','habe','hatte','würde'],'Condición irreal: hätte.'),
 X('Ich ___ gern ein Glas Wasser.',['hätte','wäre','würde','habe'],'Ich hätte gern … = quisiera.'),
 X('Wenn er hier ___, könnten wir anfangen.',['wäre','ist','war','würde'],'Konjunktiv II de sein: wäre.')
]);
EXR('b2-verben-praep',[
 X('___ denkst du gerade? – An die Prüfung.',['Woran','An wen','Daran','Wofür'],'denken an + cosa → woran.'),
 X('Ich freue mich ___, dass du bestanden hast.',['darüber','darauf','dafür','daran'],'Alegrarse por algo ya ocurrido: sich freuen über → darüber.'),
 X('Er besteht ___, dass wir ihn abholen.',['darauf','daraus','dafür','darin'],'bestehen auf = insistir en.'),
 X('Auf ___ wartest du? – Auf meine Schwester.',['wen','was','wem','wo'],'Persona: preposición + wen.'),
 X('Der Kurs besteht ___ zehn Lektionen.',['aus','auf','in','von'],'bestehen aus = constar de.')
]);

/* ================= Medicina ================= */
REG('medico',{
decks:[{id:'m-b2-frases3',name:'Frases con hueco B2: planta, teléfono y alta',desc:'Frases para la visita, las interconsultas y la conversación de alta.',lv:'B2'}],
cloze:{'m-b2-frases3':[
'Der Patient ist seit gestern ___, also ohne Fieber.|fieberfrei|El paciente está sin fiebre desde ayer.|fieberfrei = afebril',
'Die Entzündungswerte sind ___, das CRP liegt nur noch bei 20.|rückläufig|Los parámetros inflamatorios van en descenso; la PCR está ya en 20.|rückläufig = en descenso',
'Bitte ___ Sie noch ein Blutbild und die Nierenwerte an.|ordnen|Por favor indique además un hemograma y la función renal.|anordnen (separable)',
'Wir setzen das Antibiotikum heute ___.|ab|Hoy suspendemos el antibiótico.|absetzen = suspender',
'Der Patient kann morgen nach Hause ___ werden.|entlassen|El paciente puede ser dado de alta mañana.|entlassen werden = recibir el alta',
'Guten Tag, hier ist Dr. Rojas von der Station 4. Ich möchte ein kardiologisches Konsil ___.|anfordern|Buenas tardes, habla el Dr. Rojas de la planta 4. Quisiera solicitar una interconsulta de cardiología.|ein Konsil anfordern',
'Es ___ sich um einen 70-jährigen Patienten mit neu aufgetretenem Vorhofflimmern.|handelt|Se trata de un paciente de 70 años con fibrilación auricular de inicio reciente.|es handelt sich um = se trata de',
'Könnten Sie sich den Patienten heute noch ___?|ansehen|¿Podría ver al paciente hoy mismo?|sich jemanden ansehen = evaluar a alguien',
'Ich rufe wegen eines ___ Laborwertes an.|auffälligen|Llamo por un resultado de laboratorio alterado.|auffällig = llamativo, alterado',
'Das Kalium liegt bei 6,1. Das ist deutlich ___.|erhöht|El potasio está en 6,1. Está claramente elevado.|erhöht = elevado',
'Nehmen Sie diese Tablette bitte morgens ___ dem Frühstück ein.|vor|Tome este comprimido en la mañana antes del desayuno.|vor + dativo',
'Bitte ___ Sie sich in den nächsten zwei Wochen körperlich.|schonen|Por favor evite el esfuerzo físico durante las próximas dos semanas.|sich schonen = cuidarse, evitar esfuerzos',
'Wenn Sie Fieber bekommen oder die Wunde nässt, ___ Sie sich bitte sofort bei uns.|melden|Si le da fiebre o la herida supura, comuníquese de inmediato con nosotros.|sich melden bei = avisar a',
'Die Fäden werden in zehn Tagen beim Hausarzt ___.|gezogen|Los puntos se retiran en diez días con el médico de cabecera.|Fäden ziehen = sacar los puntos',
'Den Entlassbrief ___ Sie bitte Ihrem Hausarzt.|geben|Entregue por favor el informe de alta a su médico de cabecera.|jemandem etwas geben',
'Haben Sie alles verstanden, oder soll ich etwas noch einmal ___?|erklären|¿Entendió todo, o le explico algo de nuevo?|comprueba siempre la comprensión',
'Der Blutdruck ist unter der neuen Medikation gut ___.|eingestellt|La presión está bien controlada con la nueva medicación.|gut eingestellt = bien controlado',
'Die Patientin ___ über zunehmende Schmerzen in der Nacht.|klagt|La paciente refiere dolor creciente durante la noche.|klagen über',
'Die Wunde ist reizlos und ___ gut.|heilt|La herida no presenta irritación y cicatriza bien.|heilen = sanar',
'Bei der Übergabe wurde ___, dass der Patient gestürzt ist.|berichtet|En la entrega de turno se informó que el paciente se cayó.|pasiva impersonal: wurde berichtet'
]},
lessons:[
{id:'m-b2-visite',lv:'B2',title:'La visita: informar e indicar',sub:'Cómo presentar un paciente en 30 segundos',html:
'<p>En la visita presentas a cada paciente de forma breve: quién es, por qué está, cómo va y qué sigue.</p>'+
T([['Paso','Frases'],
['Quién y por qué','Herr Braun, 72 Jahre, dritter Tag nach Aufnahme wegen einer Pneumonie.'],
['Evolución','Er ist seit gestern fieberfrei. Die Atemnot hat nachgelassen. / Der Zustand hat sich verschlechtert.'],
['Resultados','Das CRP ist rückläufig. Die Nierenwerte sind stabil. Das Röntgenbild zeigt …'],
['Problemas','Er klagt über Schlafstörungen. Die Schmerzen sind unzureichend eingestellt.'],
['Plan','Ich schlage vor, das Antibiotikum auf Tabletten umzustellen und die Entlassung für Freitag zu planen.']])+
'<h3>Indicaciones</h3>'+T([['Alemán','Español'],
['Bitte ordnen Sie ein Blutbild an.','Indique un hemograma, por favor.'],
['Wir setzen das Diuretikum ab / an.','Suspendemos / iniciamos el diurético.'],
['Die Dosis wird auf 40 mg erhöht / reduziert.','La dosis se sube / se baja a 40 mg.'],
['Bitte kontrollieren Sie den Blutdruck dreimal täglich.','Controle la presión tres veces al día.'],
['Der Patient darf aufstehen / bleibt nüchtern.','El paciente puede levantarse / queda en ayunas.']])+
'<h3>Hablar con el paciente durante la visita</h3>'+eg('Guten Morgen, Herr Braun. Wie haben Sie geschlafen? Die Blutwerte sind besser geworden, deshalb können wir auf Tabletten umstellen.','Buenos días, Sr. Braun. ¿Cómo durmió? Los exámenes de sangre mejoraron, por eso podemos pasar a comprimidos.')+
'<p>Explícale siempre el plan en lenguaje simple: los colegas hablan <b>sobre</b> él; tú habla <b>con</b> él.</p>'},
{id:'m-b2-telefon',lv:'B2',title:'Al teléfono: interconsultas y resultados',sub:'Estructura para no olvidar nada',html:
'<p>Por teléfono no hay gestos ni ficha a la vista. Sigue siempre la misma estructura:</p>'+
T([['Paso','Frases'],
['1. Identifícate','Guten Tag, hier ist Dr. Rojas, Assistenzarzt auf der Station 4, Innere Medizin.'],
['2. Motivo','Ich rufe wegen eines Patienten an. / Ich möchte ein Konsil anfordern.'],
['3. Paciente','Es handelt sich um Herrn Braun, 72 Jahre, aufgenommen wegen …'],
['4. Problema actual','Seit heute Morgen besteht … / Im Labor fällt auf, dass …'],
['5. Petición concreta','Könnten Sie sich den Patienten heute noch ansehen? / Was empfehlen Sie?'],
['6. Repite y cierra','Ich wiederhole: … Habe ich das richtig verstanden? Vielen Dank.']])+
'<h3>Si no entiendes</h3>'+T([['Situación','Frase'],
['Habla rápido','Könnten Sie bitte etwas langsamer sprechen?'],
['No entendiste un nombre','Könnten Sie den Namen bitte buchstabieren?'],
['No entendiste una cifra','Entschuldigung, wie hoch war der Wert? Sechs Komma eins?'],
['Mala conexión','Die Verbindung ist schlecht. Ich rufe Sie gleich zurück.']])+
'<h3>Recibir un resultado crítico</h3>'+eg('Das Labor meldet ein Kalium von 6,1. Ich wiederhole: Kalium sechs Komma eins. Ich kümmere mich sofort darum.','El laboratorio informa un potasio de 6,1. Repito: potasio seis coma uno. Me ocupo de inmediato.')+
'<p>Repetir cifras y nombres en voz alta evita errores y es una práctica habitual de seguridad.</p>'},
{id:'m-b2-entlassung',lv:'B2',title:'La conversación de alta',sub:'Medicamentos, cuidados y señales de alarma',html:
'<p>En el alta el paciente debe irse sabiendo cuatro cosas: qué tuvo, qué debe tomar, qué debe evitar y cuándo volver.</p>'+
T([['Tema','Frases'],
['Resumen','Sie waren wegen einer Lungenentzündung bei uns. Die Behandlung hat gut angeschlagen.'],
['Medicamentos','Dieses Antibiotikum nehmen Sie noch fünf Tage, eine Tablette morgens und eine abends. Die Blutdrucktablette nehmen Sie wie bisher.'],
['Cambios','Neu ist …, abgesetzt haben wir …'],
['Cuidados','Bitte schonen Sie sich noch zwei Wochen. Trinken Sie ausreichend. Kein Sport, kein schweres Heben.'],
['Señales de alarma','Wenn Sie wieder Fieber bekommen, schlechter Luft bekommen oder Schmerzen in der Brust haben, kommen Sie bitte sofort in die Notaufnahme.'],
['Controles','In einer Woche stellen Sie sich bitte bei Ihrem Hausarzt vor. Er bekommt diesen Brief.'],
['Comprobar','Können Sie mir kurz mit Ihren Worten sagen, wie Sie die Tabletten einnehmen?']])+
'<h3>Posología en palabras</h3>'+T([['En el informe','Al paciente'],['1-0-1','morgens und abends je eine Tablette'],['1-0-0','eine Tablette morgens'],['0-0-1','eine Tablette abends'],['b. B.','nur wenn Sie es brauchen, höchstens … pro Tag'],['nüchtern','auf leeren Magen, eine halbe Stunde vor dem Frühstück']])+
'<p>Pedir al paciente que lo repita con sus palabras es la forma más fiable de comprobar que entendió.</p>'}
],
texts:[
{id:'m-b2-konsil',lv:'B2',title:'Ein Konsil anfordern',sub:'Llamada telefónica entre médicos',lines:[
['Assistenzärztin','Guten Tag, hier ist Dr. Morales von der Chirurgie, Station 2. Spreche ich mit dem kardiologischen Dienst?','Buenas tardes, habla la Dra. Morales de cirugía, planta 2. ¿Hablo con cardiología de turno?'],
['Kardiologe','Ja, Dr. Peters am Apparat. Worum geht es?','Sí, habla el Dr. Peters. ¿De qué se trata?'],
['Assistenzärztin','Ich möchte ein Konsil anfordern. Es handelt sich um Frau Albrecht, 79 Jahre, zweiter Tag nach einer Hüftoperation.','Quisiera solicitar una interconsulta. Se trata de la Sra. Albrecht, 79 años, segundo día tras una operación de cadera.'],
['Kardiologe','Was ist das Problem?','¿Cuál es el problema?'],
['Assistenzärztin','Seit heute Morgen ist der Puls unregelmäßig und liegt bei 130. Im EKG zeigt sich ein Vorhofflimmern, das bisher nicht bekannt war.','Desde esta mañana el pulso es irregular y está en 130. En el ECG se observa una fibrilación auricular que no se conocía.'],
['Kardiologe','Ist sie kreislaufstabil? Hat sie Beschwerden?','¿Está hemodinámicamente estable? ¿Tiene molestias?'],
['Assistenzärztin','Der Blutdruck beträgt 115 zu 70. Sie klagt über Herzklopfen, aber nicht über Brustschmerzen oder Atemnot.','La presión es de 115/70. Refiere palpitaciones, pero no dolor torácico ni disnea.'],
['Kardiologe','Gut. Bestimmen Sie bitte noch Kalium und die Schilddrüsenwerte. Ich komme in einer halben Stunde vorbei.','Bien. Pida además potasio y pruebas tiroideas. Paso en media hora.'],
['Assistenzärztin','Ich wiederhole: Kalium und Schilddrüsenwerte, und Sie kommen in etwa dreißig Minuten. Vielen Dank.','Repito: potasio y pruebas tiroideas, y usted viene en unos treinta minutos. Muchas gracias.']]},
{id:'m-b2-entlassgespraech',lv:'B2',title:'Das Entlassgespräch',sub:'Diálogo · explicar el alta',lines:[
['Arzt','Herr Lindner, Sie dürfen heute nach Hause. Ich möchte mit Ihnen besprechen, worauf Sie achten sollten.','Sr. Lindner, hoy puede irse a casa. Quiero conversar con usted en qué debe fijarse.'],
['Patient','Das freut mich. Was war denn nun eigentlich mit meinem Herzen?','Me alegro. ¿Y qué era finalmente lo de mi corazón?'],
['Arzt','Ein Herzkranzgefäß war verengt. Wir haben es mit einem Katheter aufgedehnt und eine kleine Gefäßstütze eingesetzt.','Una arteria coronaria estaba estrechada. La dilatamos con un catéter y colocamos un pequeño soporte en el vaso.'],
['Patient','Und welche Tabletten muss ich jetzt nehmen?','¿Y qué comprimidos tengo que tomar ahora?'],
['Arzt','Neu sind zwei Medikamente, die das Blut verdünnen. Die nehmen Sie beide morgens. Bitte setzen Sie sie auf keinen Fall selbst ab.','Son nuevos dos medicamentos que hacen la sangre más fluida. Los toma ambos en la mañana. Por favor no los suspenda por su cuenta en ningún caso.'],
['Patient','Darf ich wieder Sport machen?','¿Puedo volver a hacer deporte?'],
['Arzt','Spaziergänge sofort, anstrengenden Sport erst nach Rücksprache mit Ihrem Kardiologen. Und mit dem Rauchen sollten Sie unbedingt aufhören.','Caminatas desde ya; deporte intenso solo después de consultarlo con su cardiólogo. Y debería dejar de fumar sin falta.'],
['Patient','Wann muss ich wiederkommen?','¿Cuándo tengo que volver?'],
['Arzt','In einer Woche zum Hausarzt. Wenn Sie aber wieder Schmerzen in der Brust bekommen, rufen Sie sofort den Notarzt.','En una semana con el médico de cabecera. Pero si vuelve a tener dolor en el pecho, llame de inmediato al servicio de urgencia.']]}
],
tests:[
{s:'voc',l:'B2',q:'¿Qué significa «ein Medikament absetzen»?',o:['suspender un medicamento','iniciar un medicamento','aumentar la dosis','recetar un medicamento'],a:0,w:'absetzen = suspender; ansetzen = iniciar.'},
{s:'voc',l:'B2',q:'¿Qué es un «Konsil»?',o:['Una interconsulta','Un alta','Una receta','Un turno'],a:0,w:'ein Konsil anfordern = solicitar una interconsulta.'},
{s:'voc',l:'B2',q:'¿Qué significa «rückläufig» en «Das CRP ist rückläufig»?',o:['va en descenso','está elevado','no se midió','es normal'],a:0,w:'rückläufig = en descenso.'},
{s:'gra',l:'B2',q:'Completa la frase',t:'Es ___ sich um eine 60-jährige Patientin mit Fieber.',o:['handelt','geht','ist','macht'],a:0,w:'es handelt sich um = se trata de.'},
{s:'gra',l:'B2',q:'Completa la frase',t:'Könnten Sie sich den Patienten heute noch ___?',o:['ansehen','aussehen','zusehen','versehen'],a:0,w:'sich jemanden ansehen = evaluar a alguien.'},
{s:'gra',l:'B2',q:'Completa la frase',t:'Der Patient kann morgen entlassen ___.',o:['werden','sein','haben','worden'],a:0,w:'Pasiva con modal: participio + werden.'},
{s:'lec',l:'B2',q:'¿Qué debe hacer el paciente?',t:'Bitte nehmen Sie das Antibiotikum noch fünf Tage ein, 1-0-1, und stellen Sie sich in einer Woche bei Ihrem Hausarzt vor.',o:['Tomar el antibiótico mañana y noche por cinco días y controlarse en una semana','Tomar el antibiótico una vez al día por una semana','Suspender el antibiótico hoy','Volver al hospital en cinco días'],a:0,w:'1-0-1 = mañana y noche.'},
{s:'oir',l:'B2',q:'¿Qué informa el laboratorio?',t:'Hier ist das Labor. Bei Ihrem Patienten Braun liegt das Kalium bei sechs Komma eins. Bitte bestätigen Sie den Wert.',o:['Un potasio de 6,1 y pide confirmar el valor','Un potasio normal','Un sodio de 6,1','Que falta la muestra'],a:0,w:'Kalium = potasio; «bestätigen Sie den Wert» = confirme el valor.'}
],
sims:[
{id:'sim-b2-konsil',lv:'B2',title:'Pedir una interconsulta por teléfono',role:'Eres el médico de la planta',intro:'Llamas a nefrología por un paciente cuya función renal empeoró. Sé breve, ordenado y pide algo concreto.',steps:[
 S('Nephrologie, Schneider.','Nefrología, Schneider.','Identifícate y di para qué llamas.','Guten Tag, hier ist Dr. Rojas von der Station 4, Innere Medizin. Ich möchte ein Konsil anfordern.',['Hallo, ich brauche Hilfe.','Falta identificarte y decir desde dónde llamas.'],['Guten Tag. Der Patient hat schlechte Nieren.','Te saltaste la identificación y el motivo formal.']),
 S('Um wen geht es?','¿De quién se trata?','Presenta al paciente.','Es handelt sich um Herrn Otto, 81 Jahre, aufgenommen vor vier Tagen wegen einer Pneumonie. Bekannt ist ein Diabetes mellitus.',['Um einen alten Mann.','Sin nombre, edad ni diagnóstico.'],['Das steht alles in der Akte.','Por teléfono debes dar tú la información.']),
 S('Und was ist das Problem?','¿Y cuál es el problema?','Describe el problema con cifras.','Das Kreatinin ist innerhalb von zwei Tagen von 1,1 auf 2,4 gestiegen, und die Urinmenge hat deutlich abgenommen.',['Die Nieren arbeiten nicht gut.','Impreciso: da los valores y su evolución.'],['Ich weiß es nicht genau.','Debes tener los datos antes de llamar.']),
 S('Welche Medikamente bekommt er?','¿Qué medicamentos recibe?','Menciona lo relevante para el riñón.','Er erhält ein Antibiotikum intravenös, außerdem Metformin und seit drei Tagen Ibuprofen gegen die Schmerzen.',['Viele.','No sirve: nombra los fármacos.'],['Das muss ich die Schwester fragen.','Debes conocer la medicación de tu paciente.']),
 S('Setzen Sie bitte Ibuprofen und Metformin sofort ab und geben Sie Flüssigkeit. Ich komme am Nachmittag.','Suspenda de inmediato el ibuprofeno y la metformina y dé líquidos. Voy en la tarde.','Repite las indicaciones para confirmar.','Ich wiederhole: Ibuprofen und Metformin absetzen, Flüssigkeit geben, und Sie sehen sich den Patienten am Nachmittag an. Vielen Dank.',['Okay.','Sin repetir no confirmas que entendiste bien.'],['Warum denn?','Primero confirma; las dudas se plantean con cortesía después.'])
],end:'Te identificaste, presentaste al paciente, diste cifras, nombraste los fármacos y repetiste las indicaciones.'},
{id:'sim-b2-entlassung',lv:'B2',title:'Conversación de alta',role:'Eres el médico',intro:'Das de alta a una paciente operada de vesícula. Explica en lenguaje simple cuidados, medicamentos y señales de alarma.',steps:[
 S('Darf ich heute wirklich nach Hause, Herr Doktor?','¿De verdad puedo irme a casa hoy, doctor?','Confirma y anuncia de qué van a hablar.','Ja, Frau Kaiser, die Operation ist gut verlaufen. Ich möchte Ihnen noch erklären, worauf Sie zu Hause achten sollten.',['Ja. Auf Wiedersehen.','Falta toda la información del alta.'],['Ja, der postoperative Verlauf war komplikationslos.','Correcto pero técnico; habla en lenguaje simple.']),
 S('Was muss ich denn beachten?','¿Qué tengo que tener en cuenta?','Explica los cuidados.','Bitte schonen Sie sich zwei Wochen lang und heben Sie nichts Schweres. Duschen dürfen Sie, baden bitte erst, wenn die Wunden verheilt sind.',['Nichts Besonderes.','Sí hay cuidados que explicar.'],['Vermeiden Sie körperliche Belastung zur Hernienprophylaxe.','Tecnicismos innecesarios.']),
 S('Und mit dem Essen?','¿Y con la comida?','Da una indicación práctica.','Sie dürfen normal essen. In den ersten Wochen vertragen viele Menschen fettreiche Speisen schlechter, probieren Sie das vorsichtig aus.',['Das ist egal.','Poco profesional y sin orientación.'],['Sie dürfen nie wieder Fett essen.','Falso y alarmista.']),
 S('Brauche ich noch Tabletten?','¿Necesito todavía comprimidos?','Explica la medicación en palabras.','Gegen die Schmerzen können Sie bei Bedarf Ibuprofen nehmen, höchstens dreimal am Tag eine Tablette nach dem Essen. Ihre anderen Medikamente nehmen Sie wie bisher.',['Ibuprofen 400 mg 1-1-1 b. B.','Así se escribe en el informe, no se le dice a la paciente.'],['Nehmen Sie, was Sie zu Hause haben.','Impreciso y potencialmente riesgoso.']),
 S('Und wenn etwas nicht stimmt?','¿Y si algo no anda bien?','Nombra las señales de alarma y el control.','Wenn Sie Fieber bekommen, starke Bauchschmerzen haben oder die Wunde rot wird und nässt, kommen Sie bitte sofort zu uns. In einer Woche gehen Sie zur Kontrolle zum Hausarzt.',['Dann haben Sie Pech.','Inaceptable.'],['Das passiert nicht.','No puedes garantizarlo; debes informar las señales de alarma.']),
 S('Gut, ich glaube, ich habe alles verstanden.','Bien, creo que entendí todo.','Comprueba la comprensión.','Sehr schön. Können Sie mir kurz mit Ihren Worten sagen, wann Sie wieder zu uns kommen sollten?',['Prima, tschüss.','No comprobaste si de verdad entendió.'],['Sind Sie sicher?','Una pregunta cerrada no comprueba nada: pide que lo repita.'])
],end:'Explicaste cuidados, alimentación, medicación y señales de alarma en lenguaje simple, y comprobaste la comprensión pidiendo que lo repitiera.'}
]
});

EXR('m-b2-visite',[
 X('Der Patient ist seit gestern ___.',['fieberfrei','fieberlos frei','ohne fiebrig','fieberhaft'],'fieberfrei = afebril; fieberhaft sería «con fiebre».'),
 X('Wir setzen das Antibiotikum morgen ___.',['ab','aus','weg','zu'],'absetzen = suspender.'),
 X('Bitte ___ Sie ein Blutbild an.',['ordnen','setzen','stellen','legen'],'anordnen = indicar.'),
 X('Die Schmerzen haben deutlich ___.',['nachgelassen','abgelassen','gelassen','verlassen'],'nachlassen = ceder.'),
 X('Ich schlage vor, die Entlassung für Freitag ___.',['zu planen','planen','geplant','zu geplant'],'vorschlagen + infinitivo con zu.')
]);
EXR('m-b2-telefon',[
 X('Guten Tag, ___ ist Dr. Rojas von der Station 4.',['hier','ich','da','es'],'Al teléfono: «hier ist …».'),
 X('Es ___ sich um einen 72-jährigen Patienten.',['handelt','geht','dreht','macht'],'es handelt sich um.'),
 X('Könnten Sie den Namen bitte ___?',['buchstabieren','buchen','bezeichnen','beschriften'],'buchstabieren = deletrear.'),
 X('',['Ich wiederhole: Kalium 6,1. Habe ich das richtig verstanden?','Okay, danke, tschüss.','Was?','Das glaube ich nicht.'],'Repetir cifras en voz alta evita errores.','Te informan un valor crítico por teléfono. ¿Qué respondes?'),
 X('Ich möchte ein neurologisches Konsil ___.',['anfordern','auffordern','erfordern','befördern'],'ein Konsil anfordern.')
]);
EXR('m-b2-entlassung',[
 X('',['morgens und abends je eine Tablette','eine Tablette mittags','drei Tabletten morgens','nur bei Bedarf'],'1-0-1 = mañana y noche.','¿Cómo le explicas «1-0-1» a un paciente?'),
 X('Bitte ___ Sie sich noch zwei Wochen.',['schonen','schönen','schenken','scheuen'],'sich schonen = evitar esfuerzos.'),
 X('Wenn Sie wieder Fieber bekommen, ___ Sie bitte sofort in die Notaufnahme.',['kommen','gekommen','kämen','zu kommen'],'Imperativo de cortesía: kommen Sie.'),
 X('In einer Woche stellen Sie sich bitte bei Ihrem Hausarzt ___.',['vor','an','ein','auf'],'sich vorstellen bei = acudir a control con.'),
 X('',['Pedirle que repita las indicaciones con sus palabras','Preguntarle «¿entendió?»','Darle el informe sin explicar','Hablar más fuerte'],'Que el paciente lo repita es la comprobación más fiable.','¿Cómo compruebas que el paciente entendió?')
]);
})();
