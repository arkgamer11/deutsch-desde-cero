/* Utilidades compartidas y registro de contenido por ruta (general, medico) y nivel (A1 a C1). */
window.esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
window.sayBtn=function(t,label){return '<button class="say" data-say="'+esc(t)+'" aria-label="Escuchar: '+esc(t)+'">'+(label||'Escuchar')+'</button>';};
window.eg=function(de,es){return '<div class="eg">'+esc(de)+' '+sayBtn(de,'▶')+'<i>'+esc(es)+'</i></div>';};
window.TRACKS={
  general:{decks:[],raw:{},cloze:{},texts:[],lessons:[],tests:[],sims:[]},
  medico:{decks:[],raw:{},cloze:{},texts:[],lessons:[],tests:[],sims:[]}
};
/* REG(ruta, {decks:[{id,name,desc,lv}], raw:{deckId:['de|es|art|plural o formas|ejemplo|traduccion']}, cloze:{deckId:['frase con ___|respuesta|traduccion|pista']},
   texts:[{id,lv,title,sub,lines:[[quien,de,es]]}], lessons:[{id,lv,title,sub,html}], tests:[{s,l,q,t,o,a,w}]}) */
window.REG=function(track,p){
  var T=window.TRACKS[track];
  (p.decks||[]).forEach(function(d){T.decks.push(d);});
  Object.keys(p.raw||{}).forEach(function(k){T.raw[k]=p.raw[k];});
  Object.keys(p.cloze||{}).forEach(function(k){T.cloze[k]=p.cloze[k];});
  (p.texts||[]).forEach(function(x){T.texts.push(x);});
  (p.lessons||[]).forEach(function(x){T.lessons.push(x);});
  (p.tests||[]).forEach(function(x){T.tests.push(x);});
  (p.sims||[]).forEach(function(x){T.sims.push(x);});
};

/* Ejercicios por lección: EXR('id-de-leccion',[{t:'frase con ___',o:[...],a:indice,w:'explicación'}]) */
window.EXERCISES={};
window.EXR=function(id,list){window.EXERCISES[id]=list;};
/* Simulacros de examen: PREPREG({id,exam,lv,title,note,parts:[{kind:'mc'|'task',...}]}) */
window.PREP=[];
window.PREPREG=function(p){window.PREP.push(p);};
