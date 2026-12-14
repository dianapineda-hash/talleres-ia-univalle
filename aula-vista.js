import {contenido} from './aula-contenido.js';
import {assistantLinksHTML} from './aula-ejemplo.js';

export const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link=(url,label)=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`;
const paragraphs=text=>String(text??'').split(/\n\s*\n/).filter(Boolean).map(part=>`<p>${esc(part)}</p>`).join('');
const title=text=>esc(text).replaceAll('\n','<br>');
const libraryURL='https://biblioteca.univalle.edu.co/servicios/busquedas/libros-y-revistas-en-formato-electronico-a-c';

export function unitHTML(id,pos){
 const u=contenido.courses[id].units[pos];
 if(u.pause)return `<p class="eyebrow">Pausa · 15 minutos</p><h2 id="unit-heading" tabindex="-1">Tome una pausa</h2><p>Puede descansar antes de continuar. Para retomar, elija cualquier apartado del menú.</p>`;
 const v=contenido.videos[u.video];
 const yt=/[?&]v=([a-zA-Z0-9_-]{11})/.exec(v.url);
 return `<p class="eyebrow">Lectura ${pos+1} · ${u.minutes} minutos previstos</p><h2 id="unit-heading" tabindex="-1">${esc(u.title)}</h2><p class="goal">${esc(u.goal)}</p>
 <section><h3>Antes de empezar</h3>${paragraphs(u.concept)}</section>
 <section class="case"><h3>Caso de simulación</h3>${paragraphs(u.case)}</section>
 <section><h3>Orientación para la actividad</h3><ol>${u.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>
 <details><summary>Distribución del trabajo</summary><p>Los minutos indican el trabajo previsto para esta actividad y la consulta de su lectura principal.</p><ul>${u.time_plan.map(item=>`<li><strong>${item.minutes} minutos</strong> · ${esc(item.activity)}</li>`).join('')}</ul></details>
 <h3>La pregunta del caso</h3>${paragraphs(u.question)}<div class="case-reading">${u.options.map((s,i)=>`<article><h4>${esc(s)}</h4>${paragraphs(u.feedback[i])}</article>`).join('')}</div></section>
 <section><h3>Demostración</h3>${paragraphs(u.demonstration)}<h3>Análisis del ejemplo</h3>${paragraphs(u.worked)}</section>
 <section><h3>Para profundizar</h3>${paragraphs(u.deepening)}<h3>Una pregunta para ampliar la lectura</h3>${paragraphs(u.transfer)}</section>
 ${String(id)==='2'?assistantLinksHTML(pos+1):''}
 <section><h3>Lecturas recomendadas</h3><p>La actividad incluye la consulta del apartado señalado en la lectura principal. La lectura de ampliación permite continuar el análisis después del taller.</p>${u.reads.map((k,i)=>{
  const r=contenido.readings[k];
  return `<article class="reading reference-card"><p class="eyebrow">${i===0?'Lectura principal':'Lectura de ampliación'}</p><h4>${title(r.title)}</h4>${paragraphs(r.citation)}<p><strong>Orientación de lectura</strong></p>${paragraphs(u.reading_hints?.[k]||r.hint)}<p><strong>Apartado de consulta</strong></p>${paragraphs(u.reading_locators?.[k]||r.locator)}<p>${link(r.url,'Consultar el texto completo')}</p><p>${link(r.library_url,'Acceder a '+r.platform+' desde la Biblioteca')}</p><p><a href="#fuente-${esc(k)}">Consultar la ficha de esta lectura</a></p></article>`;
 }).join('')}<p>Las lecturas se consultan en sus fuentes. Las prácticas utilizan los casos de simulación incluidos en el taller.</p></section>
 <section><h3>Video de apoyo</h3><h4>${esc(v.title)}</h4><p>${esc(v.origin)} · ${esc(v.language)}</p>${paragraphs(u.focus)}${paragraphs(v.note)}${yt?`<button id="play-video" data-youtube="${yt[1]}">Reproducir el video</button><div id="video-frame"></div>`:''}<p>${link(v.url,yt?'Abrir el video en YouTube':'Abrir la página con videos')}</p><p>La demostración escrita permite trabajar el caso en español sin reproducir el video.</p><p>${link(v.support,'Consultar la guía de apoyo')}</p></section>`;
}

export function resourcesHTML(){
 return `<section id="herramientas"><h2>Herramientas para practicar con acceso gratuito</h2><p>Estas consultas se pueden realizar sin pagar ni activar una prueba temporal. Elija el recurso que responda a su pregunta. Los buscadores bibliográficos sirven para localizar publicaciones. Para comprobar una afirmación, consulte el pasaje que la respalda.</p><p>Utilice términos de búsqueda o datos bibliográficos. Si una revista restringe el acceso, puede acudir a los textos abiertos que acompañan cada actividad. Las prácticas no requieren enviar artículos ni documentos de empresas.</p><div class="tool-grid">${contenido.tools.map(t=>`<article class="tool-card"><h3>${esc(t.name)}</h3>${paragraphs(t.use)}<h4>Consulta para practicar</h4>${paragraphs(t.example)}${paragraphs(t.limit)}<p><a class="button" href="${esc(t.url)}" target="_blank" rel="noopener noreferrer">Abrir ${esc(t.name)}</a></p><p>${link(t.source,'Guía de uso de '+t.name)}</p></article>`).join('')}</div></section>`;
}

export function bibliographyHTML(){
 return `<section id="biblioteca"><h2>Consulta en la Biblioteca</h2><p>La Biblioteca de la Universidad del Valle ofrece un catálogo de recursos electrónicos. Las fichas del taller incluyen enlaces directos a las lecturas de acceso abierto.</p><p>${link(libraryURL,'Abrir la lista de bases de datos de la Biblioteca')}</p><p>Localice la plataforma indicada en cada ficha y busque el documento por su título o DOI. Fuera del campus, el acceso institucional puede solicitar las credenciales de la Biblioteca. Cada ficha ofrece también un enlace al texto de acceso abierto.</p><p>${link('https://biblioteca.univalle.edu.co/solicitud-acceso-remoto','Información sobre el acceso remoto')}</p><p>Las lecturas están en inglés. Las fichas ofrecen una síntesis en español y un localizador para consultar el apartado pertinente. Las afirmaciones del artículo se comprueban en su texto.</p><p>Para comprobar los datos de una referencia, busque el título o el DOI en Crossref y compárelos con el artículo publicado. El DOI identifica la obra y no acredita por sí mismo su indexación.</p><p>${link('https://search.crossref.org/','Comprobar una referencia en Crossref')}</p></section>
 <section id="lecturas"><h2>Fichas de las lecturas</h2>${Object.entries(contenido.readings).map(([key,r])=>`<article class="reference-card" id="fuente-${esc(key)}"><h3>${title(r.title)}</h3>${paragraphs(r.citation)}<h4>Dónde consultar</h4>${paragraphs(r.locator)}<h4>Síntesis para el taller</h4>${paragraphs(r.takeaway)}<h4>Alcance de la lectura</h4>${paragraphs(r.scope)}<p>${link(r.url,'Texto completo de acceso abierto')}</p><p>${link('https://doi.org/'+r.doi,'Identificador persistente del documento')}</p><p>${link(r.library_url,'Acceder a '+r.platform+' desde la Biblioteca')}</p>${r.repository_url&&r.repository_url!==r.url?`<p>${link(r.repository_url,'Versión en PubMed Central')}</p>`:''}<p>${Object.entries(contenido.courses).flatMap(([cid,c])=>c.units.flatMap((u,i)=>u.reads?.includes(key)?[`<a href="taller-${cid}.html#unidad-${i+1}">Taller ${cid} · Lectura ${i+1}</a>`]:[])).join(' · ')}</p></article>`).join('')}</section>`;
}

export function headerHTML(user=null){return `<header><img src="media/logo-univalle.jpg" alt="Universidad del Valle" width="424" height="51"><nav aria-label="Navegación"><a href="index.html">Inicio</a><a href="taller-1.html">Taller 1</a><a href="taller-2.html">Taller 2</a><a href="#herramientas">Herramientas</a><a href="#biblioteca">Biblioteca</a>${user?.role==='admin'?'<a href="administracion.html">Administración</a>':''}</nav>${user?`<div class="account-bar"><span>${esc(user.name)} <small>Usuario ${esc(user.username)}</small></span><a href="acceso.html?password=1&amp;next=%2Faula%2Findex.html">Mi contraseña</a><button id="logout" class="button-secondary" type="button">Cerrar sesión</button></div>`:''}</header>`;}

export function footerHTML(){return `<footer><p>Facultad de Ciencias de la Administración · Universidad del Valle</p><p>Material preparado a partir de las orientaciones de Diana Lorena Pineda Ospina. Elaboración con apoyo de inteligencia artificial.</p><details><summary>Sobre el registro de lectura</summary><p>La cuenta conserva los apartados abiertos y aquellos cuyo final se ha mostrado en pantalla. El registro no incluye respuestas ni tiempos de consulta. El recorrido en pantalla no acredita comprensión. El alojamiento y los recursos externos aplican sus políticas de privacidad.</p></details><p>Si necesita una cuenta o recuperar el acceso, escriba a <a href="mailto:ia.hub@correounivalle.edu.co">ia.hub@correounivalle.edu.co</a> para contactar con la persona que administra los talleres.</p></footer>`;}

export function navigationHTML(id){return contenido.courses[id].units.map((u,i)=>`<a href="#unidad-${i+1}" data-unit="${i}">${i+1}. ${esc(u.title)}<small>${u.minutes} minutos previstos</small></a>`).join('');}
