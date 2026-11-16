/* Medicina A1: frases con hueco, lección de dolor y síntomas, y preguntas de test adicionales */
REG('medico',{
decks:[{id:'m-a1-frases',name:'Frases con hueco: consulta básica',desc:'Completa frases típicas de una consulta sencilla.',lv:'A1'}],
cloze:{'m-a1-frases':[
'Ich habe ___.|Fieber|Tengo fiebre.|Fieber es neutro y no lleva artículo aquí',
'Mein Bauch ___ weh.|tut|Me duele el abdomen.|expresión "weh tun"',
'Wo ___ es weh?|tut|¿Dónde le duele?|weh tun con "es"',
'Haben Sie ___?|Schmerzen|¿Tiene dolor?|plural de Schmerz',
'Der Arzt ___ den Patienten.|untersucht|El médico examina al paciente.|untersuchen con "er"',
'Ich brauche ein ___.|Rezept|Necesito una receta.|Rezept es neutro'
]},
lessons:[
{id:'m-a1-dolor',lv:'A1',title:'Decir qué te duele',sub:'Las frases básicas de una consulta',html:
'<p>En una consulta sencilla hay tres estructuras que cubren casi todo.</p>'+
'<h3>1. Mi ___ me duele: <i>weh tun</i></h3>'+
eg('Mein Kopf tut weh.','Me duele la cabeza.')+eg('Meine Hand tut weh.','Me duele la mano.')+eg('Meine Füße tun weh.','Me duelen los pies.')+
'<p>Si lo que duele está en plural, el verbo también: <i>tun</i>.</p>'+
'<h3>2. Tener ___: <i>haben</i></h3>'+
eg('Ich habe Fieber.','Tengo fiebre.')+eg('Ich habe Husten.','Tengo tos.')+eg('Ich habe Kopfschmerzen.','Tengo dolor de cabeza.')+
'<h3>3. Preguntas del médico (forma «usted»)</h3>'+
'<div class="scroll"><table><tr><th>Alemán</th><th>Significa</th></tr>'+
'<tr><td>Wo tut es weh?</td><td>¿Dónde le duele?</td></tr>'+
'<tr><td>Haben Sie Schmerzen?</td><td>¿Tiene dolor?</td></tr>'+
'<tr><td>Haben Sie Fieber?</td><td>¿Tiene fiebre?</td></tr>'+
'<tr><td>Seit wann?</td><td>¿Desde cuándo?</td></tr></table></div>'+
'<div class="note">Con pacientes se usa siempre <b>Sie</b> (usted). El verbo queda igual que el infinitivo: <i>Haben Sie…?</i></div>'}
],
tests:[
{s:'gra',l:'A1',q:'Completa la frase',t:'Mein Kopf ___ weh.',o:['tut','tue','tun','tust'],a:0,w:'«Kopf» es singular, así que el verbo es «tut».'},
{s:'gra',l:'A1',q:'Completa la pregunta del médico',t:'Haben ___ Fieber?',o:['Sie','du','ich','er'],a:0,w:'Al paciente se le habla de «Sie» (usted).'},
{s:'gra',l:'A1',q:'Completa la frase',t:'Ich habe ___ Schmerzen.',o:['keine','kein','nicht','keinen'],a:0,w:'Schmerzen es plural, y el plural se niega con «keine».'}
]
});
