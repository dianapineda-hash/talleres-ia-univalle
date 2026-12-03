import {apiRequest, escapeHTML as esc} from './acceso.js';
import {contenido} from './aula-contenido.js';

export function readingSummary(student, courseId) {
  const course = contenido.courses[courseId];
  if (!course) throw new Error('Taller desconocido.');
  const records = new Map();
  for (const item of Array.isArray(student.reading) ? student.reading : []) {
    if (item && String(item.course) === String(courseId) && Number.isInteger(item.unit)) {
      const previous = records.get(item.unit);
      const incomingSource = item.completed === true && ['end_of_section','admin_confirmation'].includes(item.completionSource) ? item.completionSource : null;
      const completed = previous?.completed === true || item.completed === true;
      const completionSource = previous?.completionSource === 'admin_confirmation' || incomingSource === 'admin_confirmation' ? 'admin_confirmation' : previous?.completionSource || incomingSource;
      records.set(item.unit, {completed,completionSource});
    }
  }
  const items = course.units.map((unit,index) => {
    const opened = records.has(index+1), record = records.get(index+1), completed = record?.completed === true;
    const completionSource = completed ? record.completionSource : null;
    const confirmation = !completed ? 'Pendiente' : completionSource === 'admin_confirmation' ? 'Administración' : completionSource === 'end_of_section' ? 'Final del apartado' : 'No informada';
    return {unit:index+1,title:unit.title,pause:!!unit.pause,opened,completed,completionSource,confirmation,status:completed ? 'Finalizado' : opened ? 'En lectura' : 'Pendiente'};
  }).filter(item => !item.pause);
  const count = items.filter(item => item.completed).length;
  const openedCount = items.filter(item => item.opened).length;
  return {courseId:String(courseId),title:course.title,items,count,openedCount,total:items.length,status:count === items.length ? 'Finalizado' : openedCount > 0 ? 'En curso' : 'Pendiente'};
}

