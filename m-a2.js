/* Medicina A2 */
REG('medico',{
decks:[
{id:'m-a2-symptome',name:'Síntomas y molestias',desc:'Cómo describir lo que le pasa al paciente.',lv:'A2'},
{id:'m-a2-praxis',name:'Consulta y tratamiento',desc:'Consulta, receta, farmacia y trámites.',lv:'A2'},
{id:'m-a2-frases',name:'Frases con hueco A2: consulta',desc:'Indicaciones, síntomas y trámites.',lv:'A2'}
],
raw:{
'm-a2-symptome':[
'Halsschmerzen|dolor de garganta|die|(solo plural)|Ich habe seit gestern Halsschmerzen.|Tengo dolor de garganta desde ayer.',
'Bauchschmerzen|dolor abdominal|die|(solo plural)|Haben Sie Bauchschmerzen?|¿Tiene dolor abdominal?',
'Schnupfen|resfrío con secreción nasal|der||Ich habe einen starken Schnupfen.|Tengo un resfrío fuerte con secreción nasal.',
'Durchfall|diarrea|der||Seit zwei Tagen habe ich Durchfall.|Desde hace dos días tengo diarrea.',
'Übelkeit|náuseas|die||Ich habe Übelkeit und muss mich übergeben.|Tengo náuseas y tengo que vomitar.',
'Schwindel|mareo|der||Beim Aufstehen bekomme ich Schwindel.|Al levantarme me mareo.',
'Müdigkeit|cansancio|die||Ich leide unter großer Müdigkeit.|Sufro de mucho cansancio.',
'Ausschlag|erupción cutánea|der|die Ausschläge|Das Kind hat einen Ausschlag am Arm.|El niño tiene una erupción en el brazo.',
'Erkältung|resfriado|die|die Erkältungen|Sie hat eine Erkältung.|Ella tiene un resfriado.',
'Grippe|influenza|die||Die Grippe dauert oft eine Woche.|La influenza suele durar una semana.',
'Allergie|alergia|die|die Allergien|Ich habe eine Allergie gegen Pollen.|Tengo una alergia al polen.',
'Verletzung|lesión / herida|die|die Verletzungen|Die Verletzung ist nicht schwer.|La lesión no es grave.',
'Schwellung|hinchazón|die|die Schwellungen|Die Schwellung am Fuß ist stark.|La hinchazón del pie es fuerte.',
'Atemnot|falta de aire|die||Bei Atemnot müssen Sie sofort kommen.|Si tiene falta de aire debe venir de inmediato.'
],
'm-a2-praxis':[
'Sprechstunde|horario de atención / consulta|die|die Sprechstunden|Die Sprechstunde beginnt um acht Uhr.|La consulta empieza a las ocho.',
'Hausarzt|médico de cabecera|der|die Hausärzte|Mein Hausarzt ist sehr freundlich.|Mi médico de cabecera es muy amable.',
'Überweisung|derivación|die|die Überweisungen|Ich brauche eine Überweisung zum Facharzt.|Necesito una derivación al especialista.',
'Krankschreibung|licencia médica|die|die Krankschreibungen|Ich brauche eine Krankschreibung für meinen Arbeitgeber.|Necesito una licencia médica para mi empleador.',
'Tablette|pastilla / comprimido|die|die Tabletten|Nehmen Sie eine Tablette nach dem Essen.|Tome una pastilla después de comer.',
'Salbe|pomada / ungüento|die|die Salben|Tragen Sie die Salbe zweimal täglich auf.|Aplique la pomada dos veces al día.',
'Spritze|inyección / jeringa|die|die Spritzen|Ich bekomme eine Spritze.|Me ponen una inyección.',
'Verband|vendaje|der|die Verbände|Der Verband muss täglich gewechselt werden.|El vendaje debe cambiarse a diario.',
'Blutdruck|presión arterial|der||Wir messen Ihren Blutdruck.|Le medimos la presión arterial.',
'Röntgenbild|radiografía|das|die Röntgenbilder|Das Röntgenbild zeigt keinen Bruch.|La radiografía no muestra fractura.',
'Impfung|vacuna|die|die Impfungen|Die Impfung ist kostenlos.|La vacuna es gratuita.',
'Krankenkasse|seguro de salud|die|die Krankenkassen|Meine Krankenkasse zahlt die Behandlung.|Mi seguro de salud paga el tratamiento.',
'Apotheke|farmacia|die|die Apotheken|Die Apotheke ist gleich um die Ecke.|La farmacia está justo a la vuelta de la esquina.'
]
},
cloze:{
'm-a2-frases':[
'Ich habe seit gestern ___.|Halsschmerzen|Tengo dolor de garganta desde ayer.|plural, sin artículo',
'Sie müssen drei Tage im Bett ___.|bleiben|Debe quedarse tres días en cama.|modal müssen: infinitivo al final',
'Nehmen Sie die Tablette dreimal ___.|täglich|Tome la pastilla tres veces al día.|adverbio: cada día',
'Mir ist ___.|schwindlig|Estoy mareado/a.|adjetivo de Schwindel',
'Ich bin ___ Penicillin allergisch.|gegen|Soy alérgico/a a la penicilina.|allergisch gegen + acusativo',
'Der Arzt hat mir eine ___ gegeben.|Spritze|El médico me puso una inyección.|die Spritze',
'Ich muss zur ___ gehen.|Apotheke|Tengo que ir a la farmacia.|zur = zu + der (femenino)',
'Haben Sie Ihre Krankenkassenkarte ___?|dabei|¿Tiene su tarjeta del seguro consigo?|dabeihaben = llevar consigo'
]
},
texts:[
{id:'m-a2-hausarzt',lv:'A2',title:'Beim Hausarzt',sub:'Diálogo · resfriado y licencia médica',lines:[
['Ärztin','Guten Morgen, Herr Weber. Was kann ich für Sie tun?','Buenos días, señor Weber. ¿En qué puedo ayudarle?'],
['Patient','Ich habe seit drei Tagen Halsschmerzen und Husten.','Desde hace tres días tengo dolor de garganta y tos.'],
['Ärztin','Haben Sie Fieber gehabt?','¿Ha tenido fiebre?'],
['Patient','Ja, gestern hatte ich achtunddreißig Komma fünf.','Sí, ayer tuve treinta y ocho coma cinco.'],
['Ärztin','Ich höre Ihre Lunge ab. Bitte atmen Sie tief ein und aus.','Le auscultaré los pulmones. Por favor, inspire y espire profundamente.'],
['Ärztin','Sie haben eine Erkältung. Ich schreibe Sie für drei Tage krank.','Tiene un resfriado. Le doy licencia por tres días.'],
['Patient','Muss ich ein Medikament nehmen?','¿Tengo que tomar algún medicamento?'],
['Ärztin','Ja, nehmen Sie diese Tabletten zweimal täglich nach dem Essen.','Sí, tome estas pastillas dos veces al día después de comer.']
]},
{id:'m-a2-apotheke',lv:'A2',title:'In der Apotheke',sub:'Diálogo · pedir un medicamento',lines:[
['Apothekerin','Guten Tag. Wie kann ich Ihnen helfen?','Buen día. ¿Cómo puedo ayudarle?'],
['Kunde','Ich brauche etwas gegen Kopfschmerzen.','Necesito algo para el dolor de cabeza.'],
['Apothekerin','Haben Sie Allergien?','¿Tiene alergias?'],
['Kunde','Nein, aber ich habe einen empfindlichen Magen.','No, pero tengo el estómago sensible.'],
['Apothekerin','Dann nehmen Sie diese Tabletten nur mit einem Glas Wasser nach dem Essen.','Entonces tome estas pastillas solo con un vaso de agua después de comer.'],
['Kunde','Wie oft darf ich sie nehmen?','¿Con qué frecuencia puedo tomarlas?'],
['Apothekerin','Höchstens dreimal am Tag.','Como máximo tres veces al día.']
]}
],
lessons:[
{id:'m-a2-anamnese',lv:'A2',title:'La anamnesis básica en alemán',sub:'Preguntas del médico y respuestas del paciente',html:
'<p>Casi toda consulta sigue el mismo orden: motivo, desde cuándo, síntomas, medicamentos y alergias.</p>'+
'<div class="scroll"><table><tr><th>El médico pregunta</th><th>Significa</th><th>El paciente responde</th></tr>'+
'<tr><td>Was fehlt Ihnen?</td><td>¿Qué le pasa?</td><td>Ich habe Husten.</td></tr>'+
'<tr><td>Seit wann haben Sie das?</td><td>¿Desde cuándo lo tiene?</td><td>Seit drei Tagen.</td></tr>'+
'<tr><td>Haben Sie Fieber?</td><td>¿Tiene fiebre?</td><td>Ja, ein bisschen. / Nein.</td></tr>'+
'<tr><td>Nehmen Sie Medikamente?</td><td>¿Toma medicamentos?</td><td>Ja, jeden Morgen eine Tablette.</td></tr>'+
'<tr><td>Sind Sie allergisch gegen etwas?</td><td>¿Es alérgico a algo?</td><td>Ja, gegen Penicillin.</td></tr></table></div>'+
'<h3>«seit» y el presente</h3><p>Para algo que empezó en el pasado y sigue ahora, el alemán usa <b>seit + presente</b>.</p>'+
eg('Ich habe seit drei Tagen Fieber.','Tengo fiebre desde hace tres días.')+
'<h3>Contar lo que pasó (Perfekt)</h3>'+eg('Gestern habe ich Tabletten genommen.','Ayer tomé pastillas.')+eg('Ich bin gestern gestürzt.','Ayer me caí.')+
'<div class="note">Con «gestürzt» el auxiliar es «sein» (cambio de estado o movimiento).</div>'},
{id:'m-a2-anweisung',lv:'A2',title:'Dar indicaciones: imperativo formal y modales',sub:'Nehmen Sie…, Sie müssen…, Sie sollen…',html:
'<p>Para dar instrucciones a un paciente se usa el <b>imperativo formal</b>: infinitivo + <b>Sie</b>, con el verbo primero.</p>'+
eg('Nehmen Sie die Tabletten zweimal täglich.','Tome las pastillas dos veces al día.')+eg('Trinken Sie viel Wasser.','Beba mucha agua.')+eg('Atmen Sie tief ein.','Inspire profundamente.')+eg('Machen Sie den Mund auf.','Abra la boca.')+
'<h3>Modales con «Sie»</h3>'+
'<div class="scroll"><table><tr><th>Verbo</th><th>Uso</th><th>Ejemplo</th></tr>'+
'<tr><td>müssen</td><td>obligación</td><td>Sie müssen im Bett bleiben.</td></tr>'+
'<tr><td>sollen</td><td>indicación médica</td><td>Sie sollen viel trinken.</td></tr>'+
'<tr><td>dürfen</td><td>permiso</td><td>Sie dürfen wieder arbeiten.</td></tr>'+
'<tr><td>nicht dürfen</td><td>prohibición</td><td>Sie dürfen nichts essen.</td></tr></table></div>'+
'<div class="note">Con «Sie» los modales usan la forma del plural: <i>Sie müssen, Sie sollen, Sie dürfen</i>.</div>'}
],
tests:[
{s:'voc',l:'A2',q:'¿Qué significa «Übelkeit»?',o:['mareo','náuseas','cansancio','fiebre'],a:1,w:'die Übelkeit = las náuseas. Schwindel = mareo.'},
{s:'voc',l:'A2',q:'¿Qué significa «Krankschreibung»?',o:['receta','alta hospitalaria','licencia médica','derivación'],a:2,w:'die Krankschreibung = la licencia médica.'},
{s:'voc',l:'A2',q:'¿Qué significa «Überweisung» en una consulta?',o:['transferencia bancaria únicamente','derivación a un especialista','receta','vacuna'],a:1,w:'En medicina, die Überweisung es la derivación a otro especialista.'},
{s:'gra',l:'A2',q:'Completa la indicación',t:'Nehmen ___ die Tablette zweimal täglich.',o:['Sie','du','er','ich'],a:0,w:'El imperativo formal usa «Sie»: Nehmen Sie…'},
{s:'gra',l:'A2',q:'Completa la frase',t:'Seit drei Tagen ___ ich Husten.',o:['habe','hatte','hat','haben'],a:0,w:'«seit» + presente para algo que continúa: ich habe.'},
{s:'gra',l:'A2',q:'Completa la frase',t:'Der Patient ___ gestern im Krankenhaus gewesen.',o:['ist','hat','wird','wurde'],a:0,w:'«sein» forma el Perfekt con «sein»: ist gewesen.'},
{s:'gra',l:'A2',q:'Completa la indicación',t:'Sie ___ viel Wasser trinken.',o:['sollen','sollst','soll','sollt'],a:0,w:'Con «Sie» el modal usa la forma del plural: sollen.'},
{s:'gra',l:'A2',q:'Completa la frase',t:'Ich bin ___ Penicillin allergisch.',o:['gegen','mit','für','bei'],a:0,w:'La construcción es «allergisch gegen».'},
{s:'lec',l:'A2',q:'¿Qué NO se le indica al paciente?',t:'Bitte nehmen Sie die Tabletten dreimal am Tag nach dem Essen. Trinken Sie viel Wasser und bleiben Sie zwei Tage im Bett.',o:['Tomar pastillas','Beber mucha agua','Quedarse en cama','Hacer deporte'],a:3,w:'El texto indica pastillas, agua y reposo. No menciona hacer deporte.'},
{s:'lec',l:'A2',q:'¿Qué problema tiene el paciente?',t:'Der Patient hat seit gestern Durchfall und Übelkeit. Er kann nichts essen.',o:['No puede comer','No puede dormir','No puede caminar','No puede hablar'],a:0,w:'«kann nichts essen» = no puede comer nada.'},
{s:'oir',l:'A2',q:'¿Qué escuchaste?',t:'Wo haben Sie Schmerzen?',o:['¿Dónde tiene dolor?','¿Desde cuándo tiene dolor?','¿Tiene fiebre?','¿Cómo se llama?'],a:0,w:'wo = dónde; haben Sie Schmerzen = tiene dolor.'},
{s:'oir',l:'A2',q:'¿Qué escuchaste?',t:'Haben Sie eine Allergie gegen Medikamente?',o:['¿Tiene alergia a algún medicamento?','¿Toma medicamentos?','¿Quiere un medicamento?','¿Le dieron una receta?'],a:0,w:'Allergie gegen Medikamente = alergia a medicamentos.'},
{s:'oir',l:'A2',q:'¿Qué escuchaste?',t:'Ich muss zur Apotheke gehen.',o:['Tengo que ir a la farmacia.','Ya fui al hospital.','Voy a llamar al médico.','Necesito una receta.'],a:0,w:'zur Apotheke gehen = ir a la farmacia.'}
]
});
