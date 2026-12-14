import {contenido} from './aula-contenido.js';
import {assistantLinksHTML,comparisonFigure} from './aula-ejemplo.js';

export const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link=(url,label)=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`;
const paragraphs=text=>String(text??'').split(/\n\s*\n/).filter(Boolean).map(part=>`<p>${esc(part)}</p>`).join('');
const title=text=>esc(text).replaceAll('\n','<br>');
const libraryURL='https://biblioteca.univalle.edu.co/servicios/busquedas/libros-y-revistas-en-formato-electronico-a-c';

export function unitHTML(id,pos){
 const u=contenido.courses[id].units[pos];
 if(u.pause)return `<p class="eyebrow">Apartado 4 · Pausa de 15 minutos</p><h2 id="unit-heading" tabindex="-1">Tome una pausa</h2><p>Puede descansar antes de continuar. Para retomar, elija cualquier apartado del menú.</p>`;
 const v=contenido.videos[u.video];
 const yt=/[?&]v=([a-zA-Z0-9_-]{11})/.exec(v.url);
 return `<p class="eyebrow">Apartado ${pos+1} · ${u.minutes} minutos previstos</p><h2 id="unit-heading" tabindex="-1">${esc(u.title)}</h2><p class="goal">${esc(u.goal)}</p>
 <section><h3>Antes de empezar</h3>${paragraphs(u.concept)}</section>
 <section class="case"><h3>El caso</h3>${paragraphs(u.case)}</section>
 ${String(id)==='1'&&pos===2?comparisonFigure('Ventas por cada cien contactos',[
  ['Sede Norte, método A',9,10,'A'],['Sede Norte, método B',72,90,'B'],
  ['Sede Sur, método A',27,90,'A'],['Sede Sur, método B',2,10,'B'],
  ['Total del método A',36,100,'A'],['Total del método B',74,100,'B']
 ]):''}
 <section><h3>La pregunta del caso</h3>${paragraphs(u.question)}<div class="case-reading">${u.options.map((s,i)=>`<article><h4>Alternativa ${i+1}. ${esc(s)}</h4>${paragraphs(u.feedback[i])}</article>`).join('')}</div></section>
 <section><h3>Desarrollo de la actividad</h3><h4>Procedimiento</h4><ol>${u.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>
 <details><summary>Distribución del tiempo</summary><p>El tiempo previsto incluye la consulta del pasaje indicado en la lectura principal.</p>
 <table class="book-table work-plan" aria-label="Distribución del tiempo"><thead><tr><th scope="col">Minutos</th><th scope="col">Trabajo previsto</th></tr></thead><tbody>${u.time_plan.map(item=>`<tr><td>${item.minutes}</td><td>${esc(item.activity)}</td></tr>`).join('')}</tbody></table></details>
 <h3>Demostración</h3>${paragraphs(u.demonstration)}<h3>Aplicación a su campo de estudio</h3>${paragraphs(u.deepening)}</section>
 ${String(id)==='2'?assistantLinksHTML(pos+1):''}
 <section><h3>Contraste con las fuentes</h3><div class="case"><h4>Interpretación del caso</h4>${paragraphs(u.worked)}</div><h3>Para continuar el análisis</h3>${paragraphs(u.transfer)}</section>
 <section><h3>Lecturas recomendadas</h3><p>Consulte el pasaje indicado en la lectura principal. La lectura de ampliación es opcional.</p>${u.reads.map((k,i)=>{
  const r=contenido.readings[k];
  return `<article class="reading reference-card"><p class="eyebrow">${i===0?'Lectura principal':'Lectura de ampliación'}</p><h4>${title(r.title)}</h4>${paragraphs(r.citation)}<p><strong>Orientación de lectura</strong></p>${paragraphs(u.reading_hints?.[k]||r.hint)}<p><strong>Apartado de consulta</strong></p>${paragraphs(u.reading_locators?.[k]||r.locator)}<p>${link(r.url,'Consultar el texto completo')}</p><p>${link(r.library_url,'Acceder a '+r.platform+' desde la Biblioteca')}</p><p><a href="#fuente-${esc(k)}">Consultar la ficha en español</a></p></article>`;
 }).join('')}<p>Consulte los artículos en la plataforma de la editorial o a través de la Biblioteca. Para los ejercicios bastan los datos simulados del taller.</p></section>
 <section><h3>Video de apoyo</h3><h4>${esc(v.title)}</h4><p>${esc(v.origin)} · ${esc(v.language)}</p>${paragraphs(u.focus)}${paragraphs(v.note)}${yt?`<button id="play-video" data-youtube="${yt[1]}">Reproducir el video</button><div id="video-frame"></div>`:''}<p>${link(v.url,yt?'Abrir el video en YouTube':'Abrir la página con videos')}</p><p>La demostración escrita permite trabajar el caso en español sin reproducir el video.</p><p>${link(v.support,'Consultar la guía de apoyo')}</p></section>`;
}

export function resourcesHTML(){
 return `<section id="herramientas"><h2>Herramientas de consulta gratuita</h2><p>Elija el recurso más adecuado para su pregunta. Las búsquedas de este apartado son gratuitas. Una vez que localice un artículo, lea el pasaje en el que se apoya la afirmación que desea comprobar.</p><p>Si una revista restringe el acceso, puede acudir a las lecturas abiertas que acompañan cada actividad. Para ensayar las búsquedas bastan los términos de consulta o los datos bibliográficos.</p><div class="tool-grid">${contenido.tools.map(t=>`<article class="tool-card"><h3>${esc(t.name)}</h3>${paragraphs(t.use)}<h4>Consulta para practicar</h4>${paragraphs(t.example)}${paragraphs(t.limit)}<p><a class="button" href="${esc(t.url)}" target="_blank" rel="noopener noreferrer">Abrir ${esc(t.name)}</a></p><p>${link(t.source,'Guía de uso de '+t.name)}</p></article>`).join('')}</div></section>`;
}

export function bibliographyHTML(){
 return `<section id="biblioteca"><h2>Consulta en la Biblioteca</h2><p>La Biblioteca de la Universidad del Valle ofrece un catálogo de recursos electrónicos. Las fichas del taller incluyen enlaces directos a las lecturas de acceso abierto.</p><p>${link(libraryURL,'Abrir la lista de bases de datos de la Biblioteca')}</p><p>Localice la plataforma indicada en cada ficha y busque el documento por su título o DOI. Fuera del campus, el acceso institucional puede solicitar las credenciales de la Biblioteca. Cada ficha ofrece también un enlace al texto de acceso abierto.</p><p>${link('https://biblioteca.univalle.edu.co/solicitud-acceso-remoto','Información sobre el acceso remoto')}</p><p>Los artículos están en inglés. La síntesis en español orienta la lectura y remite al apartado o a la tabla de interés. Antes de citar un resultado, verifique en el artículo a qué población se refiere y en qué condiciones se obtuvo.</p><p>Busque en Crossref el título del artículo o su identificador digital (DOI). Compare el registro con la referencia que desea citar. El DOI identifica un documento, pero no acredita que figure en un índice bibliográfico.</p><p>${link('https://search.crossref.org/','Comprobar una referencia en Crossref')}</p></section>
 <section id="lecturas"><h2>Fichas de las lecturas</h2>${Object.entries(contenido.readings).map(([key,r])=>`<article class="reference-card" id="fuente-${esc(key)}"><h3>${title(r.title)}</h3>${paragraphs(r.citation)}<h4>Dónde consultar</h4>${paragraphs(r.locator)}<h4>Síntesis para el taller</h4>${paragraphs(r.takeaway)}<h4>Alcance de la lectura</h4>${paragraphs(r.scope)}<p>${link(r.url,'Texto completo de acceso abierto')}</p><p>${link('https://doi.org/'+r.doi,'Identificador persistente del documento')}</p><p>${link(r.library_url,'Acceder a '+r.platform+' desde la Biblioteca')}</p>${r.repository_url&&r.repository_url!==r.url?`<p>${link(r.repository_url,'Versión en PubMed Central')}</p>`:''}<p>${Object.entries(contenido.courses).flatMap(([cid,c])=>c.units.flatMap((u,i)=>u.reads?.includes(key)?[`<a href="taller-${cid}.html#unidad-${i+1}">Taller ${cid} · Apartado ${i+1}</a>`]:[])).join(' · ')}</p></article>`).join('')}</section>`;
}

const certificationNotice='La certificación está sujeta a los calendarios de formación de IA Hub y a la autorización previa de la Decanatura y de la Vicedecanatura de Investigaciones para cada cohorte.';

const accessPaths={
 book:'M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1Zm0 0v14',
 award:'M19 8.5a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM9 8.5l2 2 4-4M8 14.5 6.5 22l5.5-3 5.5 3-1.5-7.5',
 mail:'M2 5h20v14H2zM2 6l10 7 10-7',
 arrow:'M4 12h16m-6-6 6 6-6 6'
};
function accessIcon(name){
 return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="${accessPaths[name]}"/></svg>`;
}

