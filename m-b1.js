/* Medicina B1 */
REG('medico',{
decks:[
{id:'m-b1-anamnese',name:'Anamnesis y antecedentes',desc:'Antecedentes, hábitos y datos del paciente.',lv:'B1'},
{id:'m-b1-koerper',name:'Órganos y sistemas',desc:'Anatomía esencial para describir síntomas.',lv:'B1'},
{id:'m-b1-frases',name:'Frases con hueco B1: anamnesis',desc:'Preguntas y explicaciones de una consulta completa.',lv:'B1'}
],
raw:{
'm-b1-anamnese':[
'Vorerkrankung|enfermedad previa|die|die Vorerkrankungen|Haben Sie Vorerkrankungen?|¿Tiene enfermedades previas?',
'Beschwerden|molestias / síntomas|die|(solo plural)|Seit wann bestehen die Beschwerden?|¿Desde cuándo existen las molestias?',
'Unverträglichkeit|intolerancia|die|die Unverträglichkeiten|Gibt es Unverträglichkeiten gegen Medikamente?|¿Hay intolerancias a medicamentos?',
'Familienanamnese|antecedentes familiares|die||In der Familienanamnese gibt es Diabetes.|En los antecedentes familiares hay diabetes.',
'Operation|operación|die|die Operationen|Wurden Sie schon einmal operiert? Welche Operationen hatten Sie?|¿Lo han operado alguna vez? ¿Qué operaciones ha tenido?',
'Schwangerschaft|embarazo|die|die Schwangerschaften|Besteht die Möglichkeit einer Schwangerschaft?|¿Existe la posibilidad de un embarazo?',
'Raucher|fumador|der|die Raucher|Sind Sie Raucher?|¿Es usted fumador?',
'Alkoholkonsum|consumo de alcohol|der||Wie hoch ist Ihr Alkoholkonsum?|¿Cómo es su consumo de alcohol?',
'Gewicht|peso|das||Ich habe in letzter Zeit viel Gewicht verloren.|Últimamente he perdido mucho peso.',
'Größe|estatura / talla|die|die Größen|Wie groß sind Sie? Ihre Größe bitte.|¿Cuánto mide? Su estatura, por favor.',
'Dauermedikation|medicación permanente|die||Welche Dauermedikation nehmen Sie ein?|¿Qué medicación permanente toma?',
'Krankengeschichte|historia clínica|die|die Krankengeschichten|Die Krankengeschichte ist ausführlich dokumentiert.|La historia clínica está documentada con detalle.'
],
'm-b1-koerper':[
'Niere|riñón|die|die Nieren|Die Niere filtert das Blut.|El riñón filtra la sangre.',
'Leber|hígado|die|die Lebern|Die Leber ist ein wichtiges Stoffwechselorgan.|El hígado es un órgano metabólico importante.',
'Darm|intestino|der|die Därme|Der Darm verdaut die Nahrung.|El intestino digiere los alimentos.',
'Gelenk|articulación|das|die Gelenke|Das Gelenk ist geschwollen.|La articulación está hinchada.',
'Knochen|hueso|der|die Knochen|Der Knochen ist gebrochen.|El hueso está fracturado.',
'Muskel|músculo|der|die Muskeln|Der Muskel ist verspannt.|El músculo está contracturado.',
'Haut|piel|die|die Häute|Die Haut ist trocken und gerötet.|La piel está seca y enrojecida.',
'Schilddrüse|tiroides|die|die Schilddrüsen|Die Schilddrüse produziert Hormone.|La tiroides produce hormonas.',
'Gehirn|cerebro|das|die Gehirne|Das Gehirn steuert den Körper.|El cerebro controla el cuerpo.',
'Blase|vejiga|die|die Blasen|Die Blase ist voll.|La vejiga está llena.',
'Wirbelsäule|columna vertebral|die|die Wirbelsäulen|Die Wirbelsäule ist belastet.|La columna vertebral está sobrecargada.',
'Kreislauf|circulación|der|die Kreisläufe|Mein Kreislauf ist instabil.|Mi circulación es inestable.'
]
},
cloze:{
'm-b1-frases':[
'Haben Sie Vorerkrankungen oder nehmen Sie regelmäßig ___?|Medikamente|¿Tiene enfermedades previas o toma medicamentos regularmente?|plural de Medikament',
'Seit wann ___ die Beschwerden?|bestehen|¿Desde cuándo existen las molestias?|bestehen, plural',
'Der Schmerz strahlt in den linken Arm ___.|aus|El dolor se irradia al brazo izquierdo.|verbo separable ausstrahlen',
'Ich werde Ihnen Blut ___.|abnehmen|Voy a tomarle sangre.|werden + infinitivo; verbo separable',
'Sie dürfen vor der Untersuchung nichts ___.|essen|No debe comer nada antes del examen.|dürfen + infinitivo',
'Bitte machen Sie den Oberkörper ___.|frei|Por favor, descúbrase el torso.|den Oberkörper freimachen'
]
},
texts:[
{id:'m-b1-notaufnahme',lv:'B1',title:'Anamnese in der Notaufnahme',sub:'Diálogo · dolor torácico',lines:[
['Ärztin','Was führt Sie zu uns?','¿Qué lo trae por aquí?'],
['Patient','Ich habe seit heute Morgen starke Schmerzen in der Brust.','Desde esta mañana tengo un dolor fuerte en el pecho.'],
['Ärztin','Strahlt der Schmerz irgendwohin aus?','¿El dolor se irradia hacia algún lado?'],
['Patient','Ja, in den linken Arm, und mir ist schwindlig.','Sí, al brazo izquierdo, y estoy mareado.'],
['Ärztin','Haben Sie Vorerkrankungen, zum Beispiel Bluthochdruck oder Diabetes?','¿Tiene enfermedades previas, por ejemplo hipertensión o diabetes?'],
['Patient','Ich habe Bluthochdruck und nehme dagegen jeden Morgen eine Tablette.','Tengo hipertensión y por eso tomo una pastilla cada mañana.'],
['Ärztin','Wir schreiben jetzt ein EKG und nehmen Ihnen Blut ab.','Ahora haremos un ECG y le tomaremos sangre.']
]},
{id:'m-b1-triage',lv:'B1',title:'Ein Tag in der Notaufnahme',sub:'Texto · cómo se ordena la atención',lines:[
['','In der Notaufnahme werden die Patienten nach der Dringlichkeit ihrer Beschwerden behandelt.','En urgencias, los pacientes son atendidos según la urgencia de sus molestias.'],
['','Zuerst beurteilt eine Pflegekraft, wie schwer die Erkrankung ist.','Primero, un profesional de enfermería evalúa la gravedad de la enfermedad.'],
['','Menschen mit lebensbedrohlichen Symptomen kommen sofort an die Reihe.','Las personas con síntomas que ponen en riesgo la vida son atendidas de inmediato.'],
['','Wer nur leichte Beschwerden hat, muss dagegen oft mehrere Stunden warten.','En cambio, quien solo tiene molestias leves suele esperar varias horas.'],
['','Das Personal erklärt den Wartenden, warum das so ist, damit sie Verständnis haben.','El personal explica a quienes esperan por qué es así, para que lo comprendan.']
]}
],
lessons:[
{id:'m-b1-anamnese',lv:'B1',title:'Anamnesis completa: preguntas y respuestas',sub:'El orden clásico de una historia clínica',html:
'<p>Una anamnesis completa sigue un orden fijo. Estas son las secciones y las preguntas más habituales.</p>'+
'<div class="scroll"><table><tr><th>Sección</th><th>Pregunta típica</th></tr>'+
'<tr><td>Motivo de consulta</td><td>Was führt Sie zu uns? / Welche Beschwerden haben Sie?</td></tr>'+
'<tr><td>Enfermedad actual</td><td>Seit wann bestehen die Beschwerden? Wie hat es angefangen?</td></tr>'+
'<tr><td>Antecedentes</td><td>Haben Sie Vorerkrankungen? Wurden Sie schon einmal operiert?</td></tr>'+
'<tr><td>Medicación</td><td>Welche Medikamente nehmen Sie regelmäßig ein?</td></tr>'+
'<tr><td>Alergias</td><td>Gibt es Allergien oder Unverträglichkeiten?</td></tr>'+
'<tr><td>Antecedentes familiares</td><td>Gibt es Erkrankungen in der Familie?</td></tr>'+
'<tr><td>Hábitos</td><td>Rauchen Sie? Trinken Sie Alkohol?</td></tr></table></div>'+
eg('Wurden Sie schon einmal operiert?','¿Lo han operado alguna vez?')+eg('Nehmen Sie regelmäßig Medikamente ein?','¿Toma medicamentos regularmente?')+
'<div class="note">«Wurden Sie operiert?» es Passiv en pasado: la persona recibe la acción. Para preguntar por tratamientos usa «behandelt» de la misma manera.</div>'},
{id:'m-b1-schmerz',lv:'B1',title:'Describir el dolor con precisión',sub:'Tipo, lugar, irradiación y evolución',html:
'<h3>Tipo de dolor</h3>'+
'<div class="scroll"><table><tr><th>Alemán</th><th>Significa</th></tr><tr><td>stechend</td><td>punzante</td></tr><tr><td>drückend</td><td>opresivo</td></tr><tr><td>brennend</td><td>ardiente</td></tr><tr><td>dumpf</td><td>sordo</td></tr><tr><td>krampfartig</td><td>cólico, tipo calambre</td></tr></table></div>'+
'<h3>Lugar: preposición + dativo</h3><p>Para localizar el dolor se usa «in» o «an» con <b>dativo</b> (¿dónde?).</p>'+
eg('Ich habe stechende Schmerzen in der Brust.','Tengo un dolor punzante en el pecho.')+eg('Es tut im Bauch weh.','Me duele el abdomen.')+
'<h3>Irradiación: acusativo (hacia dónde)</h3>'+eg('Der Schmerz strahlt in den Rücken aus.','El dolor se irradia a la espalda.')+
'<h3>Tiempo</h3>'+
'<ul><li><b>seit</b> + dativo: desde hace (continúa): <i>seit zwei Tagen</i></li><li><b>vor</b> + dativo: hace (terminó): <i>vor einer Woche</i></li><li><b>plötzlich / allmählich</b>: de repente / gradualmente</li></ul>'+
eg('Die Schmerzen sind plötzlich aufgetreten.','Los dolores aparecieron de repente.')}
],
tests:[
{s:'voc',l:'B1',q:'¿Qué significa «Vorerkrankung»?',o:['enfermedad previa','síntoma actual','vacuna','examen'],a:0,w:'die Vorerkrankung = la enfermedad previa.'},
{s:'voc',l:'B1',q:'¿Qué significa «Unverträglichkeit»?',o:['alergia grave','intolerancia','contraindicación','dolor'],a:1,w:'die Unverträglichkeit = la intolerancia.'},
{s:'voc',l:'B1',q:'¿Qué significa «Gelenk»?',o:['hueso','músculo','articulación','tendón'],a:2,w:'das Gelenk = la articulación.'},
{s:'gra',l:'B1',q:'Completa la frase',t:'Der Schmerz strahlt ___ den Rücken aus.',o:['in','im','auf','an'],a:0,w:'Irradiación = movimiento hacia un lugar: «in» + acusativo (in den Rücken).'},
{s:'gra',l:'B1',q:'Completa la frase',t:'Ich habe Schmerzen ___ Brust.',o:['in der','in die','in den','in dem'],a:0,w:'Se pregunta «¿dónde?» y Brust es femenino: dativo «in der».'},
{s:'gra',l:'B1',q:'Completa la frase',t:'Seit wann ___ Sie Medikamente?',o:['nehmen','nahmen','genommen','nimmt'],a:0,w:'Con «Sie» el verbo queda como el infinitivo: nehmen.'},
{s:'gra',l:'B1',q:'Completa la frase',t:'Ich ___ Ihnen jetzt Blut abnehmen.',o:['werde','wurde','würde','wird'],a:0,w:'Futuro con «werden»: Ich werde Ihnen Blut abnehmen.'},
{s:'gra',l:'B1',q:'Completa la frase',t:'Die Wunde ___ gestern genäht.',o:['wurde','wird','hat','ist'],a:0,w:'Passiv en pasado: wurde + participio.'},
{s:'lec',l:'B1',q:'¿Cuándo empeora el dolor?',t:'Der Patient klagt über stechende Schmerzen im Oberbauch, die nach dem Essen stärker werden. Er hatte letztes Jahr eine Magenentzündung.',o:['Después de comer','En la noche','Al caminar','Al despertar'],a:0,w:'«nach dem Essen stärker werden» = empeoran después de comer.'},
{s:'lec',l:'B1',q:'¿Qué problema tuvo antes la paciente?',t:'Die Patientin nimmt wegen ihres Bluthochdrucks täglich ein Medikament, vertrug jedoch ein früheres Präparat nicht.',o:['No toleró un medicamento anterior','Olvidó su medicamento','Tuvo una operación','Dejó el tratamiento'],a:0,w:'«vertrug … nicht» = no toleró; «ein früheres Präparat» = un preparado anterior.'},
{s:'oir',l:'B1',q:'¿Qué escuchaste?',t:'Strahlt der Schmerz irgendwohin aus?',o:['¿El dolor se irradia hacia algún lado?','¿Dónde le duele?','¿Cuánto tiempo dura el dolor?','¿Es un dolor sordo?'],a:0,w:'ausstrahlen = irradiarse; irgendwohin = hacia algún lugar.'},
{s:'oir',l:'B1',q:'¿Qué escuchaste?',t:'Haben Sie Vorerkrankungen?',o:['¿Tiene enfermedades previas?','¿Tiene alergias?','¿Fuma usted?','¿Toma medicamentos?'],a:0,w:'Vorerkrankungen = enfermedades previas.'},
{s:'oir',l:'B1',q:'¿Qué escuchaste?',t:'Wir nehmen Ihnen jetzt Blut ab.',o:['Ahora le tomamos sangre.','Ahora le damos de alta.','Ahora le ponemos una inyección.','Ahora le hacemos una radiografía.'],a:0,w:'Blut abnehmen = tomar sangre.'}
]
});
