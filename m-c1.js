/* Medicina C1 */
REG('medico',{
decks:[
{id:'m-c1-fach',name:'Lenguaje clínico avanzado',desc:'Vocabulario de visita, interconsulta y entrega de turno.',lv:'C1'},
{id:'m-c1-arztbrief',name:'Epicrisis y Arztbrief',desc:'Fórmulas del informe médico formal.',lv:'C1'},
{id:'m-c1-frases',name:'Frases con hueco C1: informe y entrega',desc:'Registro formal de informes médicos.',lv:'C1'}
],
raw:{
'm-c1-fach':[
'Übergabe|entrega de turno / traspaso|die|die Übergaben|Die Übergabe findet um sieben Uhr statt.|La entrega de turno es a las siete.',
'Konsil|interconsulta|das|die Konsile|Wir fordern ein kardiologisches Konsil an.|Solicitamos una interconsulta cardiológica.',
'Visite|visita médica (ronda)|die|die Visiten|Bei der Visite wird der Verlauf besprochen.|En la ronda se conversa la evolución.',
'Aufnahme|ingreso|die|die Aufnahmen|Die Aufnahme erfolgte über die Notaufnahme.|El ingreso fue por urgencias.',
'Entlassung|alta (hospitalaria)|die|die Entlassungen|Die Entlassung ist für Freitag geplant.|El alta está prevista para el viernes.',
'Verschlechterung|empeoramiento|die|die Verschlechterungen|Es kam zu einer akuten Verschlechterung.|Hubo un empeoramiento agudo.',
'Besserung|mejoría|die|die Besserungen|Eine Besserung der Symptomatik ist eingetreten.|Se produjo una mejoría de la sintomatología.',
'Prognose|pronóstico|die|die Prognosen|Die Prognose ist ungünstig.|El pronóstico es desfavorable.',
'palliativ|paliativo|||Es erfolgt eine palliative Therapie.|Se realiza una terapia paliativa.',
'kurativ|curativo|||Das Therapieziel ist kurativ.|El objetivo terapéutico es curativo.',
'Ätiologie|etiología|die|die Ätiologien|Die Ätiologie ist unklar.|La etiología es incierta.',
'Zustand|estado|der|die Zustände|Der Allgemeinzustand ist reduziert.|El estado general está disminuido.'
],
'm-c1-arztbrief':[
'Anamnese|anamnesis|die|die Anamnesen|Anamnese: Der Patient berichtet über…|Anamnesis: El paciente refiere…',
'Epikrise|epicrisis|die|die Epikrisen|Die Epikrise fasst den Verlauf zusammen.|La epicrisis resume la evolución.',
'Procedere|plan a seguir|das||Das weitere Procedere wurde besprochen.|Se conversó el plan a seguir.',
'Empfehlung|recomendación|die|die Empfehlungen|Wir empfehlen eine Kontrolle in vier Wochen.|Recomendamos un control en cuatro semanas.',
'berichten|referir / informar||berichtet, berichtete, hat berichtet|Die Patientin berichtet über Atemnot.|La paciente refiere falta de aire.',
'klagen über|quejarse de / referir||klagt, klagte, hat geklagt|Er klagt über Schmerzen im Bauch.|Refiere dolor abdominal.',
'vorstellig werden|consultar / presentarse||wird vorstellig, wurde vorstellig, ist vorstellig geworden|Der Patient wurde mit Fieber vorstellig.|El paciente consultó con fiebre.',
'zeigen sich|se evidencian||zeigte sich|Es zeigte sich ein unauffälliger Befund.|Se evidenció un hallazgo normal.',
'initiieren|iniciar||initiiert, initiierte, hat initiiert|Wir initiierten eine antibiotische Therapie.|Iniciamos una terapia antibiótica.',
'regelrecht|normal / sin alteraciones|||Die Wundheilung war regelrecht.|La cicatrización fue normal.',
'komplikationslos|sin complicaciones|||Der Verlauf war komplikationslos.|La evolución fue sin complicaciones.',
'zeitnah|oportuno / en breve|||Eine zeitnahe Kontrolle ist empfehlenswert.|Se recomienda un control oportuno.'
]
},
cloze:{
'm-c1-frases':[
'Der Patient wurde mit Fieber in der Notaufnahme ___.|vorstellig|El paciente consultó en urgencias con fiebre.|vorstellig werden',
'Die Patientin ___ über Atemnot seit drei Tagen.|klagt|La paciente refiere falta de aire desde hace tres días.|klagen über + acc.',
'Die Wundheilung verlief ___ und komplikationslos.|regelrecht|La cicatrización evolucionó normal y sin complicaciones.|adjetivo de la epicrisis',
'Wir ___ eine Kontrolle in vier Wochen.|empfehlen|Recomendamos un control en cuatro semanas.|fórmula final del informe',
'Der Allgemeinzustand war bei Aufnahme deutlich ___.|reduziert|El estado general al ingreso estaba claramente disminuido.|adjetivo habitual en informes',
'Im Verlauf kam es zu einer akuten ___.|Verschlechterung|En la evolución hubo un empeoramiento agudo.|opuesto de Besserung',
'Das weitere ___ wurde mit dem Patienten besprochen.|Procedere|El plan a seguir fue conversado con el paciente.|palabra latina',
'Wir bitten um zeitnahe ___ des Patienten.|Wiedervorstellung|Solicitamos una pronta nueva consulta del paciente.|nominalización'
]
},
texts:[
{id:'m-c1-uebergabe',lv:'C1',title:'Übergabe auf Station',sub:'Diálogo · entrega de turno',lines:[
['Nachtdienst','Zu Zimmer vier: Herr Braun, 72, wurde gestern mit einer Pneumonie aufgenommen.','Habitación cuatro: señor Braun, 72, ingresó ayer con neumonía.'],
['Nachtdienst','Unter der antibiotischen Therapie zeigte sich nachts eine leichte Besserung, das Fieber ist rückläufig.','Bajo la terapia antibiótica hubo durante la noche una leve mejoría; la fiebre está en descenso.'],
['Tagdienst','Gibt es Auffälligkeiten bei den Laborwerten?','¿Hay alteraciones en los exámenes de laboratorio?'],
['Nachtdienst','Das CRP ist noch erhöht, aber tendenziell fallend. Die Nierenwerte sind stabil.','La PCR sigue elevada, pero con tendencia a la baja. Los valores renales están estables.'],
['Tagdienst','Haben wir etwas Offenes für heute?','¿Tenemos algo pendiente para hoy?'],
['Nachtdienst','Bitte kontrollieren Sie den Sauerstoffbedarf und besprechen Sie bei der Visite die mögliche Entlassung.','Por favor controle el requerimiento de oxígeno y converse en la ronda el posible alta.']
]},
{id:'m-c1-brief',lv:'C1',title:'Arztbrief (Auszug)',sub:'Texto · registro formal de un informe',lines:[
['','Sehr geehrte Frau Kollegin, wir berichten über Ihren Patienten Herrn Braun, der vom 02.11. bis 06.11. stationär behandelt wurde.','Estimada colega, informamos sobre su paciente señor Braun, que estuvo hospitalizado del 02.11 al 06.11.'],
['','Anamnese: Der Patient wurde mit Husten und Fieber vorstellig.','Anamnesis: El paciente consultó con tos y fiebre.'],
['','Befund: Auskultatorisch zeigte sich rechts basal ein abgeschwächtes Atemgeräusch.','Hallazgos: A la auscultación se evidenció murmullo vesicular disminuido en la base derecha.'],
['','Diagnose: Ambulant erworbene Pneumonie.','Diagnóstico: Neumonía adquirida en la comunidad.'],
['','Therapie und Verlauf: Unter antibiotischer Therapie kam es zu einer raschen klinischen Besserung.','Terapia y evolución: Bajo terapia antibiótica hubo una rápida mejoría clínica.'],
['','Procedere: Wir empfehlen eine radiologische Kontrolle in sechs Wochen.','Plan: Recomendamos un control radiológico en seis semanas.']
]}
],
lessons:[
{id:'m-c1-arztbrief',lv:'C1',title:'El estilo del Arztbrief',sub:'Nominalización, Passiv y registro formal',html:
'<p>El informe médico alemán es breve, impersonal y nominal. Se evita «ich» y se usan sustantivos y pasivos.</p>'+
'<div class="scroll"><table><tr><th>Sección</th><th>Contenido</th></tr>'+
'<tr><td>Anamnese</td><td>Motivo y antecedentes: «Der Patient berichtet über…»</td></tr>'+
'<tr><td>Befund</td><td>Examen físico y estudios: «Es zeigte sich…»</td></tr>'+
'<tr><td>Diagnose</td><td>Diagnóstico principal y secundarios</td></tr>'+
'<tr><td>Therapie und Verlauf</td><td>Qué se hizo y cómo evolucionó</td></tr>'+
'<tr><td>Procedere / Empfehlung</td><td>Seguimiento: «Wir empfehlen…»</td></tr></table></div>'+
'<h3>Nominalización</h3><p>En C1 se convierte el verbo en sustantivo para sonar formal.</p>'+
eg('Der Patient hat sich verschlechtert.','El paciente empeoró.')+eg('Es kam zu einer Verschlechterung des Zustands.','Hubo un empeoramiento del estado.')+
'<h3>Pasivo sin agente</h3>'+eg('Der Patient wurde stationär aufgenommen.','El paciente fue ingresado.')+eg('Eine antibiotische Therapie wurde initiiert.','Se inició una terapia antibiótica.')+
'<div class="note">Tiempo: el relato clínico va en <b>Präteritum</b>; las conclusiones o el estado actual en presente.</div>'},
{id:'m-c1-schlechte-nachrichten',lv:'C1',title:'Dar malas noticias con empatía',sub:'Estrategia y lenguaje (modelo SPIKES en alemán)',html:
'<p>Comunicar un diagnóstico grave exige claridad y delicadeza. Un orden útil es el modelo SPIKES: preparar, percibir, invitar, informar, empatizar y planificar.</p>'+
'<div class="scroll"><table><tr><th>Paso</th><th>Frase modelo</th></tr>'+
'<tr><td>Preparar</td><td>Ich möchte in Ruhe mit Ihnen sprechen. Haben wir etwas Zeit?</td></tr>'+
'<tr><td>Percibir</td><td>Was wissen Sie bisher über Ihre Erkrankung?</td></tr>'+
'<tr><td>Invitar</td><td>Möchten Sie, dass ich Ihnen die Ergebnisse im Detail erkläre?</td></tr>'+
'<tr><td>Informar</td><td>Leider haben die Untersuchungen etwas Ernstes gezeigt.</td></tr>'+
'<tr><td>Empatizar</td><td>Ich verstehe, dass das ein Schock für Sie ist.</td></tr>'+
'<tr><td>Planificar</td><td>Wir werden gemeinsam einen Behandlungsplan erarbeiten.</td></tr></table></div>'+
eg('Das ist keine leichte Nachricht.','No es una noticia fácil.')+eg('Wir lassen Sie damit nicht allein.','No lo dejamos solo/a con esto.')+
'<div class="note">Un «Warnschuss» como «Leider…» prepara al paciente antes de la información dura. Evita tecnicismos y deja pausas.</div>'}
],
tests:[
{s:'voc',l:'C1',q:'¿Qué significa «Konsil»?',o:['alta','interconsulta','ronda','epicrisis'],a:1,w:'das Konsil = la interconsulta a otro servicio.'},
{s:'voc',l:'C1',q:'¿Qué significa «vorstellig werden»?',o:['consultar / presentarse','ser derivado','recibir el alta','mejorar'],a:0,w:'«vorstellig werden» = presentarse a consulta.'},
{s:'voc',l:'C1',q:'¿Qué significa «komplikationslos» en un informe?',o:['sin complicaciones','con complicaciones leves','sin tratamiento','sin hallazgos'],a:0,w:'komplikationslos = sin complicaciones.'},
{s:'gra',l:'C1',q:'Completa la frase del informe',t:'Der Patient ___ mit Fieber vorstellig.',o:['wurde','wird','ist','hatte'],a:0,w:'Relato clínico en Präteritum: «wurde … vorstellig».'},
{s:'gra',l:'C1',q:'Elige la versión nominalizada',t:'Der Patient hat sich verschlechtert.',o:['Es kam zu einer Verschlechterung des Zustands.','Es wurde schlechter gekommen.','Er verschlechtern wurde.','Der Verschlechterung ist da.'],a:0,w:'Nominalización: «Es kam zu einer Verschlechterung…».'},
{s:'gra',l:'C1',q:'Completa la frase',t:'Eine antibiotische Therapie ___ initiiert.',o:['wurde','war','wurden','hat'],a:0,w:'Pasivo sin agente en pasado: wurde + participio.'},
{s:'gra',l:'C1',q:'Completa la frase',t:'Die Patientin klagt ___ Atemnot.',o:['über','von','mit','auf'],a:0,w:'La construcción es «klagen über + acusativo».'},
{s:'gra',l:'C1',q:'Completa la frase',t:'Wir ___ eine Kontrolle in vier Wochen.',o:['empfehlen','empfohlen','empfiehlt','empfahlt'],a:0,w:'Con «wir» el verbo se conjuga: empfehlen.'},
{s:'lec',l:'C1',q:'¿Qué plan de seguimiento se propone?',t:'Im Verlauf kam es unter antibiotischer Therapie zu einer raschen klinischen Besserung. Wir empfehlen eine radiologische Kontrolle in sechs Wochen.',o:['Control radiológico en seis semanas','Cirugía inmediata','Nuevo ingreso mañana','Suspender el tratamiento'],a:0,w:'«radiologische Kontrolle in sechs Wochen» = control radiológico en seis semanas.'},
{s:'lec',l:'C1',q:'¿Cómo evoluciona el paciente?',t:'Das CRP ist noch erhöht, jedoch tendenziell rückläufig; der Patient ist fieberfrei und der Sauerstoffbedarf nimmt ab.',o:['Mejora de forma gradual','Empeora rápidamente','Sigue igual','Requiere más oxígeno'],a:0,w:'rückläufig y abnehmender Sauerstoffbedarf indican mejoría.'},
{s:'oir',l:'C1',q:'¿Qué escuchaste?',t:'Bei der Visite besprechen wir die mögliche Entlassung.',o:['En la ronda conversamos el posible alta.','Mañana operamos al paciente.','Pedimos una interconsulta.','El paciente ingresó anoche.'],a:0,w:'Visite = ronda; Entlassung = alta.'},
{s:'oir',l:'C1',q:'¿Qué escuchaste?',t:'Ich verstehe, dass das ein Schock für Sie ist.',o:['Entiendo que esto sea un golpe para usted.','Le explico el tratamiento.','Debe firmar el consentimiento.','Volveremos a verlo mañana.'],a:0,w:'Frase empática: Ich verstehe, dass… ein Schock.'}
]
});
