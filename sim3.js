/* Simulaciones de la vida real */
(function(){
var S=function(pat,es,ask,c,w1,w2){return {pat:pat,es:es,ask:ask,opts:[{de:c},{de:w1[0],fb:w1[1]},{de:w2[0],fb:w2[1]}]};};
REG('general',{sims:[
{id:'e-sim-a1-bäckerei',lv:'A1',title:'En la panadería',role:'Eres el cliente',intro:'Es tu turno en la panadería.',end:'Compraste el pan.',steps:[
 S('Wer ist der Nächste?','¿Quién sigue?','Di que eres tú.','Ich bin dran.',['Ich bin der Bäcker.','Eso dice que eres el panadero.'],['Ich habe Zeit.','Dice que tienes tiempo.']),
 S('Was darf es sein?','¿Qué va a llevar?','Pide dos panecillos.','Zwei Brötchen, bitte.',['Zwei Bücher, bitte.','«Bücher» son libros.'],['Ich bin zwei Brötchen.','Con «sein» dices que eres dos panes.']),
 S('Sonst noch etwas?','¿Algo más?','Di que eso es todo.','Nein, das war’s.',['Nein, ich war da.','Significa «estuve ahí».'],['Ja, nichts.','Contradictorio.']),
 S('Zum Mitnehmen?','¿Para llevar?','Di que sí.','Ja, bitte.',['Gern geschehen.','Es «de nada».'],['Gleichfalls.','Es «igualmente».'])
]},
{id:'e-sim-b1-arriendo',lv:'B1',title:'Visitar una pieza en arriendo',role:'Eres el interesado',intro:'Tocas el timbre de un departamento compartido.',end:'Hiciste las preguntas clave.',steps:[
 S('Hi, du bist wegen des Zimmers da, oder?','Hola, vienes por la pieza, ¿no?','Confirma, tuteando.','Ja genau, wir haben geschrieben.',['Nein, ich bin das Zimmer.','Dice que tú eres la pieza.'],['Jawohl, Sie haben recht.','Demasiado formal y aquí ya te tutean.']),
 S('Komm rein. Das ist das Zimmer.','Pasa. Esta es la pieza.','Pregunta el precio total.','Wie hoch ist die Miete warm?',['Wie warm ist die Miete?','Pregunta por temperatura; «warm» aquí va al final y significa gastos incluidos.'],['Wie alt ist die Miete?','Pregunta la antigüedad.']),
 S('450 Euro warm.','450 euros con gastos incluidos.','Pregunta por la garantía.','Und wie viel Kaution muss ich zahlen?',['Und wann ist die Küche?','No pregunta por la garantía.'],['Und wer ist die Kaution?','«wer» es quién.']),
 S('Zwei Monatsmieten. Ab wann brauchst du es?','Dos meses de arriendo. ¿Desde cuándo la necesitas?','Di que desde el primero de marzo.','Ab dem ersten März.',['Seit dem ersten März.','«seit» indica desde un momento pasado.'],['Vor dem März.','Significa «antes de marzo».'])
]}
]});
})();
