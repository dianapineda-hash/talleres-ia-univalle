import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {accountHTML} from './administracion.js';
import {safeNext} from './acceso.js';

test('la ficha muestra identidad y estado sin exponer contraseñas',()=>{
  const student={name:'<img src=x onerror=alert(1)>',username:'a&b',email:'<img src=x>@example.org',password:'clave-que-no-debe-mostrarse',active:true,mustChangePassword:true};
  const html=accountHTML(student);
  assert.ok(html.includes('&lt;img'));assert.ok(!html.includes('<img src=x'));
  assert.ok(html.includes('a&amp;b'));assert.ok(html.includes('Correo: &lt;img src=x&gt;@example.org'));
  assert.ok(html.includes('Cuenta: activa.'));assert.ok(html.includes('Cambio de contraseña pendiente: Sí.'));
  assert.ok(html.includes('id="reset-password"'));assert.ok(html.includes('id="toggle-active"'));
  assert.ok(!html.includes(student.password));
});
test('acepta cuentas anteriores sin correo',()=>{
  for(const email of [null,undefined,'']){
    const html=accountHTML({name:'Participante',username:'participante',email,active:false});
    assert.ok(html.includes('Correo: No registrado'));
    assert.ok(html.includes('Cuenta: desactivada.'));assert.ok(html.includes('Activar cuenta'));
  }
});
test('no consulta ni representa datos de recorrido recibidos por error',()=>{
  const student={name:'Participante',username:'participante',active:true};
  Object.defineProperty(student,'progress',{get(){throw new Error('No debe consultar el recorrido');}});
  const html=accountHTML(student);
  assert.ok(!/CSV|PDF|Respuesta|minutos|certific|report-course|print-report|export-report/i.test(html));
  const source=readFileSync(new URL('./administracion.js',import.meta.url),'utf8');
  assert.ok(!/aula-contenido|studentCSV|courseProgress|reportHTML|window\.print|createObjectURL|\/progress|\/pulse/.test(source));
  const page=readFileSync(new URL('./administracion.html',import.meta.url),'utf8');
  assert.ok(page.includes('No se registran respuestas ni tiempo de navegación.'));
  assert.ok(!/consultar su avance|report-panel|empty-report|CSV|PDF/.test(page));
});
test('retorno de ingreso restringido a páginas locales del aula',()=>{
  const origin='https://ia-hub-univalle.onrender.com';
  assert.equal(safeNext('/aula/taller-1.html#unidad-6',origin),'/aula/taller-1.html#unidad-6');
  for(const value of ['https://evil.example','//evil.example','/aula/../../private','/aula/\\evil','/aula/acceso.html','/aula/api/session','/otra-pagina',null])assert.equal(safeNext(value,origin),null);
});
test('conserva el apartado que el navegador hereda durante el ingreso',()=>{
  const origin='https://ia-hub-univalle.onrender.com';
  assert.equal(safeNext('/aula/taller-2.html',origin,'#unidad-5'),'/aula/taller-2.html#unidad-5');
  assert.equal(safeNext('/aula/taller-2.html#unidad-3',origin,'#unidad-5'),'/aula/taller-2.html#unidad-3');
  for(const fragment of ['#unidad-8','#unidad-01','#herramientas','#unidad-1?next=outside'])assert.equal(safeNext('/aula/taller-2.html',origin,fragment),'/aula/taller-2.html');
});
