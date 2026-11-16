/* Ejercicios de gramática (ruta Medicina). La primera opción es la correcta; la app las baraja. */
(function(){
var X=function(t,o,w,q){return {t:t||'',q:q||'',o:o,a:0,w:w};};
EXR('m-a1-dolor',[
 X('Mein Kopf ___ weh.',['tut','tun','hat'],'Kopf es singular: tut weh.'),
 X('Meine Füße ___ weh.',['tun','tut','tust'],'Füße es plural: tun weh.'),
 X('Ich habe ___ im Rücken.',['Schmerzen','Schmerz','schmerzt'],'Se usa el plural: Schmerzen haben.'),
 X('Mir ___ schlecht.',['ist','bin','hat'],'Mir ist schlecht = me siento mal.')
]);
EXR('m-a2-anamnese',[
 X('Seit wann ___ Sie Fieber?',['haben','hat','habe'],'Con «Sie» se usa la forma plural: haben.'),
 X('Ich habe ___ drei Tagen Husten.',['seit','vor','für'],'seit + dativo para algo que continúa.'),
 X('Ich ___ gestern gestürzt.',['bin','habe','war'],'stürzen usa sein en Perfekt: bin gestürzt.'),
 X('Sind Sie ___ Penicillin allergisch?',['gegen','mit','für'],'La construcción es allergisch gegen.')
]);
EXR('m-a2-anweisung',[
 X('___ Sie die Tabletten zweimal täglich.',['Nehmen','Nimm','Nimmt'],'Imperativo formal: infinitivo + Sie.'),
 X('Sie ___ im Bett bleiben.',['müssen','muss','musst'],'Con «Sie» el modal va en plural: müssen.'),
 X('Sie ___ vor der Untersuchung nichts essen.',['dürfen','darf','darfst'],'Con «Sie»: dürfen.'),
 X('___ Sie tief ein.',['Atmen','Atme','Atmet'],'Imperativo formal: Atmen Sie…')
]);
EXR('m-b1-anamnese',[
 X('Wurden Sie schon einmal ___?',['operiert','operieren','operierte'],'Passiv en pasado: wurden + participio.'),
 X('Nehmen Sie regelmäßig Medikamente ___?',['ein','an','auf'],'«einnehmen» es separable: nehmen … ein.'),
 X('Gibt es Erkrankungen ___ der Familie?',['in','bei','auf'],'in der Familie.'),
 X('Seit wann ___ die Beschwerden?',['bestehen','besteht','bestand'],'Beschwerden está en plural: bestehen.')
]);
EXR('m-b1-schmerz',[
 X('Der Schmerz strahlt ___ den linken Arm aus.',['in','im','an'],'Irradiación (hacia): in + acusativo.'),
 X('Ich habe Schmerzen ___ Bauch.',['im','in den','ins'],'¿Dónde? → dativo: in dem = im.'),
 X('Die Schmerzen sind ___ aufgetreten.',['plötzlich','plötzliche','plötzlichen'],'Como adverbio no lleva terminación: plötzlich.'),
 X('Ich habe ___ Schmerzen in der Brust.',['stechende','stechend','stechender'],'Plural sin artículo: terminación -e.')
]);
EXR('m-b2-risiko',[
 X('Das Medikament wird intravenös ___.',['verabreicht','verabreichen','verabreichte'],'Passiv de proceso: wird + participio.'),
 X('Wir ___ Ihnen eine Operation empfehlen.',['würden','werden','wurden'],'Konjunktiv II de cortesía: würden + infinitivo.'),
 X('Es kann ___ Komplikationen kommen.',['zu','bei','mit'],'La construcción es es kann zu … kommen.'),
 X('Sind Sie damit ___?',['einverstanden','verstanden','einverstehen'],'einverstanden sein = estar de acuerdo.')
]);
EXR('m-b2-befund',[
 X('Die Werte sprechen ___ eine Infektion.',['für','mit','zu'],'sprechen für = hablar a favor de.'),
 X('Es handelt sich ___ um eine Entzündung.',['vermutlich','vermuten','Vermutung'],'Adverbio de probabilidad: vermutlich.'),
 X('Eine Embolie ist eher ___.',['unwahrscheinlich','Unwahrscheinlichkeit','unwahrscheinlicher'],'Predicado adjetivo: unwahrscheinlich.'),
 X('Ein Infarkt konnte ___ werden.',['ausgeschlossen','ausschließen','ausgeschloss'],'Passiv con modal: participio + werden.')
]);
EXR('m-c1-arztbrief',[
 X('Der Patient wurde mit Fieber ___.',['vorstellig','vorgestellt','vorstellen'],'vorstellig werden = presentarse a consulta.'),
 X('Es ___ sich ein unauffälliger Befund.',['zeigte','zeigt','gezeigt'],'Relato clínico en Präteritum: zeigte sich.'),
 X('Es kam zu einer ___ des Zustands.',['Verschlechterung','verschlechtern','verschlechtert'],'Nominalización: die Verschlechterung.'),
 X('Wir ___ eine Kontrolle in vier Wochen.',['empfehlen','empfohlen','empfiehlt'],'Con «wir»: empfehlen.')
]);
EXR('m-c1-schlechte-nachrichten',[
 X('Leider haben die Untersuchungen etwas Ernstes ___.',['gezeigt','zeigen','zeigte'],'Perfekt: haben … gezeigt.'),
 X('Ich ___, dass das ein Schock für Sie ist.',['verstehe','verstehen','verstanden'],'Con «ich»: verstehe.'),
 X('Wir ___ Sie damit nicht allein.',['lassen','lässt','gelassen'],'Con «wir»: lassen.'),
 X('Möchten Sie, dass ich Ihnen die Ergebnisse im Detail ___?',['erkläre','erklärt','erklären'],'Subordinada con «ich»: erkläre.')
]);
})();
