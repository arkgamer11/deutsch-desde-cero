/* Medicina B2: puente hacia C1 */
REG('medico',{
decks:[
{id:'m-b2-station',name:'El día a día en la planta',desc:'Turnos, indicaciones, traslados y documentación.',lv:'B2'},
{id:'m-b2-symptome3',name:'Describir síntomas con precisión',desc:'Adjetivos y verbos para caracterizar molestias y hallazgos.',lv:'B2'}
],
raw:{
'm-b2-station':[
'Anordnung|indicación médica|die|die Anordnungen|Die Anordnung steht in der Patientenakte.|La indicación está en la ficha del paciente.',
'Dienstplan|rol de turnos|der|die Dienstpläne|Laut Dienstplan habe ich am Wochenende frei.|Según el rol de turnos tengo libre el fin de semana.',
'Nachtdienst|turno de noche|der|die Nachtdienste|Im Nachtdienst war es ruhig.|El turno de noche estuvo tranquilo.',
'Bereitschaftsdienst|turno de llamado / guardia|der|die Bereitschaftsdienste|Sie hat heute Bereitschaftsdienst.|Hoy está de guardia.',
'Verlegung|traslado|die|die Verlegungen|Die Verlegung auf die Intensivstation erfolgt sofort.|El traslado a la UCI se hace de inmediato.',
'Patientenakte|ficha clínica|die|die Patientenakten|Alle Befunde stehen in der Patientenakte.|Todos los resultados están en la ficha clínica.',
'Fieberkurve|hoja de registro (curva de temperatura)|die|die Fieberkurven|Die Fieberkurve zeigt einen Anstieg am Abend.|La curva de temperatura muestra un alza por la tarde.',
'Entlassbrief|informe de alta|der|die Entlassbriefe|Der Entlassbrief geht an den Hausarzt.|El informe de alta va al médico de cabecera.',
'Schmerzskala|escala de dolor|die|die Schmerzskalen|Auf der Schmerzskala gibt er eine Sechs an.|En la escala de dolor indica un seis.',
'Angehörige|familiar||die Angehörigen · der/die según la persona|Die Angehörigen warten vor dem Zimmer.|Los familiares esperan frente a la habitación.',
'Einverständniserklärung|formulario de consentimiento|die|die Einverständniserklärungen|Die Einverständniserklärung ist unterschrieben.|El formulario de consentimiento está firmado.',
'Isolierung|aislamiento|die|die Isolierungen|Wegen des Keims ist eine Isolierung nötig.|Por el germen se necesita aislamiento.',
'Hygienemaßnahme|medida de higiene|die|die Hygienemaßnahmen|Die Hygienemaßnahmen müssen strikt eingehalten werden.|Las medidas de higiene deben cumplirse estrictamente.',
'Bettenmangel|falta de camas|der||Wegen Bettenmangel liegt er auf dem Flur.|Por falta de camas está en el pasillo.',
'Rufbereitschaft|disponibilidad de llamada|die||Der Oberarzt hat Rufbereitschaft.|El médico jefe está de llamada.',
'anordnen|indicar / ordenar||ich ordne an · er ordnet an|Die Ärztin ordnet eine Blutkultur an.|La médica indica un hemocultivo.',
'verlegen|trasladar||ich verlege · er verlegt|Wir verlegen den Patienten in die Chirurgie.|Trasladamos al paciente a cirugía.',
'überwachen|monitorizar / vigilar||ich überwache · er überwacht|Der Kreislauf wird engmaschig überwacht.|La hemodinamia se monitoriza de cerca.',
'absetzen|suspender (un medicamento)||ich setze ab · er setzt ab|Wir setzen das Antibiotikum morgen ab.|Suspendemos el antibiótico mañana.',
'ansetzen|iniciar (un medicamento)||ich setze an · er setzt an|Die Kollegin hat ein Diuretikum angesetzt.|La colega inició un diurético.',
'dokumentieren|registrar / documentar||ich dokumentiere · er dokumentiert|Bitte dokumentieren Sie die Flüssigkeitsbilanz.|Por favor registre el balance hídrico.',
'sich verschlechtern|empeorar||er verschlechtert sich · er verschlechterte sich|Der Zustand hat sich über Nacht verschlechtert.|El estado empeoró durante la noche.',
'abklingen|ceder / remitir||es klingt ab · es klang ab|Das Fieber klingt langsam ab.|La fiebre va cediendo lentamente.'
],
'm-b2-symptome3':[
'stechend|punzante|||Er beschreibt einen stechenden Schmerz in der Brust.|Describe un dolor punzante en el pecho.',
'dumpf|sordo (dolor)|||Der Schmerz ist eher dumpf als scharf.|El dolor es más bien sordo que agudo.',
'brennend|urente / quemante|||Sie klagt über brennende Schmerzen beim Wasserlassen.|Refiere dolor quemante al orinar.',
'krampfartig|tipo cólico / espasmódico|||Die Schmerzen sind krampfartig und kommen in Wellen.|El dolor es tipo cólico y viene en oleadas.',
'ziehend|tirante|||Ein ziehender Schmerz strahlt ins Bein aus.|Un dolor tirante se irradia a la pierna.',
'pochend|pulsátil|||Der Kopfschmerz ist pochend.|La cefalea es pulsátil.',
'anhaltend|persistente|||Der Husten ist seit Wochen anhaltend.|La tos persiste desde hace semanas.',
'schubweise|en brotes|||Die Beschwerden treten schubweise auf.|Las molestias aparecen en brotes.',
'belastungsabhängig|dependiente del esfuerzo|||Die Atemnot ist belastungsabhängig.|La disnea depende del esfuerzo.',
'schlagartig|de golpe / súbito|||Die Schmerzen begannen schlagartig.|El dolor comenzó de golpe.',
'schleichend|insidioso|||Die Schwäche entwickelte sich schleichend.|La debilidad se desarrolló de forma insidiosa.',
'gerötet|enrojecido|||Die Wunde ist gerötet und überwärmt.|La herida está enrojecida y caliente.',
'geschwollen|hinchado|||Das Sprunggelenk ist stark geschwollen.|El tobillo está muy hinchado.',
'blass|pálido|||Die Patientin wirkt blass und erschöpft.|La paciente se ve pálida y agotada.',
'benommen|aturdido / obnubilado|||Nach dem Sturz war er kurz benommen.|Tras la caída estuvo brevemente aturdido.',
'nachlassen|ceder / disminuir||es lässt nach · es ließ nach|Die Schmerzen lassen nach der Tablette nach.|El dolor cede después del comprimido.',
'auftreten|aparecer / presentarse||es tritt auf · es trat auf|Die Beschwerden treten vor allem nachts auf.|Las molestias aparecen sobre todo de noche.',
'sich äußern|manifestarse||es äußert sich · es äußerte sich|Wie äußert sich Ihre Allergie?|¿Cómo se manifiesta su alergia?'
]
}
});
