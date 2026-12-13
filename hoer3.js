/* Audios de la vida real (la primera opción es la correcta) */
(function(){
var H=function(id,lv,title,sub,intro,lines,qs){
  window.HOER.push({track:'general',id:id,lv:lv,title:title,sub:sub,intro:intro,
    lines:lines.map(function(l){return l.split('|');}),
    qs:qs.map(function(q){var p=q.split('|');return {q:p[0],o:[p[1],p[2],p[3]],w:p[4]};})});
};
H('h-e-a1-kasse','A1','An der Kasse','Supermercado','Alguien paga en la caja.',[
'Kassiererin|Hallo! Haben Sie eine Kundenkarte?|¡Hola! ¿Tiene tarjeta de cliente?',
'Kunde|Nein, habe ich nicht.|No, no tengo.',
'Kassiererin|Brauchen Sie eine Tüte?|¿Necesita bolsa?',
'Kunde|Ja, bitte.|Sí, por favor.',
'Kassiererin|Das macht zwölf Euro achtzig.|Son doce euros ochenta.',
'Kunde|Kann ich mit Karte zahlen?|¿Puedo pagar con tarjeta?',
'Kassiererin|Klar. Möchten Sie den Bon?|Claro. ¿Quiere la boleta?',
'Kunde|Nein, danke. Schönen Tag noch!|No, gracias. ¡Que tenga buen día!'
],['¿Quiere bolsa?|Sí|No|Trae la suya|«Ja, bitte».',
'¿Cuánto paga?|12,80 euros|12,18 euros|20,80 euros|«zwölf Euro achtzig».',
'¿Cómo paga?|Con tarjeta|En efectivo|Con el celular|«mit Karte».']);
H('h-e-b1-vermieter','B1','Die Heizung ist kaputt','Llamada al arrendador','Una arrendataria reporta un problema.',[
'Mieterin|Guten Morgen, Herr Schulz. Hier ist Camila aus dem zweiten Stock.|Buenos días, señor Schulz. Habla Camila, del segundo piso.',
'Vermieter|Guten Morgen. Was gibt es denn?|Buenos días. ¿Qué pasa?',
'Mieterin|Seit gestern Abend funktioniert die Heizung nicht.|Desde anoche no funciona la calefacción.',
'Vermieter|Haben Sie auch kein warmes Wasser?|¿Tampoco tiene agua caliente?',
'Mieterin|Doch, warmes Wasser habe ich.|Sí, agua caliente sí tengo.',
'Vermieter|Dann schicke ich Ihnen morgen früh einen Handwerker.|Entonces le mando un maestro mañana temprano.',
'Mieterin|Zwischen acht und zehn bin ich zu Hause.|Entre las ocho y las diez estoy en casa.'
],['¿Desde cuándo falla?|Desde anoche|Desde hace una semana|Desde esta mañana|«Seit gestern Abend».',
'¿Hay agua caliente?|Sí|No|Solo en las mañanas|«Doch» contradice la pregunta negativa: sí hay.',
'¿Cuándo viene el maestro?|Mañana temprano|Hoy en la tarde|El lunes|«morgen früh».']);
})();
