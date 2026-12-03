import {contenido} from './aula-contenido.js';
export const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link=(url,label)=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`;
export function unitHTML(id,pos){
 const u=contenido.courses[id].units[pos];
 if(u.pause)return `<p class="eyebrow">Pausa · 15 minutos</p><h2 id="unit-heading" tabindex="-1">Tome una pausa</h2><p>Puede descansar antes de continuar. Cuando quiera retomar, elija cualquier apartado en el menú.</p>`;
 const v=contenido.videos[u.video];
 const yt=/[?&]v=([a-zA-Z0-9_-]{11})/.exec(v.url);
 return `<p class="eyebrow">Lectura ${pos+1} · ${u.minutes} minutos previstos</p><h2 id="unit-heading" tabindex="-1">${esc(u.title)}</h2><p class="goal">${esc(u.goal)}</p>
 <section><h3>Antes de empezar</h3><p>${esc(u.concept)}</p></section>
 <section class="case"><h3>El caso</h3><p>${esc(u.case)}</p></section>
 <section><h3>Orientación para la lectura</h3><ol>${u.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>
 <h3>La pregunta del caso</h3><p>${esc(u.question)}</p><div class="case-reading">${u.options.map((s,i)=>`<article><h4>${esc(s)}</h4><p>${esc(u.feedback[i])}</p></article>`).join('')}</div>
 <details><summary>Leer el ejemplo explicado</summary><p>${esc(u.worked)}</p></details>
 <h3>Una pregunta para ampliar la lectura</h3><p>${esc(u.transfer)}</p></section>
 <section><h3>Video de apoyo</h3><h4>${esc(v.title)}</h4><p>${esc(v.origin)} · ${esc(v.language)}</p><p>${esc(u.focus)}</p><p>${esc(v.note)}</p>${yt?`<button id="play-video" data-youtube="${yt[1]}">Reproducir el video</button><div id="video-frame"></div>`:''}<p>${link(v.url,yt?'Abrir el video en YouTube':'Abrir la página con videos')}</p><p class="aside">El recurso se abre por elección del participante. El proveedor puede usar cookies o registrar la visita. Los subtítulos disponibles dependen del video. Puede continuar con la explicación escrita de esta página.</p></section>
 <section><h3>Lecturas recomendadas</h3><p>Reserve unos diez minutos para explorar el apartado indicado. La lectura completa puede hacerse después del taller.</p>${u.reads.map(k=>{const r=contenido.readings[k];return `<article class="reading"><h4>${link(r.url,r.title)}</h4><p>${esc(r.hint)}</p></article>`}).join('')}<p class="aside">Los artículos incluyen DOI para consulta en WoS. Su registro individual no ha sido verificado aquí. El texto disponible depende del editor y del acceso institucional. No necesita enviar estas lecturas a una IA.</p></section>`;
}
export function resourcesHTML(){
 return `<section id="herramientas"><h2>Herramientas para practicar con acceso gratuito</h2><p>Elija una herramienta y pruebe la consulta propuesta. Cada botón abre la aplicación en otra pestaña. Cuando se solicite una cuenta, elija el acceso gratuito. No necesita contratar una suscripción para estas prácticas.</p><p>Las consultas usan preguntas o datos bibliográficos. No requieren enviar artículos ni documentos de empresas. Puede continuar leyendo el taller sin crear cuentas externas. Las políticas de cada proveedor se aplican al abrir sus servicios.</p><div class="tool-grid">${contenido.tools.map(t=>`<article class="tool-card"><h3>${esc(t.name)}</h3><p>${esc(t.use)}</p><p><strong>Consulta para practicar:</strong> ${esc(t.example)}</p><p>${esc(t.limit)}</p><p><a class="button" href="${esc(t.url)}" target="_blank" rel="noopener noreferrer">Abrir ${esc(t.name)} gratis</a></p><p><a href="${esc(t.source)}" target="_blank" rel="noopener noreferrer">Guía de uso de ${esc(t.name)}</a></p></article>`).join('')}</div><p class="aside">Accesos gratuitos revisados el 3 de diciembre de 2026. Las funciones y cuotas pueden cambiar. Si alcanza un límite, puede continuar con otra herramienta. Las herramientas de mapas emplean relaciones bibliográficas; no todas generan respuestas mediante un modelo de lenguaje.</p></section>`;
}
export function headerHTML(user=null){return `<header><img src="media/logo-univalle.jpg" alt="Universidad del Valle" width="424" height="51"><nav aria-label="Navegación"><a href="index.html">Inicio</a><a href="taller-1.html">Taller 1</a><a href="taller-2.html">Taller 2</a><a href="#herramientas">Herramientas</a>${user?.role==='admin'?'<a href="administracion.html">Administración</a>':''}</nav>${user?`<div class="account-bar"><span>${esc(user.name)} <small>Usuario: ${esc(user.username)}</small></span><a href="acceso.html?password=1&amp;next=%2Faula%2Findex.html">Mi contraseña</a><button id="logout" class="button-secondary" type="button">Cerrar sesión</button></div>`:''}</header>`;}
export function footerHTML(){return `<footer><p>Material de formación para investigadores de la Universidad del Valle. No implica aval institucional. <a href="https://www.univalle.edu.co/la-universidad/nuestros-simbolos/manual-de-identidad-visual-corporativa" target="_blank" rel="noopener noreferrer">Manual de identidad</a>.</p><p>La cuenta permite el acceso y registra los apartados abiertos y aquellos cuyo final se ha mostrado en pantalla. Este registro no incluye respuestas, fechas ni tiempos de consulta. El recorrido en pantalla no acredita comprensión. El alojamiento puede conservar registros de acceso; los recursos externos aplican sus políticas.</p></footer>`;}
export function navigationHTML(id){return contenido.courses[id].units.map((u,i)=>`<a href="#unidad-${i+1}" data-unit="${i}">${i+1}. ${esc(u.title)}<small>${u.minutes} minutos previstos</small></a>`).join('');}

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
export function finishHTML(id,name){return `<section id="workshop-finish" class="workshop-finish" aria-labelledby="finish-heading" hidden><p class="eyebrow">Recorrido finalizado</p><h2 id="finish-heading" tabindex="-1">¡Felicitaciones, ${esc(name)}!</h2><p class="lead">Has finalizado el recorrido del taller “${esc(contenido.courses[id].title)}”.</p><p>Te deseamos muchos éxitos en tus proyectos.</p><p>Pronto recibirás tu certificado de participación.</p><div class="finish-actions"><button id="continue-reading" type="button">Continuar consultando</button><a class="button button-secondary" href="index.html">Ir a los talleres</a></div></section>`;}

const API='/aula/api';
async function request(path,{method='GET',body}={}){
 const response=await fetch(API+path,{method,credentials:'same-origin',cache:'no-store',signal:AbortSignal.timeout(12000),headers:body?{'Content-Type':'application/json'}:undefined,body:body?JSON.stringify(body):undefined});
 let data;try{data=await response.json()}catch{throw new Error('No fue posible interpretar la respuesta del servidor.');}
 if(!response.ok){const error=new Error(data.error||'No fue posible completar la solicitud.');error.status=response.status;throw error;}
 return data;
}
function accessURL(){return '/aula/acceso.html?next='+encodeURIComponent(location.pathname+location.search+location.hash);}
async function boot(){
 const main=document.querySelector('main'),id=document.body.dataset.course;
 let user;
 try{({user}=await request('/session'));if(!user||user.mustChangePassword){location.replace(accessURL());return;}}
 catch(error){if(error.status===401){location.replace(accessURL());return;}main.innerHTML=`<h1>No se pudo abrir el taller</h1><p>${esc(error.message)}</p><p>Vuelva a intentar el acceso.</p><button id="retry-access" type="button">Volver a intentar</button>`;document.querySelector('#retry-access').onclick=()=>location.reload();return;}
 document.body.insertAdjacentHTML('afterbegin',headerHTML(user));
 document.body.insertAdjacentHTML('beforeend',footerHTML());
 document.querySelector('#logout').onclick=async()=>{try{await request('/logout',{method:'POST',body:{}});location.replace('/aula/acceso.html');}catch(error){const note=document.createElement('p');note.setAttribute('role','alert');note.textContent=error.message;document.querySelector('.account-bar').append(note);}};
 if(!id){
  main.innerHTML=`<p class="eyebrow">Administración de empresas</p><h1>Talleres de IA para la investigación</h1><p class="lead">Un recorrido de lectura con casos y comentarios. Puede entrar a cualquier apartado y volver cuando lo desee. Cada apartado queda en lectura al abrirlo y se marca como finalizado cuando llega a su final en pantalla. El registro es automático; no necesita diligenciar formularios ni pulsar Guardar.</p><div class="tool-grid">${Object.entries(contenido.courses).map(([k,c])=>`<article class="tool-card"><p>Taller ${k} · 4 horas previstas</p><h2>${esc(c.title)}</h2><p>${esc(c.intro)}</p><a class="button" href="taller-${k}.html">Leer el taller ${k}</a></article>`).join('')}</div><section><h2>Cómo recorrer las lecturas</h2><p>Elija un apartado en el menú y cambie de lectura cuando lo necesite. Cada programa propone cuatro horas de consulta, incluida una pausa. Los tiempos son una orientación que puede ajustar a su ritmo.</p><p>Los casos incluyen comentarios y ejemplos para acompañar la lectura. La administración puede consultar qué apartados están en lectura y cuáles han llegado a su final en pantalla. No se evalúan respuestas ni se mide el tiempo de consulta.</p><p>Las lecturas se consultan en las páginas de sus editores. Los casos han sido creados para aprender; no representan resultados de las publicaciones recomendadas.</p></section>${resourcesHTML()}`;
  return;
 }
 const course=contenido.courses[id],opened=new Set(),pending=new Set(),completionPending=new Set(),openingErrors=new Set(),completionErrors=new Set();let pos=0,confirmedReading=[],finishShown=false,initialReadingFailed=false,generation=0,endMarker=null,endObserver=null;
 try{const result=await request('/reading');if(!Array.isArray(result.reading))throw new Error('Respuesta inválida.');confirmedReading=mergeConfirmedReading([],result.reading);for(const unit of receivedUnits(id,confirmedReading))opened.add(unit);}catch{initialReadingFailed=true;}
 main.innerHTML=finishHTML(id,user.name)+`<div class="intro"><p class="eyebrow">Taller ${id} · Administración de empresas · 4 horas previstas</p><h1>${esc(course.title)}</h1><p class="lead">${esc(course.intro)}</p><p>${esc(course.outcome)}</p><details><summary>Cómo recorrer las lecturas</summary><p>Elija cualquier apartado en el menú. Cada caso incluye respuestas comentadas y un ejemplo que puede desplegar. Puede cambiar de lectura cuando lo desee, sin completar tareas.</p><p>La administración puede consultar la apertura de cada apartado y si ha llegado a su final en pantalla. Abrir un apartado no lo marca como finalizado. Este registro no evalúa comprensión. Los minutos indicados son una orientación para la consulta; no se mide el tiempo de lectura.</p></details><p class="reading-notice">Cada apartado queda en lectura al abrirlo y se marca como finalizado cuando llega a su final en pantalla. El registro es automático; no necesita diligenciar formularios ni pulsar Guardar.</p><a class="button" href="#unidad-1">Ir a la primera lectura</a></div><p id="reading-status" class="reading-status" role="status" aria-live="polite" hidden></p><div class="layout"><aside><h2>Recorrido</h2><nav id="units" aria-label="Lecturas">${navigationHTML(id)}</nav></aside><div><article id="unit"></article><nav class="next-prev" aria-label="Cambiar de lectura"><button id="previous" type="button">Anterior</button><button id="next" type="button">Continuar</button></nav></div></div>${resourcesHTML()}`;
 const showFinished=()=>{
  if(finishShown||document.visibilityState!=='visible'||course.units[pos].pause||location.hash==='#herramientas'||!hasFinishedReading(id,confirmedReading))return;
  finishShown=true;document.querySelector('#workshop-finish').hidden=false;
  const heading=document.querySelector('#finish-heading');heading.focus();heading.scrollIntoView({block:'start'});
 };
 document.querySelector('#continue-reading').onclick=()=>{document.querySelector('#workshop-finish').hidden=true;const heading=document.querySelector('#unit-heading');heading.focus();heading.scrollIntoView({block:'start'});};
 const statusMessage=()=>{
  const unit=pos+1,note=document.querySelector('#reading-status');
  note.textContent=completionErrors.has(unit)?'No fue posible registrar el final de este apartado. Se volverá a intentar cuando llegue de nuevo a su final en pantalla.':openingErrors.has(unit)?'No fue posible registrar la apertura de este apartado. Se volverá a intentar cuando lo abra de nuevo.':initialReadingFailed?'No fue posible consultar el recorrido guardado. La confirmación se actualizará al registrar un apartado.':'';
  note.hidden=!note.textContent;
 };
 const acceptConfirmation=result=>{
  if(!Array.isArray(result.reading))throw new Error('Respuesta inválida.');
  confirmedReading=mergeConfirmedReading(confirmedReading,result.reading);initialReadingFailed=false;
  for(const received of receivedUnits(id,confirmedReading))opened.add(received);
  showFinished();
 };
 const recordOpening=async()=>{
  const unit=pos+1;
  if(document.visibilityState!=='visible'||location.hash==='#herramientas'||course.units[pos].pause||opened.has(unit)||pending.has(unit))return;
  pending.add(unit);
  try{acceptConfirmation(await request('/reading',{method:'POST',body:{course:Number(id),unit}}));openingErrors.delete(unit);}
  catch{openingErrors.add(unit);}
  finally{pending.delete(unit);if(pos+1===unit)statusMessage();}
 };
 const endIsVisible=marker=>{
  if(!marker||!marker.isConnected||!document.querySelector('#unit').contains(marker)||document.visibilityState!=='visible'||location.hash==='#herramientas')return false;
  const rect=marker.getBoundingClientRect(),height=window.innerHeight||document.documentElement.clientHeight,width=window.innerWidth||document.documentElement.clientWidth;
  return rect.height>0&&rect.width>0&&rect.bottom>0&&rect.top<height&&rect.right>0&&rect.left<width;
 };
 const recordCompletion=async(marker,unit,observedGeneration)=>{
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
  document.querySelector('#unit').innerHTML=unitHTML(id,pos)+(u.pause?'':`<div id="reading-end" class="reading-end" data-reading-unit="${pos+1}" aria-hidden="true"></div>`);
  statusMessage();
  if(u.pause)document.querySelector('#workshop-finish').hidden=true;
  document.querySelectorAll('[data-unit]').forEach(a=>{if(Number(a.dataset.unit)===pos)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
  document.querySelector('#previous').disabled=pos===0;
  document.querySelector('#next').textContent=pos===course.units.length-1?'Ir a los recursos':'Continuar';
  const play=document.querySelector('#play-video');if(play)play.onclick=()=>{const frame=document.createElement('iframe');frame.src='https://www.youtube-nocookie.com/embed/'+play.dataset.youtube;frame.title=contenido.videos[u.video].title;frame.allowFullscreen=true;frame.referrerPolicy='no-referrer';document.querySelector('#video-frame').replaceChildren(frame);play.hidden=true;};
  if(focus){const h=document.querySelector('#unit-heading');h.focus();h.scrollIntoView({block:'start'});}
  showFinished();void recordOpening();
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
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){showFinished();void recordOpening();checkCurrentEnd();}});
 if(typeof IntersectionObserver!=='function'){window.addEventListener('scroll',checkCurrentEnd,{passive:true});window.addEventListener('resize',checkCurrentEnd);}
 show(location.hash.startsWith('#unidad-'));
 if(initialReadingFailed)statusMessage();
}
if(typeof document!=='undefined')void boot();
