/* Medicina B2 */
REG('medico',{
decks:[
{id:'m-b2-diagnostik',name:'Diagnóstico y hallazgos',desc:'Exámenes, resultados y valoración clínica.',lv:'B2'},
{id:'m-b2-therapie',name:'Terapia y consentimiento',desc:'Tratamientos, riesgos y consentimiento informado.',lv:'B2'},
{id:'m-b2-frases',name:'Frases con hueco B2: diagnóstico',desc:'Explicar hallazgos, riesgos y planes.',lv:'B2'}
],
raw:{
'm-b2-diagnostik':[
'Befund|hallazgo / resultado|der|die Befunde|Der Befund ist unauffällig.|El hallazgo es normal.',
'Verdachtsdiagnose|diagnóstico presuntivo|die|die Verdachtsdiagnosen|Unsere Verdachtsdiagnose ist eine Lungenentzündung.|Nuestro diagnóstico presuntivo es una neumonía.',
'Differenzialdiagnose|diagnóstico diferencial|die|die Differenzialdiagnosen|Als Differenzialdiagnose kommt eine Embolie infrage.|Como diagnóstico diferencial entra en consideración una embolia.',
'Entzündungswerte|parámetros inflamatorios|die|(solo plural)|Die Entzündungswerte sind erhöht.|Los parámetros inflamatorios están elevados.',
'Bildgebung|estudios de imagen|die||Eine Bildgebung ist zur Abklärung nötig.|Se necesitan estudios de imagen para el estudio.',
'Abklärung|estudio diagnóstico / aclaración|die|die Abklärungen|Zur Abklärung überweisen wir Sie ins Krankenhaus.|Para el estudio lo derivamos al hospital.',
'Sensitivität|sensibilidad|die||Der Test hat eine hohe Sensitivität.|La prueba tiene alta sensibilidad.',
'Verlauf|evolución / curso|der|die Verläufe|Der Verlauf der Erkrankung ist günstig.|La evolución de la enfermedad es favorable.',
'Komplikation|complicación|die|die Komplikationen|Eine Komplikation ist selten, aber möglich.|Una complicación es rara pero posible.',
'auffällig|llamativo / alterado|||Die Leberwerte sind auffällig.|Los valores hepáticos están alterados.',
'ausschließen|descartar||schließt aus, schloss aus, hat ausgeschlossen|Wir müssen einen Herzinfarkt ausschließen.|Debemos descartar un infarto.',
'bestätigen|confirmar||bestätigt, bestätigte, hat bestätigt|Das Labor bestätigt die Diagnose.|El laboratorio confirma el diagnóstico.'
],
'm-b2-therapie':[
'Einwilligung|consentimiento|die|die Einwilligungen|Wir brauchen Ihre schriftliche Einwilligung.|Necesitamos su consentimiento por escrito.',
'Aufklärung|información previa al consentimiento|die|die Aufklärungen|Die Aufklärung erfolgt vor dem Eingriff.|La información se entrega antes de la intervención.',
'Nebenwirkung|efecto adverso|die|die Nebenwirkungen|Mögliche Nebenwirkungen sind Übelkeit und Müdigkeit.|Posibles efectos adversos son náuseas y cansancio.',
'Risiko|riesgo|das|die Risiken|Das Risiko einer Blutung ist gering.|El riesgo de hemorragia es bajo.',
'Eingriff|intervención|der|die Eingriffe|Der Eingriff dauert etwa eine Stunde.|La intervención dura aproximadamente una hora.',
'Narkose|anestesia general|die|die Narkosen|Der Eingriff erfolgt in Narkose.|La intervención se realiza bajo anestesia general.',
'Behandlungsplan|plan de tratamiento|der|die Behandlungspläne|Wir besprechen den Behandlungsplan mit Ihnen.|Conversamos con usted el plan de tratamiento.',
'Alternative|alternativa|die|die Alternativen|Es gibt zwei Behandlungsalternativen.|Hay dos alternativas de tratamiento.',
'Vorteil|ventaja|der|die Vorteile|Der Vorteil dieser Methode ist die kurze Heilungszeit.|La ventaja de este método es el corto tiempo de recuperación.',
'Nachteil|desventaja|der|die Nachteile|Ein Nachteil ist das höhere Blutungsrisiko.|Una desventaja es el mayor riesgo de sangrado.',
'verordnen|prescribir||verordnet, verordnete, hat verordnet|Der Arzt verordnet Bettruhe.|El médico prescribe reposo.',
'verabreichen|administrar||verabreicht, verabreichte, hat verabreicht|Das Medikament wird intravenös verabreicht.|El medicamento se administra por vía intravenosa.'
]
},
cloze:{
'm-b2-frases':[
'Der Befund ist ___, es gibt keinen Hinweis auf eine Entzündung.|unauffällig|El hallazgo es normal; no hay indicio de inflamación.|sin alteraciones',
'Wir müssen einen Herzinfarkt ___.|ausschließen|Debemos descartar un infarto.|verbo separable: descartar',
'Es besteht ein ___ für eine Lungenentzündung.|Verdacht|Existe sospecha de neumonía.|der Verdacht + auf',
'Das Risiko einer Infektion ist ___, aber nicht null.|gering|El riesgo de infección es bajo, pero no nulo.|opuesto de hoch',
'Bevor wir operieren, brauchen wir Ihre schriftliche ___.|Einwilligung|Antes de operar necesitamos su consentimiento por escrito.|femenino, consentimiento',
'Die Operation findet ___ Vollnarkose statt.|unter|La operación se realiza bajo anestesia general.|unter + dativo',
'Es kann zu Nebenwirkungen ___.|kommen|Pueden aparecer efectos adversos.|es kann zu ... kommen',
'Dieser Wert ist ___ erhöht.|deutlich|Este valor está claramente elevado.|adverbio: claramente'
]
},
texts:[
{id:'m-b2-aufklaerung',lv:'B2',title:'Aufklärungsgespräch',sub:'Diálogo · consentimiento antes de una operación',lines:[
['Arzt','Frau Keller, wir haben besprochen, dass die Gallenblase entfernt werden sollte.','Señora Keller, conversamos que convendría extirpar la vesícula.'],
['Arzt','Der Eingriff erfolgt in Narkose und dauert etwa eine Stunde.','La intervención se hace bajo anestesia general y dura aproximadamente una hora.'],
['Patientin','Welche Risiken gibt es?','¿Qué riesgos hay?'],
['Arzt','Es kann zu Blutungen, Infektionen oder Verletzungen der Gallengänge kommen, aber das ist selten.','Pueden producirse hemorragias, infecciones o lesiones de las vías biliares, pero es poco frecuente.'],
['Patientin','Gibt es eine Alternative?','¿Hay alguna alternativa?'],
['Arzt','Man könnte zunächst abwarten, doch Ihre Beschwerden würden vermutlich wiederkommen.','Se podría esperar primero, pero sus molestias probablemente volverían.'],
['Arzt','Wenn Sie einverstanden sind, unterschreiben Sie bitte die Einwilligung.','Si está de acuerdo, firme por favor el consentimiento.']
]},
{id:'m-b2-evidenz',lv:'B2',title:'Evidenzbasierte Medizin',sub:'Texto · decidir con base en evidencia',lines:[
['','Evidenzbasierte Medizin bedeutet, dass Entscheidungen auf den besten verfügbaren Studien beruhen.','La medicina basada en evidencia significa que las decisiones se apoyan en los mejores estudios disponibles.'],
['','Dabei zählt nicht nur die Studienlage, sondern auch die Erfahrung des Arztes und der Wunsch des Patienten.','No cuenta solo el estado de los estudios, sino también la experiencia del médico y la voluntad del paciente.'],
['','Eine Studie gilt als besonders aussagekräftig, wenn die Teilnehmer zufällig auf die Gruppen verteilt werden.','Un estudio se considera especialmente sólido si los participantes se asignan al azar a los grupos.'],
['','Trotzdem müssen Ergebnisse immer kritisch hinterfragt werden, da Studien auch Fehler enthalten können.','Aun así, los resultados deben cuestionarse siempre críticamente, pues los estudios también pueden contener errores.']
]}
],
lessons:[
{id:'m-b2-risiko',lv:'B2',title:'Informar riesgos y pedir consentimiento',sub:'Probabilidad, Konjunktiv II y Passiv',html:
'<p>En el consentimiento informado hay que explicar procedimiento, riesgos, alternativas y pedir una decisión. Estas son las expresiones útiles.</p>'+
'<div class="scroll"><table><tr><th>Función</th><th>Fórmula</th></tr>'+
'<tr><td>Explicar</td><td>Der Eingriff erfolgt in Narkose.</td></tr>'+
'<tr><td>Probabilidad baja</td><td>Es kann selten zu … kommen.</td></tr>'+
'<tr><td>Probabilidad alta</td><td>Häufig / in den meisten Fällen …</td></tr>'+
'<tr><td>Alternativas</td><td>Man könnte auch … / Eine Alternative wäre …</td></tr>'+
'<tr><td>Pedir decisión</td><td>Sind Sie damit einverstanden?</td></tr></table></div>'+
'<h3>Passiv de proceso</h3><p>El Passiv oculta al agente y se usa mucho en documentos médicos: <b>werden + participio</b>.</p>'+
eg('Das Medikament wird intravenös verabreicht.','El medicamento se administra por vía intravenosa.')+eg('Die Wunde wurde genäht.','La herida fue suturada.')+
'<h3>Konjunktiv II para sugerir con cortesía</h3>'+eg('Wir würden Ihnen eine Operation empfehlen.','Le recomendaríamos una operación.')+eg('Eine Alternative wäre eine Therapie mit Medikamenten.','Una alternativa sería una terapia con medicamentos.')+
'<div class="note">El Konjunktiv II suaviza la recomendación: la decisión final es del paciente.</div>'},
{id:'m-b2-befund',lv:'B2',title:'Hablar de hallazgos y probabilidad',sub:'Vermutlich, wahrscheinlich, möglicherweise',html:
'<p>Un médico rara vez habla con certeza total. Estos adverbios y verbos matizan la probabilidad.</p>'+
'<div class="scroll"><table><tr><th>Grado</th><th>Expresión</th></tr>'+
'<tr><td>Casi seguro</td><td>sicher, mit großer Wahrscheinlichkeit</td></tr>'+
'<tr><td>Probable</td><td>wahrscheinlich, vermutlich</td></tr>'+
'<tr><td>Posible</td><td>möglicherweise, eventuell, es könnte sein</td></tr>'+
'<tr><td>Poco probable</td><td>eher unwahrscheinlich</td></tr>'+
'<tr><td>Descartado</td><td>ausgeschlossen</td></tr></table></div>'+
eg('Es handelt sich vermutlich um eine Infektion.','Se trata probablemente de una infección.')+eg('Eine Embolie ist eher unwahrscheinlich.','Una embolia es más bien improbable.')+eg('Die Werte sprechen für eine Entzündung.','Los valores hablan a favor de una inflamación.')+
'<div class="note">«sprechen für» y «sprechen gegen» sirven para argumentar a favor o en contra de un diagnóstico.</div>'}
],
tests:[
{s:'voc',l:'B2',q:'¿Qué significa «Verdachtsdiagnose»?',o:['diagnóstico presuntivo','diagnóstico final','pronóstico','tratamiento'],a:0,w:'die Verdachtsdiagnose = el diagnóstico presuntivo.'},
{s:'voc',l:'B2',q:'¿Qué significa «Einwilligung»?',o:['alta médica','consentimiento','receta','cita'],a:1,w:'die Einwilligung = el consentimiento.'},
{s:'voc',l:'B2',q:'¿Qué significa «ausschließen» en medicina?',o:['confirmar','tratar','descartar','repetir'],a:2,w:'ausschließen = descartar (una enfermedad).'},
{s:'gra',l:'B2',q:'Completa la frase',t:'Das Medikament ___ intravenös verabreicht.',o:['wird','hat','ist','würde'],a:0,w:'Passiv de proceso: werden + participio.'},
{s:'gra',l:'B2',q:'Completa la frase',t:'Wir ___ Ihnen eine Operation empfehlen.',o:['würden','werden sein','wurden','wären'],a:0,w:'Konjunktiv II con cortesía: würden + infinitivo.'},
{s:'gra',l:'B2',q:'Completa la frase',t:'Die Operation findet ___ Narkose statt.',o:['unter','mit','bei','durch'],a:0,w:'La expresión es «unter Narkose».'},
{s:'gra',l:'B2',q:'Completa la frase',t:'Es kann zu Komplikationen ___.',o:['kommen','kam','gekommen','kommt'],a:0,w:'«es kann zu … kommen» con modal + infinitivo.'},
{s:'gra',l:'B2',q:'Completa la frase',t:'Die Werte sprechen ___ eine Entzündung.',o:['für','mit','zu','von'],a:0,w:'«sprechen für» = hablar a favor de.'},
{s:'lec',l:'B2',q:'¿Qué recomienda el médico?',t:'Aufgrund der erhöhten Entzündungswerte und der unklaren Beschwerden würde ich Ihnen eine weitere Abklärung mit einer Computertomographie empfehlen.',o:['Un estudio con tomografía','Reposo en casa','Cambiar medicamento','Alta inmediata'],a:0,w:'«Abklärung mit einer Computertomographie» = estudio con tomografía.'},
{s:'lec',l:'B2',q:'¿Qué ocurre con la prueba descrita?',t:'Der Test hat eine hohe Sensitivität, liefert aber gelegentlich falsch positive Ergebnisse. Daher sollte ein positives Ergebnis bestätigt werden.',o:['Un resultado positivo debe confirmarse','Nunca se equivoca','Solo sirve para niños','No se debe repetir'],a:0,w:'Por los falsos positivos, un resultado positivo debe confirmarse.'},
{s:'oir',l:'B2',q:'¿Qué escuchaste?',t:'Eine Komplikation ist selten, aber möglich.',o:['Una complicación es rara pero posible.','Una complicación es frecuente.','No hay complicaciones.','La complicación ya ocurrió.'],a:0,w:'selten = raro/poco frecuente.'},
{s:'oir',l:'B2',q:'¿Qué escuchaste?',t:'Wir brauchen Ihre schriftliche Einwilligung.',o:['Necesitamos su consentimiento por escrito.','Necesitamos su firma en la receta.','Necesitamos más exámenes.','Necesitamos su historial.'],a:0,w:'schriftliche Einwilligung = consentimiento escrito.'}
]
});
