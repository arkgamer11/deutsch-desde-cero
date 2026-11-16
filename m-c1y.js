/* Medicina C1: preparación para la Fachsprachprüfung (anamnesis, documentación, conversación médico-médico). No es material oficial. */
(function(){
var T=function(rows){return '<div class="scroll"><table>'+rows.map(function(r,i){return '<tr>'+r.map(function(c){return (i?'<td>':'<th>')+c+(i?'</td>':'</th>');}).join('')+'</tr>';}).join('')+'</table></div>';};
var X=function(t,o,w,q){return {t:t,o:o,a:0,w:w,q:q};};
var S=function(pat,es,ask,c,w1,w2){return {pat:pat,es:es,ask:ask,opts:[{de:c},{de:w1[0],fb:w1[1]},{de:w2[0],fb:w2[1]}]};};
var M=function(t,q,c,ws,w,audio){return {t:t,q:q,o:[c].concat(ws),a:0,w:w,audio:!!audio};};

REG('medico',{
decks:[
{id:'m-c1-fsp-frases',name:'Frases con hueco C1: Fachsprachprüfung',desc:'Frases típicas de la anamnesis, la documentación y la presentación del caso.',lv:'C1'},
{id:'m-c1-fsp-frases2',name:'Frases con hueco C1: explicar al paciente',desc:'Explicar exámenes, diagnósticos y pasos siguientes sin tecnicismos.',lv:'C1'}
],
cloze:{
'm-c1-fsp-frases':[
'Was ___ Sie zu uns?|führt|¿Qué lo trae por aquí?|Was führt Sie zu uns? = pregunta de apertura',
'Können Sie die Schmerzen genauer ___?|beschreiben|¿Puede describir el dolor con más precisión?|beschreiben = describir',
'___ die Schmerzen in eine andere Körperregion aus?|Strahlen|¿El dolor se irradia a otra región del cuerpo?|ausstrahlen (verbo separable)',
'Auf einer ___ von eins bis zehn: Wie stark sind die Schmerzen?|Skala|En una escala de uno a diez, ¿qué tan fuerte es el dolor?|die Skala',
'Gibt es etwas, das die Beschwerden ___ oder verschlimmert?|lindert|¿Hay algo que alivie o empeore las molestias?|lindern = aliviar',
'Sind bei Ihnen ___ bekannt, zum Beispiel gegen Medikamente?|Allergien|¿Tiene alergias conocidas, por ejemplo a medicamentos?|die Allergie, plural Allergien',
'Nehmen Sie regelmäßig Medikamente ___?|ein|¿Toma medicamentos de forma regular?|einnehmen (separable)',
'Gibt es in Ihrer Familie ___ Erkrankungen?|schwere|¿Hay enfermedades graves en su familia?|adjetivo en plural sin artículo',
'Der Patient ___ sich wegen seit drei Tagen bestehender Oberbauchschmerzen vor.|stellte|El paciente consultó por dolor en el abdomen superior de tres días de evolución.|sich vorstellen (Präteritum)',
'Die Schmerzen ___ nach fettreichen Mahlzeiten aufgetreten.|seien|El dolor habría aparecido tras comidas grasosas.|Konjunktiv I plural de sein: seien (lo dice el paciente)',
'Fieber und Schüttelfrost wurden ___.|verneint|Negó fiebre y escalofríos.|verneinen = negar',
'An Vorerkrankungen sei eine arterielle Hypertonie ___.|bekannt|Como antecedente se conoce una hipertensión arterial.|bekannt sein',
'Die vegetative Anamnese ist bis ___ eine Inappetenz unauffällig.|auf|La anamnesis por sistemas es normal salvo inapetencia.|bis auf = salvo',
'Die anamnestischen Angaben deuten am ehesten ___ eine akute Cholezystitis hin.|auf|Los datos de la anamnesis apuntan sobre todo a una colecistitis aguda.|hindeuten auf + acusativo',
'Differentialdiagnostisch kommen eine Pankreatitis und ein Ulkus in ___.|Betracht|Como diagnósticos diferenciales cabe considerar una pancreatitis y una úlcera.|in Betracht kommen',
'Zur weiteren ___ empfehle ich eine Sonographie des Abdomens.|Abklärung|Para completar el estudio recomiendo una ecografía abdominal.|die Abklärung = estudio / esclarecimiento',
'Ich möchte Ihnen Herrn Wagner ___, einen 54-jährigen Patienten.|vorstellen|Quisiera presentarle al Sr. Wagner, un paciente de 54 años.|jemanden vorstellen',
'Bei Bestätigung der Diagnose wäre eine operative Therapie ___.|indiziert|Si se confirma el diagnóstico, estaría indicado un tratamiento quirúrgico.|indiziert = indicado',
'Der Patient wurde über die geplanten Maßnahmen ___ und ist einverstanden.|aufgeklärt|Se informó al paciente sobre las medidas planificadas y está de acuerdo.|aufklären über',
'Die Frage kann ich im Moment nicht sicher beantworten; ich würde das ___.|nachschlagen|No puedo responder esa pregunta con seguridad ahora; lo consultaría.|nachschlagen = consultar en una fuente'
],
'm-c1-fsp-frases2':[
'Wir machen eine Ultraschalluntersuchung. Das ist völlig ___.|schmerzlos|Haremos una ecografía. Es totalmente indolora.|schmerzlos = sin dolor',
'Bei der Magenspiegelung wird ein dünner Schlauch über den Mund in den Magen ___.|eingeführt|En la gastroscopía se introduce un tubo delgado por la boca hasta el estómago.|einführen (participio: eingeführt)',
'Dafür müssen Sie ___ sein, das heißt, Sie dürfen vorher nichts essen.|nüchtern|Para eso debe estar en ayunas, es decir, no puede comer antes.|nüchtern = en ayunas',
'Ich vermute, dass Ihre Gallenblase ___ ist.|entzündet|Sospecho que su vesícula está inflamada.|entzündet = inflamado',
'Um sicherzugehen, nehmen wir Ihnen noch Blut ___.|ab|Para estar seguros, además le sacaremos sangre.|Blut abnehmen (separable)',
'Machen Sie sich bitte keine ___, wir kümmern uns um Sie.|Sorgen|Por favor no se preocupe, nos ocupamos de usted.|sich Sorgen machen',
'Ich kann gut ___, dass Sie beunruhigt sind.|verstehen|Puedo entender bien que esté inquieto.|frase de empatía',
'Sobald die Ergebnisse ___, besprechen wir das weitere Vorgehen.|vorliegen|En cuanto estén los resultados, conversamos los pasos a seguir.|vorliegen = estar disponible',
'Sie bekommen ein Mittel gegen die Schmerzen über die ___.|Vene|Recibirá un medicamento para el dolor por la vena.|über die Vene = por vía intravenosa, en lenguaje simple',
'Haben Sie noch ___ dazu?|Fragen|¿Tiene alguna pregunta al respecto?|siempre cierra preguntando',
'Wir müssen Sie zur Beobachtung ___ aufnehmen.|stationär|Tenemos que hospitalizarlo para observación.|stationär aufnehmen = hospitalizar',
'Das Röntgenbild zeigt, dass der Knochen ___ ist.|gebrochen|La radiografía muestra que el hueso está fracturado.|lenguaje simple para Fraktur',
'Möglicherweise müssen wir die Gallenblase ___ entfernen.|operativ|Posiblemente tengamos que extirpar la vesícula mediante una operación.|operativ entfernen',
'Ich erkläre Ihnen jetzt, wie die Untersuchung ___.|abläuft|Ahora le explico cómo transcurre el examen.|ablaufen (separable, en subordinada va junto)'
]
},
lessons:[
{id:'m-c1-fsp',lv:'C1',title:'Cómo es la Fachsprachprüfung',sub:'Tres partes de 20 minutos y qué se evalúa',html:
'<p>La Fachsprachprüfung (FSP) comprueba que puedes ejercer en alemán con un nivel de lenguaje médico C1. <b>No evalúa tus conocimientos médicos</b>, sino cómo te comunicas. La organiza la Ärztekammer de cada estado federal: el esquema general es el mismo, pero los detalles cambian (por ejemplo, algunas cámaras añaden una prueba de terminología o dan más tiempo para escribir). Confirma siempre las condiciones en el sitio de la cámara donde rendirás.</p>'+
T([['Parte','Duración habitual','Qué haces','Con qué lenguaje'],
['1. Arzt-Patienten-Gespräch','20 min','Anamnesis completa a un paciente simulado; al final le explicas tu sospecha y los próximos pasos y respondes sus preguntas.','Lenguaje cotidiano, sin tecnicismos'],
['2. Dokumentation','20 min','Escribes la anamnesis en un formulario o como informe breve para un colega.','Términos técnicos, frases completas'],
['3. Arzt-Arzt-Gespräch','20 min','Presentas el caso a un médico (Oberarzt) y respondes sus preguntas.','Términos técnicos, registro profesional']])+
'<h3>Lo que más pesa</h3><ul><li><b>Comprender</b> lo que dice el paciente, también cuando habla rápido, se queja o se desvía.</li><li><b>Cambiar de registro:</b> «Blinddarmentzündung» con el paciente, «Appendizitis» con el colega.</li><li><b>Estructura:</b> una anamnesis ordenada y un informe con secciones claras.</li><li><b>Reaccionar:</b> empatía, preguntas de aclaración y honestidad cuando no sabes algo.</li></ul>'+
'<h3>Plan de trabajo en esta app</h3><ol><li>Mazo «Término técnico ↔ lenguaje del paciente» y «Vocabulario de la anamnesis completa».</li><li>Lecciones de anamnesis, documentación y presentación del caso, con sus ejercicios.</li><li>Simulaciones C1 en Practicar → Simulador de conversación.</li><li>Simulacros de Fachsprachprüfung con cronómetro: 20 minutos por parte.</li></ol>'},
{id:'m-c1-anamnese',lv:'C1',title:'La anamnesis completa, paso a paso',sub:'Orden fijo y preguntas modelo',html:
'<p>Sigue siempre el mismo orden. Así no olvidas apartados y luego documentas más rápido.</p>'+
T([['Apartado','Preguntas modelo'],
['Apertura','Guten Tag, mein Name ist …, ich bin der diensthabende Arzt. Ich würde gern mit Ihnen das Aufnahmegespräch führen. Sind Sie einverstanden?'],
['Datos','Wie heißen Sie? Könnten Sie das bitte buchstabieren? Wann sind Sie geboren? Wie groß und wie schwer sind Sie?'],
['Motivo','Was führt Sie zu uns? Seit wann haben Sie die Beschwerden?'],
['Dolor','Wo genau tut es weh? Wie würden Sie den Schmerz beschreiben: stechend, drückend, brennend, dumpf? Strahlt er aus? Wie stark ist er auf einer Skala von eins bis zehn? Was lindert oder verstärkt ihn? Ist das plötzlich oder langsam aufgetreten?'],
['Síntomas asociados','Haben Sie Übelkeit, Erbrechen, Fieber, Atemnot, Schwindel bemerkt?'],
['Vegetative Anamnese','Wie ist Ihr Appetit? Hat sich Ihr Gewicht verändert? Haben Sie Probleme beim Stuhlgang oder beim Wasserlassen? Schlafen Sie gut? Schwitzen Sie nachts?'],
['Antecedentes','Leiden Sie an chronischen Erkrankungen, zum Beispiel Bluthochdruck oder Zuckerkrankheit? Sind Sie schon einmal operiert worden?'],
['Medicamentos','Nehmen Sie regelmäßig Medikamente ein? Welche, in welcher Dosierung und wie oft?'],
['Alergias','Haben Sie Allergien, zum Beispiel gegen Medikamente oder Pflaster? Wie äußert sich das?'],
['Noxen','Rauchen Sie? Wie viel und seit wann? Trinken Sie Alkohol? Nehmen Sie Drogen?'],
['Familia','Gibt es in Ihrer Familie wichtige Erkrankungen, etwa Krebs, Herzinfarkt oder Schlaganfall? Leben Ihre Eltern noch?'],
['Social','Was machen Sie beruflich? Sind Sie verheiratet? Haben Sie Kinder? Wohnen Sie allein?']])+
'<h3>Reaccionar al paciente</h3>'+T([['Situación','Qué decir'],
['Tiene miedo','Ich kann gut verstehen, dass Sie sich Sorgen machen. Wir kümmern uns um Sie.'],
['Tiene dolor','Sie bekommen gleich etwas gegen die Schmerzen. Ich brauche nur noch ein paar Informationen.'],
['No entendiste','Entschuldigung, das habe ich nicht verstanden. Könnten Sie das bitte wiederholen?'],
['Usa una palabra que no conoces','Was meinen Sie genau mit …? Könnten Sie das anders beschreiben?'],
['Se desvía','Darauf kommen wir gleich zurück. Zunächst würde ich gern wissen, …'],
['Pregunta si es grave','Das kann ich noch nicht sicher sagen. Zuerst müssen wir einige Untersuchungen machen.']])+
'<h3>Cierre</h3><p>Resume, explica tu sospecha <b>en lenguaje simple</b>, anuncia los exámenes y pregunta si hay dudas:</p>'+
eg('Ich habe den Verdacht, dass Ihre Gallenblase entzündet ist. Wir nehmen Ihnen Blut ab und machen einen Ultraschall. Haben Sie noch Fragen?','Sospecho que su vesícula está inflamada. Le sacaremos sangre y haremos una ecografía. ¿Tiene alguna pregunta?')},
{id:'m-c1-laien',lv:'C1',title:'Dos registros: paciente y colega',sub:'Términos técnicos y cómo explicar exámenes',html:
'<p>En la parte 1 el paciente puede preguntar «Was ist das?» si usas un tecnicismo. En las partes 2 y 3 se espera el término técnico.</p>'+
T([['Con el paciente','Con el colega'],
['Bluthochdruck','arterielle Hypertonie'],['Zuckerkrankheit','Diabetes mellitus'],['Herzinfarkt','Myokardinfarkt'],['Schlaganfall','Apoplex / Insult'],
['Lungenentzündung','Pneumonie'],['Blinddarmentzündung','Appendizitis'],['Gallensteine','Cholelithiasis'],['Magengeschwür','Ulcus ventriculi'],
['Atemnot','Dyspnoe'],['Übelkeit und Erbrechen','Nausea und Emesis'],['Durchfall','Diarrhö'],['Verstopfung','Obstipation'],
['Sodbrennen','Pyrosis'],['Schwindel','Vertigo'],['Ohnmacht','Synkope'],['Gelbsucht','Ikterus'],['Blut im Urin','Hämaturie'],['Knochenbruch','Fraktur']])+
'<h3>Explicar un examen en lenguaje simple</h3>'+T([['Examen','Explicación para el paciente'],
['Sonographie','Das ist eine Ultraschalluntersuchung. Ich fahre mit einem Schallkopf über Ihren Bauch. Das tut nicht weh und ist ungefährlich.'],
['EKG','Wir kleben Elektroden auf Ihre Brust und zeichnen die Herzströme auf. Das dauert nur wenige Minuten.'],
['CT','Das ist eine spezielle Röntgenuntersuchung, bei der Sie in einer Röhre liegen und Schichtbilder gemacht werden. Manchmal spritzen wir dafür ein Kontrastmittel.'],
['Gastroskopie','Das ist eine Magenspiegelung. Wir führen einen dünnen, biegsamen Schlauch mit einer Kamera über den Mund in den Magen. Sie bekommen dafür ein Beruhigungsmittel.'],
['Koloskopie','Das ist eine Darmspiegelung. Vorher müssen Sie ein Abführmittel trinken, damit der Darm sauber ist.'],
['Blutabnahme','Wir nehmen Ihnen Blut ab, um die Entzündungswerte und die Leberwerte zu kontrollieren.'],
['Biopsie','Wir entnehmen eine kleine Gewebeprobe und lassen sie unter dem Mikroskop untersuchen.']])+
'<p><b>Fórmulas útiles:</b> «Das bedeutet, dass …», «Einfach gesagt: …», «Das ist ein Fachwort für …».</p>'},
{id:'m-c1-doku',lv:'C1',title:'La Dokumentation: escribir la anamnesis',sub:'Frases hechas para cada sección',html:
'<p>Escribes para un colega: términos técnicos, frases completas y orden fijo. Lo que <b>dice el paciente</b> se suele escribir en Konjunktiv I («Die Schmerzen <b>seien</b> …», «Er <b>habe</b> …») o con «Der Patient berichtet / gibt an / klagt über …».</p>'+
T([['Sección','Frases hechas'],
['Datos','Herr/Frau X ist ein(e) …-jährige(r) Patient(in), der/die sich wegen … vorstellte.'],
['Molestia actual','Der Patient berichtet über seit … bestehende … Schmerzen. Die Schmerzen seien plötzlich aufgetreten, hätten einen stechenden Charakter und würden in … ausstrahlen. Die Schmerzintensität liege bei … von 10.'],
['Síntomas asociados','Begleitend bestünden Nausea und Inappetenz. Fieber, Emesis und Dyspnoe wurden verneint.'],
['Vegetative Anamnese','Die vegetative Anamnese sei unauffällig bis auf …'],
['Antecedentes','An Vorerkrankungen seien … bekannt. Der Patient sei … an … operiert worden (Z. n. Appendektomie 2010).'],
['Medicamentos','Der Patient nehme regelmäßig … (Dosis, Häufigkeit) ein.'],
['Alergias','Es bestehe eine Allergie gegen … mit … / Allergien seien nicht bekannt.'],
['Noxen','Nikotinabusus von ca. … Packungsjahren. Alkohol trinke er gelegentlich. Drogenkonsum wurde verneint.'],
['Familia','In der Familienanamnese fänden sich … (Vater: Myokardinfarkt mit 60 Jahren).'],
['Social','Der Patient sei verheiratet, habe zwei Kinder und arbeite als …'],
['Sospecha','Die anamnestischen Angaben deuten am ehesten auf … hin.'],
['Diferenciales','Differentialdiagnostisch kommen … und … in Betracht.'],
['Plan','Zur weiteren Abklärung empfehle ich: körperliche Untersuchung, Labor (Blutbild, CRP, …), Sonographie … Sollte sich der Verdacht bestätigen, wäre … indiziert.']])+
'<h3>Konjunktiv I: las formas que más usarás</h3>'+T([['Infinitivo','er/sie','Plural (si coincide con el indicativo, usa Konjunktiv II)'],
['sein','sei','seien'],['haben','habe','hätten'],['werden','werde','würden'],['können','könne','könnten'],['nehmen','nehme','nähmen / würden nehmen'],['bestehen','bestehe','bestünden / würden bestehen']])+
'<p><b>Consejo:</b> si el Konjunktiv I te frena, alterna con «Der Patient gibt an, dass …» + indicativo. Es correcto y más seguro que una forma mal construida.</p>'},
{id:'m-c1-arztarzt',lv:'C1',title:'Arzt-Arzt-Gespräch: presentar el caso',sub:'Estructura, preguntas típicas y cómo salir de un apuro',html:
'<h3>Estructura de la presentación</h3><ol><li><b>Inicio:</b> «Darf ich Ihnen einen neuen Patienten vorstellen?»</li><li><b>Identificación y motivo:</b> «Herr Wagner ist ein 54-jähriger Patient, der sich wegen seit gestern bestehender kolikartiger Oberbauchschmerzen vorstellte.»</li><li><b>Detalles relevantes:</b> carácter, irradiación, desencadenantes, síntomas asociados.</li><li><b>Antecedentes, medicación, alergias, Noxen, familia, social:</b> solo lo relevante.</li><li><b>Sospecha y diferenciales:</b> «Ich gehe von … aus. Differentialdiagnostisch denke ich an …»</li><li><b>Plan:</b> «Ich würde folgende Maßnahmen vorschlagen: …»</li></ol>'+
'<h3>Preguntas típicas del Oberarzt</h3>'+T([['Pregunta','Cómo responder'],
['Was ist Ihre Verdachtsdiagnose und was spricht dafür?','Meine Verdachtsdiagnose lautet … Dafür sprechen … und …'],
['Welche Differentialdiagnosen kommen in Betracht?','In Betracht kommen …, … und … Dagegen spricht allerdings, dass …'],
['Welche Untersuchungen ordnen Sie an?','Zunächst eine körperliche Untersuchung, dann Labor mit … sowie eine Sonographie.'],
['Was erwarten Sie im Labor?','Ich erwarte erhöhte Entzündungsparameter, also eine Leukozytose und ein erhöhtes CRP.'],
['Wie behandeln Sie den Patienten?','Ich würde den Patienten stationär aufnehmen, Nahrungskarenz anordnen, Flüssigkeit und Analgetika intravenös geben und …'],
['Was bedeutet …? / Erklären Sie den Begriff …','Darunter versteht man … / Das ist die Bezeichnung für …'],
['Wie klären Sie den Patienten über … auf?','Ich würde ihm erklären, dass …, und auf folgende Risiken hinweisen: Blutung, Infektion, …']])+
'<h3>Si no sabes o no entendiste</h3>'+T([['Situación','Fórmula'],
['No entendiste','Entschuldigung, könnten Sie die Frage bitte wiederholen?'],
['No conoces el término','Der Begriff ist mir im Deutschen nicht geläufig. Meinen Sie …?'],
['No sabes','Das kann ich im Moment nicht sicher beantworten. Ich würde es nachschlagen oder einen Kollegen fragen.'],
['Necesitas tiempo','Lassen Sie mich kurz überlegen.'],
['Te corriges','Entschuldigung, ich korrigiere mich: …']])+
'<p>Reconocer un límite con una frase correcta puntúa mejor que inventar o quedarse en silencio.</p>'},
{id:'m-c1-abk',lv:'C1',title:'Abreviaturas del día a día clínico',sub:'Las que verás en informes y oirás en la visita',html:
'<p>En la Dokumentation puedes usar las abreviaturas habituales; en la conversación con el paciente, nunca.</p>'+
T([['Abreviatura','Significa','Español'],
['Z. n.','Zustand nach','antecedente de / estado posterior a'],
['V. a.','Verdacht auf','sospecha de'],
['DD','Differentialdiagnose','diagnóstico diferencial'],
['o. B.','ohne Befund','sin hallazgos'],
['o. p. B.','ohne pathologischen Befund','sin hallazgos patológicos'],
['AZ / EZ','Allgemeinzustand / Ernährungszustand','estado general / nutricional'],
['RR','Blutdruck (Riva-Rocci)','presión arterial'],
['HF / AF','Herzfrequenz / Atemfrequenz','frecuencia cardíaca / respiratoria'],
['BZ','Blutzucker','glicemia'],
['KHK','koronare Herzkrankheit','enfermedad coronaria'],
['pAVK','periphere arterielle Verschlusskrankheit','enfermedad arterial periférica'],
['TVT','tiefe Venenthrombose','trombosis venosa profunda'],
['LAE','Lungenarterienembolie','embolia pulmonar'],
['HWI','Harnwegsinfekt','infección urinaria'],
['VHF','Vorhofflimmern','fibrilación auricular'],
['i. v. / p. o. / s. c.','intravenös / per os / subkutan','vía intravenosa / oral / subcutánea'],
['b. B.','bei Bedarf','según necesidad (SOS)'],
['ggf.','gegebenenfalls','si procede'],
['ED','Erstdiagnose','primer diagnóstico'],
['ITS / ZNA','Intensivstation / Zentrale Notaufnahme','UCI / servicio de urgencias']])+
eg('54-jähriger Patient, Z. n. Appendektomie 2010, V. a. akute Cholezystitis, DD Pankreatitis.','Paciente de 54 años, antecedente de apendicectomía en 2010, sospecha de colecistitis aguda, diferencial: pancreatitis.')},
{id:'m-c1-untersuchung',lv:'C1',title:'Examen físico: órdenes y hallazgos',sub:'Qué decir al paciente y cómo anotarlo',html:
'<h3>Instrucciones al paciente</h3>'+T([['Alemán','Español'],
['Machen Sie bitte den Oberkörper frei.','Descúbrase el torso, por favor.'],
['Legen Sie sich bitte auf den Rücken.','Acuéstese boca arriba, por favor.'],
['Atmen Sie tief ein und aus.','Inspire y espire profundo.'],
['Halten Sie bitte kurz die Luft an.','Mantenga el aire un momento.'],
['Sagen Sie mir bitte, wenn es wehtut.','Avíseme si le duele.'],
['Ich taste jetzt Ihren Bauch ab.','Ahora voy a palpar su abdomen.'],
['Ich höre jetzt Ihre Lunge ab.','Ahora voy a auscultar sus pulmones.'],
['Folgen Sie bitte meinem Finger mit den Augen.','Siga mi dedo con los ojos.'],
['Sie können sich wieder anziehen.','Puede volver a vestirse.']])+
'<h3>Cómo se anota un hallazgo normal</h3>'+T([['Sistema','Texto típico'],
['General','Patient in gutem AZ und EZ, wach, zu allen Qualitäten orientiert.'],
['Corazón','Herztöne rein, rhythmisch, keine pathologischen Geräusche.'],
['Pulmón','Vesikuläratmen beidseits, keine Rasselgeräusche, sonorer Klopfschall.'],
['Abdomen','Bauchdecke weich, kein Druckschmerz, keine Abwehrspannung, Darmgeräusche regelrecht, Nierenlager frei.'],
['Extremidades','Keine Ödeme, periphere Pulse beidseits tastbar.'],
['Neurológico','Pupillen isokor, prompte Lichtreaktion, kein fokal-neurologisches Defizit.']])+
'<h3>Hallazgos patológicos frecuentes</h3>'+eg('Druckschmerz im rechten Oberbauch mit positivem Murphy-Zeichen, keine Abwehrspannung.','Dolor a la presión en el hipocondrio derecho con signo de Murphy positivo, sin resistencia muscular.')+eg('Feinblasige Rasselgeräusche rechts basal, dort gedämpfter Klopfschall.','Crépitos finos en la base derecha, con matidez a la percusión en esa zona.')}
],
texts:[
{id:'m-c1-fsp-anamnese',lv:'C1',title:'FSP Teil 1: Anamnesegespräch',sub:'Diálogo modelo · dolor abdominal',lines:[
['Arzt','Guten Tag, mein Name ist Rojas, ich bin der diensthabende Arzt. Ich würde gern das Aufnahmegespräch mit Ihnen führen.','Buenas tardes, mi nombre es Rojas, soy el médico de turno. Quisiera hacerle la entrevista de ingreso.'],
['Patient','Guten Tag. Ja, bitte, ich habe furchtbare Bauchschmerzen.','Buenas tardes. Sí, por favor, tengo un dolor de estómago terrible.'],
['Arzt','Das tut mir leid. Sie bekommen gleich etwas dagegen. Wo genau tut es weh und seit wann?','Lo siento. Enseguida recibirá algo para eso. ¿Dónde le duele exactamente y desde cuándo?'],
['Patient','Hier oben rechts, seit gestern Abend. Es kam nach dem Abendessen, wir hatten Schweinebraten.','Aquí arriba a la derecha, desde ayer en la noche. Empezó después de la cena; comimos asado de cerdo.'],
['Arzt','Wie würden Sie den Schmerz beschreiben, und strahlt er irgendwohin aus?','¿Cómo describiría el dolor? ¿Se irradia hacia algún lado?'],
['Patient','Es kommt in Wellen, wie Krämpfe. Und es zieht in die rechte Schulter.','Viene en oleadas, como calambres. Y se va hacia el hombro derecho.'],
['Arzt','Haben Sie außerdem Übelkeit, Erbrechen oder Fieber bemerkt? Hat sich Ihr Stuhlgang oder Ihr Urin verändert?','¿Ha notado además náuseas, vómitos o fiebre? ¿Han cambiado sus deposiciones o su orina?'],
['Patient','Mir ist übel, und ich habe einmal erbrochen. Fieber habe ich nicht gemessen. Der Urin ist irgendwie dunkler.','Tengo náuseas y vomité una vez. No me medí la fiebre. La orina está como más oscura.'],
['Arzt','Leiden Sie an chronischen Erkrankungen, und nehmen Sie regelmäßig Medikamente ein?','¿Padece enfermedades crónicas? ¿Toma medicamentos de forma regular?'],
['Patient','Ich habe Bluthochdruck, dafür nehme ich Ramipril, fünf Milligramm morgens. Und ich bin gegen Penicillin allergisch.','Tengo la presión alta; para eso tomo ramipril, cinco miligramos en la mañana. Y soy alérgico a la penicilina.'],
['Arzt','Danke. Ich habe den Verdacht, dass Ihre Gallenblase entzündet ist, vermutlich durch Gallensteine. Wir nehmen Ihnen Blut ab und machen einen Ultraschall. Haben Sie dazu Fragen?','Gracias. Sospecho que su vesícula está inflamada, probablemente por cálculos. Le sacaremos sangre y haremos una ecografía. ¿Tiene preguntas?'],
['Patient','Muss ich operiert werden?','¿Me tienen que operar?'],
['Arzt','Das kann ich noch nicht sicher sagen. Wenn sich der Verdacht bestätigt, ist eine Operation oft sinnvoll. Wir besprechen das in Ruhe, sobald die Ergebnisse vorliegen.','Todavía no puedo decirlo con seguridad. Si la sospecha se confirma, una operación suele ser conveniente. Lo conversaremos con calma cuando estén los resultados.']]},
{id:'m-c1-fsp-doku',lv:'C1',title:'FSP Teil 2: Dokumentation',sub:'Texto modelo · informe de la anamnesis',lines:[
['','Herr Wagner ist ein 54-jähriger Patient, der sich wegen seit dem Vorabend bestehender kolikartiger Schmerzen im rechten Oberbauch vorstellte.','El Sr. Wagner es un paciente de 54 años que consultó por dolor tipo cólico en el hipocondrio derecho desde la noche anterior.'],
['','Die Schmerzen seien postprandial nach einer fettreichen Mahlzeit aufgetreten und würden in die rechte Schulter ausstrahlen.','El dolor habría aparecido después de una comida grasosa y se irradiaría al hombro derecho.'],
['','Begleitend bestünden Nausea und einmalige Emesis. Der Urin sei dunkler als gewöhnlich. Fieber sei nicht gemessen worden.','Se acompaña de náuseas y un episodio de vómito. La orina sería más oscura de lo habitual. No se midió la temperatura.'],
['','An Vorerkrankungen sei eine arterielle Hypertonie bekannt, die mit Ramipril 5 mg 1-0-0 behandelt werde.','Como antecedente se conoce una hipertensión arterial tratada con ramipril 5 mg 1-0-0.'],
['','Es bestehe eine Penicillinallergie.','Presenta alergia a la penicilina.'],
['','Die anamnestischen Angaben deuten am ehesten auf eine akute Cholezystitis bei Cholelithiasis hin.','Los datos de la anamnesis apuntan sobre todo a una colecistitis aguda por colelitiasis.'],
['','Differentialdiagnostisch kommen eine Choledocholithiasis, eine akute Pankreatitis sowie ein Ulcus duodeni in Betracht.','Como diagnósticos diferenciales cabe considerar una coledocolitiasis, una pancreatitis aguda y una úlcera duodenal.'],
['','Zur weiteren Abklärung empfehle ich eine körperliche Untersuchung, eine Laboruntersuchung (Blutbild, CRP, Leberwerte, Lipase) sowie eine Sonographie des Abdomens.','Para completar el estudio recomiendo examen físico, laboratorio (hemograma, PCR, pruebas hepáticas, lipasa) y ecografía abdominal.'],
['','Sollte sich der Verdacht bestätigen, wäre eine laparoskopische Cholezystektomie indiziert.','Si se confirma la sospecha, estaría indicada una colecistectomía laparoscópica.']]},
{id:'m-c1-fsp-arztarzt',lv:'C1',title:'FSP Teil 3: Arzt-Arzt-Gespräch',sub:'Diálogo modelo · presentar el caso al Oberarzt',lines:[
['Assistenzarzt','Guten Tag, Herr Dr. Krüger. Darf ich Ihnen einen neuen Patienten vorstellen?','Buenas tardes, Dr. Krüger. ¿Puedo presentarle un paciente nuevo?'],
['Oberarzt','Ja, bitte.','Sí, por favor.'],
['Assistenzarzt','Herr Wagner ist ein 54-jähriger Patient, der sich wegen seit gestern Abend bestehender kolikartiger Schmerzen im rechten Oberbauch mit Ausstrahlung in die rechte Schulter vorstellte.','El Sr. Wagner es un paciente de 54 años que consultó por dolor tipo cólico en el hipocondrio derecho desde ayer en la noche, irradiado al hombro derecho.'],
['Oberarzt','Gibt es Begleitsymptome?','¿Hay síntomas acompañantes?'],
['Assistenzarzt','Ja, Nausea und einmalige Emesis. Außerdem berichtet er über dunklen Urin. An Vorerkrankungen ist eine arterielle Hypertonie bekannt, außerdem besteht eine Penicillinallergie.','Sí, náuseas y un episodio de vómito. Además refiere orina oscura. Como antecedente tiene hipertensión arterial y es alérgico a la penicilina.'],
['Oberarzt','Was ist Ihre Verdachtsdiagnose, und was spricht dafür?','¿Cuál es su diagnóstico presuntivo y qué lo apoya?'],
['Assistenzarzt','Ich gehe von einer akuten Cholezystitis aus. Dafür sprechen die Lokalisation, der kolikartige Charakter, die Ausstrahlung und der Beginn nach einer fettreichen Mahlzeit.','Pienso en una colecistitis aguda. Lo apoyan la localización, el carácter cólico, la irradiación y el inicio tras una comida grasosa.'],
['Oberarzt','Woran denken Sie wegen des dunklen Urins?','¿En qué piensa por la orina oscura?'],
['Assistenzarzt','An eine Choledocholithiasis mit Cholestase. Deshalb würde ich Bilirubin und die Cholestaseparameter bestimmen und sonographisch auf erweiterte Gallenwege achten.','En una coledocolitiasis con colestasis. Por eso pediría bilirrubina y parámetros de colestasis y buscaría dilatación de la vía biliar en la ecografía.'],
['Oberarzt','Einverstanden. Wie gehen Sie therapeutisch vor?','De acuerdo. ¿Cómo procede con el tratamiento?'],
['Assistenzarzt','Stationäre Aufnahme, Nahrungskarenz, intravenöse Flüssigkeit und Analgesie. Bei der Antibiotikawahl ist die Penicillinallergie zu beachten. Anschließend würde ich die Chirurgie zur Cholezystektomie hinzuziehen.','Hospitalización, ayuno, hidratación y analgesia intravenosas. Al elegir el antibiótico hay que considerar la alergia a la penicilina. Después llamaría a cirugía para la colecistectomía.']]},
{id:'m-c1-aufklaerung-gastro',lv:'C1',title:'Aufklärung: Magenspiegelung',sub:'Diálogo modelo · explicar un examen sin tecnicismos',lines:[
['Ärztin','Frau Schulz, wir möchten bei Ihnen eine Magenspiegelung machen. Darf ich Ihnen erklären, wie das abläuft?','Sra. Schulz, queremos hacerle una endoscopía digestiva alta. ¿Puedo explicarle cómo es?'],
['Patientin','Ja, bitte. Ich habe ein bisschen Angst davor.','Sí, por favor. Me da un poco de miedo.'],
['Ärztin','Das ist ganz verständlich. Wir führen einen dünnen, biegsamen Schlauch mit einer kleinen Kamera über den Mund in den Magen ein. So können wir die Schleimhaut direkt ansehen.','Es muy comprensible. Introducimos por la boca hasta el estómago un tubo delgado y flexible con una pequeña cámara. Así podemos ver directamente la mucosa.'],
['Patientin','Tut das weh?','¿Duele?'],
['Ärztin','Nein. Sie bekommen vorher ein Beruhigungsmittel und schlafen währenddessen. Die Untersuchung dauert nur etwa zehn Minuten.','No. Antes recibe un sedante y duerme durante el procedimiento. El examen dura solo unos diez minutos.'],
['Patientin','Gibt es Risiken?','¿Hay riesgos?'],
['Ärztin','Komplikationen sind selten. In sehr seltenen Fällen kann es zu einer Blutung oder einer Verletzung der Magenwand kommen. Durch das Beruhigungsmittel dürfen Sie danach kein Auto fahren.','Las complicaciones son raras. En casos muy raros puede haber un sangrado o una lesión de la pared del estómago. Por el sedante no puede manejar después.'],
['Patientin','Muss ich etwas beachten?','¿Tengo que tener algo en cuenta?'],
['Ärztin','Sie müssen nüchtern sein: Bitte essen Sie ab Mitternacht nichts mehr. Wenn Sie einverstanden sind, unterschreiben Sie bitte hier. Haben Sie noch Fragen?','Debe estar en ayunas: por favor no coma nada desde la medianoche. Si está de acuerdo, firme aquí, por favor. ¿Tiene más preguntas?']]}
],
tests:[
{s:'voc',l:'C1',q:'¿Qué término técnico corresponde a «Atemnot»?',o:['Dyspnoe','Dysphagie','Dysurie','Diarrhö'],a:0,w:'Dyspnoe = dificultad para respirar. Dysphagie = al tragar; Dysurie = al orinar.'},
{s:'voc',l:'C1',q:'¿Cómo le dices «Obstipation» a un paciente?',o:['Verstopfung','Durchfall','Sodbrennen','Schwindel'],a:0,w:'Obstipation = Verstopfung (estreñimiento).'},
{s:'voc',l:'C1',q:'¿Qué significa «Z. n. Appendektomie»?',o:['Antecedente de apendicectomía','Sospecha de apendicitis','Apendicectomía planificada','Sin apendicitis'],a:0,w:'Z. n. = Zustand nach: el paciente ya fue operado.'},
{s:'voc',l:'C1',q:'¿Qué abarca la «vegetative Anamnese»?',o:['Sueño, apetito, peso, deposiciones, orina','Solo los medicamentos','Las enfermedades de la familia','El trabajo del paciente'],a:0,w:'Son las funciones generales del cuerpo.'},
{s:'gra',l:'C1',q:'Completa la frase',t:'Der Patient gibt an, die Schmerzen ___ seit drei Tagen.',o:['bestünden','bestanden haben','besteht','bestehend'],a:0,w:'Estilo indirecto en plural: Konjunktiv II como sustituto (bestünden).'},
{s:'gra',l:'C1',q:'Completa la frase',t:'Die anamnestischen Angaben deuten am ehesten ___ eine Pneumonie hin.',o:['auf','an','zu','für'],a:0,w:'hindeuten auf + acusativo.'},
{s:'gra',l:'C1',q:'Completa la frase',t:'Differentialdiagnostisch ___ eine Lungenembolie in Betracht.',o:['kommt','zieht','nimmt','steht'],a:0,w:'in Betracht kommen (la enfermedad es sujeto); «in Betracht ziehen» lo hace el médico.'},
{s:'gra',l:'C1',q:'Completa la frase',t:'Herr Braun stellte sich wegen seit zwei Tagen ___ Fiebers vor.',o:['bestehenden','bestehendes','bestanden','besteht'],a:0,w:'wegen + genitivo: bestehenden Fiebers.'},
{s:'lec',l:'C1',q:'¿Qué indica el informe?',t:'Abdomen weich, Druckschmerz im rechten Unterbauch, Loslassschmerz positiv, keine Abwehrspannung. Nierenlager frei.',o:['Dolor en la fosa ilíaca derecha con rebote, sin defensa','Abdomen normal','Dolor en ambas fosas renales','Defensa muscular generalizada'],a:0,w:'Loslassschmerz = dolor de rebote; Nierenlager frei = puñopercusión negativa.'},
{s:'lec',l:'C1',q:'¿Cuál es el plan?',t:'V. a. TVT links. Empfehlung: Kompressionssonographie, D-Dimere, ggf. Beginn einer Antikoagulation.',o:['Ecografía con compresión, dímero D y eventualmente anticoagular','Operar de inmediato','Dar de alta sin estudio','Radiografía de tórax'],a:0,w:'V. a. TVT = sospecha de trombosis venosa profunda; ggf. = si procede.'},
{s:'oir',l:'C1',q:'¿Qué pregunta el Oberarzt?',t:'Welche Differentialdiagnosen kommen bei diesem Patienten in Betracht, und was spricht dagegen?',o:['Qué diagnósticos diferenciales hay y qué los descarta','Qué medicamentos toma','Cuándo se le da el alta','Quién lo operó'],a:0,w:'«Was spricht dagegen?» = qué habla en contra.'},
{s:'oir',l:'C1',q:'¿Qué dice el paciente?',t:'Seit ein paar Wochen muss ich nachts ständig raus zum Wasserlassen, und tagsüber bin ich total schlapp.',o:['Orina mucho de noche y está agotado de día','No puede orinar','Duerme muy bien','Tiene dolor al orinar'],a:0,w:'«nachts raus zum Wasserlassen» = Nykturie; «schlapp» = sin fuerzas (coloquial).'}
],
sims:[
{id:'sim-c1-fsp-anamnese',lv:'C1',title:'FSP parte 1: anamnesis completa',role:'Eres el médico de turno',intro:'Paciente simulada con tos y fiebre. Recorre la anamnesis en orden, reacciona con empatía y explica al final tu sospecha sin tecnicismos.',steps:[
 S('Guten Tag, Herr Doktor.','Buenas tardes, doctor.','Preséntate y explica qué vas a hacer.','Guten Tag, mein Name ist Rojas, ich bin der diensthabende Arzt. Ich würde gern das Aufnahmegespräch mit Ihnen führen. Was führt Sie zu uns?',['Hallo, was ist los?','Demasiado informal y sin presentarte.'],['Guten Tag. Ziehen Sie sich bitte aus.','Te saltaste la presentación y la anamnesis.']),
 S('Ich habe seit vier Tagen Husten und hohes Fieber. Ich fühle mich richtig elend.','Tengo tos y fiebre alta desde hace cuatro días. Me siento pésimo.','Muestra empatía y profundiza en la tos.','Das tut mir leid. Ist der Husten trocken, oder haben Sie Auswurf? Wenn ja, welche Farbe hat er?',['Husten ist nicht schlimm.','Minimizas la queja del paciente.'],['Haben Sie Hämoptysen oder purulentes Sputum?','Tecnicismos: con el paciente di «Auswurf» y «Blut im Auswurf».']),
 S('Ja, gelblich-grün. Und beim Einatmen sticht es rechts in der Brust.','Sí, amarillo verdoso. Y al inspirar me da una puntada a la derecha en el pecho.','Pregunta por dificultad respiratoria y otros síntomas.','Bekommen Sie schlecht Luft, zum Beispiel beim Treppensteigen? Haben Sie Schüttelfrost oder Nachtschweiß bemerkt?',['Stechen ist normal.','No investigas un síntoma relevante.'],['Sind Sie verheiratet?','La anamnesis social va después; primero completa la molestia actual.']),
 S('Ja, beim Treppensteigen bin ich sofort außer Atem. Und gestern Nacht hatte ich Schüttelfrost.','Sí, al subir escaleras me quedo sin aire enseguida. Y anoche tuve escalofríos.','Pasa a la anamnesis vegetativa.','Wie ist Ihr Appetit? Hat sich Ihr Gewicht verändert, und haben Sie Probleme beim Wasserlassen oder beim Stuhlgang?',['Okay. Auf Wiedersehen.','Falta casi toda la anamnesis.'],['Wie ist Ihre vegetative Anamnese?','El paciente no conoce ese término: haz las preguntas concretas.']),
 S('Appetit habe ich keinen. Sonst ist alles wie immer.','No tengo apetito. Lo demás está como siempre.','Pregunta por enfermedades previas y operaciones.','Leiden Sie an chronischen Erkrankungen, zum Beispiel Zuckerkrankheit oder Bluthochdruck? Und sind Sie schon einmal operiert worden?',['Haben Sie Diabetes mellitus Typ 2 oder eine arterielle Hypertonie?','Con el paciente usa Zuckerkrankheit y Bluthochdruck.'],['Sie sind sicher gesund.','No supongas: pregunta.']),
 S('Ich habe Zucker, seit zehn Jahren. Dafür nehme ich Metformin, zweimal am Tag. Operiert wurde ich am Blinddarm.','Tengo azúcar desde hace diez años. Para eso tomo metformina dos veces al día. Me operaron del apéndice.','Pregunta por otros medicamentos y alergias.','Nehmen Sie außer Metformin noch andere Medikamente ein? Und haben Sie Allergien, zum Beispiel gegen Antibiotika?',['Metformin ist gut.','No aporta y no sigues la estructura.'],['Welche Noxen haben Sie?','«Noxen» es jerga médica: pregunta por tabaco y alcohol con palabras simples, y después de alergias.']),
 S('Nein, sonst nichts. Und Allergien habe ich keine.','No, nada más. Y no tengo alergias.','Pregunta por tabaco y alcohol.','Rauchen Sie? Wenn ja, wie viel und seit wann? Und wie viel Alkohol trinken Sie?',['Rauchen ist verboten.','No es una pregunta y suena a reproche.'],['Sie rauchen doch nicht, oder?','Pregunta sugestiva: formula de forma neutra.']),
 S('Eine Schachtel am Tag, seit dreißig Jahren. Alkohol nur am Wochenende ein Bier.','Una cajetilla al día desde hace treinta años. Alcohol, solo una cerveza el fin de semana.','Pregunta por familia y situación social.','Gibt es in Ihrer Familie wichtige Erkrankungen? Und darf ich fragen, was Sie beruflich machen und ob Sie allein leben?',['Das ist viel zu viel!','Juzgar al paciente rompe la relación; la consejería viene después.'],['Gut, dann sind wir fertig.','Faltan antecedentes familiares y sociales.']),
 S('Mein Vater hatte Lungenkrebs. Ich bin Busfahrer und lebe mit meiner Frau zusammen. Was habe ich denn, Herr Doktor?','Mi padre tuvo cáncer de pulmón. Soy chofer de bus y vivo con mi esposa. ¿Qué tengo, doctor?','Explica tu sospecha y los próximos pasos en lenguaje simple.','Ich habe den Verdacht, dass Sie eine Lungenentzündung haben. Um sicherzugehen, hören wir Ihre Lunge ab, nehmen Blut ab und machen ein Röntgenbild. Haben Sie dazu Fragen?',['Sie haben eine ambulant erworbene Pneumonie mit pleuritischer Komponente.','Demasiado técnico para el paciente.'],['Das weiß ich nicht.','Debes dar una sospecha y explicar el plan.']),
 S('Ist das etwas Schlimmes? Wegen meinem Vater mache ich mir Sorgen.','¿Es algo grave? Por lo de mi padre estoy preocupado.','Responde con empatía y sin prometer de más.','Ich verstehe Ihre Sorge gut. Im Moment spricht alles für eine Entzündung, die sich gut behandeln lässt. Das Röntgenbild hilft uns, andere Ursachen auszuschließen.',['Keine Sorge, Krebs ist es auf keinen Fall.','No puedes descartarlo aún: no prometas lo que no sabes.'],['Das kann auch Krebs sein.','Verdad a medias dicha sin tacto: genera miedo innecesario.'])
],end:'Recorriste molestia actual, anamnesis vegetativa, antecedentes, medicación, alergias, hábitos, familia y social, y cerraste explicando en lenguaje simple.'},
{id:'sim-c1-fsp-arztarzt',lv:'C1',title:'FSP parte 3: presentar el caso',role:'Eres el médico asistente',intro:'Presentas al Oberarzt al paciente con sospecha de neumonía. Usa términos técnicos, sé ordenado y reconoce con honestidad lo que no sabes.',steps:[
 S('Was haben Sie für mich?','¿Qué tiene para mí?','Abre la presentación con identificación y motivo.','Ich möchte Ihnen Herrn Becker vorstellen, einen 58-jährigen Patienten, der sich wegen seit vier Tagen bestehenden produktiven Hustens und Fiebers vorstellte.',['Da ist ein Mann mit Husten.','Falta identificación, edad y precisión.'],['Herr Becker hat eine Lungenentzündung.','Empiezas por la conclusión y con término para pacientes.']),
 S('Welche Begleitsymptome bestehen?','¿Qué síntomas acompañantes hay?','Responde con términos técnicos.','Er berichtet über Belastungsdyspnoe, atemabhängige Thoraxschmerzen rechts, Schüttelfrost und Inappetenz. Der Auswurf sei gelblich-grün.',['Er bekommt schlecht Luft und hat keinen Hunger.','Correcto pero en registro de paciente: usa Dyspnoe, Inappetenz.'],['Keine.','Sí los hay: disnea, dolor pleurítico, escalofríos.']),
 S('Relevante Vorerkrankungen und Noxen?','¿Antecedentes relevantes y hábitos?','Resume solo lo relevante.','Es besteht ein Diabetes mellitus Typ 2 unter Metformin sowie ein Nikotinabusus von dreißig Packungsjahren. Z. n. Appendektomie. Allergien sind nicht bekannt.',['Er raucht viel und hat Zucker.','Impreciso y coloquial.'],['Das habe ich nicht gefragt.','Son apartados obligatorios de la anamnesis.']),
 S('Wie lautet Ihre Verdachtsdiagnose, und was spricht dafür?','¿Cuál es su diagnóstico presuntivo y qué lo apoya?','Da el diagnóstico y fundamenta.','Ich gehe von einer ambulant erworbenen Pneumonie aus. Dafür sprechen das Fieber, der purulente Auswurf, die atemabhängigen Schmerzen und die Dyspnoe.',['Vielleicht eine Erkältung.','Infravalora el cuadro y no fundamenta.'],['Das muss das Labor entscheiden.','Se espera que formules una sospecha propia.']),
 S('An welche Differentialdiagnosen denken Sie, gerade bei diesem Raucher?','¿En qué diagnósticos diferenciales piensa, justamente en este fumador?','Nombra diferenciales pertinentes.','Differentialdiagnostisch kommen ein Bronchialkarzinom, eine exazerbierte COPD und eine Lungenembolie in Betracht, zumal die Familienanamnese für Lungenkrebs positiv ist.',['Keine anderen.','Siempre debes ofrecer diferenciales.'],['Vielleicht ein Herzinfarkt oder ein Beinbruch.','No son coherentes con el cuadro.']),
 S('Gut. Welchen Score verwenden Sie, um über die stationäre Aufnahme zu entscheiden?','Bien. ¿Qué score usa para decidir la hospitalización?','No recuerdas el nombre exacto: responde con honestidad profesional.','Der Name fällt mir im Moment nicht ein. Ich würde es nachschlagen; in die Entscheidung würde ich Bewusstseinslage, Atemfrequenz, Blutdruck und Alter einbeziehen.',['Den Müller-Score.','No inventes: es peor que reconocerlo.'],['…','El silencio no puntúa: usa una fórmula para ganar tiempo o reconocer el límite.']),
 S('Sie meinen den CRB-65. Wie gehen Sie nun weiter vor?','Se refiere al CRB-65. ¿Cómo sigue ahora?','Expón el plan diagnóstico y terapéutico.','Genau, vielen Dank. Ich würde eine körperliche Untersuchung, Labor mit Blutbild und CRP sowie ein Röntgen-Thorax veranlassen und anschließend eine kalkulierte antibiotische Therapie beginnen.',['Ich gebe ihm Tabletten und schicke ihn nach Hause.','Sin diagnóstico ni criterio de gravedad.'],['Das entscheiden Sie.','Se espera que propongas un plan.'])
],end:'Presentaste con estructura, usaste términos técnicos, diste diferenciales y reconociste un vacío con una fórmula profesional.'},
{id:'sim-c1-aufklaerung-ct',lv:'C1',title:'Explicar una tomografía con contraste',role:'Eres el médico',intro:'Informa a una paciente sobre una tomografía con medio de contraste: qué es, riesgos, preparación y consentimiento, todo en lenguaje simple.',steps:[
 S('Der Kollege hat gesagt, ich brauche ein CT. Was ist das eigentlich?','El colega dijo que necesito un CT. ¿Qué es eso?','Explica el examen sin tecnicismos.','Das ist eine spezielle Röntgenuntersuchung. Sie liegen auf einer Liege, die durch einen Ring fährt, und dabei entstehen genaue Schichtbilder von Ihrem Bauch.',['Eine Computertomographie ist ein bildgebendes Schnittbildverfahren.','Correcto pero incomprensible para la paciente.'],['Das ist kompliziert, das müssen Sie nicht wissen.','La paciente tiene derecho a entender.']),
 S('Und wozu brauche ich dieses Kontrastmittel?','¿Y para qué necesito ese medio de contraste?','Explica para qué sirve y cómo se administra.','Das Kontrastmittel spritzen wir über eine Vene. Damit sind die Organe und Gefäße auf den Bildern besser zu erkennen.',['Ohne Grund.','Respuesta sin contenido.'],['Zur besseren Kontrastierung der parenchymatösen Organe.','Tecnicismos innecesarios.']),
 S('Kann dabei etwas passieren?','¿Puede pasar algo?','Menciona los riesgos y pregunta lo necesario.','Meistens wird es gut vertragen. Manchmal spürt man ein Wärmegefühl, selten kommt es zu einer allergischen Reaktion. Haben Sie schon einmal Kontrastmittel bekommen, und sind Ihre Nieren und Ihre Schilddrüse gesund?',['Nein, nichts.','No existe un procedimiento sin riesgos: debes informar.'],['Sie könnten daran sterben.','Alarmista y sin proporción.']),
 S('Nein, noch nie. Mit den Nieren hatte ich nie Probleme. Muss ich etwas vorbereiten?','No, nunca. Con los riñones nunca he tenido problemas. ¿Tengo que preparar algo?','Da las indicaciones de preparación.','Bitte essen Sie vier Stunden vorher nichts. Wir kontrollieren vorher noch Ihre Nierenwerte im Blut. Nach der Untersuchung sollten Sie viel trinken.',['Nein, kommen Sie einfach.','Faltan ayuno, control de función renal e hidratación.'],['Das sagt Ihnen die Schwester.','Informar es tarea del médico.']),
 S('Gut, das habe ich verstanden.','Bien, eso lo entendí.','Pide el consentimiento y ofrece resolver dudas.','Wenn Sie einverstanden sind, unterschreiben Sie bitte diese Einwilligung. Haben Sie noch Fragen, oder soll ich etwas noch einmal erklären?',['Unterschreiben Sie hier.','Falta comprobar el acuerdo y ofrecer aclaraciones.'],['Dann fangen wir sofort an.','Sin consentimiento firmado no corresponde.'])
],end:'Explicaste el examen, el contraste, los riesgos y la preparación, y pediste el consentimiento ofreciendo aclarar dudas.'}
]
});

EXR('m-c1-fsp',[
 X('',['La comunicación en alemán, no los conocimientos médicos','Los conocimientos de farmacología','Solo la gramática escrita','La velocidad al examinar'],'La FSP es una prueba de lenguaje médico; el conocimiento clínico se evalúa en otra instancia.','¿Qué evalúa la Fachsprachprüfung?'),
 X('',['Conversación con el paciente, documentación y conversación con un médico','Examen escrito de opción múltiple y entrevista','Solo una anamnesis','Tres casos escritos'],'Tres partes, habitualmente de 20 minutos cada una.','¿Qué partes tiene habitualmente?'),
 X('',['En lenguaje cotidiano, sin tecnicismos','Con términos en latín','Con abreviaturas clínicas','En inglés médico'],'El paciente debe entenderte; los tecnicismos van con el colega.','¿Cómo debes hablar con el paciente simulado?'),
 X('',['En el sitio de la Ärztekammer del estado donde rendirás','En cualquier foro','No hace falta confirmarlas','Solo el día del examen'],'Los detalles varían entre estados federales.','¿Dónde confirmas las condiciones exactas?')
]);
EXR('m-c1-anamnese',[
 X('Was ___ Sie zu uns?',['führt','bringt an','kommt','macht'],'Fórmula fija de apertura.'),
 X('___ der Schmerz in den Rücken aus?',['Strahlt','Strahlen','Ausstrahlt','Gestrahlt'],'ausstrahlen es separable: Strahlt … aus?'),
 X('Nehmen Sie regelmäßig Medikamente ___?',['ein','an','auf','zu'],'Medikamente einnehmen.'),
 X('Sind Sie schon einmal operiert ___?',['worden','geworden','werden','gewesen'],'Pasiva en perfecto: operiert worden.'),
 X('',['Was meinen Sie genau mit «Zucker»?','Das Wort gibt es nicht.','Sprechen Sie bitte Hochdeutsch!','Das ist egal.'],'Pedir aclaración con cortesía es parte de lo que se evalúa.','El paciente usa una palabra que no entiendes. ¿Qué dices?'),
 X('Ich kann gut verstehen, dass Sie sich Sorgen ___.',['machen','haben','tun','nehmen'],'sich Sorgen machen = preocuparse.')
]);
EXR('m-c1-laien',[
 X('',['Bluthochdruck','Hypertonie','Hypotonie','Hochblut'],'Con el paciente: Bluthochdruck.','¿Cómo dices «arterielle Hypertonie» al paciente?'),
 X('',['Dyspnoe','Dysurie','Dysphagie','Diarrhö'],'Atemnot = Dyspnoe.','¿Qué término usas con el colega para «Atemnot»?'),
 X('Bei der Magenspiegelung führen wir einen dünnen ___ über den Mund ein.',['Schlauch','Schlüssel','Schnitt','Schrank'],'der Schlauch = tubo flexible.'),
 X('Für die Untersuchung müssen Sie ___ sein.',['nüchtern','betrunken','schwanger','wach'],'nüchtern = en ayunas.'),
 X('',['Gelbsucht','Gelbfieber','Gallenstein','Gelenkschmerz'],'Ikterus = Gelbsucht.','¿Cómo dices «Ikterus» al paciente?')
]);
EXR('m-c1-doku',[
 X('Die Schmerzen ___ plötzlich aufgetreten.',['seien','sind gewesen','sein','waren gewesen'],'Estilo indirecto: Konjunktiv I plural de sein.'),
 X('Fieber und Nachtschweiß wurden ___.',['verneint','verboten','vermieden','verneinen'],'verneinen = negar; pasiva: wurden verneint.'),
 X('An Vorerkrankungen ___ ein Diabetes mellitus bekannt.',['sei','habe','werde','seie'],'Konjunktiv I de sein en singular: sei.'),
 X('Die Angaben deuten am ehesten auf eine Appendizitis ___.',['hin','an','zu','aus'],'hindeuten auf: «deuten … auf … hin».'),
 X('Zur weiteren ___ empfehle ich eine Sonographie.',['Abklärung','Aufklärung','Erklärung','Verklärung'],'Abklärung = estudio diagnóstico; Aufklärung = información al paciente.'),
 X('Sollte sich der Verdacht bestätigen, ___ eine Operation indiziert.',['wäre','sei','ist gewesen','würde'],'Condición hipotética: Konjunktiv II (wäre).')
]);
EXR('m-c1-arztarzt',[
 X('Darf ich Ihnen einen neuen Patienten ___?',['vorstellen','darstellen','vorlegen','aufstellen'],'jemanden vorstellen = presentar a alguien.'),
 X('Meine Verdachtsdiagnose ___ akute Pankreatitis.',['lautet','heißt sich','nennt','bedeutet'],'Die Diagnose lautet … = el diagnóstico es …'),
 X('Dafür ___ die gürtelförmigen Schmerzen und die erhöhte Lipase.',['sprechen','sagen','reden','meinen'],'dafür sprechen = hablar a favor.'),
 X('',['Das kann ich im Moment nicht sicher beantworten; ich würde es nachschlagen.','Keine Ahnung.','Das ist eine dumme Frage.','(inventar una respuesta)'],'Reconocer el límite con una fórmula profesional es lo correcto.','No sabes la respuesta a una pregunta del Oberarzt. ¿Qué dices?'),
 X('Ich würde den Patienten stationär ___.',['aufnehmen','annehmen','einnehmen','mitnehmen'],'stationär aufnehmen = hospitalizar.')
]);
EXR('m-c1-abk',[
 X('',['Verdacht auf','Vorsicht an','Verlauf ab','Vor allem'],'V. a. = Verdacht auf (sospecha de).','¿Qué significa «V. a.»?'),
 X('',['Zustand nach','Zeichen negativ','Zur Nacht','Zusatz nötig'],'Z. n. = Zustand nach.','¿Qué significa «Z. n.»?'),
 X('',['sin hallazgos','con hallazgos graves','pendiente','según necesidad'],'o. B. = ohne Befund.','¿Qué significa «o. B.»?'),
 X('',['tiefe Venenthrombose','transitorische Verwirrtheit','Tuberkulosetest','Tachykardie ventrikulär'],'TVT = trombosis venosa profunda.','¿Qué significa «TVT»?'),
 X('',['según necesidad','dos veces al día','en ayunas','antes de dormir'],'b. B. = bei Bedarf.','¿Qué significa «b. B.» en una indicación?')
]);
EXR('m-c1-untersuchung',[
 X('Machen Sie bitte den Oberkörper ___.',['frei','auf','aus','los'],'sich / etwas freimachen = descubrirse.'),
 X('Ich höre jetzt Ihre Lunge ___.',['ab','an','zu','auf'],'abhören = auscultar.'),
 X('Abdomen weich, kein Druckschmerz, keine ___.',['Abwehrspannung','Abwehrkraft','Anspannung','Spannkraft'],'Abwehrspannung = defensa muscular.'),
 X('Über beiden Lungen ___ ohne Rasselgeräusche.',['Vesikuläratmen','Ventilatmen','Vesikelatem','Verschlussatmen'],'Vesikuläratmen = murmullo vesicular.'),
 X('Patient wach und zu allen Qualitäten ___.',['orientiert','organisiert','ordiniert','orientierend'],'zu allen Qualitäten orientiert = orientado en todas las esferas.')
]);

var NOTE='Simulacro de práctica con el esquema habitual de la Fachsprachprüfung: conversación con el paciente, documentación y conversación con un médico, 20 minutos cada una. No es material oficial ni garantiza tu resultado: la duración y las condiciones exactas dependen de la Ärztekammer de cada estado federal. La terminología se corrige sola; en las otras partes te evalúas tú con la lista de criterios.';
PREPREG({id:'prep-fsp-2',exam:'Fachsprachprüfung (medicina)',lv:'C1',title:'Simulacro FSP 2: dolor abdominal',note:NOTE,parts:[
 {kind:'mc',name:'Terminología: técnico ↔ paciente',items:[
  M('Cholelithiasis','¿Cómo se lo dices a un paciente?','Gallensteine',['Nierensteine','Gallenblasenentzündung','Gelbsucht'],'Cholelithiasis = Gallensteine.'),
  M('Der Patient klagt über «Sodbrennen».','¿Qué escribes en la documentación?','Pyrosis',['Pruritus','Dysphagie','Meläna'],'Sodbrennen = Pyrosis.'),
  M('Synkope','¿Cómo se lo dices a un paciente?','Ohnmacht',['Schwindel','Schlaganfall','Herzrasen'],'Synkope = Ohnmacht / kurze Bewusstlosigkeit.'),
  M('«Ich musste Blut spucken beim Husten.»','¿Qué término técnico corresponde?','Hämoptyse',['Hämatemesis','Hämaturie','Epistaxis'],'Sangre al toser = Hämoptyse; al vomitar = Hämatemesis.'),
  M('Z. n. Cholezystektomie 2015, V. a. Choledocholithiasis.','¿Qué se afirma?','Fue colecistectomizado en 2015 y se sospecha un cálculo en el colédoco',['Se planea una colecistectomía','Tiene colecistitis desde 2015','No tiene antecedentes'],'Z. n. = antecedente; V. a. = sospecha de.'),
  M('Abdomen: Druckschmerz im Epigastrium, keine Abwehrspannung, Darmgeräusche regelrecht.','¿Qué describe?','Dolor a la presión en epigastrio, sin defensa, ruidos normales',['Abdomen en tabla','Ausencia de ruidos intestinales','Examen normal'],'Abwehrspannung = defensa; regelrecht = normal.'),
  M('Nykturie','¿Cómo lo preguntas a un paciente?','Müssen Sie nachts zum Wasserlassen aufstehen?',['Haben Sie Schmerzen beim Wasserlassen?','Ist Ihr Urin dunkel?','Schwitzen Sie nachts?'],'Nykturie = orinar de noche.'),
  M('Welche Noxen bestehen?','¿Qué te pregunta el Oberarzt?','Por tabaco, alcohol y drogas',['Por las alergias','Por los medicamentos','Por los antecedentes familiares'],'Noxen = hábitos tóxicos.')
 ]},
 {kind:'task',name:'Parte 1: Arzt-Patienten-Gespräch',minutes:20,prompt:'Paciente: Frau Petra Hoffmann, 47 años, profesora. Consulta por dolor intenso en la parte superior del abdomen desde esta mañana, en cinturón hacia la espalda, con náuseas y vómitos repetidos. Anoche estuvo en una fiesta y bebió bastante vino. Antecedentes: cálculos biliares conocidos, hipotiroidismo (L-Thyroxin 75 µg). Alergia: yodo (erupción). Fuma 10 cigarrillos al día. Padre con diabetes. Casada, dos hijos. Haz en voz alta la anamnesis completa y, al final, explícale tu sospecha y los próximos pasos en lenguaje simple. La paciente está asustada y pregunta: «Ist das gefährlich?».',tips:['Sigue el orden: motivo, dolor, síntomas asociados, anamnesis vegetativa, antecedentes, medicamentos, alergias, hábitos, familia, social.','Toma notas: las necesitarás para la parte 2.','Usa palabras de paciente: Bauchspeicheldrüse, no Pankreas.','Responde a su miedo antes de seguir preguntando.'],
  model:'Guten Tag, Frau Hoffmann. Mein Name ist …, ich bin der diensthabende Arzt und würde gern das Aufnahmegespräch mit Ihnen führen. Was führt Sie zu uns?\n\nDas tut mir leid, Sie bekommen gleich etwas gegen die Schmerzen. Wo genau tut es weh, und seit wann? Wie würden Sie den Schmerz beschreiben? Strahlt er aus, zum Beispiel in den Rücken? Wie stark ist er auf einer Skala von eins bis zehn? Gibt es etwas, das ihn lindert oder verstärkt?\n\nHaben Sie Übelkeit oder mussten Sie erbrechen? Haben Sie Fieber bemerkt? Was haben Sie gestern gegessen und getrunken?\n\nWie ist Ihr Appetit sonst? Hat sich Ihr Gewicht verändert? Gibt es Auffälligkeiten beim Stuhlgang oder beim Wasserlassen?\n\nLeiden Sie an chronischen Erkrankungen? Sind Sie schon einmal operiert worden? Nehmen Sie regelmäßig Medikamente ein, und in welcher Dosierung? Haben Sie Allergien, und wie äußern sie sich?\n\nRauchen Sie? Wie viel Alkohol trinken Sie normalerweise? Gibt es in Ihrer Familie wichtige Erkrankungen? Was machen Sie beruflich, und mit wem leben Sie zusammen?\n\nVielen Dank. Ich habe den Verdacht, dass Ihre Bauchspeicheldrüse entzündet ist. Das kann durch Gallensteine oder durch Alkohol ausgelöst werden. Ich verstehe gut, dass Sie sich Sorgen machen. Es ist eine Erkrankung, die wir ernst nehmen und im Krankenhaus behandeln, aber in den meisten Fällen heilt sie gut aus. Wir nehmen Ihnen jetzt Blut ab und machen einen Ultraschall vom Bauch. Sie bekommen Flüssigkeit und Schmerzmittel über die Vene. Haben Sie noch Fragen?',
  checklist:['Me presenté y expliqué el objetivo de la conversación.','Recorrí todos los apartados de la anamnesis.','Usé lenguaje de paciente, sin tecnicismos.','Reaccioné con empatía a su dolor y a su miedo.','Expliqué mi sospecha y los próximos pasos y pregunté si tenía dudas.','Me mantuve dentro de los 20 minutos.']},
 {kind:'task',name:'Parte 2: Dokumentation',minutes:20,prompt:'Con tus notas de la parte 1, escribe a mano la documentación para un colega: datos de la paciente, molestia actual, síntomas asociados, anamnesis vegetativa, antecedentes, medicación, alergias, hábitos, antecedentes familiares y sociales, diagnóstico presuntivo, diagnósticos diferenciales y plan. Frases completas y términos técnicos.',tips:['Usa «Die Patientin berichtet …» y Konjunktiv I para lo que ella refiere.','Cambia al término técnico: Pankreatitis, Nausea, Emesis, Hypothyreose.','Termina con sospecha, diferenciales y plan.','Sin diccionario ni teléfono, como en el examen (salvo que tu cámara permita un diccionario médico).'],
  model:'Frau Petra Hoffmann ist eine 47-jährige Patientin, die sich wegen seit dem Morgen bestehender starker Oberbauchschmerzen vorstellte.\n\nDie Patientin berichtet, die Schmerzen seien plötzlich aufgetreten, hätten einen gürtelförmigen Charakter und würden in den Rücken ausstrahlen. Die Schmerzintensität liege bei 8 von 10. Begleitend bestünden Nausea und mehrmalige Emesis. Am Vorabend habe sie größere Mengen Wein getrunken. Fieber wurde verneint.\n\nDie vegetative Anamnese sei bis auf Inappetenz unauffällig.\n\nAn Vorerkrankungen seien eine Cholelithiasis sowie eine Hypothyreose bekannt. Die Patientin nehme L-Thyroxin 75 µg 1-0-0 ein. Es bestehe eine Jodallergie mit Exanthem.\n\nNoxen: Nikotinabusus von ca. 10 Zigaretten täglich, Alkoholkonsum gelegentlich. Familienanamnese: Vater mit Diabetes mellitus. Sozialanamnese: Lehrerin, verheiratet, zwei Kinder.\n\nDie anamnestischen Angaben deuten am ehesten auf eine akute Pankreatitis hin, a. e. biliärer oder äthyltoxischer Genese. Differentialdiagnostisch kommen eine akute Cholezystitis, ein Ulcus ventriculi bzw. duodeni sowie ein Hinterwandinfarkt in Betracht.\n\nZur weiteren Abklärung empfehle ich: körperliche Untersuchung, Labor (Blutbild, CRP, Lipase, Leber- und Cholestaseparameter, Elektrolyte), EKG und Abdomensonographie. Bei Bestätigung: stationäre Aufnahme, Nahrungskarenz, intravenöse Flüssigkeitsgabe und Analgesie. Wegen der Jodallergie ist bei einer möglichen Kontrastmittelgabe Vorsicht geboten.',
  checklist:['Incluí todos los apartados en orden.','Usé términos técnicos en lugar de lenguaje de paciente.','Marqué lo referido por la paciente (Konjunktiv I o «gibt an»).','Escribí sospecha, diferenciales y plan.','Mencioné la alergia y su relevancia.','Terminé en 20 minutos.']},
 {kind:'task',name:'Parte 3: Arzt-Arzt-Gespräch',minutes:20,prompt:'Presenta a Frau Hoffmann a un Oberarzt en voz alta. Después responde estas preguntas: «Was spricht für Ihre Verdachtsdiagnose?», «Welche Differentialdiagnosen kommen in Betracht?», «Welcher Laborwert ist entscheidend?», «Wie therapieren Sie?», «Was müssen Sie wegen der Allergie beachten?», «Was ist eine ERCP?» (si no lo sabes, dilo con una fórmula profesional).',tips:['Empieza con «Darf ich Ihnen eine neue Patientin vorstellen?».','Presenta en dos minutos: lo relevante, no todo.','Fundamenta con «Dafür spricht …» y «Dagegen spricht …».','Si no sabes: «Das kann ich im Moment nicht sicher beantworten …».'],
  model:'Darf ich Ihnen eine neue Patientin vorstellen? Frau Hoffmann ist eine 47-jährige Patientin, die sich wegen seit heute Morgen bestehender gürtelförmiger Oberbauchschmerzen mit Ausstrahlung in den Rücken vorstellte. Begleitend bestehen Nausea und mehrmalige Emesis. Am Vorabend hat sie größere Mengen Alkohol konsumiert. An Vorerkrankungen sind eine Cholelithiasis und eine Hypothyreose bekannt, außerdem besteht eine Jodallergie.\n\nIch gehe von einer akuten Pankreatitis aus. Dafür sprechen der gürtelförmige Schmerzcharakter, die Ausstrahlung in den Rücken, die Emesis sowie die beiden Risikofaktoren Gallensteine und Alkohol.\n\nDifferentialdiagnostisch kommen eine akute Cholezystitis, ein perforiertes Ulkus und ein Hinterwandinfarkt in Betracht. Deshalb würde ich auch ein EKG schreiben.\n\nEntscheidend ist die Lipase, die bei einer Pankreatitis auf mehr als das Dreifache der Norm erhöht ist.\n\nTherapeutisch würde ich die Patientin stationär aufnehmen, großzügig intravenös Flüssigkeit geben, eine ausreichende Analgesie sicherstellen und den Verlauf engmaschig überwachen.\n\nWegen der Jodallergie müsste man bei einem CT mit jodhaltigem Kontrastmittel vorsichtig sein und Alternativen prüfen.\n\nEine ERCP ist eine endoskopische Untersuchung der Gallenwege und des Pankreasgangs, bei der zum Beispiel Gallengangssteine entfernt werden können.',
  checklist:['Abrí con una fórmula de presentación.','Presenté lo relevante con términos técnicos y en orden.','Fundamenté la sospecha y nombré diferenciales.','Propuse estudios y tratamiento.','Respondí o reconocí con una fórmula profesional lo que no sabía.','Hablé con fluidez, sin leer.']}
]});

})();
