/* Medicina A1 y A2: material adicional */
REG('medico',{
decks:[
{id:'m-d-a1-klinik',name:'En el hospital: primeras palabras',desc:'Lugares y objetos.',lv:'A1'},
{id:'m-d-a1-koerper',name:'Más partes del cuerpo',desc:'Con artículo y plural.',lv:'A1'},
{id:'m-d-a2-anweisung',name:'Instrucciones en el examen físico',desc:'Lo que le dices al paciente.',lv:'A2'},
{id:'m-d-a2-vital',name:'Signos vitales y enfermería',desc:'Control de cada turno.',lv:'A2'}
],
raw:{
'm-d-a1-klinik':[
'Station|sala / servicio|die|die Stationen|Er liegt auf Station drei.|Está en la sala tres.',
'Notaufnahme|urgencia|die|die Notaufnahmen|Die Notaufnahme ist im Erdgeschoss.|La urgencia está en el primer piso.',
'Bett|cama|das|die Betten|Bitte bleiben Sie im Bett.|Por favor quédese en la cama.',
'Zimmer|habitación / pieza|das|die Zimmer|Sie hat Zimmer zwölf.|Ella está en la pieza doce.',
'Kittel|delantal blanco|der|die Kittel|Der Arzt trägt einen Kittel.|El médico usa delantal.',
'Stethoskop|estetoscopio|das|die Stethoskope|Wo ist mein Stethoskop?|¿Dónde está mi estetoscopio?',
'Handschuh|guante|der|die Handschuhe|Ich ziehe Handschuhe an.|Me pongo guantes.',
'Pflaster|parche curita|das|die Pflaster|Hier ist ein Pflaster.|Aquí tiene un parche.',
'Krankenwagen|ambulancia|der|die Krankenwagen|Der Krankenwagen kommt sofort.|La ambulancia llega enseguida.',
'Trage|camilla|die|die Tragen|Der Patient liegt auf der Trage.|El paciente está en la camilla.'
],
'm-d-a1-koerper':[
'Brust|pecho / mama|die|die Brüste|Ich habe Schmerzen in der Brust.|Tengo dolor en el pecho.',
'Knie|rodilla|das|die Knie|Das Knie ist dick.|La rodilla está hinchada.',
'Schulter|hombro|die|die Schultern|Die Schulter tut weh.|Me duele el hombro.',
'Finger|dedo de la mano|der|die Finger|Der Finger blutet.|El dedo sangra.',
'Zehe|dedo del pie|die|die Zehen|Die große Zehe ist rot.|El dedo gordo está rojo.',
'Ellenbogen|codo|der|die Ellenbogen|Beugen Sie den Ellenbogen.|Doble el codo.',
'Stirn|frente|die|die Stirnen|Seine Stirn ist heiß.|Tiene la frente caliente.',
'Kinn|mentón|das|die Kinne|Er hat eine Wunde am Kinn.|Tiene una herida en el mentón.',
'Lippe|labio|die|die Lippen|Die Lippen sind trocken.|Los labios están secos.',
'Nacken|nuca|der|die Nacken|Mein Nacken ist steif.|Tengo la nuca rígida.',
'Handgelenk|muñeca|das|die Handgelenke|Das Handgelenk ist geschwollen.|La muñeca está hinchada.',
'Hüfte|cadera|die|die Hüften|Nach dem Sturz tut die Hüfte weh.|Después de la caída le duele la cadera.'
],
'm-d-a2-anweisung':[
'Machen Sie den Oberkörper frei|descúbrase el torso|||Bitte machen Sie den Oberkörper frei.|Por favor descúbrase el torso.',
'Legen Sie sich hin|acuéstese|||Legen Sie sich bitte hin.|Acuéstese, por favor.',
'Setzen Sie sich auf|siéntese (desde acostado)|||Setzen Sie sich bitte auf.|Incorpórese, por favor.',
'Stehen Sie auf|párese|||Stehen Sie langsam auf.|Párese despacio.',
'Atmen Sie aus|bote el aire|||Und jetzt atmen Sie aus.|Y ahora bote el aire.',
'Halten Sie die Luft an|aguante la respiración|||Halten Sie kurz die Luft an.|Aguante la respiración un momento.',
'Öffnen Sie den Mund|abra la boca|||Öffnen Sie bitte den Mund.|Abra la boca, por favor.',
'Folgen Sie meinem Finger|siga mi dedo|||Folgen Sie meinem Finger nur mit den Augen.|Siga mi dedo solo con los ojos.',
'Drücken Sie meine Hände|apriéteme las manos|||Drücken Sie meine Hände ganz fest.|Apriéteme las manos bien fuerte.',
'Entspannen Sie sich|relájese|||Entspannen Sie den Bauch.|Relaje el abdomen.',
'Drehen Sie sich um|dese vuelta|||Drehen Sie sich bitte auf die Seite.|Gírese de lado, por favor.',
'Sagen Sie Bescheid|avíseme|||Sagen Sie Bescheid, wenn es wehtut.|Avíseme si le duele.'
],
'm-d-a2-vital':[
'Temperatur|temperatura|die|die Temperaturen|Ich messe die Temperatur.|Tomo la temperatura.',
'messen|medir / controlar|||Wir messen jetzt den Blutdruck.|Ahora vamos a tomar la presión.',
'nüchtern|en ayunas|||Bitte kommen Sie nüchtern.|Venga en ayunas, por favor.',
'Urin|orina|der|die Urine|Wir brauchen eine Urinprobe.|Necesitamos una muestra de orina.',
'Wert|valor (de un examen)|der|die Werte|Die Werte sind normal.|Los valores son normales.',
'Waage|balanza|die|die Waagen|Stellen Sie sich bitte auf die Waage.|Súbase a la balanza, por favor.',
'Thermometer|termómetro|das|die Thermometer|Das Thermometer zeigt 38 Grad.|El termómetro marca 38 grados.',
'schwitzen|transpirar|||Ich schwitze nachts stark.|Sudo mucho de noche.',
'sich übergeben|vomitar|||Er hat sich zweimal übergeben.|Vomitó dos veces.'
]
},
texts:[
{id:'m-d-a1-station',lv:'A1',title:'Auf der Station',sub:'Presentación',lines:[
['','Das ist Station drei.','Esta es la sala tres.'],
['','Hier arbeiten zwei Ärztinnen und vier Pfleger.','Aquí trabajan dos médicas y cuatro enfermeros.'],
['','Herr Weber liegt in Zimmer zwölf.','El señor Weber está en la pieza doce.'],
['','Er hat Schmerzen im Knie.','Tiene dolor en la rodilla.'],
['','Um acht Uhr kommt die Ärztin.','A las ocho llega la doctora.'],
['','Sie fragt: „Wie geht es Ihnen heute?“','Ella pregunta: «¿Cómo está hoy?»']]},
{id:'m-d-a2-untersuchung',lv:'A2',title:'Die Untersuchung',sub:'Diálogo · examen físico',lines:[
['Ärztin','Ich möchte Sie jetzt untersuchen. Ist das in Ordnung?','Ahora quisiera examinarlo. ¿Está de acuerdo?'],
['Patient','Ja, natürlich.','Sí, por supuesto.'],
['Ärztin','Bitte machen Sie den Oberkörper frei.','Por favor descúbrase el torso.'],
['Ärztin','Atmen Sie tief ein und wieder aus.','Respire hondo y bote el aire.'],
['Patient','Beim Einatmen tut es rechts weh.','Al inspirar me duele a la derecha.'],
['Ärztin','Seit wann haben Sie diese Schmerzen?','¿Desde cuándo tiene ese dolor?'],
['Patient','Seit vorgestern.','Desde anteayer.'],
['Ärztin','Danke. Sie können sich wieder anziehen.','Gracias. Ya puede vestirse.']]}
]
});
