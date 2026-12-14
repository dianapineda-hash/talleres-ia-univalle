import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {contenido} from './aula-contenido.js';
import {unitHTML,resourcesHTML,headerHTML,footerHTML,navigationHTML,hasFinishedReading,mergeConfirmedReading} from './aula.js';
test('cada recorrido conserva su nombre y suma cuatro horas',()=>{
 assert.equal(contenido.courses['1'].title,'Uso de inteligencia artificial en la investigación');
 assert.equal(contenido.courses['2'].title,'Cree su clon de investigación y sus primeros productos');
 for(const c of Object.values(contenido.courses))assert.equal(c.units.reduce((n,u)=>n+u.minutes,0),240);
});
test('cada lectura conserva el caso, los comentarios y sus recursos',()=>{
 for(const [id,c]of Object.entries(contenido.courses))for(const [i,u]of c.units.entries()){
  if(u.pause)continue;
  assert.equal(u.steps.length,4);assert.equal(u.options.length,u.feedback.length);
  assert.equal(u.correct,null);assert.ok(u.case.length>40);assert.ok(u.demonstration);assert.ok(u.deepening);assert.equal(u.time_plan.reduce((sum,item)=>sum+item.minutes,0),u.minutes);
  assert.ok(u.reads.length>=2);for(const k of u.reads)assert.ok(contenido.readings[k]);
  assert.ok(contenido.videos[u.video]);const html=unitHTML(id,i);
  assert.match(html,/Lecturas recomendadas/);assert.match(html,/Video de apoyo/);
  for(const comment of u.feedback.flatMap(text=>text.split(/\n\s*\n/)))assert.ok(html.includes(comment.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('\"','&quot;').replaceAll("'",'&#39;')));
  assert.doesNotMatch(html,/data-choice|complete-unit|<input|<textarea|<form|<fieldset/);
 }
});
test('redacción sin los términos excluidos y sin rayas',()=>{
 const texts=[JSON.stringify(contenido),resourcesHTML(),headerHTML(),footerHTML()];
 for(const [id,c]of Object.entries(contenido.courses))c.units.forEach((_,i)=>texts.push(unitHTML(id,i)));
 for(const s of texts)assert.doesNotMatch(s,/\b(?:distinguir|solo|sólo|sino|investigativ[oa]s?)\b|[—–]/i);
});
test('el recorrido registra aperturas sin respuestas ni datos de tiempo',()=>{
 const source=fs.readFileSync('aula.js','utf8');
 assert.doesNotMatch(source,/localStorage|sessionStorage|indexedDB|document\.cookie|serviceWorker|sendBeacon|<input|<textarea|<form/);
 assert.match(source,/const API='\/aula\/api'/);assert.match(source,/credentials:'same-origin'/);
 assert.deepEqual([...source.matchAll(/request\('([^']+)'/g)].map(m=>m[1]),['/session','/logout','/reading','/reading','/reading/complete']);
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
 assert.match(footerHTML(),/no incluye respuestas ni tiempos de consulta/);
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

test('la finalización exige seis finales confirmados y conserva confirmaciones anteriores',()=>{
 const opened=[1,2,3,5,6,7].map(unit=>({course:1,unit})),complete=opened.map(row=>({...row,completed:true}));
 assert.equal(hasFinishedReading('1',opened),false);assert.equal(hasFinishedReading('1',opened.map(row=>({...row,completed:false}))),false);
 assert.equal(hasFinishedReading('1',complete),true);assert.equal(hasFinishedReading('2',complete),false);
 assert.equal(hasFinishedReading('1',complete.slice(0,5).concat({course:1,unit:4,completed:true},{course:1,unit:4,completed:true},{course:2,unit:7,completed:true})),false);
 assert.equal(hasFinishedReading('1',complete.map(row=>({...row,completed:'true'}))),false);
 assert.equal(hasFinishedReading('1',null),false);
 assert.equal(hasFinishedReading('1',mergeConfirmedReading(complete,opened)),true);
});

let fixtureId=0;
async function readingFixture({course='1',unit=7,initial=[],visible=true,opening,completion,getFailure=false}={},check){
 const keys=['document','window','location','fetch','IntersectionObserver'];
 const saved=Object.fromEntries(keys.map(key=>[key,Object.getOwnPropertyDescriptor(globalThis,key)]));
 const requests=[],events=new Map(),observers=[],serverRows=initial.map(row=>({...row})),redirects=[];
 const nodes=new Map(['main','#logout','#unit','#previous','#next','#unit-heading','#reading-status'].map(key=>[key,{innerHTML:'',textContent:'',disabled:false,hidden:true,focusCount:0,focus(){this.focusCount++},scrollIntoView(){}}]));
 let unitContent='';
 Object.defineProperty(nodes.get('#unit'),'innerHTML',{get:()=>unitContent,set:value=>{
  unitContent=value;const previous=nodes.get('#reading-end');if(previous)previous.isConnected=false;
  if(value.includes('id="reading-end"'))nodes.set('#reading-end',{isConnected:true,onscreen:false,getBoundingClientRect(){const top=this.onscreen?600:1800;return {top,bottom:top+2,left:0,right:600,width:600,height:2}}});
  else nodes.delete('#reading-end');
 }});
 nodes.get('#unit').contains=marker=>marker===nodes.get('#reading-end')&&marker.isConnected;
 const links=Array.from({length:7},(_,i)=>({dataset:{unit:String(i)},setAttribute(){},removeAttribute(){}}));
 const settle=()=>new Promise(resolve=>setImmediate(resolve));
 const response=rows=>{const snapshot=rows.map(row=>({...row}));return {ok:true,json:async()=>({reading:snapshot})};};
 const save=(body,completed)=>{let row=serverRows.find(r=>r.course===body.course&&r.unit===body.unit);if(!row){row={...body,completed:false};serverRows.push(row);}row.completed=row.completed===true||completed;return response(serverRows);};
 try{
  globalThis.IntersectionObserver=class{constructor(callback){this.callback=callback;this.disconnected=false;observers.push(this)}observe(target){this.target=target}disconnect(){this.disconnected=true}};
  globalThis.document={visibilityState:visible?'visible':'hidden',documentElement:{clientHeight:900,clientWidth:1200},body:{dataset:{course},insertAdjacentHTML(){}},querySelector:selector=>nodes.get(selector)||null,querySelectorAll:()=>links,addEventListener:(name,fn)=>events.set(name,fn)};
  globalThis.window={innerHeight:900,innerWidth:1200,addEventListener:(name,fn)=>events.set(name,fn)};
  globalThis.location={hash:'#unidad-'+unit,pathname:'/aula/taller-'+course+'.html',search:'',replace:url=>redirects.push(url)};
  globalThis.fetch=async(url,options)=>{
   requests.push({url,options});
   if(url.endsWith('/session'))return {ok:true,json:async()=>({user:{id:'test',name:'Ana',username:'ana',role:'student',mustChangePassword:false}})};
   if(url.endsWith('/reading')&&options.method==='GET')return getFailure?{ok:false,status:503,json:async()=>({error:'No disponible'})}:response(serverRows);
   if(url.endsWith('/reading/complete')){const body=JSON.parse(options.body);return completion?completion(body,save,response):save(body,true);}
   if(url.endsWith('/reading')&&options.method==='POST'){const body=JSON.parse(options.body);return opening?opening(body,save,response):save(body,false);}
   return {ok:true,json:async()=>({})};
  };
  await import(new URL('./aula.js?end-test='+(++fixtureId),import.meta.url));await settle();
  const visit=async nextUnit=>{location.hash='#unidad-'+nextUnit;events.get('hashchange')();await settle();};
  const reachEnd=async()=>{const marker=nodes.get('#reading-end'),observer=observers.at(-1);assert.ok(marker);marker.onscreen=true;observer.callback([{target:marker,isIntersecting:true}]);await settle();};
  const setVisible=async value=>{document.visibilityState=value?'visible':'hidden';events.get('visibilitychange')();await settle();};
  await check({requests,events,nodes,observers,serverRows,redirects,response,settle,visit,reachEnd,setVisible});
 }finally{for(const [key,descriptor]of Object.entries(saved)){if(descriptor)Object.defineProperty(globalThis,key,descriptor);else delete globalThis[key];}}
}
const posts=(requests,path)=>requests.filter(r=>r.url==='/aula/api'+path&&r.options.method==='POST');
const assertReadingPage=nodes=>{
 assert.doesNotMatch(nodes.get('main').innerHTML,/workshop-finish|finish-heading|continue-reading|Felicitaciones|Has finalizado el recorrido|certificado de participación/i);
 assert.ok(nodes.get('#unit').innerHTML);
};

test('la apertura queda en lectura y no finaliza apartados ni registra en segundo plano',async()=>{
 for(const course of ['1','2'])await readingFixture({course,visible:false},async({requests,nodes,visit,setVisible})=>{
  assert.equal(posts(requests,'/reading').length,0);await setVisible(true);assert.equal(posts(requests,'/reading').length,1);
  await visit(1);await visit(4);assert.equal(nodes.get('#reading-end'),undefined);await visit(7);
  assert.deepEqual(posts(requests,'/reading').map(r=>JSON.parse(r.options.body).unit),[7,1]);
  assert.equal(posts(requests,'/reading/complete').length,0);assertReadingPage(nodes);
 });
});

test('el final se registra al verse el marcador y recupera el evento ocurrido en segundo plano',async()=>{
 await readingFixture({},async({requests,nodes,reachEnd,setVisible})=>{
  assert.equal(posts(requests,'/reading/complete').length,0);
  await setVisible(false);await reachEnd();assert.equal(posts(requests,'/reading/complete').length,0);
  await setVisible(true);assert.equal(posts(requests,'/reading/complete').length,1);
  await reachEnd();assert.equal(posts(requests,'/reading/complete').length,1);
  const body=JSON.parse(posts(requests,'/reading/complete')[0].options.body);assert.deepEqual(body,{course:1,unit:7});
  assertReadingPage(nodes);
 });
});

test('los eventos de un marcador anterior no finalizan el apartado nuevo',async()=>{
 await readingFixture({unit:1},async({requests,nodes,observers,visit,settle,reachEnd})=>{
  const oldObserver=observers.at(-1),oldMarker=nodes.get('#reading-end');oldMarker.onscreen=true;
  await visit(2);assert.equal(oldObserver.disconnected,true);assert.equal(oldMarker.isConnected,false);
  oldObserver.callback([{target:oldMarker,isIntersecting:true}]);await settle();assert.equal(posts(requests,'/reading/complete').length,0);
  await reachEnd();assert.deepEqual(posts(requests,'/reading/complete').map(r=>JSON.parse(r.options.body).unit),[2]);
  await visit(4);const count=posts(requests,'/reading/complete').length;oldObserver.callback([{target:oldMarker,isIntersecting:true}]);await settle();assert.equal(posts(requests,'/reading/complete').length,count);
 });
});

test('finalizar los seis apartados conserva el contenido y la navegación sin felicitaciones',async()=>{
 for(const course of ['1','2']){
  const initial=[1,2,3,5,6,7].map(unit=>({course:Number(course),unit,completed:false}));
  await readingFixture({course,unit:1,initial},async({requests,nodes,serverRows,visit,reachEnd})=>{
   assertReadingPage(nodes);assert.equal(posts(requests,'/reading').length,0);
   for(const unit of [1,2,3,5,6,7]){
    await visit(unit);const focusCount=nodes.get('#unit-heading').focusCount;
    await reachEnd();assertReadingPage(nodes);assert.equal(nodes.get('#unit-heading').focusCount,focusCount);
   }
   assert.equal(hasFinishedReading(course,serverRows),true);assert.equal(posts(requests,'/reading/complete').length,6);
   assert.ok(nodes.get('#unit').innerHTML.includes(contenido.courses[course].units[6].title));
   await visit(3);assert.ok(nodes.get('#unit').innerHTML.includes(contenido.courses[course].units[2].title));
  });
 }
});

test('la confirmación del último apartado conserva la lectura y el foco',async()=>{
 const complete=[1,2,3,5,6,7].map(unit=>({course:1,unit,completed:true}));let confirm;
 await readingFixture({initial:complete.slice(0,5),completion:()=>new Promise(resolve=>{confirm=resolve})},async({nodes,settle,reachEnd,response})=>{
  const focusCount=nodes.get('#unit-heading').focusCount;
  await reachEnd();assertReadingPage(nodes);assert.equal(typeof confirm,'function');
  confirm(response(complete));await settle();assertReadingPage(nodes);assert.equal(nodes.get('#unit-heading').focusCount,focusCount);
  assert.ok(nodes.get('#unit').innerHTML.includes(contenido.courses['1'].units[6].title));
 });
});

test('un fallo al registrar el final avisa y reintenta al volver al final',async()=>{
 const initial=[1,2,3,5,6].map(unit=>({course:1,unit,completed:true}));let fail=true;
 await readingFixture({initial,completion:async(body,save)=>{if(fail){fail=false;return {ok:false,status:503,json:async()=>({error:'No disponible'})};}return save(body,true);}},async({nodes,serverRows,visit,reachEnd})=>{
  await reachEnd();assert.equal(nodes.get('#reading-status').hidden,false);assert.match(nodes.get('#reading-status').textContent,/No fue posible registrar el final/);
  assert.equal(hasFinishedReading('1',serverRows),false);
  await visit(1);await visit(7);await reachEnd();assert.equal(hasFinishedReading('1',serverRows),true);assert.equal(nodes.get('#reading-status').hidden,true);assertReadingPage(nodes);
 });
});

test('los finales se recuperan entre sesiones sin mensajes ni nuevos registros',async()=>{
 for(const course of ['1','2']){
  const complete=[1,2,3,5,6,7].map(unit=>({course:Number(course),unit,completed:true}));
  await readingFixture({course,unit:2,initial:complete},async({nodes,requests,reachEnd})=>{
   assertReadingPage(nodes);const focusCount=nodes.get('#unit-heading').focusCount;
   await reachEnd();assert.equal(nodes.get('#unit-heading').focusCount,focusCount);assert.deepEqual(requests.map(r=>r.options.method),['GET','GET']);
  });
  await readingFixture({course,unit:4,initial:complete},async({nodes,requests,visit})=>{
   assert.equal(nodes.get('#reading-end'),undefined);await visit(7);assertReadingPage(nodes);assert.deepEqual(requests.map(r=>r.options.method),['GET','GET']);
  });
  await readingFixture({course,unit:2,initial:complete,visible:false},async({nodes,setVisible})=>{
   const focusCount=nodes.get('#unit-heading').focusCount;await setVisible(true);assertReadingPage(nodes);assert.equal(nodes.get('#unit-heading').focusCount,focusCount);
  });
 }
 await readingFixture({course:'2',initial:[{course:1,unit:7,completed:true}]},async({nodes,requests})=>{
  assertReadingPage(nodes);assert.deepEqual(posts(requests,'/reading').map(r=>JSON.parse(r.options.body)),[{course:2,unit:7}]);
 });
});

test('una respuesta antigua no revoca finales confirmados mientras la pestaña está oculta',async()=>{
 const complete=[1,2,3,5,6,7].map(unit=>({course:1,unit,completed:true})),confirm=new Map();
 await readingFixture({unit:6,initial:complete.slice(0,4),completion:body=>new Promise(resolve=>confirm.set(body.unit,resolve))},async({nodes,requests,visit,reachEnd,setVisible,response,settle})=>{
  await reachEnd();assert.ok(confirm.has(6));await visit(7);await reachEnd();assert.ok(confirm.has(7));
  await setVisible(false);confirm.get(7)(response(complete));await settle();
  confirm.get(6)(response([...complete.slice(0,5),{course:1,unit:7,completed:false}]));await settle();assertReadingPage(nodes);
  await setVisible(true);await reachEnd();assert.equal(posts(requests,'/reading/complete').length,2);assertReadingPage(nodes);
 });
});

test('un fallo de consulta inicial no inventa finalización ni exige enviar respuestas',async()=>{
 await readingFixture({getFailure:true},async({requests,nodes})=>{
  assertReadingPage(nodes);assert.ok(nodes.get('#unit').innerHTML.includes(contenido.courses['1'].units[6].title));assert.equal(posts(requests,'/reading/complete').length,0);
  for(const r of requests.filter(r=>r.options.method==='POST'))assert.deepEqual(Object.keys(JSON.parse(r.options.body)),['course','unit']);
 });
});

test('las consultas del directorio y los escenarios de Contraste prescinden de funciones de pago',async()=>{
 const {assistantHTML}=await import('./aula-ejemplo.js');
 const html=assistantHTML();
 const {ejemploAsistente}=await import('./aula-ejemplo-datos.js');
 assert.deepEqual(contenido.tools.map(t=>t.name),['Semantic Scholar','Open Knowledge Maps','OpenAlex','Crossref','IDEAS de RePEc','PubMed']);
 for(const id of ['asistente-local','asistente-cuaderno']) assert.ok(html.includes('id="'+id+'"'));
 for(const id of ['asistente-encargo','asistente-cuaderno']) assert.equal(ejemploAsistente.sections.find(s=>s.key===id).blocks.filter(b=>b.type==='step').length,5);
 for(const [,id] of html.matchAll(/href="#([\w-]+)"/g)) if(!id.startsWith('unidad-'))assert.ok(html.includes('id="'+id+'"'),id);
 assert.match(html,/186 de las 300 cuentas/);
 assert.match(html,/62 %/);
 assert.equal((html.match(/<details>/g)||[]).length,3);
 assert.doesNotMatch(html+JSON.stringify(contenido)+resourcesHTML(),/Adobe|Acrobat|PDF Spaces|Elicit|Consensus|Litmaps|Perplexity|ResearchRabbit|<input|<form|<textarea/i);
 assert.equal(Object.keys(contenido.videos).length,4);
 for(const video of Object.values(contenido.videos))assert.match(video.url,/^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/);
});
