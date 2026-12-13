/* Ruta guiada A1: unidades en orden. Cada una: palabras, lección, lectura, audio, conversación y video. */
(function(){
var S=function(pat,es,ask,c,w1,w2){return {pat:pat,es:es,ask:ask,opts:[{de:c},{de:w1[0],fb:w1[1]},{de:w2[0],fb:w2[1]}]};};
var sim=function(id,title,intro,steps){return {id:id,lv:'A1',title:title,role:'Eres tú',intro:intro,end:'Conversación completada.',steps:steps};};
var H=function(id,title,sub,intro,lines,qs){
  window.HOER.push({track:'general',id:id,lv:'A1',title:title,sub:sub,intro:intro,
    lines:lines.map(function(l){return l.split('|');}),
    qs:qs.map(function(q){var p=q.split('|');return {q:p[0],o:[p[1],p[2],p[3]],w:p[4]};})});
};
var L=function(id,title,sub,html){return {id:id,lv:'A1',title:title,sub:sub,html:html};};
var TX=function(id,title,sub,lines){return {id:id,lv:'A1',title:title,sub:sub,lines:lines.map(function(l){var p=l.split('|');return ['',p[0],p[1]];})};};

REG('general',{
lessons:[
L('u-possessiv','Mi y tu: mein, dein','Para hablar de tu familia',
 '<p><b>mein</b> = mi, <b>dein</b> = tu, <b>Ihr</b> = su (de usted). Antes de una palabra femenina o plural llevan <b>-e</b>.</p>'+eg('Das ist mein Bruder.','Este es mi hermano.')+eg('Das ist meine Schwester.','Esta es mi hermana.')+eg('Wie alt ist dein Kind?','¿Qué edad tiene tu hijo?')+eg('Sind das Ihre Eltern?','¿Esos son sus padres?')),
L('u-ort','¿Dónde está?: in, an, neben','Ubicar cosas y lugares',
 '<p>Para decir dónde está algo, usa dativo: <b>der/das → dem</b>, <b>die → der</b>. <b>in dem</b> se contrae en <b>im</b>.</p>'+eg('Die Bank ist neben der Post.','El banco está al lado del correo.')+eg('Ich bin im Supermarkt.','Estoy en el supermercado.')+eg('Der Bus hält an der Ecke.','El bus para en la esquina.')+eg('Das Buch liegt auf dem Tisch.','El libro está sobre la mesa.')),
L('u-weh','Decir qué te duele','wehtun y Schmerzen',
 '<p>Dos formas: <b>Mein Kopf tut weh</b> (una parte) o <b>Ich habe Kopfschmerzen</b> (parte + Schmerzen). En plural: <b>tun weh</b>.</p>'+eg('Mein Bauch tut weh.','Me duele la guata.')+eg('Meine Füße tun weh.','Me duelen los pies.')+eg('Ich habe Halsschmerzen.','Tengo dolor de garganta.'))
],
texts:[
TX('u-uni','An der Universität','Mi facultad',['Ich studiere in Antofagasta.|Estudio en Antofagasta.','Am Montag habe ich drei Vorlesungen.|El lunes tengo tres clases.','Mein Professor spricht sehr schnell.|Mi profesor habla muy rápido.','In der Pause trinke ich Kaffee.|En la pausa tomo café.','Am Freitag schreibe ich eine Prüfung.|El viernes tengo un examen.']),
TX('u-stadt','Meine Stadt','Lugares',['Meine Stadt liegt am Meer.|Mi ciudad está junto al mar.','Im Zentrum gibt es viele Geschäfte.|En el centro hay muchas tiendas.','Die Post ist neben der Bank.|El correo está al lado del banco.','Der Markt ist am Samstag voll.|El mercado está lleno los sábados.','Ich fahre mit dem Bus zur Universität.|Voy en bus a la universidad.']),
TX('u-krank','Mir geht es nicht gut','Cómo me siento',['Heute bin ich sehr müde.|Hoy estoy muy cansado.','Mein Kopf tut weh.|Me duele la cabeza.','Ich habe auch Halsschmerzen.|También tengo dolor de garganta.','Ich trinke Tee und bleibe im Bett.|Tomo té y me quedo en cama.','Morgen gehe ich vielleicht zum Arzt.|Mañana quizás vaya al médico.'])
],
sims:[
sim('u-sim-zeit','Preguntar la hora','Alguien te detiene en la calle.',[
 S('Entschuldigung, wie spät ist es?','Disculpa, ¿qué hora es?','Di que son las tres.','Es ist drei Uhr.',['Ich bin drei Uhr.','La hora va con «es ist».'],['Es ist drei Jahre.','«Jahre» son años.']),
 S('Und wann fährt der Bus?','¿Y cuándo pasa el bus?','Di que en diez minutos.','In zehn Minuten.',['Seit zehn Minuten.','«seit» es desde hace.'],['Vor zehn Minuten.','«vor» es hace (pasado).'])]),
sim('u-sim-familie','Hablar de tu familia','Un compañero te pregunta por tu familia.',[
 S('Hast du Geschwister?','¿Tienes hermanos?','Di que tienes una hermana.','Ja, ich habe eine Schwester.',['Ja, ich bin eine Schwester.','Eso dice «soy una hermana».'],['Ja, ich habe ein Schwester.','Schwester es femenino: eine.']),
 S('Wo wohnen deine Eltern?','¿Dónde viven tus padres?','Di que viven en Chile.','Meine Eltern wohnen in Chile.',['Mein Eltern wohnt in Chile.','Eltern es plural: meine … wohnen.'],['Meine Eltern kommen Chile.','Falta «aus» y cambia el sentido.'])]),
sim('u-sim-wohnung','Mostrar tu pieza','Una amiga visita tu casa.',[
 S('Ist das dein Zimmer?','¿Esta es tu pieza?','Confirma y di que es pequeña.','Ja, es ist klein, aber schön.',['Ja, er ist Kind.','«Kind» es niño.'],['Nein, ja klein.','No tiene sentido.']),
 S('Wo lernst du?','¿Dónde estudias?','Di que en el escritorio.','Am Tisch.',['Der Tisch.','Falta la preposición de lugar.'],['Nach Tisch.','«nach» indica dirección o «después».'])]),
sim('u-sim-tag','Contar tu día','Te preguntan por tu rutina.',[
 S('Wann stehst du auf?','¿A qué hora te levantas?','Di que a las siete.','Ich stehe um sieben Uhr auf.',['Ich aufstehe um sieben.','«auf» va al final.'],['Ich stehe am sieben Uhr auf.','Las horas usan «um».']),
 S('Und was machst du am Abend?','¿Y qué haces en la noche?','Di que estudias.','Am Abend lerne ich.',['Am Abend ich lerne.','El verbo va en segunda posición.'],['Am Abend lernst ich.','Con «ich»: lerne.'])]),
sim('u-sim-uni','Entre clases','Un compañero te habla en el pasillo.',[
 S('Hast du heute eine Vorlesung?','¿Tienes clase hoy?','Di que sí, a las diez.','Ja, um zehn Uhr.',['Ja, am zehn.','«am» es para días.'],['Ja, zehn Jahre.','Son años, no hora.']),
 S('Wollen wir zusammen lernen?','¿Estudiamos juntos?','Acepta.','Ja, gern!',['Gern geschehen.','Es «de nada».'],['Nein, gern.','Contradictorio.'])]),
sim('u-sim-stadt','Buscar un lugar','Estás perdido en el centro.',[
 S('Kann ich helfen?','¿Te ayudo?','Pregunta dónde está la estación.','Ja, wo ist der Bahnhof?',['Ja, wer ist der Bahnhof?','«wer» es quién.'],['Ja, wann ist der Bahnhof?','«wann» es cuándo.']),
 S('Gehen Sie geradeaus und dann links.','Siga derecho y luego a la izquierda.','Agradece.','Vielen Dank!',['Guten Appetit!','Es «buen provecho».'],['Gute Nacht!','Es para irse a dormir.'])]),
sim('u-sim-weh','Me siento mal','Una amiga nota que estás raro.',[
 S('Was ist los?','¿Qué pasa?','Di que te duele la cabeza.','Mein Kopf tut weh.',['Mein Kopf ist weh tun.','La forma es «tut weh».'],['Ich tue Kopf.','No tiene sentido.']),
 S('Brauchst du eine Tablette?','¿Necesitas una pastilla?','Di que no, que quieres dormir.','Nein danke, ich möchte schlafen.',['Nein danke, ich möchte Schlaf ich.','Orden incorrecto.'],['Ja danke, ich bin Tablette.','Dice que eres una pastilla.'])])
]});

window.EXR('u-possessiv',[
 {t:'Das ist ___ Mutter.',q:'',o:['meine','mein','meinen'],a:0,w:'Mutter es femenino.'},
 {t:'Wo ist ___ Bruder?',q:'',o:['dein','deine','deinen'],a:0,w:'Bruder es masculino, en nominativo.'},
 {t:'___ Eltern sind nett.',q:'',o:['Meine','Mein','Meiner'],a:0,w:'Plural lleva -e.'}]);
window.EXR('u-ort',[
 {t:'Ich bin ___ Supermarkt.',q:'',o:['im','in die','am'],a:0,w:'in dem = im.'},
 {t:'Die Post ist neben ___ Bank.',q:'',o:['der','die','dem'],a:0,w:'die → der en dativo.'},
 {t:'Das Heft liegt auf ___ Tisch.',q:'',o:['dem','der','das'],a:0,w:'der → dem en dativo.'}]);
window.EXR('u-weh',[
 {t:'Mein Rücken ___ weh.',q:'',o:['tut','tun','ist'],a:0,w:'Singular: tut.'},
 {t:'Meine Augen ___ weh.',q:'',o:['tun','tut','sind'],a:0,w:'Plural: tun.'},
 {t:'Ich ___ Bauchschmerzen.',q:'',o:['habe','bin','tue'],a:0,w:'Los dolores se «tienen».'}]);
window.EXES=window.EXES||{};
Object.assign(window.EXES,{'Das ist ___ Mutter.':'Esta es mi mamá.','Wo ist ___ Bruder?':'¿Dónde está tu hermano?','___ Eltern sind nett.':'Mis padres son simpáticos.','Ich bin ___ Supermarkt.':'Estoy en el supermercado.','Die Post ist neben ___ Bank.':'El correo está al lado del banco.','Das Heft liegt auf ___ Tisch.':'El cuaderno está sobre la mesa.','Mein Rücken ___ weh.':'Me duele la espalda.','Meine Augen ___ weh.':'Me duelen los ojos.','Ich ___ Bauchschmerzen.':'Tengo dolor de guata.'});

H('u-h-zeit','Am Bahnsteig','La hora','Dos personas esperan el tren.',[
'Ben|Wie spät ist es?|¿Qué hora es?','Ida|Es ist Viertel nach acht.|Son las ocho y cuarto.','Ben|Wann kommt der Zug?|¿Cuándo llega el tren?','Ida|Um halb neun.|A las ocho y media.','Ben|Gut, dann kaufe ich einen Kaffee.|Bien, entonces compro un café.'],
['¿Qué hora es?|8:15|7:45|8:45|«Viertel nach acht».','¿Cuándo llega el tren?|8:30|9:30|8:00|«halb neun» = media hora antes de las nueve.','¿Qué hará Ben?|Comprar un café|Irse a casa|Llamar por teléfono|«kaufe ich einen Kaffee».']);
H('u-h-familie','Ein Foto','La familia','Una chica muestra una foto.',[
'Max|Wer ist das auf dem Foto?|¿Quién es el de la foto?','Lia|Das ist mein Vater. Er ist fünfzig.|Es mi papá. Tiene cincuenta.','Max|Und die Frau?|¿Y la mujer?','Lia|Meine Mutter. Sie ist Lehrerin.|Mi mamá. Es profesora.','Max|Hast du einen Bruder?|¿Tienes un hermano?','Lia|Nein, aber zwei Schwestern.|No, pero dos hermanas.'],
['¿Qué edad tiene el papá?|50|15|40|«fünfzig».','¿En qué trabaja la mamá?|Es profesora|Es médica|Es vendedora|«Lehrerin».','¿Cuántas hermanas tiene Lia?|Dos|Una|Ninguna|«zwei Schwestern».']);
H('u-h-wohnung','Die neue Wohnung','La casa','Una llamada entre amigos.',[
'Eva|Wie ist deine neue Wohnung?|¿Cómo es tu departamento nuevo?','Jan|Klein, aber hell. Zwei Zimmer und eine Küche.|Chico pero luminoso. Dos piezas y una cocina.','Eva|Hast du einen Balkon?|¿Tienes balcón?','Jan|Leider nicht.|Lamentablemente no.','Eva|Und was kostet sie?|¿Y cuánto cuesta?','Jan|Sechshundert Euro im Monat.|Seiscientos euros al mes.'],
['¿Cuántas piezas tiene?|Dos|Tres|Una|«Zwei Zimmer».','¿Tiene balcón?|No|Sí|Dos|«Leider nicht».','¿Cuánto cuesta?|600 euros|700 euros|60 euros|«Sechshundert».']);
H('u-h-tag','Mein Alltag','La rutina','Alguien describe su día.',[
'Noah|Ich stehe um sechs Uhr auf.|Me levanto a las seis.','Noah|Um sieben fahre ich mit dem Bus.|A las siete tomo el bus.','Noah|Ich arbeite bis vier Uhr.|Trabajo hasta las cuatro.','Noah|Am Abend koche ich und lese ein bisschen.|En la noche cocino y leo un poco.'],
['¿A qué hora se levanta?|A las 6|A las 7|A las 4|«um sechs Uhr».','¿En qué se traslada?|Bus|Auto|Bicicleta|«mit dem Bus».','¿Qué hace en la noche?|Cocina y lee|Trabaja|Sale a correr|«koche ich und lese».']);
H('u-h-uni','Vor der Vorlesung','La universidad','Dos estudiantes en el pasillo.',[
'Mia|Wo ist die Vorlesung heute?|¿Dónde es la clase hoy?','Leo|In Raum zwölf.|En la sala doce.','Mia|Hast du die Hausaufgabe?|¿Tienes la tarea?','Leo|Ja, aber sie war schwer.|Sí, pero era difícil.','Mia|Lernen wir am Donnerstag zusammen?|¿Estudiamos juntos el jueves?','Leo|Gern, in der Bibliothek.|Bueno, en la biblioteca.'],
['¿En qué sala es?|12|2|20|«Raum zwölf».','¿Cómo era la tarea?|Difícil|Fácil|Corta|«schwer».','¿Qué día estudian?|Jueves|Martes|Viernes|«Donnerstag».']);
H('u-h-stadt','Wo ist die Apotheke?','En la ciudad','Una turista pregunta.',[
'Ana|Entschuldigung, wo ist die Apotheke?|Disculpe, ¿dónde está la farmacia?','Herr Koch|Neben dem Supermarkt.|Al lado del supermercado.','Ana|Ist sie jetzt offen?|¿Está abierta ahora?','Herr Koch|Ja, bis sieben Uhr.|Sí, hasta las siete.'],
['¿Qué busca?|Una farmacia|Un banco|Un supermercado|«die Apotheke».','¿Dónde está?|Al lado del supermercado|Frente al banco|En la estación|«Neben dem Supermarkt».','¿Hasta qué hora abre?|Las 7|Las 6|Las 8|«bis sieben Uhr».']);
H('u-h-weh','Beim Frühstück','Cómo me siento','Una conversación en la mañana.',[
'Mama|Du isst ja nichts. Was ist los?|No comes nada. ¿Qué pasa?','Tim|Mein Bauch tut weh.|Me duele la guata.','Mama|Hast du Fieber?|¿Tienes fiebre?','Tim|Nein, ich glaube nicht.|No, creo que no.','Mama|Dann trink einen Tee und bleib heute zu Hause.|Entonces toma un té y quédate hoy en casa.'],
['¿Qué le duele?|El estómago|La cabeza|La garganta|«Bauch».','¿Tiene fiebre?|Cree que no|Sí, mucha|No lo dicen|«ich glaube nicht».','¿Qué debe tomar?|Té|Una pastilla|Leche|«trink einen Tee».']);

var U=function(id,title,decks,lesson,text,hoer,sim,video){return {id:id,title:title,decks:decks,lesson:lesson,text:text,hoer:hoer,sim:sim,video:video};};
window.UNITS=[
U('u1','Saludar y presentarte',['basico'],'pron','kennenlernen','h-d-a1-kennen','d-sim-a1-kennen','sich vorstellen'),
U('u2','Números y la hora',['numeros','a1-zeit'],'sein','d-a1-uhr','u-h-zeit','u-sim-zeit','Uhrzeit'),
U('u3','Pedir en un café',['a1-essen'],'genero','cafe','h-d-a1-cafe','sim-a1-cafe','im Café bestellen'),
U('u4','Hacer compras',['e-a1-laden'],'akkusativ','d-a1-markt','h-e-a1-kasse','e-sim-a1-bäckerei','einkaufen Supermarkt'),
U('u5','Tu familia',['a1-familie'],'u-possessiv','lena','u-h-familie','u-sim-familie','Familie'),
U('u6','Tu casa',['a1-haus','d-a1-colores','cosas'],'negacion','d-a1-wohnung','u-h-wohnung','u-sim-wohnung','Wohnung'),
U('u7','Tu día',['verbos','d-a1-verbos','frases'],'verbos','tag','u-h-tag','u-sim-tag','Alltag Tagesablauf'),
U('u8','En la universidad',['d-a1-uni','d-a1-preguntas','d-a1-frases'],'orden','u-uni','u-h-uni','u-sim-uni','Universität studieren'),
U('u9','La ciudad y los letreros',['a1-stadt','e-a1-schilder'],'u-ort','u-stadt','u-h-stadt','u-sim-stadt','nach dem Weg fragen'),
U('u10','El cuerpo y cómo te sientes',['d-a1-cuerpo'],'u-weh','u-krank','u-h-weh','u-sim-weh','krank beim Arzt')
];
})();
