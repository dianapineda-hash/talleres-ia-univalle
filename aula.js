import {contenido} from './aula-contenido.js';
import {unitHTML,resourcesHTML,bibliographyHTML,headerHTML,footerHTML,navigationHTML,esc} from './aula-vista.js';
import {assistantHTML} from './aula-ejemplo.js';
export {unitHTML,resourcesHTML,bibliographyHTML,headerHTML,footerHTML,navigationHTML,esc};

export function receivedUnits(id,reading){
 const course=contenido.courses[id];if(!course||!Array.isArray(reading))return new Set();
 const allowed=new Set(course.units.flatMap((unit,i)=>unit.pause?[]:[i+1]));
 return new Set(reading.filter(row=>row&&Number(row.course)===Number(id)&&Number.isInteger(Number(row.unit))&&allowed.has(Number(row.unit))).map(row=>Number(row.unit)));
}
export function mergeConfirmedReading(previous,incoming){
 const confirmed=new Map();
 for(const row of [...(Array.isArray(previous)?previous:[]),...(Array.isArray(incoming)?incoming:[])]){
  if(!row)continue;
  const course=Number(row.course),unit=Number(row.unit),content=contenido.courses[course];
  if(content&&Number.isInteger(unit)&&unit>=1&&unit<=content.units.length&&!content.units[unit-1].pause){const key=course+':'+unit;confirmed.set(key,{course,unit,completed:confirmed.get(key)?.completed===true||row.completed===true});}
 }
 return [...confirmed.values()];
}
export function hasFinishedReading(id,reading){
 const course=contenido.courses[id];if(!course)return false;
 return receivedUnits(id,Array.isArray(reading)?reading.filter(row=>row?.completed===true):[]).size===course.units.filter(unit=>!unit.pause).length;
}