export function csvCell(value) {
  let text = String(value ?? '');
  if (/^[\s\uFEFF]*[=+@-]/u.test(text) || /^[\t\r\n]/.test(text)) text = "'"+text;
  return '"'+text.replace(/"/g,'""')+'"';
}

export function receiptCSV(student) {
  const rows = [['Estudiante','Usuario','Correo','Taller','Nombre del taller','Apartado','Contenido','Estado del apartado','Confirmación']];
  for (const courseId of Object.keys(contenido.courses)) {
    const summary = readingSummary(student,courseId);
    for (const item of summary.items) rows.push([student.name,student.username,student.email ?? '',courseId,summary.title,item.unit,item.title,item.status,item.confirmation]);
  }
  return '\uFEFF'+rows.map(row => row.map(csvCell).join(';')).join('\r\n');
}

function receptionHTML(student) {
  return `<h2>Constancia de recorrido de contenidos</h2><p>La finalización se registra al llegar al final del apartado; las correcciones confirmadas por la administración se identifican en la constancia.</p>${Object.keys(contenido.courses).map(courseId => {
    const summary = readingSummary(student,courseId);
    return `<section class="report-course"><p class="eyebrow">Taller ${esc(courseId)}</p><h2>${esc(summary.title)}</h2><p><strong>${esc(summary.status)}</strong></p><p>${summary.count} de ${summary.total} apartados finalizados.</p><div class="table-wrap"><table><caption>Estado de los contenidos</caption><thead><tr><th scope="col">Apartado</th><th scope="col">Contenido</th><th scope="col">Estado</th><th scope="col">Confirmación</th></tr></thead><tbody>${summary.items.map(item => `<tr><th scope="row">${item.unit}</th><td>${esc(item.title)}</td><td>${esc(item.status)}</td><td>${esc(item.confirmation)}</td></tr>`).join('')}</tbody></table></div></section>`;
  }).join('')}`;
}

export function accountHTML(student) {
  return `<div class="print-only"><img src="media/logo-univalle.jpg" alt="Universidad del Valle" width="424" height="51"><p>IA Hub · Talleres para investigadores</p></div><div class="report-identity"><h2>${esc(student.name)}</h2><p>Usuario: <strong>${esc(student.username)}</strong></p><p>Correo: ${esc(student.email || 'No registrado')}</p><p class="no-print">Cuenta: ${student.active ? 'activa' : 'desactivada'}.</p><p class="no-print">Cambio de contraseña pendiente: ${student.mustChangePassword ? 'Sí' : 'No'}.</p></div><div class="admin-actions no-print"><button type="button" id="print-reception">Imprimir o guardar PDF</button><button type="button" id="export-reception" class="secondary">Descargar CSV</button><button type="button" id="reset-password" class="secondary">Restablecer contraseña</button><button type="button" id="toggle-active" class="secondary">${student.active ? 'Desactivar' : 'Activar'} cuenta</button></div><p class="aside no-print">Para guardar la constancia en PDF, elija esa opción en la ventana de impresión. Desactive «Encabezados y pies de página» para excluir la fecha y la dirección web que añade el navegador.</p>${receptionHTML(student)}`;
}

async function startAdmin() {
  const status=document.querySelector('#admin-status'), content=document.querySelector('#admin-content');
  const account=document.querySelector('#account-panel'), list=document.querySelector('#student-list');
  let students=[], selectedId=null;
  const message=(text,error=false)=>{status.textContent=text;status.classList.toggle('error',error)};
  const login=()=>location.replace('/aula/acceso.html?next='+encodeURIComponent('/aula/administracion.html'));
  const showError=error=>{
    if(error.status===401 || error.code==='PASSWORD_CHANGE_REQUIRED') {login();return;}
    message(error.status===409?'Ese usuario ya está registrado. Elija otro nombre de usuario.':'No fue posible completar la solicitud. Revise los datos e intente de nuevo.',true);
  };
  function hideCredential() {
    document.querySelector('#credential-panel').hidden=true;
    document.querySelector('#credential-value').textContent='';
    document.querySelector('#credential-user').textContent='';
  }
  function showCredential(user,password) {
    document.querySelector('#credential-user').textContent=user.name+' · Usuario: '+user.username;
    document.querySelector('#credential-value').textContent=password;
    document.querySelector('#credential-panel').hidden=false;
    document.querySelector('#credential-panel').scrollIntoView({block:'center',behavior:'smooth'});
  }
  function renderList() {
    const term=document.querySelector('#student-search').value.trim().toLocaleLowerCase('es');
    const filtered=students.filter(student=>(student.name+' '+student.username+' '+(student.email || '')).toLocaleLowerCase('es').includes(term));
    document.querySelector('#student-count').textContent=filtered.length+' de '+students.length+' cuentas';
    list.innerHTML=filtered.length ? filtered.map(student=>`<li><button type="button" data-student="${esc(student.id)}" aria-current="${String(student.id)===String(selectedId)}"><strong>${esc(student.name)}</strong><span>${esc(student.username)} · ${student.active?'Activa':'Desactivada'}</span>${student.email?`<span>${esc(student.email)}</span>`:''}</button></li>`).join('') : '<li>No hay estudiantes que coincidan con la búsqueda.</li>';
  }
  function renderAccount() {
    const student=students.find(item=>String(item.id)===String(selectedId));
    account.hidden=!student;document.querySelector('#empty-account').hidden=!!student;
    account.innerHTML=student?accountHTML(student):'';
  }
  async function refresh() {
    const result=await apiRequest('/admin/students');
    students=Array.isArray(result.students)?result.students:[];
    renderList();renderAccount();
  }
  list.addEventListener('click',event=>{
    const button=event.target.closest('[data-student]');if(!button)return;
    hideCredential();selectedId=button.dataset.student;renderList();renderAccount();account.focus({preventScroll:true});
  });
  document.querySelector('#student-search').addEventListener('input',renderList);
  document.querySelector('#refresh-students').addEventListener('click',async event=>{
    event.currentTarget.disabled=true;
    try{await refresh();message('Recepción de contenidos actualizada.')}catch(error){showError(error)}finally{document.querySelector('#refresh-students').disabled=false;}
  });
  document.querySelector('#student-form').addEventListener('submit',async event=>{
    event.preventDefault();const form=event.currentTarget,button=form.querySelector('button');button.disabled=true;hideCredential();
    try{
      const {user,password}=await apiRequest('/admin/students',{method:'POST',body:{username:document.querySelector('#student-username').value.trim().toLowerCase(),name:document.querySelector('#student-name').value.trim(),email:document.querySelector('#student-email').value.trim() || null}});
      selectedId=user.id;form.reset();showCredential(user,password);message('Cuenta creada. Entregue la contraseña temporal al estudiante.');
      try{await refresh()}catch{message('La cuenta fue creada. Pulse «Actualizar recepción» para consultar la lista.',true)}
    }catch(error){showError(error)}finally{button.disabled=false;}
  });
  account.addEventListener('click',async event=>{
    const button=event.target.closest('button');if(!button)return;
    const student=students.find(item=>String(item.id)===String(selectedId));if(!student)return;
    if(button.id==='print-reception'){window.print();return;}
    if(button.id==='export-reception'){
      const url=URL.createObjectURL(new Blob([receiptCSV(student)],{type:'text/csv;charset=utf-8;'}));
      const anchor=document.createElement('a');anchor.href=url;anchor.download='recorrido-contenidos-'+student.username.replace(/[^a-z0-9._-]/gi,'_')+'.csv';anchor.click();setTimeout(()=>URL.revokeObjectURL(url),1000);return;
    }
    if(button.id==='reset-password'){
      if(!window.confirm('¿Restablecer la contraseña de '+student.name+'? La persona deberá ingresar con una contraseña temporal y cambiarla.'))return;
      button.disabled=true;hideCredential();
      try{
        const {password}=await apiRequest('/admin/students/'+encodeURIComponent(student.id)+'/reset',{method:'POST',body:{}});
        showCredential(student,password);message('Contraseña restablecida. Entregue la contraseña temporal al estudiante.');
        try{await refresh()}catch{message('La contraseña fue restablecida. Pulse «Actualizar recepción» para consultar el estado.',true)}
      }catch(error){showError(error)}finally{button.disabled=false;}
    }
    if(button.id==='toggle-active'){
      const active=!student.active;
      if(!window.confirm((active?'¿Activar':'¿Desactivar')+' la cuenta de '+student.name+'?'))return;
      button.disabled=true;hideCredential();
      try{
        await apiRequest('/admin/students/'+encodeURIComponent(student.id),{method:'PATCH',body:{active}});
        student.active=active;renderList();renderAccount();message(active?'Cuenta activada.':'Cuenta desactivada.');
      }catch(error){showError(error)}finally{button.disabled=false;}
    }
  });
  document.querySelector('#hide-credential').addEventListener('click',hideCredential);
  document.querySelector('#copy-credential').addEventListener('click',async()=>{
    try{await navigator.clipboard.writeText(document.querySelector('#credential-value').textContent);message('Contraseña copiada.')}catch{message('Seleccione la contraseña y use la función de copiar de su navegador.',true)}
  });
  document.querySelector('#admin-logout').addEventListener('click',async()=>{
    try{await apiRequest('/logout',{method:'POST',body:{}});hideCredential();location.replace('/aula/acceso.html')}catch(error){showError(error)}
  });
  try{
    const {user}=await apiRequest('/session');
    if(!user || user.mustChangePassword){login();return;}
    if(user.role!=='admin'){message('Esta sección requiere una cuenta de administración.',true);return;}
    document.querySelector('#admin-user').textContent='Cuenta: '+user.name;
    content.hidden=false;await refresh();message('');
  }catch(error){showError(error)}
}

if(typeof document!=='undefined' && document.body.dataset.page==='admin')startAdmin();
