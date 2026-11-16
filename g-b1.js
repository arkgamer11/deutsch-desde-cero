/* General B1 */
REG('general',{
decks:[
{id:'b1-meinung',name:'Opinión y conectores',desc:'Argumentar, contrastar y explicar causas y consecuencias.',lv:'B1'},
{id:'b1-vida',name:'Trabajo, estudio y sociedad',desc:'Vocabulario para hablar de trabajo y vida social.',lv:'B1'},
{id:'b1-frases',name:'Frases con hueco B1',desc:'Subordinadas, relativas, Konjunktiv II y Passiv.',lv:'B1'}
],
raw:{
'b1-meinung':[
'weil|porque (el verbo va al final)|||Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.|Estudio alemán porque quiero trabajar en Alemania.',
'obwohl|aunque / a pesar de que|||Obwohl es regnet, gehe ich spazieren.|Aunque llueve, salgo a caminar.',
'deshalb|por eso|||Ich bin müde, deshalb gehe ich früh schlafen.|Estoy cansado, por eso me acuesto temprano.',
'trotzdem|aun así|||Es ist teuer, trotzdem kaufe ich es.|Es caro, aun así lo compro.',
'außerdem|además|||Außerdem habe ich keine Zeit.|Además no tengo tiempo.',
'einerseits … andererseits|por un lado … por otro|||Einerseits ist es teuer, andererseits ist es sehr gut.|Por un lado es caro, por otro es muy bueno.',
'meiner Meinung nach|en mi opinión|||Meiner Meinung nach ist das eine gute Idee.|En mi opinión es una buena idea.',
'zum Beispiel|por ejemplo|||Ich mag Sport, zum Beispiel Schwimmen.|Me gusta el deporte, por ejemplo la natación.',
'allerdings|sin embargo / eso sí|||Das Angebot ist gut, allerdings etwas teuer.|La oferta es buena, aunque algo cara.',
'damit|para que|||Ich erkläre es dir, damit du es verstehst.|Te lo explico para que lo entiendas.',
'falls|en caso de que|||Ruf mich an, falls du Hilfe brauchst.|Llámame si necesitas ayuda.',
'wenn|cuando / si|||Wenn ich Zeit habe, lese ich viel.|Cuando tengo tiempo, leo mucho.'
],
'b1-vida':[
'Bewerbung|postulación|die|die Bewerbungen|Ich schreibe eine Bewerbung.|Escribo una postulación.',
'Lebenslauf|currículum|der|die Lebensläufe|Mein Lebenslauf ist fertig.|Mi currículum está listo.',
'Erfahrung|experiencia|die|die Erfahrungen|Er hat viel Erfahrung.|Él tiene mucha experiencia.',
'Ausbildung|formación profesional|die|die Ausbildungen|Sie macht eine Ausbildung.|Ella hace una formación profesional.',
'Gehalt|sueldo|das|die Gehälter|Das Gehalt ist gut.|El sueldo es bueno.',
'Vertrag|contrato|der|die Verträge|Ich unterschreibe den Vertrag.|Firmo el contrato.',
'Verantwortung|responsabilidad|die||Er trägt viel Verantwortung.|Él tiene mucha responsabilidad.',
'Umwelt|medio ambiente|die||Die Umwelt ist uns wichtig.|El medio ambiente es importante para nosotros.',
'Gesellschaft|sociedad|die|die Gesellschaften|Die Gesellschaft verändert sich.|La sociedad cambia.',
'Entscheidung|decisión|die|die Entscheidungen|Das ist eine schwierige Entscheidung.|Es una decisión difícil.',
'Möglichkeit|posibilidad|die|die Möglichkeiten|Es gibt viele Möglichkeiten.|Hay muchas posibilidades.',
'Vorteil|ventaja|der|die Vorteile|Der Vorteil ist der niedrige Preis.|La ventaja es el precio bajo.'
]
},
cloze:{
'b1-frases':[
'Ich bleibe zu Hause, ___ ich krank bin.|weil|Me quedo en casa porque estoy enfermo/a.|conector que manda el verbo al final',
'Ich weiß, ___ er heute kommt.|dass|Sé que él viene hoy.|dass introduce una subordinada',
'Wenn ich Zeit ___, besuche ich dich.|habe|Cuando tengo tiempo, te visito.|en la subordinada el verbo va al final',
'Das ist der Mann, ___ ich gestern getroffen habe.|den|Ese es el hombre al que encontré ayer.|relativo en acusativo masculino',
'Wenn ich mehr Zeit hätte, ___ ich mehr reisen.|würde|Si tuviera más tiempo, viajaría más.|Konjunktiv II con würde',
'Das Haus ___ 1990 gebaut.|wurde|La casa fue construida en 1990.|Passiv en pretérito: wurde + participio'
]
},
texts:[
{id:'b1-bewerbung',lv:'B1',title:'Ein Vorstellungsgespräch',sub:'Diálogo · entrevista de trabajo',lines:[
['Chefin','Guten Tag, Herr Silva. Erzählen Sie uns bitte etwas über sich.','Buen día, señor Silva. Cuéntenos algo sobre usted, por favor.'],
['Bewerber','Ich habe in Chile Informatik studiert und arbeite seit zwei Jahren als Entwickler.','Estudié informática en Chile y trabajo desde hace dos años como desarrollador.'],
['Chefin','Warum möchten Sie in Deutschland arbeiten?','¿Por qué quiere trabajar en Alemania?'],
['Bewerber','Weil ich mein Deutsch verbessern und neue Erfahrungen sammeln möchte.','Porque quiero mejorar mi alemán y reunir nuevas experiencias.'],
['Chefin','Was sind Ihre größten Stärken?','¿Cuáles son sus mayores fortalezas?'],
['Bewerber','Ich arbeite sehr genau, und ich lerne schnell, wenn ich neue Aufgaben bekomme.','Trabajo con mucha precisión y aprendo rápido cuando recibo nuevas tareas.']
]},
{id:'b1-homeoffice',lv:'B1',title:'Homeoffice: Vor- und Nachteile',sub:'Texto · ventajas y desventajas',lines:[
['','Seit der Pandemie arbeiten viele Menschen von zu Hause aus.','Desde la pandemia, muchas personas trabajan desde casa.'],
['','Der größte Vorteil ist, dass man keine Zeit im Verkehr verliert.','La mayor ventaja es que no se pierde tiempo en el tráfico.'],
['','Außerdem können viele Leute ihren Tag freier planen.','Además, muchas personas pueden planificar su día con más libertad.'],
['','Andererseits fehlt oft der Kontakt zu den Kollegen.','Por otro lado, a menudo falta el contacto con los colegas.'],
['','Deshalb arbeiten manche Firmen heute mit einem Mix aus Büro und Homeoffice.','Por eso algunas empresas trabajan hoy con una mezcla de oficina y trabajo remoto.']
]}
],
lessons:[
{id:'b1-neben',lv:'B1',title:'Oraciones subordinadas',sub:'weil, dass, wenn, obwohl: el verbo se va al final',html:
'<p>En una oración principal el verbo va en segunda posición. En una <b>subordinada</b> (introducida por <i>weil, dass, wenn, obwohl, damit, falls, ob</i>) el verbo conjugado va <b>al final</b>.</p>'+
eg('Ich bleibe zu Hause, weil ich krank bin.','Me quedo en casa porque estoy enfermo.')+eg('Ich weiß, dass er heute kommt.','Sé que él viene hoy.')+eg('Wenn ich Zeit habe, besuche ich dich.','Cuando tengo tiempo, te visito.')+
'<div class="scroll"><table><tr><th>Conector</th><th>Significado</th></tr><tr><td>weil</td><td>porque</td></tr><tr><td>dass</td><td>que</td></tr><tr><td>wenn</td><td>cuando, si</td></tr><tr><td>obwohl</td><td>aunque</td></tr><tr><td>damit</td><td>para que</td></tr><tr><td>falls</td><td>en caso de que</td></tr></table></div>'+
'<div class="note">Si la subordinada va primero, la principal empieza con el verbo: <i>Wenn ich Zeit habe, <b>besuche</b> ich dich.</i></div>'+
'<p>Conectores que <b>no</b> mandan el verbo al final (<i>deshalb, trotzdem, außerdem</i>) mantienen el orden normal: <i>Ich bin müde, deshalb gehe ich schlafen.</i></p>'},
{id:'b1-praet',lv:'B1',title:'Präteritum: el pasado escrito',sub:'war, hatte y los verbos regulares',html:
'<p>El Präteritum se usa sobre todo en textos escritos, noticias y relatos. En la conversación se prefiere el Perfekt, salvo con <b>sein, haben</b> y los modales.</p>'+
'<div class="scroll"><table><tr><th></th><th>sein</th><th>haben</th><th>können</th><th>wohnen (regular)</th></tr>'+
'<tr><td>ich / er</td><td>war</td><td>hatte</td><td>konnte</td><td>wohnte</td></tr>'+
'<tr><td>du</td><td>warst</td><td>hattest</td><td>konntest</td><td>wohntest</td></tr>'+
'<tr><td>wir / sie / Sie</td><td>waren</td><td>hatten</td><td>konnten</td><td>wohnten</td></tr></table></div>'+
'<p>Regulares: raíz + <b>-te</b>. Irregulares: la vocal cambia (<i>gehen → ging, sehen → sah, kommen → kam</i>); en «ich» y «er» no llevan terminación.</p>'+
eg('Gestern war ich müde.','Ayer estaba cansado.')+eg('Er hatte keine Zeit.','Él no tenía tiempo.')+eg('Es regnete den ganzen Tag.','Llovió todo el día.')},
{id:'b1-rel',lv:'B1',title:'Oraciones de relativo',sub:'der Mann, den ich gestern getroffen habe',html:
'<p>El pronombre relativo concuerda en <b>género y número</b> con la palabra a la que se refiere, y su <b>caso</b> depende de su función dentro de la subordinada. El verbo va al final.</p>'+
'<div class="scroll"><table><tr><th></th><th>Masculino</th><th>Femenino</th><th>Neutro</th><th>Plural</th></tr><tr><td>Nominativo</td><td>der</td><td>die</td><td>das</td><td>die</td></tr><tr><td>Acusativo</td><td>den</td><td>die</td><td>das</td><td>die</td></tr><tr><td>Dativo</td><td>dem</td><td>der</td><td>dem</td><td>denen</td></tr></table></div>'+
eg('Das ist die Frau, die im Krankenhaus arbeitet.','Esa es la mujer que trabaja en el hospital.')+eg('Das ist der Mann, den ich gestern getroffen habe.','Ese es el hombre al que encontré ayer.')+eg('Das ist das Kind, dem ich geholfen habe.','Ese es el niño al que ayudé.')+
'<div class="note">Siempre hay coma antes del pronombre relativo.</div>'},
{id:'b1-konj2',lv:'B1',title:'Konjunktiv II y Passiv',sub:'Deseos, cortesía y «se hizo / fue hecho»',html:
'<h3>Konjunktiv II: cosas irreales y cortesía</h3><p>La forma más sencilla es <b>würde + infinitivo</b>. Con <i>sein, haben</i> y los modales se usa su forma propia.</p>'+
'<div class="scroll"><table><tr><th>Verbo</th><th>Konjunktiv II</th></tr><tr><td>sein</td><td>wäre</td></tr><tr><td>haben</td><td>hätte</td></tr><tr><td>können</td><td>könnte</td></tr><tr><td>werden</td><td>würde</td></tr></table></div>'+
eg('Wenn ich mehr Zeit hätte, würde ich mehr reisen.','Si tuviera más tiempo, viajaría más.')+eg('Könnten Sie mir bitte helfen?','¿Podría ayudarme, por favor?')+eg('Ich hätte gern einen Kaffee.','Quisiera un café.')+
'<h3>Passiv: lo importante es la acción</h3><p>Presente: <b>werden + participio</b>. Pasado: <b>wurde + participio</b>. El agente se expresa con <i>von + dativo</i>.</p>'+
eg('Das Haus wird gebaut.','La casa se está construyendo.')+eg('Das Haus wurde 1990 gebaut.','La casa fue construida en 1990.')+eg('Der Brief wurde von ihr geschrieben.','La carta fue escrita por ella.')}
],
tests:[
{s:'voc',l:'B1',q:'¿Qué significa «obwohl»?',o:['porque','aunque','para que','cuando'],a:1,w:'obwohl = aunque (concesión). weil = porque, damit = para que.'},
{s:'voc',l:'B1',q:'¿Qué significa «Bewerbung»?',o:['contrato','sueldo','postulación','entrevista'],a:2,w:'die Bewerbung = la postulación a un trabajo.'},
{s:'voc',l:'B1',q:'¿Qué significa «deshalb»?',o:['además','por eso','sin embargo','porque'],a:1,w:'deshalb = por eso (indica consecuencia).'},
{s:'gra',l:'B1',q:'Completa la frase',t:'Ich bleibe zu Hause, weil ich krank ___.',o:['bin','bist','ist','sein'],a:0,w:'En una subordinada con «weil» el verbo va al final, conjugado con «ich»: bin.'},
{s:'gra',l:'B1',q:'Completa la frase',t:'Das ist die Frau, ___ im Krankenhaus arbeitet.',o:['die','den','dem','das'],a:0,w:'Se refiere a «Frau» (femenino) y es sujeto de la subordinada: nominativo «die».'},
{s:'gra',l:'B1',q:'Completa la frase',t:'Wenn ich Zeit hätte, ___ ich mehr lesen.',o:['würde','wurde','werde','wird'],a:0,w:'Para lo irreal se usa Konjunktiv II: würde + infinitivo.'},
{s:'gra',l:'B1',q:'Completa la frase',t:'Gestern ___ es den ganzen Tag.',o:['regnete','regnet','geregnet','regnen'],a:0,w:'Präteritum de «regnen»: regnete.'},
{s:'gra',l:'B1',q:'Completa la frase',t:'Das Haus ___ vor zwanzig Jahren gebaut.',o:['wurde','wird','hat','ist'],a:0,w:'Passiv en pasado: wurde + participio.'},
{s:'lec',l:'B1',q:'¿Por qué acepta Paula el trabajo?',t:'Obwohl das Gehalt niedrig ist, nimmt Paula die Stelle an, weil sie dort viel lernen kann.',o:['Porque puede aprender mucho','Porque ganará mucho','Porque está cerca de su casa','Porque no tiene otra oferta'],a:0,w:'«weil sie dort viel lernen kann» da el motivo. El sueldo bajo es la concesión (obwohl).'},
{s:'lec',l:'B1',q:'¿Cuál es la desventaja que se menciona?',t:'Viele Studierende arbeiten neben dem Studium. Einerseits verdienen sie Geld, andererseits bleibt weniger Zeit zum Lernen.',o:['Queda menos tiempo para estudiar','Ganan muy poco','No encuentran trabajo','Estudian más rápido'],a:0,w:'«andererseits» introduce el lado negativo: weniger Zeit zum Lernen.'},
{s:'oir',l:'B1',q:'¿Qué escuchaste?',t:'Ich hätte gern einen Termin für nächste Woche.',o:['Quisiera una cita para la próxima semana.','Tengo una cita hoy.','No tengo tiempo la próxima semana.','¿Tiene una cita libre hoy?'],a:0,w:'ich hätte gern = quisiera; nächste Woche = la próxima semana.'},
{s:'oir',l:'B1',q:'¿Qué escuchaste?',t:'Wenn du Zeit hast, können wir morgen ins Kino gehen.',o:['Si tienes tiempo, mañana podemos ir al cine.','Ayer fuimos al cine.','Mañana no tengo tiempo.','Nunca vamos al cine.'],a:0,w:'wenn = si; können wir … gehen = podemos ir.'},
{s:'oir',l:'B1',q:'¿Qué escuchaste?',t:'Das Meeting wurde auf Freitag verschoben.',o:['La reunión se pospuso para el viernes.','La reunión es el viernes.','La reunión se canceló.','La reunión empezó el jueves.'],a:0,w:'wurde verschoben = fue pospuesta (Passiv); auf Freitag = para el viernes.'}
]
});
