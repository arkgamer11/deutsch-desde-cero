/* Simulaciones adicionales A1-A2. S(frase, traducción, instrucción, correcta, [incorrecta, motivo], [incorrecta, motivo]) */
(function(){
var S=function(pat,es,ask,c,w1,w2){return {pat:pat,es:es,ask:ask,opts:[{de:c},{de:w1[0],fb:w1[1]},{de:w2[0],fb:w2[1]}]};};
REG('general',{sims:[
{id:'d-sim-a1-kennen',lv:'A1',title:'Presentarte',role:'Eres tú',intro:'Alguien te habla en una fiesta.',end:'Te presentaste en alemán.',steps:[
 S('Hallo! Wie heißt du?','¡Hola! ¿Cómo te llamas?','Di tu nombre.','Ich heiße Fernando.',['Du heißt Fernando.','Eso dice «tú te llamas».'],['Ich komme Fernando.','«kommen» es venir.']),
 S('Woher kommst du?','¿De dónde eres?','Di que eres de Chile.','Ich komme aus Chile.',['Ich wohne nach Chile.','«nach» indica dirección.'],['Ich bin in Chile gehen.','La frase no es correcta.']),
 S('Was machst du?','¿Qué haces?','Di que estudias medicina.','Ich studiere Medizin.',['Ich studieren Medizin.','Con «ich» el verbo termina en -e.'],['Ich bin Medizin.','Eso dice «soy medicina».']),
 S('Möchtest du etwas trinken?','¿Quieres tomar algo?','Acepta y pide agua.','Ja, ein Wasser, bitte.',['Ja, ich esse Wasser.','El agua se bebe: trinken.'],['Nein, ein Wasser.','Primero rechazas y luego pides: es contradictorio.'])
]},
{id:'d-sim-a2-apotheke',lv:'A2',title:'En la farmacia',role:'Eres el cliente',intro:'Te duele la cabeza y entras a una farmacia.',end:'Conseguiste lo que necesitabas.',steps:[
 S('Guten Tag, kann ich Ihnen helfen?','Buen día, ¿le ayudo?','Di que tienes dolor de cabeza.','Ja, ich habe Kopfschmerzen.',['Ja, ich bin Kopfschmerzen.','Los síntomas se «tienen»: haben.'],['Ja, mein Kopf ist gut.','Eso dice que tu cabeza está bien.']),
 S('Seit wann haben Sie die Schmerzen?','¿Desde cuándo tiene el dolor?','Responde: desde esta mañana.','Seit heute Morgen.',['Für morgen.','Eso es «para mañana».'],['Vor heute Morgen.','«seit» es la preposición para «desde».']),
 S('Nehmen Sie andere Medikamente?','¿Toma otros medicamentos?','Di que no.','Nein, ich nehme nichts.',['Nein, ich nehme alles.','Eso dice que tomas todo.'],['Nein, ich bin kein Medikament.','Dice «no soy un medicamento».']),
 S('Dann nehmen Sie eine Tablette mit viel Wasser.','Entonces tome un comprimido con bastante agua.','Pregunta cuánto cuesta.','Danke. Wie viel kostet das?',['Danke. Wie spät ist es?','Eso pregunta la hora.'],['Danke. Wo kostet das?','«Wo» es dónde.'])
]}
]});
REG('medico',{sims:[
{id:'d-sim-a1-aufnahme',lv:'A1',title:'Saludar a un paciente',role:'Eres el interno',intro:'Entras a la pieza de una paciente nueva.',end:'Hiciste el primer contacto.',steps:[
 S('Guten Morgen.','Buenos días.','Saluda y preséntate.','Guten Morgen, ich bin Fernando, Medizinstudent.',['Gute Nacht, ich bin Fernando.','«Gute Nacht» es para irse a dormir.'],['Tschüss, ich bin Student.','«Tschüss» es despedida.']),
 S('Freut mich.','Encantada.','Pregunta cómo está hoy (formal).','Wie geht es Ihnen heute?',['Wie geht es dir heute?','Con una paciente adulta se usa «Ihnen».'],['Wie heißt es heute?','Eso no pregunta cómo está.']),
 S('Nicht so gut. Ich habe Schmerzen.','No muy bien. Tengo dolor.','Pregunta dónde le duele.','Wo tut es weh?',['Wann tut es weh?','Eso pregunta cuándo.'],['Wer tut weh?','«Wer» es quién.']),
 S('Hier, im Bauch.','Aquí, en el abdomen.','Di que vas a llamar a la doctora.','Ich hole die Ärztin.',['Ich bin die Ärztin.','Eres estudiante, no la doctora.'],['Die Ärztin tut weh.','Dice que la doctora duele.'])
]}
]});
})();
