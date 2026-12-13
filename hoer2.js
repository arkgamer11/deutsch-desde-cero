/* Comprensión auditiva adicional (la primera opción es la correcta) */
window.HOER=window.HOER||[];
(function(){
var H=function(track,id,lv,title,sub,intro,lines,qs){
  window.HOER.push({track:track,id:id,lv:lv,title:title,sub:sub,intro:intro,
    lines:lines.map(function(l){return l.split('|');}),
    qs:qs.map(function(q){var p=q.split('|');return {q:p[0],o:[p[1],p[2],p[3]],w:p[4]};})});
};
H('general','h-d-a1-kennen','A1','Im Deutschkurs','Primer día de clases','Dos estudiantes se conocen.',[
'Sara|Hallo, ich bin Sara. Bist du neu hier?|Hola, soy Sara. ¿Eres nuevo aquí?',
'Pablo|Ja, heute ist mein erster Tag. Ich heiße Pablo.|Sí, hoy es mi primer día. Me llamo Pablo.',
'Sara|Woher kommst du?|¿De dónde eres?',
'Pablo|Aus Peru. Und du?|De Perú. ¿Y tú?',
'Sara|Aus Italien. Ich wohne seit drei Monaten hier.|De Italia. Vivo aquí desde hace tres meses.',
'Pablo|Wann ist die Pause?|¿Cuándo es la pausa?',
'Sara|Um zehn Uhr. Dann trinken wir einen Kaffee.|A las diez. Entonces tomamos un café.'
],['¿De dónde es Pablo?|De Perú|De Italia|De Chile|Dice «Aus Peru».',
'¿Hace cuánto vive Sara ahí?|Tres meses|Tres años|Un día|«seit drei Monaten».',
'¿A qué hora es la pausa?|A las diez|A las dos|A las doce|«Um zehn Uhr».']);
H('general','h-d-a1-cafe','A1','Im Café bestellen','Pedido','Una clienta pide en un café.',[
'Kellner|Guten Tag! Was möchten Sie trinken?|¡Buen día! ¿Qué desea tomar?',
'Frau Ruiz|Einen Tee mit Milch, bitte.|Un té con leche, por favor.',
'Kellner|Möchten Sie auch etwas essen?|¿Quiere comer algo también?',
'Frau Ruiz|Ja, ein Stück Apfelkuchen.|Sí, un trozo de kuchen de manzana.',
'Kellner|Gern. Zusammen sind das sechs Euro fünfzig.|Con gusto. Son seis euros cincuenta en total.',
'Frau Ruiz|Hier sind sieben Euro. Stimmt so.|Aquí tiene siete euros. Quédese con el vuelto.'
],['¿Qué bebe?|Té con leche|Café solo|Jugo de manzana|«Einen Tee mit Milch».',
'¿Qué come?|Kuchen de manzana|Una sopa|Pan con queso|«Apfelkuchen».',
'¿Cuánto cuesta?|6,50 euros|7,50 euros|5,60 euros|«sechs Euro fünfzig»; paga 7 y deja propina.']);
H('general','h-d-a2-weg','A2','Nach dem Weg fragen','En la calle','Un turista busca la farmacia.',[
'Tourist|Entschuldigung, gibt es hier eine Apotheke?|Disculpe, ¿hay una farmacia por aquí?',
'Passantin|Ja. Gehen Sie geradeaus bis zur Ampel.|Sí. Siga derecho hasta el semáforo.',
'Tourist|Und dann?|¿Y después?',
'Passantin|Dann nach links. Die Apotheke ist neben der Bank.|Después a la izquierda. La farmacia está al lado del banco.',
'Tourist|Ist das weit?|¿Está lejos?',
'Passantin|Nein, ungefähr fünf Minuten zu Fuß.|No, unos cinco minutos a pie.',
'Passantin|Aber beeilen Sie sich, sie schließt um sechs.|Pero apúrese, cierra a las seis.'
],['¿Dónde hay que doblar?|A la izquierda en el semáforo|A la derecha en el banco|En la primera esquina|«bis zur Ampel. Dann nach links».',
'¿Al lado de qué está?|Del banco|De la panadería|De la estación|«neben der Bank».',
'¿A qué hora cierra?|A las seis|A las cinco|A las siete|«sie schließt um sechs».']);
H('general','h-d-a2-absage','A2','Eine Nachricht auf dem Anrufbeantworter','Mensaje de voz','Alguien deja un mensaje.',[
'Jonas|Hallo Marta, hier ist Jonas.|Hola Marta, habla Jonas.',
'Jonas|Ich kann heute Abend leider nicht ins Kino kommen.|Lamentablemente hoy en la noche no puedo ir al cine.',
'Jonas|Ich muss länger arbeiten, weil ein Kollege krank ist.|Tengo que trabajar hasta más tarde porque un colega está enfermo.',
'Jonas|Hast du am Samstag Zeit?|¿Tienes tiempo el sábado?',
'Jonas|Wir könnten den Film um halb acht sehen.|Podríamos ver la película a las siete y media.',
'Jonas|Ruf mich bitte zurück. Bis dann!|Llámame de vuelta, por favor. ¡Hasta entonces!'
],['¿Por qué no puede ir?|Tiene que trabajar más tarde|Está enfermo|Tiene una prueba|El enfermo es un colega.',
'¿Qué día propone?|El sábado|El domingo|El viernes|«am Samstag».',
'¿A qué hora?|19:30|20:30|18:30|«halb acht» es media hora antes de las ocho.']);
H('medico','h-d-m-a2-schicht','A2','Kurze Übergabe','Cambio de turno','Una enfermera informa a un médico.',[
'Pflegerin|Frau Klein in Zimmer fünf hat seit dem Abend Fieber.|La señora Klein, de la pieza cinco, tiene fiebre desde la tarde.',
'Arzt|Wie hoch ist die Temperatur?|¿Cuánto es la temperatura?',
'Pflegerin|Neununddreißig Komma zwei.|Treinta y nueve coma dos.',
'Arzt|Und der Blutdruck?|¿Y la presión?',
'Pflegerin|Hundertzehn zu siebzig.|Ciento diez con setenta.',
'Arzt|Hat sie Husten?|¿Tiene tos?',
'Pflegerin|Ja, und sie bekommt schlecht Luft.|Sí, y le cuesta respirar.',
'Arzt|Gut, ich komme sofort.|Bien, voy de inmediato.'
],['¿En qué pieza está?|Cinco|Quince|Nueve|«Zimmer fünf».',
'¿Qué temperatura tiene?|39,2 °C|39,9 °C|38,2 °C|«neununddreißig Komma zwei».',
'¿Qué otro problema tiene además de tos?|Le cuesta respirar|Le duele el abdomen|Tiene náuseas|«sie bekommt schlecht Luft».']);
})();
