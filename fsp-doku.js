/* Ruta médica C1: banco de anamnesis por sistemas y entrenador de Arztbrief (informe de alta). Material de práctica de idioma, no oficial. */
(function(){
var T=function(rows){return '<div class="scroll"><table>'+rows.map(function(r,i){return '<tr>'+r.map(function(c){return (i?'<td>':'<th>')+c+(i?'</td>':'</th>');}).join('')+'</tr>';}).join('')+'</table></div>';};
var X=function(t,o,w,a4){var q=t?undefined:a4;if(t&&a4){window.EXES=window.EXES||{};window.EXES[t]=a4;}return {t:t,o:o,a:0,w:w,q:q};};

REG('medico',{
decks:[{id:'m-c1-anamnese-fragen',name:'Preguntas de anamnesis',desc:'Las preguntas que haces al paciente, con una respuesta típica.',lv:'C1'}],
raw:{'m-c1-anamnese-fragen':[
'Was führt Sie zu uns?|¿Qué lo trae por acá?||| Ich habe seit gestern starke Bauchschmerzen.|Tengo desde ayer un fuerte dolor de estómago.',
'Seit wann haben Sie die Beschwerden?|¿Desde cuándo tiene las molestias?|||Seit drei Tagen.|Desde hace tres días.',
'Wo genau tut es weh?|¿Dónde le duele exactamente?|||Hier unten rechts.|Acá abajo a la derecha.',
'Strahlt der Schmerz irgendwohin aus?|¿El dolor se irradia a algún lugar?|||Ja, in den linken Arm.|Sí, al brazo izquierdo.',
'Wie würden Sie den Schmerz beschreiben?|¿Cómo describiría el dolor?|||Eher drückend und dumpf.|Más bien opresivo y sordo.',
'Wie stark ist der Schmerz auf einer Skala von null bis zehn?|¿Qué tan fuerte es el dolor en una escala de cero a diez?|||Etwa eine Acht.|Más o menos un ocho.',
'Kam der Schmerz plötzlich oder langsam?|¿El dolor llegó de golpe o lentamente?|||Ganz plötzlich, wie ein Schlag.|De golpe, como un golpe.',
'Was verbessert oder verschlimmert die Beschwerden?|¿Qué mejora o empeora las molestias?|||Beim Einatmen wird es schlimmer.|Al inspirar empeora.',
'Haben Sie so etwas schon einmal gehabt?|¿Ya había tenido algo así antes?|||Nein, das ist das erste Mal.|No, es la primera vez.',
'Haben Sie Fieber oder Schüttelfrost gehabt?|¿Ha tenido fiebre o escalofríos?|||Gestern Abend hatte ich 38,5.|Ayer en la noche tuve 38,5.',
'Ist Ihnen übel, oder mussten Sie erbrechen?|¿Tiene náuseas o ha vomitado?|||Zweimal heute Morgen.|Dos veces esta mañana.',
'Wie ist Ihr Appetit?|¿Cómo está su apetito?|||Ich habe kaum noch Hunger.|Casi no tengo hambre.',
'Hat sich Ihr Gewicht verändert?|¿Ha cambiado su peso?|||Ich habe fünf Kilo abgenommen.|Bajé cinco kilos.',
'Wie schlafen Sie?|¿Cómo duerme?|||Ich wache nachts oft schweißgebadet auf.|De noche me despierto a menudo empapado en sudor.',
'Wie ist Ihr Stuhlgang? Gab es Blut oder schwarzen Stuhl?|¿Cómo es su deposición? ¿Hubo sangre o deposiciones negras?|||Normal, kein Blut.|Normal, sin sangre.',
'Haben Sie Beschwerden beim Wasserlassen?|¿Tiene molestias al orinar?|||Es brennt, und ich muss ständig.|Arde y tengo que ir todo el tiempo.',
'Bekommen Sie schlecht Luft?|¿Le falta el aire?|||Schon nach einem Stockwerk.|Ya después de un piso.',
'Haben Sie Husten? Ist Auswurf dabei?|¿Tiene tos? ¿Hay expectoración?|||Ja, gelblicher Schleim.|Sí, flema amarillenta.',
'Haben Sie Herzklopfen oder Herzrasen bemerkt?|¿Ha notado palpitaciones o taquicardia?|||Manchmal in Ruhe.|A veces en reposo.',
'Sind Ihnen die Beine angeschwollen?|¿Se le han hinchado las piernas?|||Abends, vor allem links.|En la tarde, sobre todo la izquierda.',
'Ist Ihnen schwindelig geworden, oder wurden Sie ohnmächtig?|¿Se ha mareado o se desmayó?|||Einmal ist mir kurz schwarz vor Augen geworden.|Una vez se me nubló la vista un momento.',
'Haben Sie Kribbeln oder Taubheitsgefühle?|¿Tiene hormigueo o adormecimiento?|||Im rechten Fuß.|En el pie derecho.',
'Haben Sie Sehstörungen oder Doppelbilder?|¿Tiene alteraciones de la vista o visión doble?|||Vorher sah ich Flimmern.|Antes veía destellos.',
'Haben Sie Vorerkrankungen?|¿Tiene enfermedades previas?|||Bluthochdruck und Diabetes.|Hipertensión y diabetes.',
'Wurden Sie schon einmal operiert?|¿Lo han operado alguna vez?|||Der Blinddarm vor zehn Jahren.|El apéndice hace diez años.',
'Welche Medikamente nehmen Sie regelmäßig ein? In welcher Dosierung?|¿Qué medicamentos toma regularmente? ¿En qué dosis?|||Ramipril 5 Milligramm morgens.|Ramipril 5 miligramos en la mañana.',
'Nehmen Sie Blutverdünner?|¿Toma anticoagulantes?|||Ja, Apixaban zweimal täglich.|Sí, apixabán dos veces al día.',
'Haben Sie Allergien oder Unverträglichkeiten?|¿Tiene alergias o intolerancias?|||Ja, gegen Penicillin.|Sí, a la penicilina.',
'Rauchen Sie? Wie viele Zigaretten am Tag, und seit wie vielen Jahren?|¿Fuma? ¿Cuántos cigarrillos al día y desde hace cuántos años?|||Eine Schachtel am Tag seit zwanzig Jahren.|Una cajetilla al día desde hace veinte años.',
'Trinken Sie Alkohol? Wie viel und wie oft?|¿Toma alcohol? ¿Cuánto y con qué frecuencia?|||Am Wochenende ein paar Bier.|Unas cervezas el fin de semana.',
'Nehmen Sie Drogen?|¿Consume drogas?|||Nein.|No.',
'Gibt es Erkrankungen in der Familie, zum Beispiel Herzinfarkt oder Krebs?|¿Hay enfermedades en la familia, por ejemplo infarto o cáncer?|||Mein Vater hatte mit 55 einen Herzinfarkt.|Mi padre tuvo un infarto a los 55.',
'Wie leben Sie? Wohnen Sie allein?|¿Cómo vive? ¿Vive solo?|||Ich wohne allein im zweiten Stock ohne Aufzug.|Vivo solo en un segundo piso sin ascensor.',
'Was arbeiten Sie?|¿En qué trabaja?|||Ich bin Busfahrer.|Soy conductor de bus.',
'Könnten Sie schwanger sein? Wann war Ihre letzte Periode?|¿Podría estar embarazada? ¿Cuándo fue su última regla?|||Vor drei Wochen.|Hace tres semanas.',
'Haben Sie sich verletzt oder sind Sie gestürzt?|¿Se lesionó o se cayó?|||Ich bin die Treppe hinuntergefallen.|Me caí por la escalera.',
'Sind Sie auf den Kopf gefallen? Waren Sie bewusstlos?|¿Se golpeó la cabeza? ¿Perdió el conocimiento?|||Ich weiß es nicht mehr genau.|No me acuerdo bien.',
'Haben Sie Beschwerden im Rücken oder in den Gelenken?|¿Tiene molestias en la espalda o en las articulaciones?|||Der untere Rücken schmerzt seit Wochen.|La parte baja de la espalda duele desde hace semanas.',
'Ist die Schwellung rot oder überwärmt?|¿La hinchazón está roja o caliente?|||Ja, und sie tut sehr weh.|Sí, y duele mucho.',
'Haben Sie Angst vor der Untersuchung? Möchten Sie noch etwas fragen?|¿Tiene miedo del examen? ¿Quiere preguntar algo más?|||Muss ich in der Klinik bleiben?|¿Tengo que quedarme en la clínica?'
].map(function(l){return l.replace('|||','|||').replace(/\|\|\|\s/,'|||');}).map(function(l){var p=l.split('|');return p.length===7?[p[0],p[1],'','',p[4],p[5]].join('|'):l;})}
,
cloze:{'m-c1-anamnese-fragen':[
'___ Sie so etwas schon einmal gehabt?|Haben|¿Ya había tenido algo así antes?|pregunta de sí o no: verbo al inicio',
'Seit ___ haben Sie die Beschwerden?|wann|¿Desde cuándo tiene las molestias?|wann = cuándo',
'Strahlt der Schmerz in den Arm ___?|aus|¿El dolor se irradia al brazo?|ausstrahlen (separable)',
'Wie ___ Sie den Schmerz beschreiben?|würden|¿Cómo describiría el dolor?|Konjunktiv II de cortesía',
'Nehmen Sie ___ Medikamente regelmäßig ein?|welche|¿Qué medicamentos toma regularmente?|welche = cuáles',
'Sind Sie schon einmal ___ worden?|operiert|¿Lo han operado alguna vez?|Passiv Perfekt: worden',
'Wo ___ es genau weh?|tut|¿Dónde le duele exactamente?|weh tun',
'Können Sie die Finger ___?|bewegen|¿Puede mover los dedos?|bewegen = mover',
'Ich werde Ihnen jetzt Blut ___.|abnehmen|Ahora le voy a sacar sangre.|Blut abnehmen',
'Bitte ___ Sie tief ein und aus.|atmen|Respire profundo, por favor.|tief ein- und ausatmen',
'Machen Sie bitte den Oberkörper ___.|frei|Por favor descúbrase el torso.|den Oberkörper freimachen',
'Haben Sie Beschwerden ___ dem Wasserlassen?|beim|¿Tiene molestias al orinar?|bei + dem = beim',
'Gab es Blut im ___?|Stuhl|¿Hubo sangre en la deposición?|der Stuhl',
'Ich ___ Ihnen jetzt den Blutdruck.|messe|Ahora le mido la presión.|messen',
'Das ist wichtig, ___ wir die Ursache finden.|damit|Esto es importante para que encontremos la causa.|damit + verbo al final'
]},
lessons:[
{id:'m-c1-anamnese-systeme',lv:'C1',title:'Anamnesis por sistemas en alemán',sub:'Qué preguntar y cómo anotarlo, sistema por sistema',html:
'<p>En la prueba oral el orden importa tanto como las palabras. Usa siempre la misma estructura y, al llegar a cada sistema, haz las preguntas clave de la tabla.</p>'+
'<h3>Orden fijo</h3>'+T([['Paso','Alemán','Ejemplo'],
['1','Aktuelle Anamnese','Seit wann, wo, wie, wie stark, Verlauf'],
['2','Begleitsymptome','Fieber, Übelkeit, Atemnot, Schwindel'],
['3','Vegetative Anamnese','Appetit, Gewicht, Schlaf, Stuhl, Wasserlassen, Fieber, Nachtschweiß'],
['4','Vorerkrankungen und Operationen','Bluthochdruck, Diabetes, Blinddarm'],
['5','Medikamente und Allergien','Dosierung, Blutverdünner, Penicillin'],
['6','Noxen','Rauchen in Packungsjahren, Alkohol, Drogen'],
['7','Familienanamnese','Herzinfarkt, Krebs, Schlaganfall'],
['8','Sozialanamnese','Wohnsituation, Beruf, Hilfe im Alltag']])+
'<h3>Preguntas clave por sistema</h3>'+T([['Sistema','Preguntas'],
['Dolor (siempre)','Wo genau? Seit wann? Wie fühlt er sich an? Wie stark, null bis zehn? Strahlt er aus? Was verbessert oder verschlimmert ihn?'],
['Corazón','Haben Sie Druck oder Enge in der Brust? Tritt er bei Belastung auf? Herzklopfen? Beinschwellungen? Ohnmacht?'],
['Pulmón','Bekommen Sie schlecht Luft? Auch in Ruhe? Husten, Auswurf, Blut im Auswurf? Pfeifende Atmung?'],
['Abdomen','Wo sind die Schmerzen? Übelkeit, Erbrechen? Stuhlgang, Blut, schwarzer Stuhl? Wann haben Sie zuletzt gegessen?'],
['Riñón y vías urinarias','Brennen beim Wasserlassen? Häufiger Harndrang? Blut im Urin? Flankenschmerzen? Fieber?'],
['Neurología','Kopfschmerzen? Schwindel? Lähmungen, Taubheit, Kribbeln? Sprach- oder Sehstörungen? Krampfanfälle?'],
['Aparato locomotor','Wie kam es zur Verletzung? Können Sie das Gelenk bewegen? Schwellung, Rötung? Taubheit?'],
['Ginecología','Wann war die letzte Periode? Könnten Sie schwanger sein? Blutungen? Ausfluss?'],
['Piel e infección','Fieber, Schüttelfrost? Rötung, Überwärmung? Auslandsreise? Zeckenbiss?']])+
'<h3>Fórmulas para el paciente</h3>'+T([['Situación','Frase'],
['Abrir','Guten Tag, mein Name ist … Ich bin Ihr Arzt. Was führt Sie zu uns?'],
['Pedir que continúe','Erzählen Sie mir bitte mehr dazu.'],
['Aclarar','Meinen Sie damit, dass …?'],
['Empatía','Das klingt sehr belastend. Das kann ich gut verstehen.'],
['Pasar a otro tema','Ich möchte Ihnen jetzt noch einige Fragen zu Ihren Vorerkrankungen stellen.'],
['Cerrar','Haben Sie noch Fragen? Haben Sie alles verstanden?']])+
'<h3>Pacientes que se van por las ramas</h3>'+T([['Qué hacer','Frase'],
['Reconducir con cortesía','Das ist wichtig, darauf kommen wir gleich zurück. Zuerst möchte ich noch kurz wissen, wann die Schmerzen begonnen haben.'],
['Pedir precisión','Können Sie das bitte genauer beschreiben?'],
['Ordenar en el tiempo','Und was war dann? Was kam danach?']])+
'<p class="small muted">Material de práctica de idioma. Las preguntas son las habituales, pero la entrevista real depende del caso.</p>'},

{id:'m-c1-brief-aufbau',lv:'C1',title:'El Arztbrief (informe de alta)',sub:'Estructura, frases fijas y estilo',html:
'<p>El Arztbrief es el informe que recibe el médico de cabecera. En la prueba de documentación y en el trabajo diario se espera un texto <b>breve, ordenado y en lenguaje técnico</b>.</p>'+
'<h3>Estructura</h3>'+T([['Apartado','Contenido','Frase típica'],
['Anrede','Colega que recibe el informe','Sehr geehrte Frau Kollegin, sehr geehrter Herr Kollege,'],
['Einleitung','Quién, cuándo, por qué','wir berichten über Herrn …, der sich vom … bis zum … in unserer stationären Behandlung befand.'],
['Diagnosen','Diagnóstico principal y secundarios','Hauptdiagnose: … Nebendiagnosen: …'],
['Anamnese','Motivo de consulta e historia breve','Der Patient stellte sich mit … vor.'],
['Befunde','Examen físico y estudios clave','Klinisch zeigte sich …, laborchemisch …, radiologisch …'],
['Therapie und Verlauf','Qué se hizo y cómo evolucionó','Wir begannen eine Therapie mit … Darunter kam es zu einer Besserung.'],
['Entlassmedikation','Lista con dosis','Ramipril 5 mg 1-0-0'],
['Procedere','Qué debe hacer el colega','Wir bitten um Kontrolle von … in einer Woche.'],
['Schluss','Fórmula de cierre','Mit freundlichen kollegialen Grüßen']])+
'<h3>Estilo</h3><ul><li>Usa el <b>Präteritum</b> para lo ocurrido en la hospitalización (stellte sich vor, erfolgte, begannen).</li><li>Usa el <b>Perfekt</b> casi nunca en el informe escrito.</li><li>Prefiere <b>nominalización</b> y pasiva: «Es erfolgte die Gabe von …», «Die Therapie wurde begonnen».</li><li>Lo referido por el paciente va en <b>Konjunktiv I</b> o con «gibt an»: «Der Patient berichtet, die Schmerzen seien plötzlich aufgetreten».</li><li>No uses lenguaje de paciente: «Dyspnoe», no «Luftnot».</li></ul>'+
'<h3>Frases útiles</h3>'+T([['Alemán','Español'],
['Es erfolgte die stationäre Aufnahme.','Se produjo el ingreso hospitalario.'],
['Unter dieser Therapie kam es zu einer Befundbesserung.','Con este tratamiento hubo mejoría.'],
['Der Patient wurde in gutem Allgemeinzustand entlassen.','El paciente fue dado de alta en buen estado general.'],
['Wir bitten um ambulante Kontrolle in einer Woche.','Solicitamos control ambulatorio en una semana.'],
['Die Medikation wurde wie folgt umgestellt:','La medicación se modificó como sigue:'],
['Bei Verschlechterung bitten wir um erneute Vorstellung.','Si empeora, solicitamos nueva consulta.'],
['Es bestand kein Hinweis auf …','No había indicios de …'],
['Der Befund ist unauffällig / auffällig.','El hallazgo es normal / anormal.']])},

{id:'m-c1-arztbrief-abk',lv:'C1',title:'Abreviaturas y fórmulas del informe',sub:'Lo que verás en una ficha clínica alemana',html:
'<p>Las usarás en la documentación de la FSP y en el trabajo diario. Conócelas, pero en el examen escribe lo que se te pide con claridad.</p>'+
T([['Abreviatura','Significado','Español'],
['Z. n.','Zustand nach','antecedente de, estado posterior a'],
['V. a.','Verdacht auf','sospecha de'],
['DD','Differenzialdiagnose','diagnóstico diferencial'],
['AZ / EZ','Allgemein- / Ernährungszustand','estado general / nutricional'],
['RR','Blutdruck (nach Riva-Rocci)','presión arterial'],
['HF / AF','Herzfrequenz / Atemfrequenz','frecuencia cardíaca / respiratoria'],
['SpO2','Sauerstoffsättigung','saturación de oxígeno'],
['BZ','Blutzucker','glicemia'],
['b. B.','bei Bedarf','si es necesario'],
['i. v. / p. o. / s. c.','intravenös / per os / subkutan','endovenoso / oral / subcutáneo'],
['1-0-1','morgens, mittags, abends','mañana, mediodía, noche'],
['KI','Kontraindikation','contraindicación'],
['NW','Nebenwirkung','efecto adverso'],
['LL / UL','Lungenlappen / Unterlappen','lóbulo pulmonar / inferior'],
['o. B.','ohne Befund','sin hallazgos'],
['unauff.','unauffällig','normal, sin hallazgos'],
['Proc.','Procedere','plan, qué sigue']])+
'<h3>Hallazgos en lenguaje técnico</h3>'+T([['Lenguaje de paciente','Lenguaje técnico'],
['Luftnot','Dyspnoe'],['Husten mit Auswurf','produktiver Husten'],['Schwindel','Vertigo / Schwindel'],['Herzrasen','Tachykardie'],['Bauchschmerzen','Abdominalschmerzen'],['Übelkeit und Erbrechen','Nausea und Emesis'],['Wasser in den Beinen','periphere Ödeme'],['Blässe','Blässe / Anämiezeichen'],['Fieber','Pyrexie / Fieber']])},
],
tests:[
{s:'gra',l:'C1',q:'Completa la frase',t:'Der Patient berichtet, die Schmerzen ___ plötzlich aufgetreten.',o:['seien','sind','waren','würden'],a:0,w:'Konjunktiv I para lo referido: seien.'},
{s:'voc',l:'C1',q:'¿Qué significa «Z. n. Appendektomie»?',o:['antecedente de apendicectomía','sospecha de apendicitis','apendicitis aguda','apendicectomía programada'],a:0,w:'Z. n. = Zustand nach.'},
{s:'voc',l:'C1',q:'¿Cómo escribes «Luftnot» en el informe?',o:['Dyspnoe','Atmung','Husten','Schnappatmung'],a:0,w:'En el informe se usa el término técnico.'}
]
});

/* Ejercicios */
EXR('m-c1-anamnese-systeme',[
 X('Beginnen Sie die Anamnese mit der ___ Anamnese.',['aktuellen','vegetativen','Familien','sozialen'],'Se empieza por el motivo actual.','Comience la anamnesis con la anamnesis actual.'),
 X('Haben Sie Druck oder ___ in der Brust?',['Enge','Enger','Eng','Enges'],'Druck oder Enge = presión u opresión.','¿Tiene presión u opresión en el pecho?'),
 X('Bekommen Sie auch in ___ schlecht Luft?',['Ruhe','Ruhen','Rest','Stille'],'in Ruhe = en reposo.','¿Le falta el aire también en reposo?'),
 X('Das ist wichtig, darauf kommen wir gleich ___.',['zurück','zusammen','vorbei','weiter'],'darauf zurückkommen = volver a eso.','Eso es importante, enseguida volvemos a eso.'),
 X('Haben Sie ___ Fragen? Haben Sie alles verstanden?',['noch','schon','nicht','bald'],'noch Fragen haben = tener más preguntas.','¿Tiene más preguntas? ¿Entendió todo?')
]);
EXR('m-c1-brief-aufbau',[
 X('Wir berichten ___ Herrn Braun, der sich in unserer Behandlung befand.',['über','von','an','für'],'berichten über + acusativo.','Informamos sobre el Sr. Braun, que estuvo en nuestro tratamiento.'),
 X('Der Patient ___ sich mit Dyspnoe vor.',['stellte','stellt','gestellt','stellen'],'En el informe: Präteritum, stellte sich vor.','El paciente se presentó con disnea.'),
 X('Unter dieser Therapie ___ es zu einer Besserung.',['kam','kommt','gekommen','komme'],'Präteritum: kam es zu.','Con este tratamiento hubo una mejoría.'),
 X('Wir bitten um ambulante ___ in einer Woche.',['Kontrolle','Kontrollen','kontrollieren','kontrolliert'],'um + sustantivo: Kontrolle.','Solicitamos control ambulatorio en una semana.'),
 X('',['Dyspnoe','Luftnot','Schnaufen','Atemnot-Gefühl'],'En el informe se usa el término técnico.','¿Qué escribes en un informe para «Luftnot»?')
]);
EXR('m-c1-arztbrief-abk',[
 X('',['antecedente de','sospecha de','sin hallazgos','si es necesario'],'Z. n. = Zustand nach.','¿Qué significa «Z. n.»?'),
 X('',['sospecha de','antecedente de','diagnóstico diferencial','dosis'],'V. a. = Verdacht auf.','¿Qué significa «V. a.»?'),
 X('',['si es necesario','por vía oral','por la mañana','sin hallazgos'],'b. B. = bei Bedarf.','¿Qué significa «b. B.»?'),
 X('',['mañana y noche','mañana y mediodía','solo en la noche','tres veces al día'],'1-0-1 = morgens und abends.','¿Qué significa «1-0-1»?'),
 X('',['Tachykardie','Bradykardie','Dyspnoe','Ödem'],'Herzrasen = Tachykardie.','¿Cuál es el término técnico de «Herzrasen»?')
]);

/* Simulacros de Arztbrief */
var NOTE='Entrenador de documentación: lees los datos y redactas a mano el informe de alta en 20 minutos, sin ayudas. Después comparas con el modelo y marcas la lista. No es material oficial y no garantiza tu resultado.';
var TIPS=['Escribe a mano, sin ayudas y con el reloj.','Respeta el orden: diagnósticos, anamnesis, hallazgos, evolución, medicación, plan.','Usa Präteritum y términos técnicos, y pon lo referido en Konjunktiv I.','Termina con un plan concreto para el médico de cabecera.'];
var CHK=['Incluí diagnóstico principal y secundarios.','Usé Präteritum y terminología técnica, sin lenguaje de paciente.','Resumí la anamnesis y los hallazgos relevantes sin copiar todo.','Describí tratamiento y evolución en orden.','Escribí la medicación de alta con dosis.','Cerré con un plan concreto y la fórmula de saludo.'];
function BR(c){PREPREG({id:c.id,exam:'Fachsprachprüfung (medicina)',lv:'C1',title:c.title,note:NOTE,parts:[{kind:'task',name:'Dokumentation: Arztbrief',minutes:20,prompt:c.data,tips:TIPS,model:c.brief,checklist:CHK}]});}

BR({id:'prep-doku-pneumonie',title:'Arztbrief 1: neumonía adquirida en la comunidad',
data:'Datos: Herr Walter Berger, 72 años. Ingreso del 03.03 al 08.03. Motivo: tos con expectoración purulenta, fiebre de 38,9 °C y disnea desde hace tres días. Antecedentes: hipertensión arterial, diabetes mellitus tipo 2. Hallazgos: RR 135/80, FC 98, FR 22, SpO2 91 % en aire ambiente, estertores en el lóbulo inferior derecho. Laboratorio: PCR 187 mg/l, leucocitos 14,8/nl, creatinina normal. Radiografía de tórax: infiltrado en el lóbulo inferior derecho. Evolución: amoxicilina-ácido clavulánico i.v. por tres días, luego por vía oral; afebril desde el día 3; PCR 42 mg/l al alta; SpO2 96 % en aire ambiente. Medicación habitual: ramipril 5 mg 1-0-0, metformina 1000 mg 1-0-1. Redacta el informe de alta para el médico de cabecera.',
brief:'Sehr geehrte Frau Kollegin, sehr geehrter Herr Kollege,\n\nwir berichten über Ihren Patienten Herrn Walter Berger, 72 Jahre, der sich vom 03.03. bis zum 08.03. in unserer stationären Behandlung befand.\n\nDiagnosen:\nHauptdiagnose: Ambulant erworbene Pneumonie des rechten Unterlappens\nNebendiagnosen: Arterielle Hypertonie, Diabetes mellitus Typ 2\n\nAnamnese:\nDer Patient stellte sich mit seit drei Tagen bestehendem produktivem Husten, Fieber bis 38,9 °C und Dyspnoe vor.\n\nBefunde:\nKlinisch zeigte sich ein reduzierter Allgemeinzustand bei einem Blutdruck von 135/80 mmHg, einer Herzfrequenz von 98/min, einer Atemfrequenz von 22/min und einer Sauerstoffsättigung von 91 % unter Raumluft. Auskultatorisch bestanden Rasselgeräusche über dem rechten Unterlappen. Laborchemisch fielen ein CRP von 187 mg/l und eine Leukozytose von 14,8/nl bei normaler Nierenfunktion auf. Radiologisch zeigte sich ein Infiltrat im rechten Unterlappen.\n\nTherapie und Verlauf:\nWir begannen eine intravenöse Antibiotikatherapie mit Amoxicillin/Clavulansäure, die nach drei Tagen oral fortgeführt wurde. Darunter kam es zu einer klinischen Besserung, der Patient war ab dem dritten Tag fieberfrei. Das CRP fiel auf 42 mg/l, die Sauerstoffsättigung lag bei Entlassung bei 96 % unter Raumluft.\n\nEntlassmedikation:\nAmoxicillin/Clavulansäure wie verordnet bis zum Therapieende (insgesamt sieben Tage)\nRamipril 5 mg 1-0-0\nMetformin 1000 mg 1-0-1\n\nProcedere:\nWir bitten um klinische Kontrolle und Bestimmung des CRP in einer Woche. Eine Röntgenkontrolle des Thorax empfehlen wir nach etwa sechs Wochen. Bei erneutem Fieber oder zunehmender Dyspnoe bitten wir um umgehende Wiedervorstellung.\n\nMit freundlichen kollegialen Grüßen'});

BR({id:'prep-doku-appendektomie',title:'Arztbrief 2: apendicitis aguda',
data:'Datos: Frau Mara Kessler, 23 años. Ingreso del 12.05 al 14.05. Motivo: dolor abdominal que partió alrededor del ombligo y desde hace 12 horas se localiza en la fosa ilíaca derecha, náuseas, un episodio de vómito, fiebre de 38,2 °C. Sin antecedentes ni medicación; anticonceptivo oral. Hallazgos: dolor a la palpación en el punto de McBurney, signo de Blumberg positivo, defensa localizada; leucocitos 15,6/nl, PCR 64 mg/l; test de embarazo negativo; ecografía con apéndice engrosado y no compresible. Tratamiento: apendicectomía laparoscópica el 12.05 en la noche; hallazgo intraoperatorio de apendicitis flemonosa sin perforación; antibiótico perioperatorio una sola dosis. Evolución sin complicaciones, tolerancia oral desde el primer día, heridas sin irritación. Alta el 14.05. Redacta el informe de alta.',
brief:'Sehr geehrte Frau Kollegin, sehr geehrter Herr Kollege,\n\nwir berichten über Ihre Patientin Frau Mara Kessler, 23 Jahre, die sich vom 12.05. bis zum 14.05. in unserer stationären Behandlung befand.\n\nDiagnose:\nAkute phlegmonöse Appendizitis ohne Perforation\n\nAnamnese:\nDie Patientin stellte sich mit seit zwölf Stunden bestehenden Schmerzen im rechten Unterbauch vor, die zuvor periumbilikal begonnen hatten. Zusätzlich bestanden Nausea, einmalige Emesis und Fieber bis 38,2 °C. Vorerkrankungen sind nicht bekannt, die Patientin nimmt ein orales Kontrazeptivum ein.\n\nBefunde:\nKlinisch zeigten sich ein Druckschmerz am McBurney-Punkt, ein positives Blumberg-Zeichen und eine lokalisierte Abwehrspannung. Laborchemisch bestanden eine Leukozytose von 15,6/nl und ein CRP von 64 mg/l, der Schwangerschaftstest war negativ. Sonografisch zeigte sich eine verdickte, nicht komprimierbare Appendix.\n\nTherapie und Verlauf:\nAm Aufnahmetag erfolgte die laparoskopische Appendektomie unter perioperativer Einmalgabe eines Antibiotikums. Intraoperativ fand sich eine phlegmonös veränderte Appendix ohne Perforation. Der postoperative Verlauf war komplikationslos, der Kostaufbau wurde ab dem ersten Tag problemlos vertragen, die Wunden waren reizlos. Die Patientin wurde in gutem Allgemeinzustand entlassen.\n\nEntlassmedikation:\nIbuprofen 400 mg bei Bedarf, maximal dreimal täglich nach dem Essen\nOrales Kontrazeptivum wie bisher\n\nProcedere:\nWir bitten um Wundkontrolle in einer Woche und Entfernung des Nahtmaterials, falls erforderlich. Für zwei Wochen sollte auf schweres Heben verzichtet werden. Bei Fieber, zunehmenden Bauchschmerzen oder Wundsekretion bitten wir um umgehende Vorstellung.\n\nMit freundlichen kollegialen Grüßen'});

BR({id:'prep-doku-nstemi',title:'Arztbrief 3: infarto sin elevación del ST',
data:'Datos: Herr Klaus Reuter, 61 años. Ingreso del 20.09 al 24.09. Motivo: dolor opresivo retroesternal desde hace dos horas, irradiado al brazo izquierdo, con sudoración. Factores de riesgo: hipertensión, hipercolesterolemia, tabaquismo (30 paquetes-año). Hallazgos: RR 150/90, FC 88, ECG con depresión del ST en V4 a V6, troponina elevada con aumento en el control. Coronariografía el 21.09: estenosis del 90 % en la arteria descendente anterior, tratada con un stent liberador de fármaco; resto sin estenosis relevantes. Ecocardiografía: fracción de eyección conservada (55 %). Evolución sin complicaciones. Medicación de alta: ácido acetilsalicílico 100 mg 1-0-0, ticagrelor 90 mg 1-0-1, atorvastatina 40 mg 0-0-1, bisoprolol 2,5 mg 1-0-0, ramipril 2,5 mg 1-0-0, pantoprazol 40 mg 1-0-0. Redacta el informe de alta.',
brief:'Sehr geehrte Frau Kollegin, sehr geehrter Herr Kollege,\n\nwir berichten über Ihren Patienten Herrn Klaus Reuter, 61 Jahre, der sich vom 20.09. bis zum 24.09. in unserer stationären Behandlung befand.\n\nDiagnosen:\nHauptdiagnose: Nicht-ST-Hebungsinfarkt bei koronarer Eingefäßerkrankung (RIVA)\nNebendiagnosen: Arterielle Hypertonie, Hypercholesterinämie, Nikotinabusus (30 Packungsjahre)\n\nAnamnese:\nDer Patient stellte sich mit seit zwei Stunden bestehenden retrosternalen Schmerzen mit Ausstrahlung in den linken Arm und Schweißausbruch vor.\n\nBefunde:\nKlinisch bestanden ein Blutdruck von 150/90 mmHg und eine Herzfrequenz von 88/min. Im EKG zeigten sich ST-Streckensenkungen in V4 bis V6. Das Troponin war erhöht mit Anstieg in der Verlaufskontrolle. Echokardiografisch bestand eine erhaltene linksventrikuläre Ejektionsfraktion von 55 %.\n\nTherapie und Verlauf:\nIn der Koronarangiografie vom 21.09. zeigte sich eine 90%ige Stenose des RIVA, die mittels Implantation eines medikamentenbeschichteten Stents erfolgreich behandelt wurde. Die übrigen Koronargefäße waren ohne relevante Stenosen. Der weitere Verlauf war komplikationslos. Der Patient wurde in gutem Allgemeinzustand entlassen.\n\nEntlassmedikation:\nAcetylsalicylsäure 100 mg 1-0-0\nTicagrelor 90 mg 1-0-1\nAtorvastatin 40 mg 0-0-1\nBisoprolol 2,5 mg 1-0-0\nRamipril 2,5 mg 1-0-0\nPantoprazol 40 mg 1-0-0\n\nProcedere:\nDie duale Thrombozytenaggregationshemmung sollte für zwölf Monate fortgeführt werden. Wir bitten um Kontrolle von Blutdruck, Nierenwerten und Lipidprofil in zwei Wochen sowie um eine kardiologische Anbindung. Wir haben dem Patienten dringend zur Nikotinkarenz geraten und eine kardiologische Rehabilitation empfohlen.\n\nMit freundlichen kollegialen Grüßen'});

BR({id:'prep-doku-tia',title:'Arztbrief 4: accidente isquémico transitorio',
data:'Datos: Frau Hannelore Winter, 68 años. Ingreso del 02.11 al 05.11. Motivo: debilidad del brazo derecho y dificultad para hablar durante unos 20 minutos esa mañana, ya resueltas al ingreso. Antecedentes: hipertensión arterial. Medicación habitual: amlodipino 5 mg 1-0-0. Hallazgos: sin déficit neurológico al ingreso; RR 165/95; ECG con fibrilación auricular de inicio reciente, frecuencia 95. Resonancia de cráneo sin lesión aguda; ecografía Doppler de los vasos del cuello sin estenosis relevante. LDL 140 mg/dl. Tratamiento: ácido acetilsalicílico 300 mg una vez, luego anticoagulación con apixabán; atorvastatina. Evolución sin recidiva. CHA2DS2-VASc 4 puntos. Redacta el informe de alta.',
brief:'Sehr geehrte Frau Kollegin, sehr geehrter Herr Kollege,\n\nwir berichten über Ihre Patientin Frau Hannelore Winter, 68 Jahre, die sich vom 02.11. bis zum 05.11. in unserer stationären Behandlung befand.\n\nDiagnosen:\nHauptdiagnose: Transitorische ischämische Attacke bei neu diagnostiziertem Vorhofflimmern\nNebendiagnose: Arterielle Hypertonie\n\nAnamnese:\nDie Patientin stellte sich nach einer etwa zwanzigminütigen Schwäche des rechten Arms mit Sprechstörung vor, die bei Aufnahme vollständig regredient war.\n\nBefunde:\nNeurologisch bestand bei Aufnahme kein Defizit. Der Blutdruck betrug 165/95 mmHg. Im EKG zeigte sich ein Vorhofflimmern mit einer Herzfrequenz von 95/min. Die Magnetresonanztomografie des Schädels ergab keinen Nachweis einer frischen Ischämie, die Duplexsonografie der extrakraniellen Gefäße keine relevante Stenose. Laborchemisch bestand ein LDL-Cholesterin von 140 mg/dl.\n\nTherapie und Verlauf:\nNach einmaliger Gabe von Acetylsalicylsäure 300 mg erfolgte aufgrund des Vorhofflimmerns bei einem CHA2DS2-VASc-Score von 4 die Umstellung auf eine orale Antikoagulation mit Apixaban. Zusätzlich begannen wir eine Statintherapie. Der Verlauf war ohne Rezidiv, die Patientin wurde in gutem Allgemeinzustand entlassen.\n\nEntlassmedikation:\nApixaban 5 mg 1-0-1\nAtorvastatin 40 mg 0-0-1\nAmlodipin 5 mg 1-0-0\n\nProcedere:\nWir bitten um Blutdruckkontrolle sowie um Kontrolle von Lipidprofil und Nierenwerten in vier Wochen. Die Antikoagulation sollte dauerhaft fortgeführt werden. Eine kardiologische Vorstellung zur Frequenz- beziehungsweise Rhythmuskontrolle empfehlen wir. Bei erneuten neurologischen Ausfällen sollte die Patientin sich umgehend über den Notruf vorstellen.\n\nMit freundlichen kollegialen Grüßen'});
})();
