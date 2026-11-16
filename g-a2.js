/* General A2 */
REG('general',{
decks:[
{id:'a2-alltag',name:'Alltag y ciudad',desc:'Vivienda, compras, transporte y viajes.',lv:'A2'},
{id:'a2-verbos',name:'Verbos separables y modales',desc:'Los verbos que más cambian la estructura de la frase.',lv:'A2'},
{id:'a2-frases',name:'Frases con hueco A2',desc:'Modales, Perfekt, dativo y comparativo.',lv:'A2'}
],
raw:{
'a2-alltag':[
'Wohnung|departamento|die|die Wohnungen|Die Wohnung hat drei Zimmer.|El departamento tiene tres habitaciones.',
'Zimmer|habitación|das|die Zimmer|Mein Zimmer ist klein.|Mi habitación es pequeña.',
'Supermarkt|supermercado|der|die Supermärkte|Ich kaufe im Supermarkt ein.|Compro en el supermercado.',
'Bahnhof|estación de tren|der|die Bahnhöfe|Der Bahnhof ist nicht weit.|La estación no está lejos.',
'Straße|calle|die|die Straßen|Die Straße ist ruhig.|La calle es tranquila.',
'Fahrkarte|boleto / pasaje|die|die Fahrkarten|Ich brauche eine Fahrkarte.|Necesito un pasaje.',
'Termin|cita / compromiso|der|die Termine|Ich habe morgen einen Termin.|Mañana tengo una cita.',
'Wetter|clima / tiempo|das||Das Wetter ist heute schön.|Hoy hace buen tiempo.',
'Urlaub|vacaciones|der|die Urlaube|Im Urlaub fahre ich ans Meer.|En las vacaciones voy al mar.',
'Geschäft|tienda / negocio|das|die Geschäfte|Das Geschäft öffnet um neun.|La tienda abre a las nueve.',
'Rechnung|cuenta / factura|die|die Rechnungen|Die Rechnung, bitte!|¡La cuenta, por favor!',
'Gepäck|equipaje|das||Mein Gepäck ist schwer.|Mi equipaje es pesado.',
'Nachbar|vecino|der|die Nachbarn|Mein Nachbar ist sehr nett.|Mi vecino es muy amable.',
'Haltestelle|paradero / parada|die|die Haltestellen|Die Haltestelle ist hier.|El paradero está aquí.'
],
'a2-verbos':[
'aufstehen|levantarse||ich stehe auf · er steht auf|Ich stehe um sieben Uhr auf.|Me levanto a las siete.',
'anrufen|llamar por teléfono||ich rufe an · er ruft an|Ich rufe dich morgen an.|Te llamo mañana.',
'einkaufen|hacer compras||ich kaufe ein · er kauft ein|Wir kaufen am Samstag ein.|Hacemos las compras el sábado.',
'ankommen|llegar||ich komme an · er kommt an|Der Zug kommt um acht Uhr an.|El tren llega a las ocho.',
'abfahren|salir (un transporte)||er fährt ab|Der Bus fährt um neun Uhr ab.|El bus sale a las nueve.',
'mitkommen|venir con alguien||ich komme mit · er kommt mit|Kommst du mit?|¿Vienes con nosotros?',
'können|poder (capacidad)||ich kann · du kannst · er kann|Ich kann gut schwimmen.|Puedo nadar bien.',
'müssen|tener que||ich muss · du musst · er muss|Ich muss heute lernen.|Hoy tengo que estudiar.',
'dürfen|poder (permiso)||ich darf · du darfst · er darf|Hier darf man nicht rauchen.|Aquí no se permite fumar.',
'wollen|querer (intención)||ich will · du willst · er will|Ich will Arzt werden.|Quiero ser médico.',
'sollen|deber (indicación de otro)||ich soll · du sollst · er soll|Du sollst mehr Wasser trinken.|Debes tomar más agua.',
'gefallen|gustar||es gefällt mir|Der Film gefällt mir.|Me gusta la película.',
'helfen|ayudar (pide dativo)||ich helfe · du hilfst · er hilft|Kannst du mir helfen?|¿Me puedes ayudar?',
'wissen|saber (un dato)||ich weiß · du weißt · er weiß|Ich weiß es nicht.|No lo sé.'
]
},
cloze:{
'a2-frases':[
'Ich ___ morgen früh aufstehen.|muss|Mañana tengo que levantarme temprano.|modal müssen con "ich"',
'Er ___ sehr gut Deutsch sprechen.|kann|Él puede hablar muy bien alemán.|modal können con "er"',
'Wir ___ um acht Uhr an.|kommen|Llegamos a las ocho.|ankommen se separa: kommen … an',
'Ich habe gestern Fußball ___.|gespielt|Ayer jugué fútbol.|Perfekt: haben + participio de spielen',
'Er ist nach Berlin ___.|gefahren|Él viajó a Berlín.|Perfekt con sein: participio de fahren',
'Ich helfe ___.|dir|Te ayudo.|helfen pide dativo; con "du" es dir',
'Das Buch liegt auf ___ Tisch.|dem|El libro está sobre la mesa.|lugar fijo: dativo; Tisch es masculino',
'Mein Bruder ist ___ als ich.|größer|Mi hermano es más alto que yo.|comparativo de groß'
]
},
texts:[
{id:'a2-supermarkt',lv:'A2',title:'Im Supermarkt',sub:'Diálogo · preguntar dónde está algo',lines:[
['Kunde','Entschuldigung, wo finde ich die Milch?','Disculpe, ¿dónde encuentro la leche?'],
['Verkäuferin','Die Milch steht dort hinten, neben dem Käse.','La leche está allá atrás, al lado del queso.'],
['Kunde','Danke. Und wo sind die Äpfel?','Gracias. ¿Y dónde están las manzanas?'],
['Verkäuferin','Die Äpfel liegen vorne, links vom Eingang.','Las manzanas están adelante, a la izquierda de la entrada.'],
['Kunde','Haben Sie auch frisches Brot?','¿Tienen también pan fresco?'],
['Verkäuferin','Ja, das Brot ist ganz frisch. Es kommt jeden Morgen um sechs Uhr.','Sí, el pan es muy fresco. Llega todas las mañanas a las seis.']
]},
{id:'a2-wochenende',lv:'A2',title:'Mein Wochenende',sub:'Texto corto · contar en pasado (Perfekt)',lines:[
['','Am Samstag bin ich früh aufgestanden.','El sábado me levanté temprano.'],
['','Ich habe gefrühstückt und danach eingekauft.','Desayuné y después hice las compras.'],
['','Am Nachmittag habe ich meine Freundin getroffen.','En la tarde me encontré con mi amiga.'],
['','Wir sind ins Kino gegangen und haben einen Film gesehen.','Fuimos al cine y vimos una película.'],
['','Am Sonntag bin ich zu Hause geblieben und habe gelernt.','El domingo me quedé en casa y estudié.']
]}
],
lessons:[
{id:'a2-sep',lv:'A2',title:'Verbos separables y modales',sub:'Dónde va cada parte del verbo',html:
'<h3>Verbos separables</h3><p>Muchos verbos tienen un prefijo que se separa y va <b>al final</b> de la frase: <i>aufstehen, anrufen, einkaufen, ankommen</i>.</p>'+
eg('Ich stehe um sieben Uhr auf.','Me levanto a las siete.')+eg('Der Zug kommt um acht Uhr an.','El tren llega a las ocho.')+
'<p>En el infinitivo o con un modal vuelven a unirse: <i>Ich muss früh aufstehen.</i></p>'+
'<h3>Verbos modales</h3><div class="scroll"><table><tr><th></th><th>können</th><th>müssen</th><th>dürfen</th><th>wollen</th><th>sollen</th></tr>'+
'<tr><td>ich / er</td><td>kann</td><td>muss</td><td>darf</td><td>will</td><td>soll</td></tr>'+
'<tr><td>du</td><td>kannst</td><td>musst</td><td>darfst</td><td>willst</td><td>sollst</td></tr>'+
'<tr><td>wir / sie / Sie</td><td>können</td><td>müssen</td><td>dürfen</td><td>wollen</td><td>sollen</td></tr></table></div>'+
'<p>El modal va en segunda posición y el verbo principal, en <b>infinitivo al final</b>. Es la «estructura de pinza».</p>'+
eg('Ich muss heute lernen.','Hoy tengo que estudiar.')+eg('Kannst du morgen mitkommen?','¿Puedes venir mañana con nosotros?')+
'<div class="note">«können» es capacidad o posibilidad, «müssen» es obligación, «dürfen» es permiso, «wollen» es intención y «sollen» es una indicación de otra persona.</div>'},
{id:'a2-perfekt',lv:'A2',title:'Perfekt: contar en pasado',sub:'haben o sein + participio',html:
'<p>En la conversación se usa el <b>Perfekt</b>: un auxiliar (<i>haben</i> o <i>sein</i>) en segunda posición y el <b>participio (Partizip II) al final</b>.</p>'+
'<div class="scroll"><table><tr><th>Tipo</th><th>Participio</th><th>Ejemplo</th></tr>'+
'<tr><td>Regular</td><td>ge- + raíz + -t</td><td>spielen → gespielt</td></tr>'+
'<tr><td>Irregular</td><td>ge- + raíz (a menudo cambia) + -en</td><td>sehen → gesehen, trinken → getrunken</td></tr>'+
'<tr><td>Separable</td><td>prefijo + ge- + raíz</td><td>einkaufen → eingekauft</td></tr>'+
'<tr><td>Sin ge- (verbos con be-, ver-, ent-…)</td><td>sin ge-</td><td>verstehen → verstanden</td></tr></table></div>'+
'<h3>¿haben o sein?</h3><ul><li><b>sein</b>: verbos de movimiento y de cambio de estado (gehen, fahren, kommen, aufstehen) y <i>sein, bleiben</i>.</li><li><b>haben</b>: casi todos los demás.</li></ul>'+
eg('Ich habe gestern Fußball gespielt.','Ayer jugué fútbol.')+eg('Er ist nach Berlin gefahren.','Él viajó a Berlín.')+eg('Wir sind zu Hause geblieben.','Nos quedamos en casa.')},
{id:'a2-dativ',lv:'A2',title:'Dativo y preposiciones de lugar',sub:'mir, dir, dem, der y la diferencia entre «dónde» y «hacia dónde»',html:
'<div class="scroll"><table><tr><th></th><th>Masculino</th><th>Femenino</th><th>Neutro</th><th>Plural</th></tr>'+
'<tr><td>Nominativo</td><td>der</td><td>die</td><td>das</td><td>die</td></tr>'+
'<tr><td>Acusativo</td><td>den</td><td>die</td><td>das</td><td>die</td></tr>'+
'<tr><td>Dativo</td><td><b>dem</b></td><td><b>der</b></td><td><b>dem</b></td><td><b>den</b> + -n</td></tr></table></div>'+
'<p>Pronombres en dativo: <b>mir, dir, ihm, ihr, uns, euch, ihnen</b>. Verbos que piden dativo: <i>helfen, gefallen, gehören, danken</i>.</p>'+
eg('Ich helfe dir.','Te ayudo.')+eg('Der Film gefällt mir.','Me gusta la película.')+
'<h3>Preposiciones de dos vías</h3><p><i>in, auf, an, über, unter, vor, hinter, neben, zwischen</i>: con <b>dativo</b> responden a <b>¿Wo?</b> (dónde, sin movimiento); con <b>acusativo</b> responden a <b>¿Wohin?</b> (hacia dónde, con movimiento).</p>'+
eg('Das Buch liegt auf dem Tisch.','El libro está sobre la mesa. (Wo? dativo)')+eg('Ich lege das Buch auf den Tisch.','Pongo el libro sobre la mesa. (Wohin? acusativo)')},
{id:'a2-komp',lv:'A2',title:'Comparar: comparativo y superlativo',sub:'größer, am größten',html:
'<p>Comparativo: adjetivo + <b>-er</b>, y se compara con <b>als</b>. Superlativo: <b>am</b> + adjetivo + <b>-sten</b>.</p>'+
'<div class="scroll"><table><tr><th>Base</th><th>Comparativo</th><th>Superlativo</th></tr>'+
'<tr><td>schnell</td><td>schneller</td><td>am schnellsten</td></tr>'+
'<tr><td>groß</td><td>größer</td><td>am größten</td></tr>'+
'<tr><td>gut</td><td>besser</td><td>am besten</td></tr>'+
'<tr><td>viel</td><td>mehr</td><td>am meisten</td></tr></table></div>'+
eg('Mein Bruder ist größer als ich.','Mi hermano es más alto que yo.')+eg('Das ist der beste Kaffee der Stadt.','Ese es el mejor café de la ciudad.')+
'<div class="note">Igualdad: <i>so … wie</i> (<i>Er ist so groß wie ich</i>).</div>'}
],
tests:[
{s:'voc',l:'A2',q:'¿Qué significa «Bahnhof»?',o:['aeropuerto','estación de tren','paradero','calle'],a:1,w:'der Bahnhof = la estación de tren. Haltestelle es paradero.'},
{s:'voc',l:'A2',q:'¿Qué significa «Rechnung»?',o:['receta','cuenta o factura','regalo','pasaje'],a:1,w:'die Rechnung = la cuenta o la factura.'},
{s:'voc',l:'A2',q:'¿Qué significa «Nachbar»?',o:['vecino','amigo','jefe','invitado'],a:0,w:'der Nachbar = el vecino.'},
{s:'gra',l:'A2',q:'Completa la frase',t:'Gestern ___ ich ins Kino gegangen.',o:['bin','habe','werde','würde'],a:0,w:'Los verbos de movimiento (gehen) forman el Perfekt con «sein».'},
{s:'gra',l:'A2',q:'Completa la frase',t:'Ich ___ heute früh aufstehen.',o:['muss','musst','müssen','müsste'],a:0,w:'«müssen» con «ich» es «muss».'},
{s:'gra',l:'A2',q:'Completa la frase',t:'Kannst du ___ helfen?',o:['ich','mich','mir','mein'],a:2,w:'«helfen» pide dativo, y el dativo de «ich» es «mir».'},
{s:'gra',l:'A2',q:'Completa la frase',t:'Das Buch liegt auf ___ Tisch.',o:['den','dem','der','die'],a:1,w:'Aquí se pregunta «¿dónde?» (sin movimiento) y Tisch es masculino: dativo «dem».'},
{s:'gra',l:'A2',q:'Completa la frase',t:'Er hat gestern lange ___.',o:['geschlafen','schlafen','schläft','geschlaft'],a:0,w:'El participio de «schlafen» es «geschlafen» y va al final.'},
{s:'lec',l:'A2',q:'¿A qué hora llega el tren?',t:'Der Zug fährt um 8:15 Uhr ab und kommt um 10:40 Uhr an.',o:['A las 8:15','A las 10:40','A las 10:15','A las 8:40'],a:1,w:'«ankommen» = llegar: 10:40 Uhr.'},
{s:'lec',l:'A2',q:'¿Por qué se levanta temprano?',t:'Ich muss morgen früh aufstehen, denn ich habe um sieben Uhr einen Termin.',o:['Tiene una cita a las siete','Tiene que cocinar','Quiere hacer deporte','Va al supermercado'],a:0,w:'«denn» = porque; «einen Termin» = una cita.'},
{s:'oir',l:'A2',q:'¿Qué escuchaste?',t:'Entschuldigung, wo ist der Bahnhof?',o:['¿Dónde está la estación?','¿Cuándo llega el tren?','¿Cuánto cuesta el pasaje?','¿Quién es usted?'],a:0,w:'wo = dónde; der Bahnhof = la estación.'},
{s:'oir',l:'A2',q:'¿Qué escuchaste?',t:'Ich habe gestern meine Freundin getroffen.',o:['Mañana veré a mi amiga.','Ayer me encontré con mi amiga.','Ayer llamé a mi amiga.','Hoy tengo una amiga.'],a:1,w:'gestern = ayer; habe getroffen = me encontré con.'},
{s:'oir',l:'A2',q:'¿Qué escuchaste?',t:'Der Bus fährt in zehn Minuten ab.',o:['El bus llegó hace diez minutos.','El bus sale en diez minutos.','El bus no sale hoy.','El bus cuesta diez euros.'],a:1,w:'abfahren = salir; in zehn Minuten = en diez minutos.'}
]
});
