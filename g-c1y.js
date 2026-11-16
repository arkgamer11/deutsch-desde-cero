/* General C1: preparación de examen (gramática, Redemittel, textos, preguntas de test, simulación y simulacro). No es material oficial. */
(function(){
var T=function(rows){return '<div class="scroll"><table>'+rows.map(function(r,i){return '<tr>'+r.map(function(c){return (i?'<td>':'<th>')+c+(i?'</td>':'</th>');}).join('')+'</tr>';}).join('')+'</table></div>';};
var X=function(t,o,w,q){return {t:t,o:o,a:0,w:w,q:q};};
var S=function(pat,es,ask,c,w1,w2){return {pat:pat,es:es,ask:ask,opts:[{de:c},{de:w1[0],fb:w1[1]},{de:w2[0],fb:w2[1]}]};};
var M=function(t,q,c,ws,w,audio){return {t:t,q:q,o:[c].concat(ws),a:0,w:w,audio:!!audio};};

REG('general',{
decks:[
{id:'c1-redemittel',name:'Frases con hueco C1: Redemittel',desc:'Fórmulas para exponer, debatir y escribir en el examen.',lv:'C1'},
{id:'c1-praep',name:'Frases con hueco C1: preposiciones',desc:'Preposiciones con genitivo y verbos con preposición fija.',lv:'C1'},
{id:'c1-frases3',name:'Frases con hueco C1: gramática de examen',desc:'Conectores, Konjunktiv, pasiva y estilo nominal.',lv:'C1'}
],
cloze:{
'c1-redemittel':[
'In meinem Vortrag ___ es um die Vier-Tage-Woche.|geht|Mi presentación trata de la semana de cuatro días.|es geht um = se trata de',
'Zunächst möchte ich auf die Vorteile ___.|eingehen|En primer lugar quisiera abordar las ventajas.|auf etwas eingehen = abordar',
'Dafür ___, dass die Produktivität steigt.|spricht|A favor está que la productividad aumenta.|dafür spricht, dass … = a favor está que',
'Dagegen lässt sich ___, dass nicht alle Branchen profitieren.|einwenden|En contra se puede objetar que no todos los sectores se benefician.|einwenden = objetar',
'Meiner ___ nach überwiegen die Vorteile.|Auffassung|A mi juicio predominan las ventajas.|meiner Auffassung nach = a mi juicio',
'Ich bin der festen ___, dass sich das Modell durchsetzen wird.|Überzeugung|Estoy firmemente convencido de que el modelo se impondrá.|der Überzeugung sein = estar convencido',
'Das lässt sich an einem Beispiel ___.|verdeutlichen|Esto se puede ilustrar con un ejemplo.|verdeutlichen = dejar claro',
'Zusammenfassend ___ sich sagen, dass beide Seiten gute Argumente haben.|lässt|En resumen se puede decir que ambas partes tienen buenos argumentos.|lässt sich sagen = se puede decir',
'Ich kann Ihren Standpunkt ___, sehe das aber anders.|nachvollziehen|Puedo entender su postura, pero lo veo distinto.|nachvollziehen = comprender (un razonamiento)',
'Darf ich kurz ___? Dazu möchte ich etwas ergänzen.|einhaken|¿Puedo intervenir un momento? Quisiera añadir algo.|einhaken = intervenir en una conversación',
'Um auf Ihre Frage ___: Ja, das wurde bereits getestet.|zurückzukommen|Volviendo a su pregunta: sí, eso ya se probó.|um auf … zurückzukommen = volviendo a',
'Abschließend möchte ich ___, dass wir handeln müssen.|betonen|Para terminar quisiera subrayar que debemos actuar.|betonen = subrayar',
'Hiermit möchte ich mich über die Verspätung der Lieferung ___.|beschweren|Por la presente quisiera reclamar por el retraso de la entrega.|sich beschweren über = reclamar por',
'Ich wäre Ihnen ___, wenn Sie mir bald antworten könnten.|dankbar|Le agradecería que me respondiera pronto.|ich wäre Ihnen dankbar, wenn … = le agradecería que',
'Für Rückfragen stehe ich Ihnen gern zur ___.|Verfügung|Quedo a su disposición para consultas.|zur Verfügung stehen = estar a disposición',
'Es ist nicht von der ___ zu weisen, dass die Kosten steigen.|Hand|No se puede negar que los costos aumentan.|nicht von der Hand zu weisen = innegable',
'Im ___ zu früher arbeiten heute mehr Menschen von zu Hause.|Vergleich|En comparación con antes, hoy más personas trabajan desde casa.|im Vergleich zu = en comparación con',
'In diesem Punkt stimme ich Ihnen voll und ___ zu.|ganz|En este punto estoy totalmente de acuerdo con usted.|voll und ganz = totalmente',
'Was die Kosten ___, bin ich skeptisch.|betrifft|En lo que respecta a los costos, soy escéptico.|was … betrifft = en lo que respecta a',
'Könnten wir uns darauf ___, dass beide Aspekte wichtig sind?|einigen|¿Podríamos acordar que ambos aspectos son importantes?|sich einigen auf = ponerse de acuerdo en'
],
'c1-praep':[
'___ des schlechten Wetters fand das Konzert statt.|Trotz|A pesar del mal tiempo, el concierto se realizó.|trotz + genitivo = a pesar de',
'___ der steigenden Kosten wurde das Projekt gestoppt.|Angesichts|En vista del aumento de los costos, el proyecto se detuvo.|angesichts + genitivo = en vista de',
'___ einer Grafik erklärt sie die Entwicklung.|Anhand|Con ayuda de un gráfico explica la evolución.|anhand + genitivo = por medio de',
'___ des Streiks fielen viele Züge aus.|Infolge|Como consecuencia de la huelga se cancelaron muchos trenes.|infolge + genitivo = como consecuencia de',
'___ der Finanzierung gibt es noch offene Fragen.|Hinsichtlich|Con respecto al financiamiento aún hay preguntas abiertas.|hinsichtlich + genitivo = con respecto a',
'Die Regelung wurde ___ der Arbeitnehmer geändert.|zugunsten|La norma se modificó a favor de los trabajadores.|zugunsten + genitivo = a favor de',
'___ des Jubiläums gibt es ein großes Fest.|Anlässlich|Con motivo del aniversario hay una gran fiesta.|anlässlich + genitivo = con motivo de',
'Der Antrag muss ___ einer Woche gestellt werden.|innerhalb|La solicitud debe presentarse dentro de una semana.|innerhalb + genitivo = dentro de',
'___ einer Studie schlafen die Deutschen zu wenig.|Laut|Según un estudio, los alemanes duermen muy poco.|laut = según (fuente)',
'___ ihrer Hilfe habe ich die Prüfung bestanden.|Dank|Gracias a su ayuda aprobé el examen.|dank = gracias a',
'___ Beweisen wurde das Verfahren eingestellt.|Mangels|Por falta de pruebas se archivó el proceso.|mangels + genitivo = por falta de',
'___ aller Warnungen fuhr er weiter.|Ungeachtet|Haciendo caso omiso de todas las advertencias, siguió manejando.|ungeachtet + genitivo = sin tener en cuenta',
'Der Erfolg hängt ___ der Vorbereitung ab.|von|El éxito depende de la preparación.|abhängen von + dativo',
'Der Autor setzt sich kritisch ___ dem Thema auseinander.|mit|El autor aborda el tema de forma crítica.|sich auseinandersetzen mit',
'Der Text bezieht sich ___ eine aktuelle Umfrage.|auf|El texto se refiere a una encuesta actual.|sich beziehen auf + acusativo',
'Die Firma verfügt ___ große Erfahrung.|über|La empresa dispone de mucha experiencia.|verfügen über + acusativo',
'Viele Menschen neigen ___, Probleme zu verdrängen.|dazu|Muchas personas tienden a reprimir los problemas.|neigen zu → dazu + infinitivo con zu',
'Ich möchte mich ___ das Wesentliche beschränken.|auf|Quisiera limitarme a lo esencial.|sich beschränken auf + acusativo',
'Er verzichtet bewusst ___ ein eigenes Auto.|auf|Renuncia conscientemente a tener auto propio.|verzichten auf + acusativo',
'Bewegung trägt ___ Gesundheit bei.|zur|El ejercicio contribuye a la salud.|beitragen zu + dativo',
'Die Preise richten sich ___ der Nachfrage.|nach|Los precios se rigen por la demanda.|sich richten nach + dativo',
'Die Anwohner leiden ___ dem Lärm.|unter|Los vecinos sufren por el ruido.|leiden unter + dativo'
],
'c1-frases3':[
'Je mehr man liest, ___ größer wird der Wortschatz.|desto|Cuanto más se lee, más crece el vocabulario.|je … desto = cuanto más … más',
'Er hat ___ Zeit noch Geld für eine Reise.|weder|No tiene ni tiempo ni dinero para un viaje.|weder … noch = ni … ni',
'Die Reform ist ___ teuer, aber notwendig.|zwar|La reforma es cara, sí, pero necesaria.|zwar … aber = si bien … pero',
'___ er wenig Erfahrung hat, bekam er die Stelle.|Obgleich|Aunque tiene poca experiencia, obtuvo el puesto.|obgleich = obwohl (formal)',
'Die Nachfrage sank; ___ mussten die Preise gesenkt werden.|folglich|La demanda bajó; por consiguiente hubo que bajar los precios.|folglich = por consiguiente',
'Wir fahren morgen, es sei ___, es schneit.|denn|Viajamos mañana, a no ser que nieve.|es sei denn = a no ser que',
'Man kann Energie sparen, ___ man das Licht ausschaltet.|indem|Se puede ahorrar energía apagando la luz.|indem = mediante la acción de',
'Er tut so, als ___ er alles wüsste.|ob|Hace como si lo supiera todo.|als ob + Konjunktiv II',
'Wenn ich das gewusst ___, wäre ich früher gekommen.|hätte|Si lo hubiera sabido, habría venido antes.|Konjunktiv II del pasado: hätte + participio',
'Beinahe ___ ich den Zug verpasst.|hätte|Casi pierdo el tren.|beinahe + Konjunktiv II del pasado',
'Der Fehler ___ sich leicht beheben.|lässt|El error se puede corregir fácilmente.|sich lassen + infinitivo = alternativa a la pasiva con können',
'Das Formular ist bis Freitag ___.|einzureichen|El formulario debe entregarse hasta el viernes.|sein + zu + infinitivo = pasiva con müssen',
'Die Aufgabe ist kaum ___.|lösbar|La tarea casi no se puede resolver.|sufijo -bar = que se puede',
'Er ___ sehr reich sein; das erzählt man sich zumindest.|soll|Dicen que es muy rico; al menos eso se cuenta.|sollen subjetivo = se dice que',
'Sie ___ den Minister persönlich kennen, aber niemand glaubt ihr.|will|Afirma conocer al ministro en persona, pero nadie le cree.|wollen subjetivo = alguien afirma de sí mismo',
'Das ___ stimmen, ich bin mir aber nicht sicher.|dürfte|Eso probablemente es cierto, pero no estoy seguro.|dürfte = probabilidad alta',
'___ der Fertigstellung des Berichts gehe ich in den Urlaub.|Nach|Tras terminar el informe me voy de vacaciones.|nachdem … → nach + sustantivo',
'___ Regen findet das Fest im Saal statt.|Bei|En caso de lluvia, la fiesta se hace en el salón.|wenn es regnet → bei Regen',
'Der Sprecher sagte, die Lage ___ unter Kontrolle.|sei|El portavoz dijo que la situación estaba bajo control.|Konjunktiv I de sein: sei',
'Die seit Jahren ___ Reform wurde endlich beschlossen.|geplante|La reforma planeada desde hace años por fin se aprobó.|participio como atributo con terminación de adjetivo'
]
},
lessons:[
{id:'c1-examen',lv:'C1',title:'Cómo es el Goethe-Zertifikat C1',sub:'Módulos, tiempos y estrategia',html:
'<p>El Goethe-Zertifikat C1 tiene <b>cuatro módulos</b> que se pueden rendir juntos o por separado. Cada módulo vale 100 puntos y se aprueba con <b>60</b>. Confirma siempre el formato vigente en goethe.de antes de inscribirte: esta lección es un resumen de estudio, no material oficial.</p>'+
T([['Módulo','Duración','Qué haces'],
['Lesen','65 min','Cuatro partes: texto con huecos (elegir palabra), artículos de prensa, comentarios y un texto normativo o de reglas.'],
['Hören','aprox. 40 min','Cuatro partes: podcast, entrevista, discusión entre varias personas y una charla.'],
['Schreiben','75 min','Parte 1: aporte de opinión en un foro (aprox. 230 palabras). Parte 2: correo formal o semiformal (aprox. 120 palabras).'],
['Sprechen','aprox. 20 min, en parejas','Parte 1: breve exposición sobre un tema y preguntas. Parte 2: discusión con tu compañero sobre un tema polémico.']])+
'<h3>Qué distingue a C1 de B2</h3><ul><li><b>Precisión:</b> conectores variados, Nomen-Verb-Verbindungen y estilo nominal.</li><li><b>Registro:</b> distinguir formal, neutro y coloquial.</li><li><b>Matices:</b> entender opiniones implícitas, ironía y reformulaciones.</li><li><b>Estructura:</b> textos y exposiciones con introducción, desarrollo ordenado y cierre.</li></ul>'+
'<h3>Plan de trabajo en esta app</h3><ol><li>Aprende los mazos C1 de Nomen-Verb-Verbindungen, verbos académicos y sociedad.</li><li>Haz las frases con hueco de Redemittel hasta que salgan solas.</li><li>Lee las lecciones C1 de gramática y resuelve sus ejercicios.</li><li>Haz los simulacros C1 en Practicar → Simulacros de examen y escribe los textos a mano con cronómetro.</li></ol>'+
'<p class="small muted">Otros exámenes C1 aceptados según el caso: telc Deutsch C1 (y C1 Hochschule) y TestDaF. Su estructura es distinta; revisa cuál te piden.</p>'},
{id:'c1-nvv',lv:'C1',title:'Nomen-Verb-Verbindungen',sub:'Locuciones que suben tu registro',html:
'<p>En textos formales el alemán reemplaza un verbo simple por <b>sustantivo + verbo de apoyo</b>. Conviene memorizarlas con su preposición.</p>'+
T([['Locución','Equivale a','Español'],
['in Frage stellen','bezweifeln','cuestionar'],
['zur Sprache bringen','ansprechen','plantear'],
['in Anspruch nehmen','nutzen / beanspruchen','hacer uso de'],
['Stellung nehmen zu','sich äußern zu','pronunciarse sobre'],
['in Erwägung ziehen','erwägen','considerar'],
['außer Acht lassen','nicht beachten','pasar por alto'],
['Maßnahmen ergreifen','handeln','tomar medidas'],
['auf Kritik stoßen','kritisiert werden','ser criticado'],
['zur Folge haben','verursachen','tener como consecuencia'],
['einen Beitrag leisten zu','beitragen zu','contribuir a']])+
'<h3>Activa y pasiva</h3><p>Muchas locuciones tienen pareja con sentido pasivo:</p>'+
T([['Activo','Pasivo'],['zur Diskussion stellen','zur Diskussion stehen'],['in Kraft setzen','in Kraft treten'],['unter Druck setzen','unter Druck stehen'],['zum Ausdruck bringen','zum Ausdruck kommen'],['in Gang setzen','in Gang kommen']])+
eg('Die neue Regelung tritt im Januar in Kraft und stößt bereits auf Kritik.','La nueva norma entra en vigor en enero y ya es objeto de críticas.')+
'<p><b>Consejo de examen:</b> en Lesen Teil 1 (texto con huecos) suelen preguntar justo el verbo o la preposición de estas locuciones.</p>'},
{id:'c1-konnektoren',lv:'C1',title:'Conectores C1',sub:'Dobles, concesivos, consecutivos y modales',html:
'<p>Variar los conectores es uno de los criterios de corrección en Schreiben y Sprechen.</p>'+
'<h3>Conectores dobles</h3>'+T([['Conector','Ejemplo'],
['sowohl … als auch','Sowohl die Kosten als auch der Zeitplan sind realistisch.'],
['weder … noch','Er hat weder angerufen noch geschrieben.'],
['entweder … oder','Entweder wir handeln jetzt, oder es wird zu spät sein.'],
['zwar … aber','Das ist zwar teuer, aber sinnvoll.'],
['nicht nur … sondern auch','Sie spricht nicht nur Deutsch, sondern auch Polnisch.'],
['je … desto/umso','Je früher wir anfangen, desto besser.']])+
'<h3>Por función</h3>'+T([['Función','Subordinante (verbo al final)','Adverbio (verbo en posición 2)'],
['Concesión','obwohl, obgleich, wenngleich','trotzdem, dennoch, gleichwohl, nichtsdestotrotz'],
['Consecuencia','sodass','folglich, infolgedessen, demzufolge, somit'],
['Contraste','während, wohingegen','hingegen, dagegen, jedoch'],
['Condición','sofern, falls, es sei denn','andernfalls, sonst'],
['Modo','indem, dadurch dass, ohne dass, anstatt dass','dadurch, auf diese Weise'],
['Finalidad','damit, um … zu','dafür, dazu']])+
eg('Die Zahlen sind gestiegen; gleichwohl bleibt die Lage angespannt.','Las cifras han subido; aun así, la situación sigue tensa.')+
eg('Sofern nichts dazwischenkommt, unterschreiben wir morgen.','Siempre que no surja nada, firmamos mañana.')+
'<p><b>Ojo con el orden:</b> tras un adverbio conector el verbo va inmediatamente después («Folglich <u>mussten</u> wir …»). Tras un subordinante va al final.</p>'},
{id:'c1-modal-subj',lv:'C1',title:'Verbos modales con sentido subjetivo',sub:'Suposiciones y afirmaciones ajenas',html:
'<p>Los modales también expresan <b>cuán seguro está el hablante</b> o <b>de quién viene la información</b>.</p>'+
T([['Modal','Significado','Ejemplo'],
['muss','casi seguro','Er muss krank sein. (Seguro que está enfermo.)'],
['dürfte','probable','Das dürfte stimmen. (Probablemente es cierto.)'],
['könnte / kann','posible','Sie könnte recht haben. (Podría tener razón.)'],
['kann nicht','casi imposible','Das kann nicht wahr sein.'],
['soll','lo dicen otros','Er soll sehr reich sein. (Dicen que es muy rico.)'],
['will','lo afirma el propio sujeto (y lo dudo)','Sie will nichts gesehen haben. (Afirma no haber visto nada.)']])+
'<h3>En pasado</h3><p>Modal en presente + participio + <b>haben/sein</b>:</p>'+
eg('Er muss den Termin vergessen haben.','Debe de haber olvidado la cita.')+
eg('Der Täter soll ins Ausland geflohen sein.','Se dice que el autor huyó al extranjero.')+
'<p>Compáralo con el sentido objetivo: «Er <b>musste</b> den Termin absagen» = tuvo que cancelar (obligación real).</p>'},
{id:'c1-konj2',lv:'C1',title:'Konjunktiv II avanzado',sub:'Irrealidad en pasado, als ob y deseos',html:
'<h3>Condición irreal en pasado</h3>'+eg('Wenn ich mehr gelernt hätte, hätte ich die Prüfung bestanden.','Si hubiera estudiado más, habría aprobado el examen.')+
'<p>Sin «wenn», el verbo va primero: «<b>Hätte</b> ich mehr gelernt, hätte ich bestanden.»</p>'+
'<h3>Con verbo modal: doble infinitivo</h3>'+eg('Du hättest früher anrufen sollen.','Deberías haber llamado antes.')+
'<p>En subordinada, «hätte» va <b>antes</b> de los dos infinitivos: «…, dass er früher <b>hätte kommen können</b>.»</p>'+
'<h3>als ob / als wenn</h3>'+eg('Er tut so, als ob er nichts gehört hätte.','Hace como si no hubiera oído nada.')+
'<p>También sin «ob», con el verbo en segundo lugar: «…, als <b>hätte</b> er nichts gehört.»</p>'+
'<h3>Deseos irreales y «casi»</h3>'+eg('Wenn ich doch nur mehr Zeit hätte!','¡Ojalá tuviera más tiempo!')+eg('Fast wäre ich zu spät gekommen.','Casi llego tarde.')+
'<h3>Cortesía y cautela</h3>'+eg('Ich würde vorschlagen, dass wir die Entscheidung vertagen.','Propondría que aplacemos la decisión.')},
{id:'c1-verbal-nominal',lv:'C1',title:'De verbal a nominal y viceversa',sub:'La transformación que más preguntan',html:
'<p>Cada conector subordinante tiene una <b>preposición equivalente</b>. Saber pasar de una forma a otra sirve en Lesen (reconocer paráfrasis) y en Schreiben (variar el estilo).</p>'+
T([['Verbal (conector)','Nominal (preposición)','Ejemplo nominal'],
['weil, da','wegen, aufgrund + gen.','Aufgrund des Regens …'],
['obwohl','trotz + gen.','Trotz des Regens …'],
['wenn, falls','bei + dat. / im Falle + gen.','Bei Regen …'],
['nachdem','nach + dat.','Nach dem Essen …'],
['bevor','vor + dat.','Vor der Abreise …'],
['während','während + gen.','Während der Sitzung …'],
['seitdem','seit + dat.','Seit seiner Ankunft …'],
['um … zu, damit','zu + dat. / zwecks + gen.','Zur Verbesserung der Lage …'],
['indem','durch + acus.','Durch regelmäßiges Üben …'],
['sodass','infolge + gen.','Infolge des Unfalls …']])+
'<h3>Cómo transformar</h3><ol><li>Convierte el verbo en sustantivo: steigen → der Anstieg, prüfen → die Prüfung, ankommen → die Ankunft.</li><li>El sujeto pasa a genitivo o a «von»: die Preise steigen → der Anstieg <b>der Preise</b>.</li><li>Los adverbios pasan a adjetivos: stark steigen → der <b>starke</b> Anstieg.</li></ol>'+
eg('Weil die Preise stark gestiegen sind, … → Wegen des starken Anstiegs der Preise …','Porque los precios subieron mucho → Debido a la fuerte alza de los precios')},
{id:'c1-schreiben',lv:'C1',title:'Modul Schreiben: estructura y fórmulas',sub:'Aporte en foro y correo formal',html:
'<p>Tienes 75 minutos para los dos textos. En ambos te dan <b>cuatro puntos de contenido</b> que debes cubrir todos: si falta uno, pierdes puntos aunque el alemán sea perfecto.</p>'+
'<h3>Parte 1: aporte en un foro (aprox. 230 palabras)</h3><ol><li><b>Entrada:</b> «Mit großem Interesse habe ich die Diskussion zum Thema … verfolgt.»</li><li><b>Postura:</b> «Meiner Auffassung nach …» / «Ich bin der Überzeugung, dass …»</li><li><b>Argumentos y ejemplos:</b> «Dafür spricht, dass …», «Ein gutes Beispiel dafür ist …», «Hinzu kommt, dass …»</li><li><b>Objeción:</b> «Zwar lässt sich einwenden, dass …, dennoch …»</li><li><b>Cierre:</b> «Zusammenfassend lässt sich sagen, dass …»</li></ol>'+
'<h3>Parte 2: correo formal (aprox. 120 palabras)</h3>'+T([['Parte','Fórmula'],
['Saludo','Sehr geehrte Frau … / Sehr geehrter Herr … / Sehr geehrte Damen und Herren,'],
['Motivo','ich wende mich an Sie, weil … / hiermit möchte ich …'],
['Petición','Ich wäre Ihnen dankbar, wenn Sie … / Könnten Sie mir bitte mitteilen, ob …'],
['Disculpa','Ich bitte um Ihr Verständnis. / Leider ist es mir nicht möglich, …'],
['Cierre','Für Rückfragen stehe ich Ihnen gern zur Verfügung. Mit freundlichen Grüßen']])+
'<h3>Lo que miran los correctores</h3><ul><li>¿Cubriste los cuatro puntos y con el registro correcto?</li><li>¿El texto fluye, con conectores variados?</li><li>¿Vocabulario amplio y preciso?</li><li>¿Estructuras complejas con pocos errores?</li></ul>'+
'<p><b>Reparto sugerido:</b> 45 minutos para la parte 1, 25 para la parte 2 y 5 para revisar posición del verbo, terminaciones y mayúsculas.</p>'},
{id:'c1-sprechen',lv:'C1',title:'Modul Sprechen: exposición y discusión',sub:'Estructura y frases para no quedarte en blanco',html:
'<p>El módulo dura unos 20 minutos y se rinde en parejas. Tienes tiempo de preparación antes de entrar: toma notas con palabras clave, no frases completas.</p>'+
'<h3>Parte 1: exposición breve</h3>'+T([['Paso','Fórmula'],
['Tema','In meinem Vortrag geht es um … / Ich möchte über … sprechen.'],
['Estructura','Zunächst gehe ich auf … ein, anschließend auf … und zum Schluss …'],
['Desarrollo','Ein wichtiger Aspekt ist … / Hinzu kommt, dass … / Das zeigt sich zum Beispiel daran, dass …'],
['Tu país','In meinem Heimatland ist die Situation etwas anders: …'],
['Cierre','Abschließend lässt sich festhalten, dass … Vielen Dank für Ihre Aufmerksamkeit.'],
['Preguntas','Das ist eine interessante Frage. / Wenn ich Sie richtig verstehe, möchten Sie wissen, ob …']])+
'<h3>Parte 2: discusión</h3>'+T([['Para','Fórmula'],
['Opinar','Ich bin der Ansicht, dass … / Aus meiner Sicht …'],
['Acordar','Da stimme ich Ihnen voll und ganz zu. / Genau das wollte ich auch sagen.'],
['Discrepar','Das sehe ich etwas anders. / Da muss ich Ihnen widersprechen, denn …'],
['Matizar','Das mag sein, allerdings … / Einerseits …, andererseits …'],
['Interrumpir','Darf ich kurz einhaken? / Entschuldigung, wenn ich Sie unterbreche, aber …'],
['Preguntar','Wie stehen Sie dazu? / Könnten Sie das näher erläutern?'],
['Ganar tiempo','Lassen Sie mich kurz überlegen. / Wie soll ich sagen …'],
['Cerrar','Können wir uns darauf einigen, dass …?']])+
'<p><b>Clave:</b> en la discusión evalúan la <b>interacción</b>. Reacciona a lo que dice tu compañero, pregúntale y no monologues.</p>'}
],
texts:[
{id:'c1-forum-muster',lv:'C1',title:'Musterbeitrag: Homeoffice für alle?',sub:'Texto modelo · aporte en un foro (Schreiben Teil 1)',lines:[
['','Mit großem Interesse habe ich die Diskussion zum Thema Homeoffice verfolgt und möchte gern meine Sicht ergänzen.','He seguido con gran interés la discusión sobre el teletrabajo y quisiera añadir mi punto de vista.'],
['','Meiner Auffassung nach überwiegen die Vorteile, sofern klare Regeln gelten.','A mi juicio predominan las ventajas, siempre que haya reglas claras.'],
['','Dafür spricht vor allem, dass Beschäftigte Beruf und Familie besser vereinbaren können und lange Arbeitswege entfallen.','A favor está sobre todo que los trabajadores pueden conciliar mejor trabajo y familia y que se eliminan los trayectos largos.'],
['','In meinem Bekanntenkreis zeigt sich das deutlich: Eine Freundin spart täglich zwei Stunden Fahrzeit und ist seitdem wesentlich ausgeglichener.','En mi círculo de conocidos se ve claramente: una amiga ahorra dos horas diarias de viaje y desde entonces está mucho más equilibrada.'],
['','Zwar lässt sich einwenden, dass der persönliche Austausch im Team leidet, dennoch lässt sich dieses Problem durch feste Präsenztage lösen.','Si bien se puede objetar que el intercambio personal en el equipo se resiente, este problema se puede resolver con días presenciales fijos.'],
['','In meinem Heimatland ist Homeoffice bislang weniger verbreitet, was vor allem an der technischen Ausstattung vieler Betriebe liegt.','En mi país el teletrabajo está hasta ahora menos extendido, lo que se debe sobre todo al equipamiento técnico de muchas empresas.'],
['','Zusammenfassend lässt sich sagen, dass eine Mischung aus Büro und Homeoffice für die meisten die beste Lösung darstellt.','En resumen, se puede decir que una mezcla de oficina y teletrabajo es la mejor solución para la mayoría.']]},
{id:'c1-email-muster',lv:'C1',title:'Muster-E-Mail: Bitte um Terminverschiebung',sub:'Texto modelo · correo formal (Schreiben Teil 2)',lines:[
['','Sehr geehrte Frau Dr. Lindner,','Estimada Dra. Lindner:'],
['','ich wende mich an Sie, weil ich den für Donnerstag vereinbarten Präsentationstermin leider nicht wahrnehmen kann.','Me dirijo a usted porque lamentablemente no podré asistir a la presentación acordada para el jueves.'],
['','Grund dafür ist eine kurzfristig angesetzte Dienstreise, die sich nicht verschieben lässt.','El motivo es un viaje de trabajo fijado a última hora que no se puede aplazar.'],
['','Ich bitte dafür um Ihr Verständnis und möchte mich für die Umstände entschuldigen.','Le pido su comprensión y quisiera disculparme por las molestias.'],
['','Wäre es möglich, die Präsentation auf die folgende Woche zu verlegen? Am Dienstag oder Mittwoch stünde ich ganztägig zur Verfügung.','¿Sería posible trasladar la presentación a la semana siguiente? El martes o el miércoles estaría disponible todo el día.'],
['','Die Unterlagen sende ich Ihnen selbstverständlich vorab zu.','Por supuesto, le enviaré los documentos con antelación.'],
['','Für Rückfragen stehe ich Ihnen gern zur Verfügung.','Quedo a su disposición para cualquier consulta.'],
['','Mit freundlichen Grüßen, Daniel Rojas','Atentamente, Daniel Rojas']]},
{id:'c1-vortrag-muster',lv:'C1',title:'Mustervortrag: Lebenslanges Lernen',sub:'Texto modelo · exposición (Sprechen Teil 1)',lines:[
['','In meinem Vortrag geht es um das Thema lebenslanges Lernen.','Mi exposición trata sobre el aprendizaje a lo largo de la vida.'],
['','Zunächst gehe ich auf die Gründe ein, anschließend auf mögliche Schwierigkeiten und zum Schluss auf die Situation in meinem Heimatland.','Primero abordo las razones, luego las posibles dificultades y por último la situación en mi país.'],
['','Die Arbeitswelt verändert sich so rasch, dass einmal erworbenes Wissen schnell veraltet.','El mundo laboral cambia tan rápido que el conocimiento adquirido una vez queda obsoleto pronto.'],
['','Wer sich nicht weiterbildet, läuft Gefahr, den Anschluss zu verlieren.','Quien no se sigue formando corre el riesgo de quedarse atrás.'],
['','Allerdings fehlt vielen Berufstätigen schlicht die Zeit, und nicht jeder Arbeitgeber unterstützt Fortbildungen.','Sin embargo, a muchos trabajadores simplemente les falta tiempo, y no todos los empleadores apoyan la capacitación.'],
['','In Chile gewinnen Online-Kurse zunehmend an Bedeutung, da sie sich flexibel in den Alltag integrieren lassen.','En Chile los cursos en línea ganan cada vez más importancia, ya que se pueden integrar de forma flexible en la vida diaria.'],
['','Abschließend lässt sich festhalten, dass Weiterbildung keine Option, sondern eine Notwendigkeit ist. Vielen Dank für Ihre Aufmerksamkeit.','Para terminar, cabe constatar que la formación continua no es una opción, sino una necesidad. Muchas gracias por su atención.']]},
{id:'c1-kommentar',lv:'C1',title:'Kommentar: Die Illusion der ständigen Erreichbarkeit',sub:'Texto de opinión · registro de prensa',lines:[
['','Kaum ein Versprechen der Digitalisierung wurde so gründlich missverstanden wie das der Flexibilität.','Casi ninguna promesa de la digitalización ha sido tan malentendida como la de la flexibilidad.'],
['','Was als Freiheit gedacht war, erweist sich für viele Beschäftigte als Dauerbelastung.','Lo que se pensó como libertad resulta ser, para muchos trabajadores, una carga permanente.'],
['','Wer abends noch dienstliche Nachrichten beantwortet, mag sich engagiert fühlen, zahlt dafür jedoch mit seiner Erholung.','Quien responde mensajes de trabajo por la noche puede sentirse comprometido, pero lo paga con su descanso.'],
['','Studien legen nahe, dass bereits die bloße Erwartung, erreichbar sein zu müssen, den Stresspegel erhöht.','Los estudios sugieren que la mera expectativa de tener que estar disponible ya eleva el nivel de estrés.'],
['','Es wäre daher an der Zeit, das Recht auf Nichterreichbarkeit nicht länger als Luxus, sondern als Voraussetzung produktiver Arbeit zu begreifen.','Sería hora, por tanto, de entender el derecho a no estar disponible ya no como un lujo, sino como un requisito del trabajo productivo.'],
['','Unternehmen, die dies ignorieren, dürften langfristig nicht nur ihre Mitarbeiter, sondern auch ihre Wettbewerbsfähigkeit aufs Spiel setzen.','Las empresas que lo ignoren probablemente pongan en juego a largo plazo no solo a su personal, sino también su competitividad.']]}
],
tests:[
{s:'voc',l:'C1',q:'¿Qué significa «außer Acht lassen»?',o:['pasar por alto','tener cuidado','prestar atención','dejar afuera a ocho'],a:0,w:'außer Acht lassen = no tener en cuenta, pasar por alto.'},
{s:'voc',l:'C1',q:'¿Qué significa «etwas einräumen» en un debate?',o:['admitir algo','ordenar algo','rechazar algo','exigir algo'],a:0,w:'einräumen = admitir o conceder un punto.'},
{s:'voc',l:'C1',q:'¿Qué significa «sich abzeichnen»?',o:['vislumbrarse','dibujarse a sí mismo','retirarse','firmar'],a:0,w:'Eine Lösung zeichnet sich ab = se vislumbra una solución.'},
{s:'gra',l:'C1',q:'Completa la frase',t:'___ der hohen Kosten wurde das Projekt fortgesetzt.',o:['Ungeachtet','Aufgrund','Infolge','Anlässlich'],a:0,w:'Sentido concesivo: ungeachtet + genitivo = a pesar de.'},
{s:'gra',l:'C1',q:'Completa la frase',t:'Er ___ den Brief gestern abgeschickt haben; so wurde es mir zumindest gesagt.',o:['soll','muss','will','darf'],a:0,w:'sollen subjetivo: la información viene de otros.'},
{s:'gra',l:'C1',q:'Completa la frase',t:'Das Problem ___ sich nur gemeinsam lösen.',o:['lässt','wird','ist','hat'],a:0,w:'sich lassen + infinitivo equivale a «kann gelöst werden».'},
{s:'gra',l:'C1',q:'Completa la frase',t:'Hätte ich das gewusst, ___ ich anders entschieden.',o:['hätte','wäre','würde','habe'],a:0,w:'Konjunktiv II del pasado en ambas partes: hätte … entschieden.'},
{s:'gra',l:'C1',q:'Completa la frase',t:'Die Regelung tritt am 1. Januar in ___.',o:['Kraft','Macht','Gang','Frage'],a:0,w:'in Kraft treten = entrar en vigor.'},
{s:'lec',l:'C1',q:'¿Qué opina el autor?',t:'Dass Unternehmen mit flexiblen Arbeitszeiten werben, ist an sich begrüßenswert. Solange jedoch die Arbeitslast unverändert bleibt, läuft das Angebot ins Leere.',o:['La flexibilidad sirve poco si la carga de trabajo no cambia','La flexibilidad horaria es inútil siempre','Las empresas no ofrecen flexibilidad','La carga de trabajo ha disminuido'],a:0,w:'«läuft ins Leere» = no surte efecto, mientras la carga siga igual.'},
{s:'lec',l:'C1',q:'¿Qué se afirma?',t:'Die Studie legt nahe, dass der Zusammenhang weniger eindeutig ist als bislang angenommen; von einem Beweis kann indes keine Rede sein.',o:['El estudio sugiere dudas, pero no prueba nada','El estudio prueba la relación','El estudio no trata la relación','La relación es más clara que antes'],a:0,w:'«legt nahe» = sugiere; «von einem Beweis kann keine Rede sein» = no es una prueba.'},
{s:'oir',l:'C1',q:'¿Qué propone la hablante?',t:'Ich würde dafür plädieren, die Entscheidung zu vertagen, bis uns sämtliche Zahlen vorliegen.',o:['Aplazar la decisión hasta tener todos los datos','Decidir de inmediato','Cancelar el proyecto','Pedir más dinero'],a:0,w:'vertagen = aplazar; «bis uns sämtliche Zahlen vorliegen» = hasta tener todas las cifras.'},
{s:'oir',l:'C1',q:'¿Qué actitud expresa el hablante?',t:'Das mag auf den ersten Blick überzeugend klingen, hält einer genaueren Prüfung aber kaum stand.',o:['Escepticismo','Entusiasmo','Indiferencia','Acuerdo total'],a:0,w:'«hält einer Prüfung kaum stand» = apenas resiste un examen más detallado.'}
],
sims:[
{id:'sim-c1-diskussion',lv:'C1',title:'Discusión de examen: redes sociales',role:'Eres candidato en Sprechen, parte 2',intro:'Discutes con tu compañera de examen si las redes sociales hacen más daño que bien. Se evalúa cómo interactúas, no solo lo que opinas.',steps:[
 S('Also, ich finde, soziale Medien schaden mehr, als sie nützen. Wie sehen Sie das?','Yo creo que las redes sociales hacen más daño que bien. ¿Cómo lo ve usted?','Matiza con cortesía y da tu postura.','Das sehe ich etwas differenzierter: Einerseits bergen sie Risiken, andererseits erleichtern sie den Austausch enorm.',['Nein, das ist falsch.','Demasiado brusco y sin argumento.'],['Ich habe kein Handy.','No responde al tema ni interactúa.']),
 S('Aber denken Sie an die vielen Falschmeldungen, die sich dort verbreiten.','Pero piense en la cantidad de noticias falsas que circulan ahí.','Concede el punto y añade un contraargumento.','Da haben Sie durchaus recht, allerdings liegt das eher am Umgang der Nutzer als am Medium selbst.',['Falschmeldungen gibt es nicht.','Niega algo evidente; pierdes credibilidad.'],['Das ist mir egal.','No aporta y corta la discusión.']),
 S('Hm, das ist ein Argument. Trotzdem verbringen gerade Jugendliche viel zu viel Zeit damit.','Mmm, es un argumento. Aun así, los jóvenes pasan demasiado tiempo en ellas.','Pide que precise y aporta un ejemplo.','Könnten Sie das näher erläutern? In meinem Heimatland nutzen viele Jugendliche die Plattformen zum Beispiel auch zum Lernen.',['Jugendliche sind faul.','Generalización sin argumento y fuera de registro.'],['Ich bin nicht mehr jugendlich.','Comentario personal que no hace avanzar el debate.']),
 S('Ich meine, dass die Konzentration darunter leidet. Das zeigen ja auch Studien.','Me refiero a que la concentración se resiente. Lo muestran también los estudios.','Reformula lo que dijo y propón una solución.','Wenn ich Sie richtig verstehe, geht es Ihnen um die Nutzungsdauer. Dann wäre Medienbildung in der Schule sinnvoller als ein Verbot.',['Studien lügen immer.','Descalifica sin argumentar.'],['Was ist Konzentration?','A este nivel debes inferir o parafrasear, no preguntar lo básico.']),
 S('Ja, dem kann ich zustimmen. Sollen wir das als Ergebnis festhalten?','Sí, con eso puedo estar de acuerdo. ¿Lo dejamos como conclusión?','Cierra con un acuerdo.','Gern. Wir können uns also darauf einigen, dass nicht die Medien selbst das Problem sind, sondern ein unkritischer Umgang damit.',['Nein, ich habe gewonnen.','No es una competencia: se evalúa la cooperación.'],['Ich weiß nicht.','Deja la discusión sin cierre.'])
],end:'Matizaste, concediste, pediste precisión, reformulaste y cerraste con un acuerdo: justo lo que se evalúa en la discusión.'}
]
});

EXR('c1-examen',[
 X('',['60 de 100 puntos por módulo','50 de 100 puntos en total','75 de 100 puntos por módulo','Basta aprobar dos módulos'],'Cada módulo se aprueba por separado con 60 puntos.','¿Con cuánto se aprueba cada módulo del Goethe-Zertifikat C1?'),
 X('',['Un aporte de opinión en un foro y un correo formal','Un resumen y una carta de lector','Solo un ensayo largo','Un dictado y una traducción'],'Parte 1: foro (aprox. 230 palabras). Parte 2: correo (aprox. 120 palabras).','¿Qué se escribe en el módulo Schreiben?'),
 X('',['Una exposición breve y una discusión en pareja','Una entrevista individual','Leer un texto en voz alta','Describir una imagen'],'Sprechen: exposición con preguntas y luego discusión con el compañero.','¿Qué tareas tiene el módulo Sprechen?'),
 X('',['Cubrir los cuatro puntos de contenido','Escribir lo más largo posible','Usar solo frases simples','Evitar los conectores'],'Si falta un punto de contenido pierdes puntos aunque el idioma sea correcto.','En Schreiben, ¿qué es imprescindible?')
]);
EXR('c1-nvv',[
 X('Die Studie stellt die bisherige Theorie in ___.',['Frage','Antwort','Zweifel haben','Kritik'],'in Frage stellen = cuestionar.'),
 X('Wir müssen dringend Maßnahmen ___.',['ergreifen','nehmen','machen','ziehen'],'Maßnahmen ergreifen = tomar medidas.'),
 X('Der Vorschlag ___ auf heftige Kritik.',['stieß','nahm','zog','brachte'],'auf Kritik stoßen (Präteritum: stieß).'),
 X('Die Ministerin nahm zu den Vorwürfen ___.',['Stellung','Platz','Frage','Bezug an'],'Stellung nehmen zu = pronunciarse sobre.'),
 X('Das neue Gesetz ___ im März in Kraft.',['tritt','setzt','kommt','steht'],'in Kraft treten = entrar en vigor (in Kraft setzen sería activo: alguien lo pone en vigor).')
]);
EXR('c1-konnektoren',[
 X('Je länger man wartet, ___ schwieriger wird es.',['desto','als','so','dann'],'je + comparativo … desto + comparativo.'),
 X('Die Kosten sind gestiegen; ___ halten wir am Plan fest.',['dennoch','sodass','obwohl','indem'],'dennoch es adverbio concesivo: el verbo va justo después.'),
 X('___ nichts dazwischenkommt, sehen wir uns am Montag.',['Sofern','Folglich','Dennoch','Hingegen'],'sofern = siempre que (condición), con verbo al final.'),
 X('Er spricht ___ Englisch noch Französisch.',['weder','entweder','sowohl','zwar'],'weder … noch = ni … ni.'),
 X('Man lernt Vokabeln am besten, ___ man sie regelmäßig wiederholt.',['indem','sodass','wohingegen','obgleich'],'indem expresa el modo: repitiéndolas.')
]);
EXR('c1-modal-subj',[
 X('Er ___ sehr reich sein; das behaupten jedenfalls seine Nachbarn.',['soll','will','muss','darf'],'sollen: información que dan otros.'),
 X('Sie ___ nichts davon gewusst haben, aber ich glaube ihr nicht.',['will','soll','dürfte','kann'],'wollen: lo afirma la propia persona y el hablante lo duda.'),
 X('Das Licht ist an. Er ___ zu Hause sein.',['muss','soll','will','möchte'],'müssen: conclusión casi segura.'),
 X('Der Zug ___ etwa zehn Minuten Verspätung haben.',['dürfte','will','soll nicht','möchte'],'dürfte: suposición probable.'),
 X('Sie muss den Schlüssel im Büro ___.',['vergessen haben','vergessen','vergaß','vergessen sein'],'Suposición sobre el pasado: modal + participio + haben.')
]);
EXR('c1-konj2',[
 X('Wenn ich früher losgefahren ___, hätte ich den Zug erreicht.',['wäre','hätte','würde','war'],'losfahren forma el perfecto con sein: wäre losgefahren.'),
 X('Du hättest mich ruhig fragen ___.',['können','gekonnt','könntest','kannst'],'Con modal en Konjunktiv II del pasado: doble infinitivo.'),
 X('Er tut so, als ___ er nichts gehört.',['hätte','ob','wäre','habe'],'Sin «ob», el verbo va en segundo lugar: als hätte er …'),
 X('Fast ___ ich meinen Termin vergessen.',['hätte','wäre','würde','habe'],'fast / beinahe + Konjunktiv II del pasado.'),
 X('___ ich doch nur mehr Zeit!',['Hätte','Habe','Würde','Wäre'],'Deseo irreal: Hätte ich doch nur …')
]);
EXR('c1-verbal-nominal',[
 X('___ des schlechten Wetters wurde das Spiel abgesagt.',['Wegen','Trotz','Während','Zwecks'],'weil → wegen / aufgrund + genitivo.'),
 X('___ Ankunft am Flughafen rief er sofort an.',['Nach seiner','Nachdem seiner','Bevor seiner','Seit seine'],'nachdem er angekommen war → nach seiner Ankunft.'),
 X('Durch regelmäßiges ___ verbessert man die Aussprache.',['Üben','übt','geübt','Übung machen'],'indem man übt → durch regelmäßiges Üben (infinitivo sustantivado).'),
 X('Zur ___ der Qualität wurden neue Tests eingeführt.',['Verbesserung','verbessern','verbessert','Verbessern zu'],'um … zu verbessern → zur Verbesserung + genitivo.'),
 X('Trotz ___ Bemühungen blieb der Erfolg aus.',['großer','große','großen','großes'],'trotz + genitivo plural sin artículo: großer Bemühungen.')
]);
EXR('c1-schreiben',[
 X('Mit großem Interesse habe ich die Diskussion ___.',['verfolgt','gefolgt','folgen','verfolgen'],'eine Diskussion verfolgen = seguir una discusión.'),
 X('Ich wende mich ___ Sie, weil ich eine Frage habe.',['an','zu','bei','für'],'sich wenden an + acusativo.'),
 X('Ich wäre Ihnen dankbar, wenn Sie mir die Unterlagen zusenden ___.',['könnten','können','konnten','gekonnt'],'Petición cortés: Konjunktiv II.'),
 X('',['Mit freundlichen Grüßen','Viele liebe Grüße','Tschüss','Bis bald'],'En un correo formal se cierra con «Mit freundlichen Grüßen».','¿Cuál es el cierre adecuado para un correo formal?'),
 X('Zwar lässt sich einwenden, dass es teuer ist, ___ lohnt sich die Investition.',['dennoch','weil','sodass','obwohl'],'zwar … dennoch/aber: estructura concesiva.')
]);
EXR('c1-sprechen',[
 X('Zunächst gehe ich auf die Ursachen ___.',['ein','an','auf','zu'],'auf etwas eingehen = abordar algo.'),
 X('Darf ich kurz ___?',['einhaken','einhalten','eingehen','einfallen'],'einhaken = intervenir cortésmente.'),
 X('Da muss ich Ihnen leider ___.',['widersprechen','widerlegen','zustimmen','entsprechen'],'jemandem widersprechen = contradecir a alguien.'),
 X('Können wir uns darauf ___, dass beide Seiten recht haben?',['einigen','vereinbaren','entscheiden','einverstanden'],'sich einigen auf = ponerse de acuerdo en.'),
 X('',['Reaccionar a lo que dice el compañero y preguntarle','Hablar el mayor tiempo posible sin pausa','Memorizar un texto y recitarlo','Evitar toda discrepancia'],'En la discusión se evalúa la interacción.','¿Qué se valora más en la discusión (parte 2)?')
]);

var NOTE='Simulacro de práctica con la estructura del Goethe-Zertifikat C1 modular (Lesen, Hören, Schreiben, Sprechen), mucho más corto que el examen real. No es material oficial ni garantiza tu resultado: confirma el formato vigente en goethe.de. La lectura y la audición se corrigen solas; en escritura y expresión oral te evalúas tú con la lista de criterios.';
PREPREG({id:'prep-c1-mod',exam:'Goethe-Zertifikat C1 (modular)',lv:'C1',title:'Simulacro C1 por módulos',note:NOTE,parts:[
 {kind:'mc',name:'Lesen: texto con huecos y comprensión',items:[
  M('Die Zahl der Menschen, die allein leben, hat in den vergangenen Jahrzehnten stetig ___. (Elige la palabra)','¿Qué palabra completa el texto?','zugenommen',['angenommen','aufgenommen','eingenommen'],'zunehmen = aumentar. Las otras: suponer, acoger, tomar/ocupar.'),
  M('Forscher führen diese Entwicklung unter anderem ___ den Wandel der Arbeitswelt zurück. (Elige la palabra)','¿Qué preposición completa el texto?','auf',['an','zu','mit'],'zurückführen auf + acusativo = atribuir a.'),
  M('Wer häufig den Wohnort wechselt, dem fällt es schwerer, dauerhafte Bindungen aufzubauen. Gleichwohl wäre es verfehlt, Alleinlebende pauschal als einsam zu bezeichnen: Viele verfügen über ein dichtes Netz an Freundschaften.','¿Qué afirma el texto?','Vivir solo no equivale necesariamente a estar solo',['Quien vive solo siempre se siente solo','Cambiar de ciudad facilita las amistades','Las personas solas no tienen amigos'],'«Gleichwohl wäre es verfehlt» = aun así sería un error generalizar.'),
  M('Die Hausordnung sieht vor, dass Fahrräder ausschließlich im dafür vorgesehenen Kellerraum abzustellen sind. Zuwiderhandlungen können eine Abmahnung nach sich ziehen.','¿Qué ocurre si dejas la bicicleta en el pasillo?','Puedes recibir una amonestación',['No pasa nada','Te multa la policía','Debes pagar el sótano'],'«sind abzustellen» = deben dejarse; «Abmahnung» = amonestación.'),
  M('Kommentar A: „Ein Tempolimit würde kaum CO₂ einsparen und wäre reine Symbolpolitik.“ Kommentar B: „Selbst ein kleiner Effekt rechtfertigt die Maßnahme, zumal sie nichts kostet.“','¿En qué se diferencian A y B?','A considera inútil la medida; B la defiende aunque el efecto sea pequeño',['Ambos rechazan el límite de velocidad','Ambos lo apoyan sin reservas','B cree que la medida es muy cara'],'«zumal sie nichts kostet» = más aún porque no cuesta nada.')
 ]},
 {kind:'mc',name:'Hören: escucha y responde',items:[
  M('Also, was mich an der Debatte stört, ist weniger die Forderung an sich als vielmehr der Ton, in dem sie vorgetragen wird.','¿Qué le molesta al hablante?','El tono con que se plantea la exigencia',['La exigencia en sí','Que nadie debate','Que el tema es aburrido'],'«weniger … als vielmehr» = no tanto … sino más bien.',true),
  M('Wir hatten ursprünglich mit zweihundert Anmeldungen gerechnet; dass es am Ende fast doppelt so viele wurden, hat uns selbst überrascht.','¿Cuántas inscripciones hubo aproximadamente?','Casi cuatrocientas',['Doscientas','Cien','Dos mil'],'«fast doppelt so viele» = casi el doble de doscientas.',true),
  M('Ich würde nicht so weit gehen, das Projekt als gescheitert zu bezeichnen, aber von einem Erfolg kann man beim besten Willen nicht sprechen.','¿Cómo valora el proyecto?','Ni fracaso total ni éxito',['Un éxito claro','Un fracaso total','No opina'],'«beim besten Willen nicht» = ni con la mejor voluntad.',true),
  M('Sollte sich der Trend fortsetzen, wovon derzeit auszugehen ist, werden wir die Kapazitäten bis zum Herbst erweitern müssen.','¿Qué se espera?','Que la tendencia continúe y haya que ampliar la capacidad',['Que la tendencia se detenga','Que se reduzca la capacidad','Que no cambie nada'],'«wovon derzeit auszugehen ist» = lo cual es de suponer actualmente.',true)
 ]},
 {kind:'task',name:'Schreiben, parte 1: aporte en un foro',minutes:45,prompt:'En un foro se discute: «Sollten Praktika immer bezahlt werden?». Escribe un aporte de unas 230 palabras. Debes: (1) expresar tu opinión, (2) nombrar ventajas de las prácticas pagadas, (3) explicar qué dificultades tendrían las empresas pequeñas, (4) describir la situación en tu país.',tips:['Marca los cuatro puntos en tu borrador y verifica que estén todos.','Usa al menos cinco conectores distintos (zwar … aber, dennoch, sofern, hinzu kommt, folglich).','Incluye dos Nomen-Verb-Verbindungen.','Reserva tres minutos para revisar verbos y terminaciones.'],
  model:'Mit großem Interesse habe ich die Beiträge zum Thema bezahlte Praktika gelesen und möchte meine Sicht ergänzen.\n\nMeiner Auffassung nach sollten Praktika grundsätzlich vergütet werden. Dafür spricht vor allem, dass Praktikanten in vielen Betrieben echte Arbeit leisten und somit einen Beitrag zum Erfolg des Unternehmens leisten. Hinzu kommt, dass unbezahlte Praktika die Chancengleichheit gefährden: Nur wer finanzielle Unterstützung von den Eltern erhält, kann es sich leisten, monatelang ohne Einkommen zu arbeiten.\n\nZwar lässt sich einwenden, dass gerade kleine Unternehmen dadurch unter Druck geraten. Sie verfügen oft nicht über die nötigen Mittel und müssten womöglich ganz auf Praktikanten verzichten. Dennoch halte ich das Problem für lösbar, etwa durch staatliche Zuschüsse oder eine nach Betriebsgröße gestaffelte Vergütung.\n\nIn meinem Heimatland Chile sind Praktika während des Studiums häufig Pflicht, werden aber nur selten angemessen bezahlt. Viele Studierende sind deshalb auf einen Nebenjob angewiesen, was sich wiederum negativ auf ihre Leistungen auswirkt.\n\nZusammenfassend lässt sich sagen, dass eine faire Bezahlung nicht nur den Praktikanten zugutekommt, sondern langfristig auch den Unternehmen, die auf motivierte Nachwuchskräfte angewiesen sind.',
  checklist:['Cubrí los cuatro puntos de contenido.','Mi opinión queda clara desde el inicio.','Usé conectores variados y el verbo está en la posición correcta.','Usé vocabulario de nivel C1 (locuciones, verbos académicos).','Escribí cerca de 230 palabras y revisé la ortografía.']},
 {kind:'task',name:'Schreiben, parte 2: correo formal',minutes:25,prompt:'Te inscribiste en un curso de alemán que empieza el lunes, pero por trabajo no puedes asistir la primera semana. Escribe un correo de unas 120 palabras a la directora, Frau Brandt: (1) explica la situación, (2) discúlpate, (3) pregunta cómo recuperar el contenido, (4) pide una confirmación.',tips:['Registro formal: Sie, Konjunktiv II para pedir.','Un párrafo corto por cada punto.','Saludo y cierre formales.'],
  model:'Sehr geehrte Frau Brandt,\n\nich habe mich für den C1-Kurs angemeldet, der am kommenden Montag beginnt. Leider muss ich Ihnen mitteilen, dass ich in der ersten Woche aus beruflichen Gründen nicht teilnehmen kann, da ich kurzfristig eine Dienstreise antreten muss.\n\nIch bitte dafür um Ihr Verständnis und bedauere sehr, den Kursbeginn zu verpassen.\n\nKönnten Sie mir bitte mitteilen, wie ich die versäumten Inhalte nachholen kann? Für die Unterlagen der ersten Woche wäre ich Ihnen sehr dankbar.\n\nAußerdem möchte ich Sie bitten, mir kurz zu bestätigen, dass mein Platz im Kurs erhalten bleibt.\n\nFür Rückfragen stehe ich Ihnen gern zur Verfügung.\n\nMit freundlichen Grüßen\nDaniel Rojas',
  checklist:['Cubrí los cuatro puntos.','Mantuve el registro formal de principio a fin.','Usé Konjunktiv II en las peticiones.','Saludo y cierre son formales.','Escribí cerca de 120 palabras.']},
 {kind:'task',name:'Sprechen, parte 1: exposición',minutes:8,prompt:'Prepara y di en voz alta una exposición de unos 3 a 4 minutos sobre «Fleischkonsum reduzieren: persönliche Entscheidung oder gesellschaftliche Aufgabe?». Presenta el tema, da argumentos de ambas posturas, describe la situación en tu país y cierra con tu opinión. Grábate si puedes.',tips:['Anuncia tu estructura al comienzo.','Usa notas con palabras clave, no leas frases.','Termina con una conclusión clara y agradece.'],
  model:'In meinem Vortrag geht es um die Frage, ob die Reduzierung des Fleischkonsums eine persönliche Entscheidung oder eine gesellschaftliche Aufgabe ist. Zunächst gehe ich auf die Gründe für einen geringeren Konsum ein, anschließend auf die Gegenargumente und zum Schluss auf die Situation in Chile.\n\nFür eine Reduzierung spricht vor allem der Klimaschutz: Die Fleischproduktion verursacht erhebliche Emissionen. Hinzu kommen gesundheitliche Aspekte. Befürworter fordern daher, dass der Staat Maßnahmen ergreift, etwa durch höhere Steuern.\n\nDagegen lässt sich einwenden, dass Ernährung Privatsache ist. Viele empfinden staatliche Eingriffe als Bevormundung, und für Menschen mit geringem Einkommen wären höhere Preise eine Belastung.\n\nIn meinem Heimatland spielt Fleisch traditionell eine große Rolle; ein Grillabend gehört zu fast jedem Fest. Dennoch zeichnet sich bei jüngeren Menschen ein Wandel ab.\n\nAbschließend lässt sich festhalten, dass beides nötig ist: Aufklärung durch die Gesellschaft und die freie Entscheidung des Einzelnen. Vielen Dank für Ihre Aufmerksamkeit.',
  checklist:['Anuncié el tema y la estructura.','Presenté argumentos a favor y en contra.','Hablé de la situación en mi país.','Cerré con una conclusión y agradecí.','Hablé con fluidez, sin leer.']},
 {kind:'task',name:'Sprechen, parte 2: discusión',minutes:6,prompt:'Tema: «Sollte das Studium für alle kostenlos sein?». Practica en voz alta: da tu opinión, responde a la objeción «Aber dann zahlen auch Menschen ohne Studium über ihre Steuern dafür», pide a tu compañero que precise su postura y propón una conclusión común. Si puedes, practícalo con otra persona.',tips:['Reacciona antes de argumentar: «Da haben Sie recht, allerdings …».','Haz al menos una pregunta al compañero.','Termina con «Können wir uns darauf einigen, dass …?».'],
  model:'Aus meiner Sicht sollte das Studium grundsätzlich kostenlos sein, denn Bildung darf nicht vom Einkommen der Eltern abhängen.\n\nDas ist ein berechtigter Einwand, allerdings profitiert die gesamte Gesellschaft von gut ausgebildeten Fachkräften, zum Beispiel von Ärztinnen oder Lehrern. Insofern handelt es sich um eine Investition, die allen zugutekommt.\n\nWie stehen Sie denn zu Modellen, bei denen man erst nach dem Abschluss und abhängig vom Gehalt zurückzahlt? Könnten Sie Ihre Position dazu näher erläutern?\n\nKönnen wir uns also darauf einigen, dass der Zugang zum Studium unabhängig von der finanziellen Lage sein muss, auch wenn über die genaue Finanzierung noch zu diskutieren wäre?',
  checklist:['Di mi opinión con un argumento.','Reaccioné a la objeción antes de responder.','Hice al menos una pregunta.','Propuse una conclusión común.','Usé fórmulas de acuerdo, desacuerdo y matiz.']}
]});
})();