const API='/aula/api';
async function request(path,{method='GET',body}={}){
 const response=await fetch(API+path,{method,credentials:'same-origin',cache:'no-store',signal:AbortSignal.timeout(12000),headers:body?{'Content-Type':'application/json'}:undefined,body:body?JSON.stringify(body):undefined});
 let data;try{data=await response.json()}catch{throw new Error('No fue posible interpretar la respuesta del servidor.');}
 if(!response.ok){const error=new Error(data.error||'No fue posible completar la solicitud.');error.status=response.status;throw error;}
 return data;
}
function accessURL(){return '/aula/acceso.html?next='+encodeURIComponent(location.pathname+location.search+location.hash);}
function scrollToResource(){
 if(/^#[A-Za-z][\w-]*$/.test(location.hash)&&!location.hash.startsWith('#unidad-'))document.querySelector(location.hash)?.scrollIntoView({block:'start'});
}
async function boot(){
 const main=document.querySelector('main'),id=document.body.dataset.course;
 const openMode=decodeURIComponent(location.pathname).startsWith('/aula/abierto/');
 let user=null;
 if(!openMode){
  try{({user}=await request('/session'));if(!user||user.mustChangePassword){location.replace(accessURL());return;}}
  catch(error){if(error.status===401){location.replace(accessURL());return;}main.innerHTML=`<h1>No se pudo abrir el taller</h1><p>${esc(error.message)}</p><p>Vuelva a intentar el acceso.</p><button id="retry-access" type="button">Volver a intentar</button>`;document.querySelector('#retry-access').onclick=()=>location.reload();return;}
 }
 document.body.insertAdjacentHTML('afterbegin',headerHTML(user,openMode,id));
 document.body.insertAdjacentHTML('beforeend',footerHTML(openMode));
 if(!openMode)document.querySelector('#logout').onclick=async()=>{try{await request('/logout',{method:'POST',body:{}});location.replace('/aula/acceso.html');}catch(error){const note=document.createElement('p');note.setAttribute('role','alert');note.textContent=error.message;document.querySelector('.account-bar').append(note);}};
 if(!id){
  main.innerHTML=`<p class="eyebrow">Facultad de Ciencias de la Administración</p><h1>Talleres de IA para la investigación</h1><p class="lead">¿Cómo puede un método de ventas dar mejores resultados en cada sede y quedar en segundo lugar al reunir las cifras de toda la empresa? Una respuesta de inteligencia artificial puede reproducir los porcentajes con exactitud y, aun así, inducir a una decisión equivocada.</p><div class="tool-grid">${Object.entries(contenido.courses).map(([k,c])=>`<article class="tool-card"><p>Taller ${k} · 4 horas previstas</p><h2>${esc(c.title)}</h2><p>${esc(c.intro)}</p><a class="button" href="taller-${k}.html">Leer el taller ${k}</a></article>`).join('')}</div><section><h2>Cómo recorrer las actividades</h2><p>Cada taller comprende seis apartados de contenido y una pausa de 15 minutos. Puede comenzar por el caso que más se acerque a una pregunta de su trabajo.</p><p>Antes de leer los comentarios, piense qué información necesitaría para defender su elección. Cuando examine la demostración, vuelva a la pregunta inicial.</p><p>El ejemplo del segundo taller permite comparar las respuestas de Contraste en el aula sin abrir otra cuenta. Si desea ensayar las consultas, puede utilizar ChatGPT Gratis o la modalidad gratuita de Gemini Notebook (NotebookLM).</p><p><a href="taller-2.html#ejemplo-asistente">Consultar el ejemplo completo del asistente</a></p></section>${resourcesHTML()}${bibliographyHTML()}`;
  scrollToResource();return;
 }
 const course=contenido.courses[id],opened=new Set(),pending=new Set(),completionPending=new Set(),openingErrors=new Set(),completionErrors=new Set();let pos=0,confirmedReading=[],initialReadingFailed=false,generation=0,endMarker=null,endObserver=null;
 if(!openMode){
  try{const result=await request('/reading');if(!Array.isArray(result.reading))throw new Error('Respuesta inválida.');confirmedReading=mergeConfirmedReading([],result.reading);for(const unit of receivedUnits(id,confirmedReading))opened.add(unit);}catch{initialReadingFailed=true;}
 }
 main.innerHTML=`<div class="intro"><p class="eyebrow">Taller ${id} · Facultad de Ciencias de la Administración · 4 horas previstas</p><h1>${esc(course.title)}</h1><p class="lead">${esc(course.intro)}</p><p>${esc(course.outcome)}</p><details><summary>Cómo recorrer las actividades</summary><p>Puede comenzar por el caso que más se acerque a una pregunta de su trabajo. Cada actividad parte de una decisión empresarial y ofrece dos maneras de abordarla. Antes de leer los comentarios, piense qué información necesitaría para defender su elección.</p><p>El tiempo previsto para cada actividad incluye la consulta del pasaje indicado en la lectura principal. Las lecturas de ampliación y los videos son opcionales.</p></details><p>El apartado 4 corresponde a una pausa de 15 minutos entre los apartados 3 y 5. Los seis apartados de contenido y la pausa suman cuatro horas.</p><a class="button" href="#unidad-1">Ir al primer apartado</a>${String(id)==='2'?'<p><a href="#ejemplo-asistente">Consultar el ejemplo completo del asistente</a></p>':''}</div><p id="reading-status" class="reading-status" role="status" aria-live="polite" hidden></p><div class="layout"><aside><h2>Contenidos del taller</h2><nav id="units" aria-label="Apartados">${navigationHTML(id)}</nav></aside><div><article id="unit"></article><nav class="next-prev" aria-label="Cambiar de lectura"><button id="previous" type="button">Anterior</button><button id="next" type="button">Continuar</button></nav></div></div>${String(id)==='2'?assistantHTML():''}${resourcesHTML()}${bibliographyHTML()}`;
 const statusMessage=()=>{
  const unit=pos+1,note=document.querySelector('#reading-status');
  note.textContent=completionErrors.has(unit)?'No fue posible registrar el final de este apartado. Se volverá a intentar cuando llegue de nuevo a su final en pantalla.':openingErrors.has(unit)?'No fue posible registrar la apertura de este apartado. Se volverá a intentar cuando lo abra de nuevo.':initialReadingFailed?'No fue posible consultar el recorrido guardado. La confirmación se actualizará al registrar un apartado.':'';
  note.hidden=!note.textContent;
 };
 const acceptConfirmation=result=>{
  if(!Array.isArray(result.reading))throw new Error('Respuesta inválida.');
  confirmedReading=mergeConfirmedReading(confirmedReading,result.reading);initialReadingFailed=false;
  for(const received of receivedUnits(id,confirmedReading))opened.add(received);
 };
 const recordOpening=async()=>{
  if(openMode)return;
  const unit=pos+1;
  if(document.visibilityState!=='visible'||(location.hash&&!location.hash.startsWith('#unidad-'))||course.units[pos].pause||opened.has(unit)||pending.has(unit))return;
  pending.add(unit);
  try{acceptConfirmation(await request('/reading',{method:'POST',body:{course:Number(id),unit}}));openingErrors.delete(unit);}
  catch{openingErrors.add(unit);}
  finally{pending.delete(unit);if(pos+1===unit)statusMessage();}
 };
 const endIsVisible=marker=>{
  if(!marker||!marker.isConnected||!document.querySelector('#unit').contains(marker)||document.visibilityState!=='visible'||(location.hash&&!location.hash.startsWith('#unidad-')))return false;
  const rect=marker.getBoundingClientRect(),height=window.innerHeight||document.documentElement.clientHeight,width=window.innerWidth||document.documentElement.clientWidth;
  return rect.height>0&&rect.width>0&&rect.bottom>0&&rect.top<height&&rect.right>0&&rect.left<width;
 };
 const recordCompletion=async(marker,unit,observedGeneration)=>{
  if(openMode)return;
  if(marker!==endMarker||observedGeneration!==generation||unit!==pos+1||course.units[unit-1].pause||!endIsVisible(marker)||completionPending.has(unit)||confirmedReading.some(row=>row.course===Number(id)&&row.unit===unit&&row.completed===true))return;
  completionPending.add(unit);
  try{acceptConfirmation(await request('/reading/complete',{method:'POST',body:{course:Number(id),unit}}));completionErrors.delete(unit);}
  catch{completionErrors.add(unit);}
  finally{completionPending.delete(unit);if(pos+1===unit)statusMessage();}
 };
 const checkCurrentEnd=()=>{if(endMarker)void recordCompletion(endMarker,pos+1,generation);};
 const show=(focus=false)=>{
  endObserver?.disconnect();endObserver=null;endMarker=null;generation++;
  const match=/^#unidad-([1-7])$/.exec(location.hash);pos=match?Number(match[1])-1:0;
  const u=course.units[pos];
  document.querySelector('#unit').innerHTML=unitHTML(id,pos)+(openMode||u.pause?'':`<div id="reading-end" class="reading-end" data-reading-unit="${pos+1}" aria-hidden="true"></div>`);
  statusMessage();
  document.querySelectorAll('[data-unit]').forEach(a=>{if(Number(a.dataset.unit)===pos)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
  document.querySelector('#previous').disabled=pos===0;
  document.querySelector('#next').textContent=pos===course.units.length-1?'Ir a los recursos':'Continuar';
  const play=document.querySelector('#play-video');if(play)play.onclick=()=>{const frame=document.createElement('iframe');frame.src='https://www.youtube-nocookie.com/embed/'+play.dataset.youtube;frame.title=contenido.videos[u.video].title;frame.allowFullscreen=true;frame.referrerPolicy='strict-origin';document.querySelector('#video-frame').replaceChildren(frame);play.hidden=true;};
  if(focus){const h=document.querySelector('#unit-heading');h.focus();h.scrollIntoView({block:'start'});}
  if(openMode)return;
  void recordOpening();
  if(!u.pause){
   endMarker=document.querySelector('#reading-end');
   const marker=endMarker,unit=pos+1,observedGeneration=generation;
   if(typeof IntersectionObserver==='function'){endObserver=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.target===marker&&entry.isIntersecting)void recordCompletion(marker,unit,observedGeneration);},{threshold:1});endObserver.observe(marker);}
   else checkCurrentEnd();
  }
 };
 document.querySelector('#previous').onclick=()=>{location.hash='unidad-'+pos};
 document.querySelector('#next').onclick=()=>{location.hash=pos===course.units.length-1?'herramientas':'unidad-'+(pos+2)};
 window.addEventListener('hashchange',()=>{if(location.hash.startsWith('#unidad-'))show(true);});
 if(!openMode){
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){void recordOpening();checkCurrentEnd();}});
  if(typeof IntersectionObserver!=='function'){window.addEventListener('scroll',checkCurrentEnd,{passive:true});window.addEventListener('resize',checkCurrentEnd);}
 }
 show(location.hash.startsWith('#unidad-'));
 scrollToResource();
 if(initialReadingFailed)statusMessage();
}
if(typeof document!=='undefined')void boot();
