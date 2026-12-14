import {ejemploAsistente} from './aula-ejemplo-datos.js';

const escapeHTML=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const fieldLabels=new Set(['Diseño y participantes','Diseño y unidades','Medidas','Contenido','Resultado','Alcance']);
const paragraphs=text=>String(text).split(/\n\s*\n/).filter(Boolean).map(part=>fieldLabels.has(part)?`<p class="assistant-field"><strong>${escapeHTML(part)}</strong></p>`:`<p>${escapeHTML(part)}</p>`).join('');
const externalLink=(url,label)=>`<a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(label)} ↗</a>`;

export function comparisonFigure(caption, rows){
 return `<figure class="comparison"><figcaption>${escapeHTML(caption)}</figcaption><ul>${rows.map(([label,n,d,series])=>{
  const rate=100*n/d;
  return `<li><span>${escapeHTML(label)}</span><svg aria-hidden="true" viewBox="0 0 100 10" preserveAspectRatio="none"><rect width="100" height="10" fill="#eaeaea"/><rect width="${rate}" height="10" fill="${series==='A'?'#c20e1a':'#333333'}"/></svg><strong>${rate} %</strong></li>`;
 }).join('')}</ul></figure>`;
}

export const assistantSections=ejemploAsistente.sections.map(({key,title,unit})=>({key,title,unit}));

function renderBlock(block,sectionKey,index){
 switch(block.type){
  case 'p':return paragraphs(block.text);
  case 'h3':return `<h4>${escapeHTML(block.text)}</h4>`;
  case 'box':return `<div class="case assistant-box"><h4>${escapeHTML(block.title)}</h4>${paragraphs(block.text)}</div>`;
  case 'table':return `<div class="table-wrap" role="region" aria-label="${escapeHTML(ejemploAsistente.sections.find(s=>s.key===sectionKey)?.title||'Tabla del ejemplo')}" tabindex="0"><table class="book-table" role="table"><thead role="rowgroup"><tr role="row">${block.headers.map(header=>`<th role="columnheader" scope="col">${escapeHTML(header)}</th>`).join('')}</tr></thead><tbody role="rowgroup">${block.rows.map(row=>`<tr role="row">${row.map((cell,i)=>`<td role="cell"><span class="column-label" aria-hidden="true">${escapeHTML(block.headers[i])}</span>${paragraphs(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  case 'scenario':return `<details><summary>${escapeHTML(block.title)}</summary>${paragraphs(block.text)}</details>`;
  case 'link':return `<p>${externalLink(block.url,block.label)}</p>`;
  case 'internal':return `<p><a href="#${escapeHTML(block.key)}">${escapeHTML(block.label)}</a></p>`;
  default:throw new Error(`Unsupported assistant block ${block.type} in ${sectionKey} at ${index}`);
 }
}

function renderBlocks(section){
 let html='';
 for(let index=0;index<section.blocks.length;index++){
  const block=section.blocks[index];
  if(block.type==='step'){
   const steps=[];
   while(index<section.blocks.length&&section.blocks[index].type==='step')steps.push(section.blocks[index++].text.replace(/^\d+\.\s*/,''));
   index--;
   html+=`<ol class="assistant-steps">${steps.map(step=>`<li>${escapeHTML(step)}</li>`).join('')}</ol>`;
  }else{
   if(section.key==='asistente-cuaderno'&&block.type==='internal'&&block.key==='asistente-matriz'){
    html+=comparisonFigure('Cuentas que volvieron a comprar en seis meses',[
     ['Entrega puntual',126,180,'A'],['Entrega con retraso',60,120,'B']
    ]);
   }
   html+=renderBlock(block,section.key,index);
  }
 }
 return html;
}

export function assistantLinksHTML(unit){
 const sections=assistantSections.filter(section=>Number(section.unit)===Number(unit));
 if(!sections.length)return '';
 return `<section class="assistant-unit-links"><h3>El asistente en esta actividad</h3><p>Consulte cómo se aplica este procedimiento en el ejemplo de Contraste.</p><ul>${sections.map(section=>`<li><a href="#${escapeHTML(section.key)}">${escapeHTML(section.title)}</a></li>`).join('')}</ul></section>`;
}

export function assistantHTML(sectionKeys){
 const allowed=sectionKeys===undefined?null:new Set(Array.isArray(sectionKeys)?sectionKeys:[sectionKeys]);
 const sections=ejemploAsistente.sections.filter(section=>!allowed||allowed.has(section.key));
 return `<section id="ejemplo-asistente" class="assistant-example" aria-labelledby="assistant-heading"><p class="eyebrow">Taller 2 · Ejemplo de apoyo</p><h2 id="assistant-heading">${escapeHTML(ejemploAsistente.title)}</h2>${paragraphs(ejemploAsistente.intro)}<p>El ejemplo forma parte de los seis apartados del segundo taller. Puede <a href="#asistente-local">comparar los resultados en el aula</a> sin abrir otra cuenta. Para probar el asistente, elija ChatGPT Gratis o el acceso gratuito de Gemini Notebook. Si alcanza un límite de uso, las fichas y las respuestas de referencia le permiten continuar aquí.</p><nav class="assistant-index" aria-label="Apartados del ejemplo"><ul>${sections.map(section=>`<li><a href="#${escapeHTML(section.key)}">${escapeHTML(section.title)}</a></li>`).join('')}</ul></nav>${sections.map(section=>`<section id="${escapeHTML(section.key)}" class="assistant-section" aria-labelledby="${escapeHTML(section.key)}-heading"><h3 id="${escapeHTML(section.key)}-heading">${escapeHTML(section.title)}</h3>${renderBlocks(section)}<p class="assistant-return"><a href="#unidad-${section.unit}">Volver al apartado ${section.unit} del taller</a> · <a href="#ejemplo-asistente">Volver al índice del ejemplo</a></p></section>`).join('')}</section>`;
}