function openAccessHTML(id){
 const file=['1','2'].includes(String(id))?'taller-'+id+'.html':'index.html';
 const subject=id?'Solicitud de cuenta para el taller '+id+' de IA':'Solicitud de cuenta para los talleres de IA';
 return `<div class="open-access" role="region" aria-label="Acceso y certificación">
  <div class="access-options">
   <div>
    <strong>${accessIcon('book')}Acceso abierto</strong>
    <p>Puede consultar ${id?'el taller':'ambos talleres'} sin iniciar sesión. En esta modalidad no se registra su avance.</p>
   </div>
   <div>
    <strong>${accessIcon('award')}Certificado de participación</strong>
    <p>${certificationNotice}</p>
   </div>
  </div>
  <div class="access-actions">
   <div class="access-contact">
    ${accessIcon('mail')}
    <span>Para consultar las cohortes autorizadas o solicitar una cuenta, escriba a <a href="mailto:ia.hub@correounivalle.edu.co?subject=${encodeURIComponent(subject)}">ia.hub@correounivalle.edu.co</a>.</span>
   </div>
   <a class="button" href="/aula/${file}">Ingresar con mi cuenta ${accessIcon('arrow')}</a>
  </div>
 </div>`;
}

export function headerHTML(user=null,openMode=false,id){
 const current=page=>String(id||'')===page?' aria-current="page"':'';
 const menu=`<img src="media/logo-univalle.jpg" alt="Universidad del Valle" width="424" height="51">
  <nav aria-label="Navegación">
   <a href="index.html"${current('')}>Inicio</a>
   <a href="taller-1.html"${current('1')}>Taller 1</a>
   <a href="taller-2.html"${current('2')}>Taller 2</a>
   <a href="#herramientas">Herramientas</a>
   <a href="#biblioteca">Biblioteca</a>
   ${user?.role==='admin'?'<a href="administracion.html">Administración</a>':''}
  </nav>`;
 if(openMode)return `<header class="open-header"><div class="open-menu">${menu}</div>${openAccessHTML(id)}</header>`;
 const account=user?`<div class="account-bar"><span>${esc(user.name)} <small>Usuario ${esc(user.username)}</small></span><a href="acceso.html?password=1&amp;next=%2Faula%2Findex.html">Mi contraseña</a><button id="logout" class="button-secondary" type="button">Cerrar sesión</button></div>`:'';
 return `<header>${menu}${account}</header>`;
}

