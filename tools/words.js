/* Junta las palabras alemanas de la app (para generar pron.js) */
global.window=global;const fs=require("fs");
const html=fs.readFileSync("index.html","utf8");
for(const m of html.matchAll(/<script src="([^"]+)"/g)){if(!["dict.js","pron.js"].includes(m[1]))eval.call(global,fs.readFileSync(m[1],"utf8"))}
const set=new Set();
const add=s=>{for(const w of String(s||"").split(/[^A-Za-zÄÖÜäöüß]+/))if(w.length>1)set.add(w.toLowerCase())};
for(const T of Object.values(TRACKS)){
  for(const a of Object.values(T.raw))for(const l of a){const p=l.split("|");add(p[0]);add(p[2]);add(p[3]);add(p[4])}
  for(const a of Object.values(T.cloze))for(const l of a){const p=l.split("|");add(p[0]);add(p[1])}
  for(const t of T.texts){add(t.title);for(const l of t.lines)add(l[1])}
  for(const t of T.tests){add(t.t);(t.o||[]).forEach(add)}
  for(const s of T.sims)for(const st of s.steps){add(st.pat);st.opts.forEach(o=>add(o.de))}
  for(const l of T.lessons)for(const m of String(l.html).matchAll(/data-say="([^"]*)"|<(?:b|td)>([^<]*)</g))add(m[1]||m[2])
}
for(const h of HOER)for(const l of h.lines)add(l[1]);
for(const i of IDIOMS){add(i.de);add(i.ex)}
for(const r of REGS){add(r.du);add(r.sie)}
for(const a of Object.values(EXERCISES))for(const x of a){add(x.t);(x.o||[]).forEach(add)}
const deep=o=>{if(typeof o==="string")add(o);else if(o&&typeof o==="object")Object.values(o).forEach(deep)};
deep(PREP);
console.log([...set].sort().join("\n"));
