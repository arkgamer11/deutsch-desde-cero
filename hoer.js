/* Comprensión auditiva: diálogos completos con dos hablantes y preguntas. La primera opción de cada pregunta es la correcta (la app las mezcla). */
window.HOER=window.HOER||[];
(function(){
var H=function(track,x){x.track=track;window.HOER.push(x);};
var Q=function(q,c,ws,w){return {q:q,o:[c].concat(ws),w:w};};

/* ================= General ================= */
H('general',{id:'h-a2-arzttermin',lv:'A2',title:'Einen Termin vereinbaren',sub:'Llamada telefónica',intro:'Una persona llama a una consulta para pedir hora.',lines:[
['Sprechstundenhilfe','Praxis Doktor Lange, guten Morgen. Was kann ich für Sie tun?','Consulta del doctor Lange, buenos días. ¿En qué puedo ayudarle?'],
['Herr Soto','Guten Morgen, hier spricht Soto. Ich hätte gern einen Termin.','Buenos días, habla Soto. Quisiera pedir una hora.'],
['Sprechstundenhilfe','Waren Sie schon einmal bei uns?','¿Ya ha venido antes a nuestra consulta?'],
['Herr Soto','Nein, ich bin neu hier in der Stadt.','No, soy nuevo aquí en la ciudad.'],
['Sprechstundenhilfe','Gut. Geht es am Dienstag um zehn Uhr?','Bien. ¿Le acomoda el martes a las diez?'],
['Herr Soto','Am Dienstag muss ich leider arbeiten. Haben Sie am Mittwoch etwas frei?','El martes lamentablemente tengo que trabajar. ¿Tiene algo libre el miércoles?'],
['Sprechstundenhilfe','Am Mittwoch nur nachmittags, um Viertel nach drei.','El miércoles solo en la tarde, a las tres y cuarto.'],
['Herr Soto','Das passt gut. Was muss ich mitbringen?','Me viene bien. ¿Qué tengo que llevar?'],
['Sprechstundenhilfe','Bitte bringen Sie Ihre Versichertenkarte mit und kommen Sie zehn Minuten früher.','Por favor traiga su tarjeta del seguro y llegue diez minutos antes.'],
['Herr Soto','Alles klar. Vielen Dank und bis Mittwoch.','Entendido. Muchas gracias y hasta el miércoles.']],
qs:[
Q('¿Por qué llama el Sr. Soto?','Para pedir una hora',['Para cancelar una hora','Para pedir una receta','Para preguntar por un resultado'],'«Ich hätte gern einen Termin.»'),
Q('¿Por qué no puede ir el martes?','Porque tiene que trabajar',['Porque está de viaje','Porque la consulta está cerrada','Porque está enfermo'],'«Am Dienstag muss ich leider arbeiten.»'),
Q('¿Cuándo es la hora?','El miércoles a las 15:15',['El miércoles a las 10:00','El martes a las 15:15','El miércoles a las 15:45'],'«Viertel nach drei» = las tres y cuarto.'),
Q('¿Qué debe llevar?','La tarjeta del seguro',['Una radiografía','Sus medicamentos','Dinero en efectivo'],'«Bitte bringen Sie Ihre Versichertenkarte mit.»')]});

H('general',{id:'h-b1-wohnung',lv:'B1',title:'Wohnungsbesichtigung',sub:'Visita a un departamento',intro:'Una interesada visita un departamento y habla con el propietario.',lines:[
['Vermieter','Guten Tag, Frau Reyes. Kommen Sie herein. Das ist also die Wohnung.','Buenas tardes, Sra. Reyes. Pase. Este es el departamento.'],
['Frau Reyes','Danke. Sie ist heller, als ich gedacht habe. Wie groß ist sie genau?','Gracias. Es más luminoso de lo que pensaba. ¿Cuánto mide exactamente?'],
['Vermieter','Achtundfünfzig Quadratmeter: zwei Zimmer, Küche und Bad. Die Küche ist allerdings nicht möbliert.','Cincuenta y ocho metros cuadrados: dos piezas, cocina y baño. Eso sí, la cocina no está amoblada.'],
['Frau Reyes','Das heißt, ich müsste Herd und Kühlschrank selbst kaufen?','¿O sea que tendría que comprar yo la cocina y el refrigerador?'],
['Vermieter','Genau. Dafür ist die Miete günstig: sechshundertfünfzig Euro kalt, dazu kommen etwa hundertzwanzig Euro Nebenkosten.','Exacto. A cambio el arriendo es conveniente: seiscientos cincuenta euros sin gastos, más unos ciento veinte de gastos comunes.'],
['Frau Reyes','Und wie ist es mit dem Lärm? Die Straße wirkt ziemlich befahren.','¿Y el ruido? La calle parece bastante transitada.'],
['Vermieter','Tagsüber hört man den Verkehr, das stimmt. Aber das Schlafzimmer geht zum Hof, da ist es ruhig.','De día se oye el tráfico, es cierto. Pero el dormitorio da al patio y ahí es tranquilo.'],
['Frau Reyes','Das klingt gut. Ab wann wäre die Wohnung frei?','Suena bien. ¿Desde cuándo estaría disponible?'],
['Vermieter','Ab dem ersten März. Wenn Sie Interesse haben, bräuchte ich bis Freitag Ihre Unterlagen.','Desde el primero de marzo. Si le interesa, necesitaría sus documentos hasta el viernes.'],
['Frau Reyes','Ich überlege es mir noch und melde mich morgen bei Ihnen.','Lo voy a pensar y mañana me comunico con usted.']],
qs:[
Q('¿Qué desventaja tiene la cocina?','No tiene muebles ni electrodomésticos',['Es muy pequeña','No tiene ventana','Está en otro piso'],'«Die Küche ist nicht möbliert» y ella tendría que comprar cocina y refrigerador.'),
Q('¿Cuánto se paga en total al mes, aproximadamente?','770 euros',['650 euros','120 euros','850 euros'],'650 de arriendo «kalt» más unos 120 de Nebenkosten.'),
Q('¿Qué dice el dueño sobre el ruido?','De día se oye el tráfico, pero el dormitorio es tranquilo',['No se oye nada','Solo hay ruido de noche','El ruido viene del patio'],'«Das Schlafzimmer geht zum Hof, da ist es ruhig.»'),
Q('¿Qué decide la Sra. Reyes?','Pensarlo y responder mañana',['Firmar de inmediato','Rechazar el departamento','Entregar los documentos hoy'],'«Ich überlege es mir noch und melde mich morgen.»')]});

H('general',{id:'h-b2-bewerbung',lv:'B2',title:'Vorstellungsgespräch',sub:'Entrevista de trabajo',intro:'Una candidata conversa con el jefe de personal de una empresa de logística.',lines:[
['Personalchef','Frau Navarro, Sie haben bisher im Vertrieb gearbeitet. Was reizt Sie an der Stelle in der Projektleitung?','Sra. Navarro, hasta ahora ha trabajado en ventas. ¿Qué le atrae del puesto de jefa de proyecto?'],
['Frau Navarro','Im Vertrieb habe ich zwar viel gelernt, aber mir fehlte die Möglichkeit, Projekte von Anfang bis Ende zu begleiten.','En ventas aprendí mucho, es cierto, pero me faltaba la posibilidad de acompañar proyectos de principio a fin.'],
['Personalchef','Verstehe. Wie gehen Sie damit um, wenn ein Projekt in Verzug gerät?','Entiendo. ¿Cómo maneja la situación cuando un proyecto se atrasa?'],
['Frau Navarro','Zunächst kläre ich die Ursache, statt gleich Druck auf das Team auszuüben. Meistens liegt es an unklaren Zuständigkeiten.','Primero aclaro la causa, en lugar de presionar de inmediato al equipo. La mayoría de las veces se debe a responsabilidades poco claras.'],
['Personalchef','Und wenn der Kunde trotzdem ungeduldig wird?','¿Y si el cliente de todos modos se impacienta?'],
['Frau Navarro','Dann informiere ich ihn offen über den Stand und schlage einen realistischen neuen Termin vor. Leere Versprechungen bringen niemandem etwas.','Entonces le informo abiertamente del estado y propongo una nueva fecha realista. Las promesas vacías no le sirven a nadie.'],
['Personalchef','Die Stelle ist mit Reisen verbunden, ungefähr eine Woche pro Monat. Wäre das für Sie machbar?','El puesto implica viajes, aproximadamente una semana al mes. ¿Sería factible para usted?'],
['Frau Navarro','Grundsätzlich ja, sofern die Termine einige Wochen im Voraus feststehen.','En principio sí, siempre que las fechas estén definidas con algunas semanas de anticipación.'],
['Personalchef','Das lässt sich einrichten. Haben Sie Ihrerseits noch Fragen?','Eso se puede arreglar. ¿Tiene usted alguna pregunta?'],
['Frau Navarro','Ja. Mich würde interessieren, wie die Einarbeitung in den ersten Monaten aussieht.','Sí. Me interesaría saber cómo es la inducción durante los primeros meses.']],
qs:[
Q('Warum möchte Frau Navarro die Stelle wechseln?','Sie möchte Projekte vollständig begleiten.',['Sie verdient im Vertrieb zu wenig.','Sie hat im Vertrieb nichts gelernt.','Sie möchte weniger arbeiten.'],'«Mir fehlte die Möglichkeit, Projekte von Anfang bis Ende zu begleiten.»'),
Q('Was tut sie zuerst, wenn ein Projekt in Verzug gerät?','Sie sucht nach der Ursache.',['Sie setzt das Team unter Druck.','Sie informiert sofort den Kunden.','Sie bittet um mehr Personal.'],'«Zunächst kläre ich die Ursache, statt gleich Druck auszuüben.»'),
Q('Wie reagiert sie auf ungeduldige Kunden?','Sie informiert ehrlich und nennt einen realistischen Termin.',['Sie verspricht eine schnelle Lösung.','Sie gibt die Schuld dem Team.','Sie vermeidet das Gespräch.'],'«Leere Versprechungen bringen niemandem etwas.»'),
Q('Unter welcher Bedingung sind die Reisen für sie möglich?','Wenn die Termine früh genug feststehen.',['Wenn sie mehr Gehalt bekommt.','Wenn sie nur im Inland reist.','Wenn sie nicht allein reisen muss.'],'«Sofern die Termine einige Wochen im Voraus feststehen.»')]});

H('general',{id:'h-b2-radio-pendeln',lv:'B2',title:'Radiointerview: Pendeln',sub:'Entrevista de radio',intro:'Una periodista entrevista a un investigador sobre los trayectos largos al trabajo.',lines:[
['Moderatorin','Herr Professor Weiß, immer mehr Menschen pendeln täglich über eine Stunde zur Arbeit. Was macht das mit ihnen?','Profesor Weiß, cada vez más personas viajan a diario más de una hora al trabajo. ¿Qué efecto tiene eso en ellas?'],
['Forscher','Unsere Daten zeigen, dass lange Arbeitswege vor allem den Schlaf und die Freizeit verkürzen. Die Betroffenen fühlen sich häufiger erschöpft.','Nuestros datos muestran que los trayectos largos acortan sobre todo el sueño y el tiempo libre. Los afectados se sienten agotados con más frecuencia.'],
['Moderatorin','Gilt das unabhängig vom Verkehrsmittel?','¿Eso vale sin importar el medio de transporte?'],
['Forscher','Nicht ganz. Wer mit der Bahn fährt, kann die Zeit zumindest zum Lesen nutzen. Autofahrer berichten dagegen deutlich häufiger von Stress.','No del todo. Quien viaja en tren al menos puede usar el tiempo para leer. Los conductores, en cambio, reportan estrés con mucha más frecuencia.'],
['Moderatorin','Warum ziehen die Leute dann nicht einfach näher an ihren Arbeitsplatz?','¿Por qué entonces la gente no se muda simplemente más cerca del trabajo?'],
['Forscher','Weil Wohnraum in den Städten für viele unbezahlbar geworden ist. Hinzu kommt, dass oft beide Partner berufstätig sind, und zwar an verschiedenen Orten.','Porque la vivienda en las ciudades se ha vuelto impagable para muchos. A eso se suma que a menudo ambos miembros de la pareja trabajan, y en lugares distintos.'],
['Moderatorin','Könnte das Homeoffice das Problem lösen?','¿Podría el teletrabajo resolver el problema?'],
['Forscher','Es entschärft es, löst es aber nicht. Schon zwei Tage zu Hause pro Woche verbessern das Wohlbefinden messbar. Allerdings ist das längst nicht in jedem Beruf möglich.','Lo atenúa, pero no lo resuelve. Ya dos días en casa por semana mejoran el bienestar de forma medible. Sin embargo, eso está lejos de ser posible en todas las profesiones.'],
['Moderatorin','Was raten Sie also Betroffenen?','¿Qué les aconseja entonces a los afectados?'],
['Forscher','Den Weg bewusst als Übergang zu nutzen, etwa mit Musik oder einem Hörbuch, statt unterwegs schon dienstliche E-Mails zu bearbeiten.','Usar el trayecto conscientemente como transición, por ejemplo con música o un audiolibro, en vez de ya ir respondiendo correos de trabajo en el camino.']],
qs:[
Q('Welche Folgen haben lange Arbeitswege laut dem Forscher?','Weniger Schlaf und Freizeit, mehr Erschöpfung.',['Mehr Einkommen und mehr Zufriedenheit.','Bessere Konzentration bei der Arbeit.','Keine messbaren Folgen.'],'«…dass lange Arbeitswege vor allem den Schlaf und die Freizeit verkürzen.»'),
Q('Worin unterscheiden sich Bahn- und Autofahrer?','Autofahrer leiden häufiger unter Stress.',['Bahnfahrer sind häufiger gestresst.','Autofahrer können unterwegs lesen.','Es gibt keinen Unterschied.'],'«Autofahrer berichten dagegen deutlich häufiger von Stress.»'),
Q('Warum ziehen viele nicht näher an den Arbeitsplatz?','Wohnen in der Stadt ist zu teuer und oft arbeiten beide Partner an verschiedenen Orten.',['Sie mögen die Stadt nicht.','Die Arbeitgeber verbieten es.','Sie fahren gern Auto.'],'«Wohnraum … unbezahlbar» und «beide Partner berufstätig … an verschiedenen Orten».'),
Q('Wie beurteilt er das Homeoffice?','Es hilft, ist aber nicht in jedem Beruf möglich.',['Es löst das Problem vollständig.','Es verschlechtert das Wohlbefinden.','Es ist für niemanden sinnvoll.'],'«Es entschärft es, löst es aber nicht.»')]});

H('general',{id:'h-c1-diskussion-ki',lv:'C1',title:'Diskussion: KI in der Schule',sub:'Debate, como en Hören Teil 3',intro:'Una profesora y un experto en educación discuten sobre el uso de inteligencia artificial en clases.',lines:[
['Lehrerin','Ich halte es für fahrlässig, Schülern den Umgang mit künstlicher Intelligenz zu verbieten. Sie nutzen sie ohnehin, nur eben heimlich.','Considero imprudente prohibirles a los alumnos el uso de la inteligencia artificial. De todos modos la usan, solo que a escondidas.'],
['Bildungsexperte','Da stimme ich Ihnen im Grundsatz zu. Mich stört allerdings, dass dabei oft übersehen wird, wie sehr das eigenständige Schreiben leidet.','En principio estoy de acuerdo con usted. Me molesta, sin embargo, que a menudo se pase por alto cuánto se resiente la escritura autónoma.'],
['Lehrerin','Das ließe sich aber durch andere Aufgabenformate auffangen. Wenn ich im Unterricht schreiben lasse, sehe ich sehr genau, wer etwas verstanden hat.','Pero eso se podría compensar con otros formatos de tarea. Cuando hago escribir en clase, veo con mucha precisión quién entendió algo.'],
['Bildungsexperte','Sicher, nur setzt das voraus, dass Lehrkräfte dafür die Zeit haben. Bei dreißig Schülern pro Klasse halte ich das für illusorisch.','Seguro, solo que eso presupone que los docentes tengan tiempo para ello. Con treinta alumnos por curso lo considero ilusorio.'],
['Lehrerin','Das ist ein berechtigter Einwand. Trotzdem wäre es der falsche Schluss, deshalb auf die Technik zu verzichten.','Es una objeción justificada. Aun así, sería una conclusión equivocada renunciar por eso a la tecnología.'],
['Bildungsexperte','Verzichten will ich gar nicht. Mir geht es darum, dass wir zuerst klären, was Schüler ohne Hilfsmittel können müssen.','No quiero renunciar en absoluto. Lo que me importa es que primero aclaremos qué deben saber hacer los alumnos sin ayudas.'],
['Lehrerin','Und was wäre das Ihrer Ansicht nach?','¿Y qué sería eso, a su juicio?'],
['Bildungsexperte','Einen Gedanken logisch entwickeln und Quellen kritisch prüfen. Wer das nicht beherrscht, kann auch die Antworten einer Maschine nicht beurteilen.','Desarrollar una idea de forma lógica y evaluar críticamente las fuentes. Quien no domina eso tampoco puede juzgar las respuestas de una máquina.'],
['Lehrerin','In diesem Punkt sind wir uns völlig einig. Gerade deshalb sollte die kritische Prüfung solcher Antworten Teil des Unterrichts sein.','En ese punto estamos totalmente de acuerdo. Justamente por eso la evaluación crítica de esas respuestas debería ser parte de la clase.'],
['Bildungsexperte','Einverstanden, vorausgesetzt, die Schulen bekommen dafür Fortbildungen und nicht nur neue Geräte.','De acuerdo, siempre que las escuelas reciban capacitación para ello y no solo aparatos nuevos.']],
qs:[
Q('Warum ist die Lehrerin gegen ein Verbot?','Weil die Schüler KI ohnehin heimlich nutzen.',['Weil KI das Schreiben verbessert.','Weil Verbote zu teuer sind.','Weil die Eltern es verlangen.'],'«Sie nutzen sie ohnehin, nur eben heimlich.»'),
Q('Was befürchtet der Experte vor allem?','Dass das eigenständige Schreiben leidet.',['Dass die Technik zu teuer ist.','Dass Lehrer überflüssig werden.','Dass Schüler die Technik nicht verstehen.'],'«…wie sehr das eigenständige Schreiben leidet.»'),
Q('Warum hält er Schreiben im Unterricht für kaum umsetzbar?','Weil den Lehrkräften bei großen Klassen die Zeit fehlt.',['Weil Schüler nicht schreiben wollen.','Weil es keine Räume gibt.','Weil es verboten ist.'],'«Bei dreißig Schülern pro Klasse halte ich das für illusorisch.»'),
Q('Worin sind sich beide am Ende einig?','Kritisches Prüfen von KI-Antworten gehört in den Unterricht.',['KI sollte verboten werden.','Schulen brauchen vor allem neue Geräte.','Schreiben ist nicht mehr wichtig.'],'«In diesem Punkt sind wir uns völlig einig.»'),
Q('Welche Bedingung stellt der Experte zum Schluss?','Die Schulen müssen Fortbildungen erhalten.',['Die Klassen müssen kleiner werden.','Die Schüler müssen eigene Geräte kaufen.','Die Eltern müssen zustimmen.'],'«…vorausgesetzt, die Schulen bekommen dafür Fortbildungen und nicht nur neue Geräte.»')]});

H('general',{id:'h-c1-vortrag-schlaf',lv:'C1',title:'Vortrag: Schlaf und Gedächtnis',sub:'Charla con preguntas, como en Hören Teil 4',intro:'Una investigadora da una charla breve y un asistente hace preguntas.',lines:[
['Referentin','Lange galt Schlaf als bloße Ruhephase. Inzwischen wissen wir, dass das Gehirn nachts keineswegs abschaltet, sondern das tagsüber Gelernte festigt.','Durante mucho tiempo el sueño se consideró una mera fase de reposo. Hoy sabemos que el cerebro de ningún modo se apaga de noche, sino que consolida lo aprendido durante el día.'],
['Referentin','Besonders im Tiefschlaf werden neue Informationen aus dem Zwischenspeicher in das Langzeitgedächtnis übertragen.','Especialmente en el sueño profundo, la información nueva se transfiere de la memoria temporal a la memoria de largo plazo.'],
['Referentin','Wer vor einer Prüfung die Nacht durcharbeitet, erreicht daher häufig das Gegenteil dessen, was er beabsichtigt.','Quien trabaja toda la noche antes de un examen logra por eso, a menudo, lo contrario de lo que pretende.'],
['Zuhörer','Darf ich kurz nachfragen? Lässt sich fehlender Schlaf am Wochenende nachholen?','¿Puedo hacer una pregunta breve? ¿Se puede recuperar el fin de semana el sueño que falta?'],
['Referentin','Nur sehr begrenzt. Die Müdigkeit verschwindet zwar, die verpasste Festigung des Gelernten lässt sich jedoch nicht nachträglich ersetzen.','Solo de forma muy limitada. El cansancio desaparece, es cierto, pero la consolidación perdida de lo aprendido no se puede reemplazar después.'],
['Zuhörer','Und wie steht es mit einem kurzen Mittagsschlaf?','¿Y qué pasa con una siesta corta?'],
['Referentin','Der ist durchaus sinnvoll, sofern er zwanzig Minuten nicht überschreitet. Danach gerät man in den Tiefschlaf und wacht benommen auf.','Es muy recomendable, siempre que no supere los veinte minutos. Después se entra en sueño profundo y uno despierta aturdido.'],
['Zuhörer','Gibt es Unterschiede zwischen jüngeren und älteren Menschen?','¿Hay diferencias entre personas jóvenes y mayores?'],
['Referentin','Ja. Mit zunehmendem Alter nimmt der Anteil des Tiefschlafs ab, was vermutlich erklärt, warum das Lernen neuer Inhalte schwerer fällt.','Sí. Con la edad disminuye la proporción de sueño profundo, lo que probablemente explica por qué cuesta más aprender contenidos nuevos.'],
['Referentin','Mein Fazit lautet daher: Wer effizient lernen will, sollte den Schlaf nicht als verlorene Zeit betrachten, sondern als Teil des Lernens.','Mi conclusión es, por tanto: quien quiera aprender con eficiencia no debería ver el sueño como tiempo perdido, sino como parte del aprendizaje.']],
qs:[
Q('Was geschieht laut der Referentin im Tiefschlaf?','Neues Wissen wird ins Langzeitgedächtnis übertragen.',['Das Gehirn schaltet vollständig ab.','Altes Wissen wird gelöscht.','Der Körper verbraucht mehr Energie.'],'«…werden neue Informationen … in das Langzeitgedächtnis übertragen.»'),
Q('Was hält sie davon, vor einer Prüfung die Nacht durchzulernen?','Es bewirkt oft das Gegenteil.',['Es ist die beste Strategie.','Es schadet nur älteren Menschen.','Es ist sinnvoll, wenn man danach lange schläft.'],'«…erreicht daher häufig das Gegenteil dessen, was er beabsichtigt.»'),
Q('Kann man Schlaf am Wochenende nachholen?','Die Müdigkeit ja, die Festigung des Gelernten nicht.',['Ja, vollständig.','Nein, auch die Müdigkeit bleibt.','Nur wenn man mittags schläft.'],'«Die Müdigkeit verschwindet zwar, die verpasste Festigung … lässt sich jedoch nicht … ersetzen.»'),
Q('Unter welcher Bedingung ist ein Mittagsschlaf sinnvoll?','Wenn er höchstens zwanzig Minuten dauert.',['Wenn er mindestens eine Stunde dauert.','Wenn man danach Kaffee trinkt.','Wenn man jünger als dreißig ist.'],'«…sofern er zwanzig Minuten nicht überschreitet.»'),
Q('Warum fällt Älteren das Lernen schwerer?','Weil der Tiefschlafanteil abnimmt.',['Weil sie weniger schlafen wollen.','Weil sie mehr Mittagsschlaf brauchen.','Dazu sagt sie nichts.'],'«Mit zunehmendem Alter nimmt der Anteil des Tiefschlafs ab.»')]});

/* ================= Medicina ================= */
H('medico',{id:'h-m-b1-aufnahme',lv:'B1',title:'Aufnahmegespräch: Knieschmerzen',sub:'Médico y paciente',intro:'Un médico entrevista a una paciente que llega por dolor de rodilla.',lines:[
['Arzt','Guten Tag, Frau Maier. Was führt Sie zu uns?','Buenas tardes, Sra. Maier. ¿Qué la trae por aquí?'],
['Patientin','Mein rechtes Knie tut seit zwei Wochen weh, vor allem beim Treppensteigen.','Me duele la rodilla derecha desde hace dos semanas, sobre todo al subir escaleras.'],
['Arzt','Sind Sie gestürzt oder haben Sie sich das Knie verdreht?','¿Se cayó o se torció la rodilla?'],
['Patientin','Nein, es fing einfach so an. Morgens ist das Knie außerdem ganz steif.','No, empezó así nomás. Además, en las mañanas la rodilla está muy rígida.'],
['Arzt','Ist es geschwollen oder warm?','¿Está hinchada o caliente?'],
['Patientin','Ein bisschen geschwollen, ja. Warm ist es nicht.','Un poco hinchada, sí. Caliente no.'],
['Arzt','Nehmen Sie etwas gegen die Schmerzen?','¿Toma algo para el dolor?'],
['Patientin','Abends eine Tablette Ibuprofen. Das hilft, aber nur für ein paar Stunden.','En la noche un comprimido de ibuprofeno. Ayuda, pero solo unas horas.'],
['Arzt','Haben Sie andere Erkrankungen, und was machen Sie beruflich?','¿Tiene otras enfermedades? ¿A qué se dedica?'],
['Patientin','Ich habe Bluthochdruck. Ich arbeite als Verkäuferin und stehe den ganzen Tag.','Tengo presión alta. Trabajo como vendedora y estoy de pie todo el día.'],
['Arzt','Gut. Ich untersuche jetzt Ihr Knie, und danach machen wir ein Röntgenbild.','Bien. Ahora voy a examinar su rodilla y después haremos una radiografía.']],
qs:[
Q('¿Cuándo le duele más la rodilla?','Al subir escaleras',['Al estar acostada','Solo de noche','Al comer'],'«vor allem beim Treppensteigen».'),
Q('¿Hubo una caída o una torcedura?','No, empezó sin causa aparente',['Sí, se cayó hace dos semanas','Sí, se la torció haciendo deporte','No lo recuerda'],'«Nein, es fing einfach so an.»'),
Q('¿Cómo está la rodilla?','Algo hinchada, no caliente y rígida por la mañana',['Caliente y roja','Sin hinchazón','Rígida solo de noche'],'«Ein bisschen geschwollen … Warm ist es nicht» y «morgens ganz steif».'),
Q('¿Qué efecto tiene el ibuprofeno?','Alivia solo por unas horas',['No ayuda nada','Quita el dolor todo el día','Le cae mal al estómago'],'«Das hilft, aber nur für ein paar Stunden.»'),
Q('¿Qué hará el médico ahora?','Examinar la rodilla y pedir una radiografía',['Operar la rodilla','Recetar antibióticos','Darle el alta'],'«Ich untersuche jetzt Ihr Knie, und danach machen wir ein Röntgenbild.»')]});

H('medico',{id:'h-m-b2-patient-schnell',lv:'B2',title:'Ein Patient, der viel redet',sub:'Paciente coloquial y que se desvía',intro:'Un paciente habla rápido, usa expresiones coloquiales y se va por las ramas. Prueba también con la velocidad rápida.',lines:[
['Ärztin','Herr Kowalski, was kann ich für Sie tun?','Sr. Kowalski, ¿qué puedo hacer por usted?'],
['Patient','Na ja, Frau Doktor, mir ist seit ein paar Tagen ständig schwindelig. Meine Frau sagt ja immer, ich soll mehr trinken, aber das ist es nicht.','Bueno, doctora, hace unos días que estoy mareado todo el tiempo. Mi esposa siempre dice que tengo que tomar más líquido, pero no es eso.'],
['Ärztin','Wie fühlt sich der Schwindel an? Dreht sich alles, oder ist Ihnen eher schwarz vor Augen?','¿Cómo se siente el mareo? ¿Todo da vueltas o más bien se le nubla la vista?'],
['Patient','Schwarz vor Augen, genau. Vor allem, wenn ich morgens aus dem Bett aufstehe. Gestern wäre ich fast umgekippt.','Se me nubla la vista, exacto. Sobre todo cuando me levanto de la cama en la mañana. Ayer casi me desmayo.'],
['Ärztin','Sind Sie tatsächlich bewusstlos geworden?','¿Llegó a perder el conocimiento?'],
['Patient','Nein, nein, ich hab mich gerade noch am Schrank festgehalten. Wissen Sie, mein Bruder hatte das auch, bei dem war es das Herz.','No, no, alcancé a sujetarme del armario. Sabe, mi hermano también tuvo esto, y en su caso era el corazón.'],
['Ärztin','Darauf kommen wir gleich zurück. Hat sich bei Ihren Medikamenten in letzter Zeit etwas geändert?','A eso volvemos enseguida. ¿Ha cambiado algo en sus medicamentos últimamente?'],
['Patient','Ach so, ja! Der Hausarzt hat mir vor zwei Wochen was Neues für den Blutdruck gegeben, so eine kleine weiße Tablette. Den Namen hab ich nicht im Kopf.','¡Ah, sí! El médico de cabecera me dio hace dos semanas algo nuevo para la presión, un comprimido chico y blanco. El nombre no lo tengo en la cabeza.'],
['Ärztin','Nehmen Sie die zusätzlich zu Ihren bisherigen Tabletten?','¿Lo toma además de los comprimidos que ya tomaba?'],
['Patient','Ja, zusätzlich. Also morgens jetzt drei Stück. Und seitdem ich die nehme, ist mir so komisch.','Sí, además. O sea, ahora en la mañana son tres. Y desde que lo tomo me siento raro.'],
['Ärztin','Das ist ein wichtiger Hinweis. Ich messe jetzt Ihren Blutdruck im Liegen und im Stehen.','Ese es un dato importante. Ahora le voy a medir la presión acostado y de pie.']],
qs:[
Q('Wie beschreibt der Patient seinen Schwindel?','Ihm wird schwarz vor Augen, vor allem beim Aufstehen.',['Alles dreht sich im Kreis.','Er hat ihn nur nachts.','Er tritt nach dem Essen auf.'],'«Schwarz vor Augen … wenn ich morgens aus dem Bett aufstehe.»'),
Q('Ist er bewusstlos geworden?','Nein, er konnte sich festhalten.',['Ja, gestern für einige Minuten.','Ja, mehrmals.','Das weiß er nicht.'],'«Ich hab mich gerade noch am Schrank festgehalten.»'),
Q('Was hat sich vor zwei Wochen geändert?','Er bekam ein zusätzliches Blutdruckmedikament.',['Er hat ein Medikament abgesetzt.','Er trinkt weniger.','Sein Bruder ist erkrankt.'],'«…was Neues für den Blutdruck gegeben.»'),
Q('Welche Ursache liegt nach dem Gespräch am nächsten?','Ein zu niedriger Blutdruck durch die neue Tablette.',['Eine Herzerkrankung wie beim Bruder.','Zu wenig Flüssigkeit.','Eine Erkrankung des Innenohrs.'],'Schwindel beim Aufstehen seit dem neuen Blutdruckmittel; deshalb misst sie im Liegen und im Stehen.'),
Q('Was bedeutet «umkippen» hier?','Ohnmächtig werden / kollabieren',['Erbrechen','Stolpern über etwas','Sich hinlegen'],'umkippen (coloquial) = desmayarse, desplomarse.')]});

H('medico',{id:'h-m-b2-angehoerige',lv:'B2',title:'Gespräch mit einer Angehörigen',sub:'Informar a un familiar',intro:'Una médica informa por teléfono a la hija de un paciente hospitalizado.',lines:[
['Ärztin','Station drei, Doktor Yilmaz. Spreche ich mit Frau Berger?','Planta tres, doctora Yilmaz. ¿Hablo con la Sra. Berger?'],
['Tochter','Ja, am Apparat. Geht es um meinen Vater? Ist etwas passiert?','Sí, con ella. ¿Se trata de mi padre? ¿Pasó algo?'],
['Ärztin','Ihr Vater ist stabil, machen Sie sich bitte keine Sorgen. Ich möchte Sie nur über den aktuellen Stand informieren.','Su padre está estable, por favor no se preocupe. Solo quiero informarle del estado actual.'],
['Tochter','Gott sei Dank. Wie geht es ihm denn?','Gracias a Dios. ¿Y cómo está?'],
['Ärztin','Die Lungenentzündung spricht gut auf das Antibiotikum an. Das Fieber ist seit gestern weg, und er braucht deutlich weniger Sauerstoff.','La neumonía responde bien al antibiótico. La fiebre desapareció desde ayer y necesita mucho menos oxígeno.'],
['Tochter','Das klingt gut. Am Telefon wirkte er gestern aber ziemlich durcheinander.','Suena bien. Pero ayer por teléfono se notaba bastante confundido.'],
['Ärztin','Das haben wir auch bemerkt. Bei älteren Patienten kommt so eine Verwirrtheit im Krankenhaus häufig vor und bildet sich meist zurück.','También lo notamos. En pacientes mayores esa confusión en el hospital es frecuente y por lo general se revierte.'],
['Tochter','Kann ich etwas tun?','¿Puedo hacer algo?'],
['Ärztin','Ja. Vertraute Dinge helfen: seine Brille, das Hörgerät, vielleicht ein Foto. Und regelmäßiger Besuch wäre sehr gut.','Sí. Las cosas familiares ayudan: sus lentes, el audífono, quizá una foto. Y las visitas regulares serían muy buenas.'],
['Tochter','Ich komme morgen Nachmittag. Wann kann er voraussichtlich nach Hause?','Voy mañana en la tarde. ¿Cuándo podrá irse a casa, previsiblemente?'],
['Ärztin','Wenn es so weitergeht, Anfang nächster Woche. Vorher würde ich gern mit Ihnen besprechen, ob er zu Hause Unterstützung braucht.','Si sigue así, a comienzos de la próxima semana. Antes me gustaría conversar con usted si necesita apoyo en casa.']],
qs:[
Q('Warum ruft die Ärztin an?','Um über den aktuellen Zustand zu informieren.',['Weil sich der Zustand verschlechtert hat.','Um eine Operation anzukündigen.','Um die Entlassung für heute mitzuteilen.'],'«Ich möchte Sie nur über den aktuellen Stand informieren.»'),
Q('Wie entwickelt sich die Lungenentzündung?','Sie bessert sich unter dem Antibiotikum.',['Sie hat sich verschlechtert.','Sie ist unverändert.','Es war gar keine Lungenentzündung.'],'«…spricht gut auf das Antibiotikum an.»'),
Q('Wie erklärt die Ärztin die Verwirrtheit?','Sie ist bei älteren Patienten im Krankenhaus häufig und meist vorübergehend.',['Sie ist ein Zeichen für einen Schlaganfall.','Sie kommt vom Antibiotikum und bleibt.','Sie hat nichts bemerkt.'],'«…kommt … häufig vor und bildet sich meist zurück.»'),
Q('Was soll die Tochter mitbringen?','Brille, Hörgerät und etwas Vertrautes',['Seine Medikamente von zu Hause','Essen und Getränke','Die Versichertenkarte'],'«seine Brille, das Hörgerät, vielleicht ein Foto».'),
Q('Wann ist die Entlassung voraussichtlich?','Anfang nächster Woche',['Morgen Nachmittag','Noch heute','In einem Monat'],'«Wenn es so weitergeht, Anfang nächster Woche.»')]});

H('medico',{id:'h-m-c1-oberarzt',lv:'C1',title:'Fallvorstellung: Dyspnoe',sub:'Arzt-Arzt-Gespräch, como en la FSP parte 3',intro:'Un médico asistente presenta una paciente a la Oberärztin, que hace preguntas.',lines:[
['Assistenzarzt','Ich möchte Ihnen Frau Lehmann vorstellen, eine 71-jährige Patientin, die sich wegen seit einer Woche zunehmender Belastungsdyspnoe vorstellte.','Quisiera presentarle a la Sra. Lehmann, una paciente de 71 años que consultó por disnea de esfuerzo progresiva desde hace una semana.'],
['Oberärztin','Bestehen Orthopnoe oder nächtliche Atemnot?','¿Hay ortopnea o disnea nocturna?'],
['Assistenzarzt','Ja, sie schläft inzwischen mit drei Kissen und berichtet über eine Nykturie. Außerdem hat sie in zehn Tagen vier Kilogramm zugenommen.','Sí, ahora duerme con tres almohadas y refiere nicturia. Además subió cuatro kilos en diez días.'],
['Oberärztin','Welche Vorerkrankungen sind bekannt?','¿Qué antecedentes se conocen?'],
['Assistenzarzt','Eine arterielle Hypertonie, ein Diabetes mellitus Typ 2 sowie ein Zustand nach Myokardinfarkt vor drei Jahren. Die Diuretika hat sie vor zwei Wochen eigenmächtig abgesetzt.','Hipertensión arterial, diabetes mellitus tipo 2 y antecedente de infarto de miocardio hace tres años. Suspendió los diuréticos por cuenta propia hace dos semanas.'],
['Oberärztin','Aus welchem Grund?','¿Por qué motivo?'],
['Assistenzarzt','Wegen des häufigen Wasserlassens, das sie als lästig empfand.','Por la micción frecuente, que le resultaba molesta.'],
['Oberärztin','Was haben Sie bei der Untersuchung gefunden?','¿Qué encontró en el examen?'],
['Assistenzarzt','Beidseitige Unterschenkelödeme, feuchte Rasselgeräusche über beiden Lungenbasen und gestaute Halsvenen. Der Blutdruck lag bei 160 zu 95, die Sättigung bei 91 Prozent.','Edema bilateral de piernas, crépitos húmedos en ambas bases pulmonares e ingurgitación yugular. La presión era de 160/95 y la saturación de 91 por ciento.'],
['Oberärztin','Ihre Verdachtsdiagnose?','¿Su diagnóstico presuntivo?'],
['Assistenzarzt','Eine dekompensierte Herzinsuffizienz, am ehesten ausgelöst durch das Absetzen der Diuretika. Differentialdiagnostisch denke ich an eine Pneumonie und eine Lungenembolie.','Una insuficiencia cardíaca descompensada, muy probablemente desencadenada por la suspensión de los diuréticos. Como diferenciales pienso en una neumonía y una embolia pulmonar.'],
['Oberärztin','Einverstanden. Veranlassen Sie bitte ein EKG, ein Röntgen-Thorax und das BNP, und beginnen Sie mit einer intravenösen Diuretikatherapie.','De acuerdo. Solicite por favor un ECG, una radiografía de tórax y el BNP, y comience con diuréticos intravenosos.']],
qs:[
Q('Welche Symptome sprechen für eine Herzinsuffizienz?','Orthopnoe, Nykturie und rasche Gewichtszunahme',['Fieber und Husten mit Auswurf','Thoraxschmerzen und Hämoptysen','Kopfschmerzen und Schwindel'],'«…schläft mit drei Kissen … Nykturie … vier Kilogramm zugenommen.»'),
Q('Was ist der wahrscheinliche Auslöser?','Die Patientin hat die Diuretika selbst abgesetzt.',['Ein neuer Myokardinfarkt','Eine Infektion','Eine zu hohe Insulindosis'],'«Die Diuretika hat sie … eigenmächtig abgesetzt.»'),
Q('Warum hat sie die Medikamente abgesetzt?','Weil sie das häufige Wasserlassen störte.',['Weil sie ihr zu teuer waren.','Weil der Hausarzt es empfohlen hat.','Weil sie Schwindel bekam.'],'«Wegen des häufigen Wasserlassens, das sie als lästig empfand.»'),
Q('Welcher Untersuchungsbefund wird NICHT genannt?','Ein Herzgeräusch',['Unterschenkelödeme','Feuchte Rasselgeräusche','Gestaute Halsvenen'],'Genannt werden Ödeme, Rasselgeräusche und gestaute Halsvenen.'),
Q('Was ordnet die Oberärztin an?','EKG, Röntgen-Thorax, BNP und intravenöse Diuretika',['CT und Antibiotika','Sofortige Herzkatheteruntersuchung','Entlassung mit Tabletten'],'«…ein EKG, ein Röntgen-Thorax und das BNP … intravenösen Diuretikatherapie.»')]});

H('medico',{id:'h-m-c1-aufklaerung-op',lv:'C1',title:'Aufklärung vor einer Operation',sub:'Consentimiento informado',intro:'Un cirujano informa a un paciente antes de una operación de hernia inguinal. El paciente hace preguntas y expresa dudas.',lines:[
['Chirurg','Herr Fuchs, morgen operieren wir Ihren Leistenbruch. Ich möchte Ihnen den Eingriff erklären und Ihre Fragen beantworten.','Sr. Fuchs, mañana operamos su hernia inguinal. Quisiera explicarle el procedimiento y responder sus preguntas.'],
['Patient','Gern. Ehrlich gesagt bin ich etwas nervös. Ist das eine große Operation?','Con gusto. La verdad es que estoy algo nervioso. ¿Es una operación grande?'],
['Chirurg','Nein, es ist ein Routineeingriff. Wir arbeiten mit der Schlüssellochtechnik, also über drei kleine Schnitte, und verstärken die Bauchwand mit einem Kunststoffnetz.','No, es un procedimiento de rutina. Trabajamos con técnica mínimamente invasiva, es decir, por tres pequeños cortes, y reforzamos la pared abdominal con una malla sintética.'],
['Patient','Bleibt das Netz für immer im Körper?','¿La malla queda para siempre en el cuerpo?'],
['Chirurg','Ja, es wächst ein und verhindert, dass der Bruch wiederkommt. In aller Regel spürt man es nicht.','Sí, se integra al tejido y evita que la hernia reaparezca. Por regla general no se siente.'],
['Patient','Und was kann schiefgehen?','¿Y qué puede salir mal?'],
['Chirurg','Wie bei jeder Operation kann es zu Blutungen, Infektionen oder Wundheilungsstörungen kommen. Selten bleiben länger anhaltende Schmerzen in der Leiste. Sehr selten werden Nachbarorgane verletzt.','Como en toda operación, puede haber sangrados, infecciones o problemas de cicatrización. Rara vez persiste un dolor prolongado en la ingle. Muy rara vez se lesionan órganos vecinos.'],
['Patient','Ich nehme ja ASS wegen meines Herzens. Muss ich das absetzen?','Yo tomo aspirina por el corazón. ¿Tengo que suspenderla?'],
['Chirurg','Nein, in Ihrem Fall nehmen Sie es weiter. Wichtig ist nur, dass Sie ab Mitternacht nichts mehr essen. Klare Flüssigkeit dürfen Sie bis zwei Stunden vor dem Eingriff trinken.','No, en su caso la sigue tomando. Lo importante es que no coma nada desde la medianoche. Puede beber líquidos claros hasta dos horas antes del procedimiento.'],
['Patient','Wann kann ich wieder arbeiten? Ich bin Lagerarbeiter.','¿Cuándo puedo volver a trabajar? Soy bodeguero.'],
['Chirurg','Nach Hause dürfen Sie voraussichtlich schon übermorgen. Schwer heben sollten Sie allerdings etwa vier Wochen lang nicht, das betrifft auch Ihre Arbeit.','A casa podrá irse previsiblemente ya pasado mañana. Eso sí, no debería levantar peso durante unas cuatro semanas, y eso incluye su trabajo.'],
['Patient','Gut, damit kann ich leben. Dann unterschreibe ich.','Bien, con eso puedo vivir. Entonces firmo.']],
qs:[
Q('Wie wird operiert?','Minimalinvasiv mit einem Kunststoffnetz',['Mit einem großen Bauchschnitt ohne Netz','Mit einem Laser ohne Schnitt','Das wird erst morgen entschieden'],'«Schlüssellochtechnik … drei kleine Schnitte … Kunststoffnetz».'),
Q('Welche Komplikation nennt der Chirurg als selten?','Länger anhaltende Schmerzen in der Leiste',['Eine Thrombose','Eine Lungenentzündung','Eine allergische Reaktion auf das Netz'],'«Selten bleiben länger anhaltende Schmerzen in der Leiste.»'),
Q('Was gilt für das ASS?','Der Patient nimmt es weiter ein.',['Er muss es eine Woche vorher absetzen.','Er soll die Dosis verdoppeln.','Er soll es durch ein anderes Mittel ersetzen.'],'«Nein, in Ihrem Fall nehmen Sie es weiter.»'),
Q('Was gilt für Essen und Trinken?','Ab Mitternacht nichts essen; klare Flüssigkeit bis zwei Stunden vorher',['Ab Mitternacht weder essen noch trinken','Ein leichtes Frühstück ist erlaubt','Es gibt keine Einschränkung'],'«…ab Mitternacht nichts mehr essen. Klare Flüssigkeit … bis zwei Stunden vor dem Eingriff.»'),
Q('Was bedeutet die Operation für seine Arbeit?','Er darf etwa vier Wochen nicht schwer heben.',['Er kann übermorgen wieder voll arbeiten.','Er muss den Beruf wechseln.','Er ist drei Monate krankgeschrieben.'],'«Schwer heben sollten Sie … etwa vier Wochen lang nicht.»')]});
})();
