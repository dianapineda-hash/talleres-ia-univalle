import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {contenido} from './aula-contenido.js';
import {unitHTML,resourcesHTML,headerHTML,footerHTML,navigationHTML} from './aula.js';
test('cada recorrido conserva su nombre y suma cuatro horas',()=>{
 assert.equal(contenido.courses['1'].title,'Uso de inteligencia artificial en la investigación');
 assert.equal(contenido.courses['2'].title,'Cree su clon de investigación y sus primeros productos');
 for(const c of Object.values(contenido.courses))assert.equal(c.units.reduce((n,u)=>n+u.minutes,0),240);
});
test('cada lectura conserva el caso, los comentarios y sus recursos',()=>{
 for(const [id,c]of Object.entries(contenido.courses))for(const [i,u]of c.units.entries()){
  if(u.pause)continue;
  assert.equal(u.steps.length,4);assert.equal(u.options.length,u.feedback.length);
  assert.ok(u.correct>=0&&u.correct<u.options.length);assert.match(u.case,/Caso creado para el ejercicio/);
  assert.ok(u.reads.length>=2);for(const k of u.reads)assert.ok(contenido.readings[k]);
  assert.ok(contenido.videos[u.video]);const html=unitHTML(id,i);
  assert.match(html,/Lecturas recomendadas/);assert.match(html,/Video de apoyo/);
  for(const comment of u.feedback)assert.ok(html.includes(comment.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('\"','&quot;').replaceAll("'",'&#39;')));
  assert.doesNotMatch(html,/data-choice|complete-unit|<input|<textarea|<form|<fieldset/);
 }
});
test('redacción sin los términos excluidos y sin rayas',()=>{
 const texts=[JSON.stringify(contenido),resourcesHTML(),headerHTML(),footerHTML()];
 for(const [id,c]of Object.entries(contenido.courses))c.units.forEach((_,i)=>texts.push(unitHTML(id,i)));
 for(const s of texts)assert.doesNotMatch(s,/\b(?:distinguir|solo|sólo|sino|investigativ[oa]s?)\b|[—–]/i);
});
test('el recorrido conserva el acceso con cuenta y no comunica datos de aprendizaje',()=>{
 const source=fs.readFileSync('aula.js','utf8');
 assert.doesNotMatch(source,/localStorage|sessionStorage|indexedDB|document\.cookie|serviceWorker|sendBeacon|<input|<textarea|<form/);
 assert.match(source,/const API='\/aula\/api'/);assert.match(source,/credentials:'same-origin'/);
 assert.deepEqual([...source.matchAll(/request\('([^']+)'/g)].map(m=>m[1]),['/session','/logout']);
 assert.doesNotMatch(source,/PATCH|\/progress|\/pulse|setInterval|performance\.now|visibilitychange|pagehide|pointerdown|tracking|saveQueue|<progress|data-choice|complete-unit/);
 assert.doesNotMatch(source,/import.*(?:learn|site|clone|lab|practice)\.js/);
 for(const path of ['index.html','taller-1.html','taller-2.html']){
  const html=fs.readFileSync(path,'utf8');assert.match(html,/aula\.js/);
  assert.doesNotMatch(html,/learn\.js|site\.js/);
 }
});
test('todas las lecturas conservan acceso directo sin condiciones ni estados guardados',()=>{
 for(const id of ['1','2']){
  const html=navigationHTML(id);
  for(let unit=1;unit<=7;unit++)assert.ok(html.includes('href="#unidad-'+unit+'"'));
  assert.doesNotMatch(html,/disabled|locked|aria-disabled|completed|unit-state/);
 }
});
test('la cabecera respeta el rol y escapa los datos de la cuenta',()=>{
 assert.doesNotMatch(headerHTML({name:'<script>',username:'ana',role:'student'}),/href="administracion.html"|<script>/);
 assert.match(headerHTML({name:'Diana',username:'admin',role:'admin'}),/href="administracion.html"/);
 assert.match(footerHTML(),/no guarda respuestas, avances ni tiempos de lectura/);
});

test('los recursos permanecen fuera de la página hasta elegir abrirlos',()=>{
 for(const [id,c]of Object.entries(contenido.courses))for(let i=0;i<c.units.length;i++){
  const html=unitHTML(id,i);assert.doesNotMatch(html,/<iframe/);
  assert.doesNotMatch(html,/src="https:\/\//);
 }
});
test('cuentas reproducibles de los dos casos de comparación',()=>{
 assert.equal((9/10+27/90)/2,.6);assert.equal((72/90+2/10)/2,.5);
 assert.equal(2*5+2,12);assert.equal(2*2+2,6);assert.equal((10-2)/2,4);
});

test('abrir y cambiar las lecturas no realiza peticiones de seguimiento',async()=>{
 const saved=Object.fromEntries(['document','window','location','fetch'].map(key=>[key,Object.getOwnPropertyDescriptor(globalThis,key)]));
 try{
  for(const course of ['1','2']){
   const requests=[],events=new Map(),redirects=[];
   const nodes=new Map(['main','#logout','#unit','#previous','#next','#unit-heading'].map(key=>[key,{innerHTML:'',textContent:'',disabled:false,focus(){},scrollIntoView(){}}]));
   const links=Array.from({length:7},(_,i)=>({dataset:{unit:String(i)},setAttribute(){},removeAttribute(){}}));
   globalThis.document={body:{dataset:{course},insertAdjacentHTML(){}},querySelector:selector=>nodes.get(selector)||null,querySelectorAll:()=>links};
   globalThis.window={addEventListener:(name,fn)=>events.set(name,fn)};
   globalThis.location={hash:'#unidad-7',pathname:'/aula/taller-'+course+'.html',search:'',replace:url=>redirects.push(url)};
   globalThis.fetch=async(url,options)=>{requests.push({url,options});return {ok:true,json:async()=>url.endsWith('/session')?{user:{id:'test',name:'Lectura de prueba',username:'lectura',role:'student',mustChangePassword:false}}:{}};};
   await import(new URL('./aula.js?reading-test='+course,import.meta.url));
   await new Promise(resolve=>setImmediate(resolve));
   assert.ok(nodes.get('#unit').innerHTML.includes(contenido.courses[course].units[6].title));
   for(const unit of [1,5,2,7]){globalThis.location.hash='#unidad-'+unit;events.get('hashchange')();assert.ok(nodes.get('#unit').innerHTML.includes(contenido.courses[course].units[unit-1].title));}
   assert.deepEqual(requests.map(r=>r.url),['/aula/api/session']);
   assert.deepEqual([...events.keys()],['hashchange']);
   await nodes.get('#logout').onclick();
   assert.deepEqual(requests.map(r=>r.url),['/aula/api/session','/aula/api/logout']);
   assert.equal(requests[1].options.method,'POST');assert.equal(requests[1].options.body,'{}');
   assert.deepEqual(redirects,['/aula/acceso.html']);
  }
 }finally{for(const [key,descriptor]of Object.entries(saved)){if(descriptor)Object.defineProperty(globalThis,key,descriptor);else delete globalThis[key];}}
});
