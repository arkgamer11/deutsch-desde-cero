/* Medicina por especialidad: cirugía, urgencias, cardiología, neurología y medicina interna */
REG('medico',{
decks:[
{id:'m-b1-chirurgie',name:'Cirugía: quirófano y herida',desc:'Instrumental, suturas y cuidado de heridas.',lv:'B1'},
{id:'m-b1-notfall',name:'Urgencias y reanimación',desc:'Primera atención, signos vitales y emergencias.',lv:'B1'},
{id:'m-b1-esp-frases',name:'Frases con hueco B1: cirugía y urgencias',desc:'Frases típicas de quirófano y urgencias.',lv:'B1'},
{id:'m-b2-kardio',name:'Cardiología',desc:'Cardiopatías, síntomas y tratamientos.',lv:'B2'},
{id:'m-b2-neuro-innere',name:'Neurología y medicina interna',desc:'Síntomas neurológicos y enfermedades sistémicas.',lv:'B2'},
{id:'m-b2-esp-frases',name:'Frases con hueco B2: cardiología y neurología',desc:'Frases clínicas por especialidad.',lv:'B2'},
{id:'m-c1-op',name:'Informe operatorio y postoperatorio',desc:'Lenguaje del Operationsbericht y del seguimiento.',lv:'C1'},
{id:'m-c1-esp-frases',name:'Frases con hueco C1: informe operatorio',desc:'Registro formal en cirugía.',lv:'C1'}
],
raw:{
'm-b1-chirurgie':[
'Operationssaal|quirófano|der|die Operationssäle|Der Patient wird in den Operationssaal gebracht.|El paciente es llevado al quirófano.',
'Skalpell|bisturí|das|die Skalpelle|Der Chirurg nimmt das Skalpell.|El cirujano toma el bisturí.',
'Naht|sutura|die|die Nähte|Die Naht wird nach zehn Tagen entfernt.|La sutura se retira a los diez días.',
'Wunde|herida|die|die Wunden|Die Wunde ist sauber und trocken.|La herida está limpia y seca.',
'Schnitt|incisión|der|die Schnitte|Der Schnitt ist etwa fünf Zentimeter lang.|La incisión mide unos cinco centímetros.',
'Blutung|hemorragia|die|die Blutungen|Die Blutung konnte gestillt werden.|La hemorragia pudo detenerse.',
'Instrument|instrumento|das|die Instrumente|Alle Instrumente müssen steril sein.|Todo el instrumental debe estar estéril.',
'Drainage|drenaje|die|die Drainagen|Die Drainage wird morgen entfernt.|El drenaje se retira mañana.',
'Blinddarm|apéndice|der|die Blinddärme|Der Blinddarm muss entfernt werden.|El apéndice debe extirparse.',
'Gallenblase|vesícula biliar|die|die Gallenblasen|Die Gallenblase war stark entzündet.|La vesícula estaba muy inflamada.',
'Bruch|fractura / hernia|der|die Brüche|Der Bruch muss operativ versorgt werden.|La fractura debe tratarse quirúrgicamente.',
'operieren|operar||operiert, operierte, hat operiert|Der Arzt operiert den Patienten morgen früh.|El médico opera al paciente mañana temprano.',
'nähen|suturar||näht, nähte, hat genäht|Die Wunde wurde mit fünf Stichen genäht.|La herida fue suturada con cinco puntos.',
'desinfizieren|desinfectar||desinfiziert, desinfizierte, hat desinfiziert|Vor dem Eingriff wird die Haut desinfiziert.|Antes de la intervención se desinfecta la piel.'
],
'm-b1-notfall':[
'Notfall|urgencia|der|die Notfälle|Das ist ein Notfall, bitte rufen Sie sofort einen Arzt.|Es una urgencia, llame de inmediato a un médico.',
'Rettungswagen|ambulancia|der|die Rettungswagen|Der Rettungswagen ist in fünf Minuten da.|La ambulancia llega en cinco minutos.',
'Notarzt|médico de emergencia|der|die Notärzte|Der Notarzt untersucht den Patienten am Unfallort.|El médico de emergencia examina al paciente en el lugar del accidente.',
'Bewusstlosigkeit|pérdida de conciencia|die||Die Bewusstlosigkeit dauerte etwa eine Minute.|La pérdida de conciencia duró aproximadamente un minuto.',
'Puls|pulso|der|die Pulse|Der Puls ist schnell und unregelmäßig.|El pulso es rápido e irregular.',
'Atmung|respiración|die||Die Atmung ist flach.|La respiración es superficial.',
'Sauerstoff|oxígeno|der||Der Patient bekommt Sauerstoff über eine Maske.|El paciente recibe oxígeno por mascarilla.',
'Wiederbelebung|reanimación|die|die Wiederbelebungen|Die Wiederbelebung wurde sofort begonnen.|La reanimación se inició de inmediato.',
'Infusion|infusión / suero|die|die Infusionen|Der Patient bekommt eine Infusion.|El paciente recibe una infusión.',
'Krampfanfall|convulsión|der|die Krampfanfälle|Er hatte einen Krampfanfall.|Tuvo una convulsión.',
'Unfall|accidente|der|die Unfälle|Der Unfall passierte auf der Autobahn.|El accidente ocurrió en la autopista.',
'bewusstlos|inconsciente|||Die Frau ist bewusstlos.|La mujer está inconsciente.',
'beatmen|ventilar (artificialmente)||beatmet, beatmete, hat beatmet|Der Patient muss beatmet werden.|El paciente debe ser ventilado.'
],
'm-b2-kardio':[
'Herzinfarkt|infarto de miocardio|der|die Herzinfarkte|Der Patient hatte einen Herzinfarkt.|El paciente tuvo un infarto.',
'Herzrhythmusstörung|arritmia|die|die Herzrhythmusstörungen|Eine Herzrhythmusstörung wurde im EKG festgestellt.|Se detectó una arritmia en el ECG.',
'Bluthochdruck|hipertensión|der||Bluthochdruck ist ein wichtiger Risikofaktor.|La hipertensión es un factor de riesgo importante.',
'Herzklappe|válvula cardíaca|die|die Herzklappen|Die Herzklappe ist verengt.|La válvula cardíaca está estrecha.',
'Brustschmerz|dolor torácico|der|die Brustschmerzen|Brustschmerzen sollten immer abgeklärt werden.|El dolor torácico siempre debe estudiarse.',
'Herzinsuffizienz|insuficiencia cardíaca|die|die Herzinsuffizienzen|Bei Herzinsuffizienz sammelt sich Wasser in den Beinen.|En la insuficiencia cardíaca se acumula líquido en las piernas.',
'Gerinnsel|coágulo|das|die Gerinnsel|Ein Gerinnsel verschließt das Gefäß.|Un coágulo obstruye el vaso.',
'Schlaganfall|accidente cerebrovascular|der|die Schlaganfälle|Beim Schlaganfall zählt jede Minute.|En el ACV cada minuto cuenta.',
'Herzschrittmacher|marcapasos|der|die Herzschrittmacher|Der Patient bekommt einen Herzschrittmacher.|El paciente recibe un marcapasos.',
'Blutverdünner|anticoagulante|der|die Blutverdünner|Der Patient nimmt Blutverdünner ein.|El paciente toma anticoagulantes.',
'Ultraschall|ecografía|der||Der Ultraschall des Herzens zeigt eine reduzierte Pumpleistung.|La ecografía del corazón muestra una función de bomba reducida.',
'verengt|estrecho / estenosado|||Die Herzkranzgefäße sind stark verengt.|Las arterias coronarias están muy estrechas.'
],
'm-b2-neuro-innere':[
'Lähmung|parálisis|die|die Lähmungen|Es besteht eine Lähmung im rechten Arm.|Hay una parálisis en el brazo derecho.',
'Zittern|temblor|das||Das Zittern nimmt in Ruhe zu.|El temblor aumenta en reposo.',
'Bewusstsein|conciencia|das||Das Bewusstsein ist klar.|La conciencia está clara.',
'Sehstörung|trastorno visual|die|die Sehstörungen|Er klagt über plötzliche Sehstörungen.|Refiere trastornos visuales repentinos.',
'Sprachstörung|trastorno del habla|die|die Sprachstörungen|Die Sprachstörung trat plötzlich auf.|El trastorno del habla apareció de repente.',
'Gedächtnis|memoria|das||Sein Gedächtnis hat nachgelassen.|Su memoria ha empeorado.',
'Zuckerkrankheit|diabetes|die||Die Zuckerkrankheit ist gut eingestellt.|La diabetes está bien controlada.',
'Stoffwechsel|metabolismo|der||Der Stoffwechsel ist gestört.|El metabolismo está alterado.',
'Entzündung|inflamación|die|die Entzündungen|Die Entzündung ging zurück.|La inflamación disminuyó.',
'Nierenversagen|insuficiencia renal|das||Es kam zu einem akuten Nierenversagen.|Se produjo una insuficiencia renal aguda.',
'Lungenentzündung|neumonía|die|die Lungenentzündungen|Die Lungenentzündung wird mit Antibiotika behandelt.|La neumonía se trata con antibióticos.',
'einstellen|ajustar (tratamiento)||stellt ein, stellte ein, hat eingestellt|Der Blutzucker wird medikamentös eingestellt.|La glicemia se ajusta con medicamentos.'
],
'm-c1-op':[
'Operationsbericht|informe operatorio|der|die Operationsberichte|Der Operationsbericht wird am selben Tag diktiert.|El informe operatorio se dicta el mismo día.',
'Zugang|acceso (quirúrgico)|der|die Zugänge|Der Zugang erfolgte über einen Mittellinienschnitt.|El acceso fue por una incisión en la línea media.',
'Präparation|disección|die|die Präparationen|Die Präparation erfolgte stumpf und scharf.|La disección se hizo roma y cortante.',
'Blutstillung|hemostasia|die||Die Blutstillung wurde mit Elektrokauter durchgeführt.|La hemostasia se realizó con electrocauterio.',
'Wundverschluss|cierre de herida|der|die Wundverschlüsse|Der Wundverschluss erfolgte schichtweise.|El cierre de la herida fue por planos.',
'Anastomose|anastomosis|die|die Anastomosen|Die Anastomose wurde mit Einzelknopfnähten angelegt.|La anastomosis se realizó con puntos separados.',
'Lagerung|posicionamiento del paciente|die|die Lagerungen|Die Lagerung erfolgte in Rückenlage.|El posicionamiento fue en decúbito supino.',
'Nachblutung|sangrado postoperatorio|die|die Nachblutungen|Eine Nachblutung machte eine Revision notwendig.|Un sangrado postoperatorio hizo necesaria una revisión.',
'Wundheilungsstörung|trastorno de cicatrización|die|die Wundheilungsstörungen|Es kam zu einer Wundheilungsstörung.|Se produjo un trastorno de cicatrización.',
'resezieren|resecar||reseziert, resezierte, hat reseziert|Der Tumor wurde vollständig reseziert.|El tumor fue resecado por completo.',
'intraoperativ|intraoperatorio|||Intraoperativ kam es zu keinen Komplikationen.|Intraoperatoriamente no hubo complicaciones.',
'postoperativ|postoperatorio|||Der postoperative Verlauf war unauffällig.|La evolución postoperatoria fue sin particularidades.'
]
},
cloze:{
'm-b1-esp-frases':[
'Der Patient wird in den ___ gebracht.|Operationssaal|El paciente es llevado al quirófano.|der Operationssaal',
'Die ___ wird nach zehn Tagen entfernt.|Naht|La sutura se retira a los diez días.|die Naht',
'Der Blinddarm muss ___ werden.|entfernt|El apéndice debe extirparse.|Passiv: participio de entfernen',
'Der ___ ist schnell und unregelmäßig.|Puls|El pulso es rápido e irregular.|der Puls',
'Die Wiederbelebung wurde ___ begonnen.|sofort|La reanimación se inició de inmediato.|adverbio: de inmediato',
'Der Patient bekommt Sauerstoff über eine ___.|Maske|El paciente recibe oxígeno por mascarilla.|die Maske'
],
'm-b2-esp-frases':[
'Der Patient hatte einen ___.|Herzinfarkt|El paciente tuvo un infarto.|der Herzinfarkt',
'Die Herzklappe ist ___.|verengt|La válvula cardíaca está estrecha.|participio adjetivo: estrecho',
'Der Patient nimmt ___ ein.|Blutverdünner|El paciente toma anticoagulantes.|der Blutverdünner',
'Beim Schlaganfall zählt jede ___.|Minute|En el ACV cada minuto cuenta.|die Minute',
'Es besteht eine ___ im rechten Arm.|Lähmung|Hay una parálisis en el brazo derecho.|die Lähmung',
'Der Blutzucker wird medikamentös ___.|eingestellt|La glicemia se ajusta con medicamentos.|Passiv: participio de einstellen'
],
'm-c1-esp-frases':[
'Die ___ erfolgte in Rückenlage.|Lagerung|El posicionamiento fue en decúbito supino.|die Lagerung',
'Der Tumor wurde vollständig ___.|reseziert|El tumor fue resecado por completo.|Passiv: participio',
'Der Wundverschluss erfolgte ___.|schichtweise|El cierre de la herida fue por planos.|adverbio: por planos',
'Intraoperativ kam es zu keinen ___.|Komplikationen|Intraoperatoriamente no hubo complicaciones.|plural de die Komplikation',
'Der postoperative Verlauf war ___.|unauffällig|La evolución postoperatoria fue sin particularidades.|adjetivo habitual en informes',
'Eine Nachblutung machte eine ___ notwendig.|Revision|Un sangrado postoperatorio hizo necesaria una revisión.|die Revision'
]
}
});