export function footerHTML(openMode=false){
 const notice=openMode
  ?'<p>Si participa en una cohorte autorizada, <a href="/aula/index.html">ingrese al aula con su cuenta</a> antes de comenzar. La administración verificará el recorrido de los seis apartados del taller.</p>'
  :`<details><summary>Sobre el registro de lectura</summary><p>La cuenta conserva los apartados abiertos y aquellos cuyo final se ha mostrado en pantalla. El registro no incluye respuestas ni tiempos de consulta. El recorrido en pantalla no acredita comprensión. El alojamiento y los recursos externos aplican sus políticas de privacidad.</p></details>`;
 return `<footer><p>Facultad de Ciencias de la Administración · Universidad del Valle</p><p>Este material se elaboró con la orientación de Diana Lorena Pineda Ospina y el apoyo de herramientas de inteligencia artificial.</p><p>${certificationNotice}</p>${notice}<p>Para solicitar una cuenta o recuperar el acceso, escriba a <a href="mailto:ia.hub@correounivalle.edu.co">ia.hub@correounivalle.edu.co</a>.</p></footer>`;}

export function navigationHTML(id){return contenido.courses[id].units.map((u,i)=>`<a href="#unidad-${i+1}" data-unit="${i}">${i+1}. ${esc(u.title)}<small>${u.minutes} minutos previstos</small></a>`).join('');}
