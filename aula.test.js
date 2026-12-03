import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {contenido} from './aula-contenido.js';
import {unitHTML,resourcesHTML,headerHTML,footerHTML,navigationHTML,hasFinishedReading,finishHTML} from './aula.js';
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
 const texts=[JSON.stringify(contenido),resourcesHTML(),headerHTML(),footerHTML(),finishHTML('1','Ana')];
 for(const [id,c]of Object.entries(contenido.courses))c.units.forEach((_,i)=>texts.push(unitHTML(id,i)));
 for(const s of texts)assert.doesNotMatch(s,/\b(?:distinguir|solo|sólo|sino|investigativ[oa]s?)\b|[—–]/i);
});
test('el recorrido registra aperturas sin respuestas ni datos de tiempo',()=>{
 const source=fs.readFileSync('aula.js','utf8');
 assert.doesNotMatch(source,/localStorage|sessionStorage|indexedDB|document\.cookie|serviceWorker|sendBeacon|<input|<textarea|<form/);
 assert.match(source,/const API='\/aula\/api'/);assert.match(source,/credentials:'same-origin'/);
 assert.deepEqual([...source.matchAll(/request\('([^']+)'/g)].map(m=>m[1]),['/session','/logout','/reading','/reading']);
 assert.doesNotMatch(source,/PATCH|\/progress|\/pulse|setInterval|performance\.now|pagehide|pointerdown|tracking|saveQueue|<progress|data-choice|complete-unit/);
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
 assert.match(footerHTML(),/no incluye respuestas, fechas ni tiempos de consulta/);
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

test('la apertura visible se registra automáticamente, omite la pausa y admite reintentos',async()=>{
 const saved=Object.fromEntries(['document','window','location','fetch'].map(key=>[key,Object.getOwnPropertyDescriptor(globalThis,key)]));
 try{
  for(const course of ['1','2']){
   const requests=[],events=new Map(),redirects=[],failUnits=new Set([2]),serverRows=[];
   const nodes=new Map(['main','#logout','#unit','#previous','#next','#unit-heading','#reading-status','#workshop-finish','#finish-heading','#continue-reading'].map(key=>[key,{innerHTML:'',textContent:'',disabled:false,hidden:true,focus(){},scrollIntoView(){}}]));
   const links=Array.from({length:7},(_,i)=>({dataset:{unit:String(i)},setAttribute(){},removeAttribute(){}}));
   globalThis.document={visibilityState:'hidden',body:{dataset:{course},insertAdjacentHTML(){}},querySelector:selector=>nodes.get(selector)||null,querySelectorAll:()=>links,addEventListener:(name,fn)=>events.set(name,fn)};
   globalThis.window={addEventListener:(name,fn)=>events.set(name,fn)};
   globalThis.location={hash:'#unidad-7',pathname:'/aula/taller-'+course+'.html',search:'',replace:url=>redirects.push(url)};
   globalThis.fetch=async(url,options)=>{
    requests.push({url,options});
    if(url.endsWith('/reading')){if(options.method==='GET')return {ok:true,json:async()=>({reading:serverRows.slice()})};const body=JSON.parse(options.body);if(failUnits.delete(body.unit))return {ok:false,status:503,json:async()=>({error:'Prueba de fallo de guardado'})};serverRows.push(body);return {ok:true,json:async()=>({reading:serverRows.slice()})};}
    return {ok:true,json:async()=>url.endsWith('/session')?{user:{id:'test',name:'Recepción de prueba',username:'recepcion',role:'student',mustChangePassword:false}}:{}};
   };
   const settle=()=>new Promise(resolve=>setImmediate(resolve));
   await import(new URL('./aula.js?opening-test='+course,import.meta.url));await settle();
   assert.ok(nodes.get('#unit').innerHTML.includes(contenido.courses[course].units[6].title));
   assert.deepEqual(requests.map(r=>r.url),['/aula/api/session','/aula/api/reading']);
   document.visibilityState='visible';events.get('visibilitychange')();await settle();
   events.get('visibilitychange')();await settle();
   assert.equal(requests.filter(r=>r.url.endsWith('/reading')&&r.options.method==='POST').length,1);
   const visit=async unit=>{location.hash='#unidad-'+unit;events.get('hashchange')();await settle();assert.ok(nodes.get('#unit').innerHTML.includes(contenido.courses[course].units[unit-1].title));};
   await visit(1);await visit(4);await visit(7);
   document.visibilityState='hidden';await visit(5);
   assert.deepEqual(requests.filter(r=>r.url.endsWith('/reading')&&r.options.method==='POST').map(r=>JSON.parse(r.options.body).unit),[7,1]);
   document.visibilityState='visible';events.get('visibilitychange')();await settle();
   await visit(2);assert.equal(nodes.get('#reading-status').hidden,false);assert.match(nodes.get('#reading-status').textContent,/No fue posible registrar/);
   await visit(7);await visit(2);assert.equal(nodes.get('#reading-status').hidden,true);
   const openings=requests.filter(r=>r.url.endsWith('/reading')&&r.options.method==='POST');
   assert.deepEqual(openings.map(r=>JSON.parse(r.options.body).unit),[7,1,5,2,2]);
   for(const r of openings){assert.equal(r.options.method,'POST');const body=JSON.parse(r.options.body);assert.deepEqual(Object.keys(body),['course','unit']);assert.equal(body.course,Number(course));assert.notEqual(body.unit,4);}
   assert.deepEqual([...events.keys()].sort(),['hashchange','visibilitychange']);
   await nodes.get('#logout').onclick();
   assert.equal(requests.at(-1).url,'/aula/api/logout');assert.equal(requests.at(-1).options.body,'{}');
   assert.deepEqual(redirects,['/aula/acceso.html']);
  }
 }finally{for(const [key,descriptor]of Object.entries(saved)){if(descriptor)Object.defineProperty(globalThis,key,descriptor);else delete globalThis[key];}}
});

test('el cierre requiere los seis apartados del taller, con independencia de la pausa',()=>{
 const all=[1,2,3,5,6,7].map(unit=>({course:1,unit}));
 assert.equal(hasFinishedReading('1',all),true);
 assert.equal(hasFinishedReading('2',all),false);
 assert.equal(hasFinishedReading('1',all.slice(0,5).concat({course:1,unit:4},{course:1,unit:4},{course:2,unit:7})),false);
 assert.equal(hasFinishedReading('1',null),false);
 const html=finishHTML('1','Ana <img src=x>');
 assert.ok(html.includes('¡Felicitaciones, Ana &lt;img src=x&gt;!'));assert.doesNotMatch(html,/<img src=x>/);
 assert.ok(html.includes('Has finalizado el recorrido del taller “'+contenido.courses['1'].title+'”.'));
 assert.match(html,/Te deseamos muchos éxitos en tus proyectos/);assert.match(html,/Pronto recibirás tu certificado de participación/);
 assert.match(html,/Continuar consultando/);assert.match(html,/Ir a los talleres/);
});

let closingFixtureId=0;
async function closingFixture({course='1',unit=7,initial=[],visible=true,post}={},check){
 const saved=Object.fromEntries(['document','window','location','fetch'].map(key=>[key,Object.getOwnPropertyDescriptor(globalThis,key)]));
 const requests=[],events=new Map();
 const nodes=new Map(['main','#logout','#unit','#previous','#next','#unit-heading','#reading-status','#workshop-finish','#finish-heading','#continue-reading'].map(key=>[key,{innerHTML:'',textContent:'',disabled:false,hidden:true,focusCount:0,focus(){this.focusCount++},scrollIntoView(){}}]));
 const links=Array.from({length:7},(_,i)=>({dataset:{unit:String(i)},setAttribute(){},removeAttribute(){}}));
 const settle=()=>new Promise(resolve=>setImmediate(resolve));
 try{
  globalThis.document={visibilityState:visible?'visible':'hidden',body:{dataset:{course},insertAdjacentHTML(){}},querySelector:selector=>nodes.get(selector)||null,querySelectorAll:()=>links,addEventListener:(name,fn)=>events.set(name,fn)};
  globalThis.window={addEventListener:(name,fn)=>events.set(name,fn)};
  globalThis.location={hash:'#unidad-'+unit,pathname:'/aula/taller-'+course+'.html',search:'',replace(){}};
  globalThis.fetch=async(url,options)=>{
   requests.push({url,options});
   if(url.endsWith('/session'))return {ok:true,json:async()=>({user:{id:'test',name:'Ana',username:'ana',role:'student',mustChangePassword:false}})};
   if(url.endsWith('/reading')&&options.method==='GET')return {ok:true,json:async()=>({reading:initial.slice()})};
   if(url.endsWith('/reading')&&options.method==='POST')return post?post(JSON.parse(options.body)):{ok:true,json:async()=>({reading:initial.slice()})};
   return {ok:true,json:async()=>({})};
  };
  await import(new URL('./aula.js?closing-test='+(++closingFixtureId),import.meta.url));await settle();
  const visit=async nextUnit=>{location.hash='#unidad-'+nextUnit;events.get('hashchange')();await settle();};
  await check({requests,events,nodes,settle,visit});
 }finally{for(const [key,descriptor]of Object.entries(saved)){if(descriptor)Object.defineProperty(globalThis,key,descriptor);else delete globalThis[key];}}
}

test('el cierre espera la confirmación del último apartado y permite continuar consultando',async()=>{
 const complete=[1,2,3,5,6,7].map(unit=>({course:1,unit}));let confirm;
 await closingFixture({initial:complete.slice(0,5),post:()=>new Promise(resolve=>{confirm=resolve})},async({nodes,settle,visit})=>{
  assert.equal(nodes.get('#workshop-finish').hidden,true);
  confirm({ok:true,json:async()=>({reading:complete})});await settle();
  assert.equal(nodes.get('#workshop-finish').hidden,false);assert.equal(nodes.get('#finish-heading').focusCount,1);
  assert.ok(nodes.get('#unit').innerHTML.includes(contenido.courses['1'].units[6].title));
  nodes.get('#continue-reading').onclick();assert.equal(nodes.get('#workshop-finish').hidden,true);
  await visit(3);assert.equal(nodes.get('#workshop-finish').hidden,true);assert.ok(nodes.get('#unit').innerHTML.includes(contenido.courses['1'].units[2].title));
 });
});

test('un fallo en el último registro no muestra el cierre',async()=>{
 const partial=[1,2,3,5,6].map(unit=>({course:1,unit}));
 await closingFixture({initial:partial,post:async()=>({ok:false,status:503,json:async()=>({error:'No disponible'})})},async({nodes})=>{
  assert.equal(nodes.get('#workshop-finish').hidden,true);assert.equal(nodes.get('#finish-heading').focusCount,0);assert.equal(nodes.get('#reading-status').hidden,false);
 });
});

test('el cierre se recupera entre sesiones y no se activa en la pausa ni por otro taller',async()=>{
 const complete=[1,2,3,5,6,7].map(unit=>({course:1,unit}));
 await closingFixture({unit:2,initial:complete},async({nodes,requests})=>{
  assert.equal(nodes.get('#workshop-finish').hidden,false);assert.equal(nodes.get('#finish-heading').focusCount,1);
  assert.deepEqual(requests.map(r=>r.options.method),['GET','GET']);
 });
 await closingFixture({unit:4,initial:complete},async({nodes,visit})=>{
  assert.equal(nodes.get('#workshop-finish').hidden,true);await visit(7);assert.equal(nodes.get('#workshop-finish').hidden,false);
 });
 await closingFixture({course:'2',initial:complete},async({nodes})=>assert.equal(nodes.get('#workshop-finish').hidden,true));
 await closingFixture({unit:2,initial:complete,visible:false},async({nodes,events,settle})=>{
  assert.equal(nodes.get('#workshop-finish').hidden,true);document.visibilityState='visible';events.get('visibilitychange')();await settle();assert.equal(nodes.get('#workshop-finish').hidden,false);
 });
});

test('las confirmaciones fuera de orden conservan el cierre al volver a una pestaña visible',async()=>{
 const complete=[1,2,3,5,6,7].map(unit=>({course:1,unit})),confirm=new Map();
 await closingFixture({unit:6,initial:complete.slice(0,4),post:body=>new Promise(resolve=>confirm.set(body.unit,resolve))},async({nodes,events,requests,visit,settle})=>{
  assert.ok(confirm.has(6));await visit(7);assert.ok(confirm.has(7));
  document.visibilityState='hidden';events.get('visibilitychange')();
  confirm.get(7)({ok:true,json:async()=>({reading:complete})});await settle();
  assert.equal(nodes.get('#workshop-finish').hidden,true);
  confirm.get(6)({ok:true,json:async()=>({reading:complete.slice(0,5)})});await settle();
  assert.equal(nodes.get('#workshop-finish').hidden,true);
  document.visibilityState='visible';events.get('visibilitychange')();await settle();
  assert.equal(nodes.get('#workshop-finish').hidden,false);assert.equal(nodes.get('#finish-heading').focusCount,1);
  assert.equal(requests.filter(r=>r.url.endsWith('/reading')&&r.options.method==='POST').length,2);
 });
});
