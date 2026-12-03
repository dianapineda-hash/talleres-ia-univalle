import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {accountHTML,readingSummary,receiptCSV,csvCell} from './administracion.js';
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
test('no consulta ni representa métricas antiguas recibidas por error',()=>{
  const student={name:'Participante',username:'participante',active:true};
  Object.defineProperty(student,'progress',{get(){throw new Error('No debe consultar el recorrido');}});
  const html=accountHTML(student);
  assert.ok(!/Respuesta registrada|Tiempo registrado|minutos acumulados|calificaci|asistencia|certific/i.test(html));
  const source=readFileSync(new URL('./administracion.js',import.meta.url),'utf8');
  assert.ok(!/studentCSV|courseProgress|reportHTML|\/progress|\/pulse/.test(source));
  const page=readFileSync(new URL('./administracion.html',import.meta.url),'utf8');
  assert.ok(page.includes('No se registran respuestas ni tiempo de navegación.'));
  assert.ok(!/consultar su avance|report-panel|empty-report/.test(page));
});
test('la recepción completa exige los seis apartados y excluye pausa o duplicados',()=>{
  const student={reading:[{course:1,unit:1},{course:1,unit:1},{course:1,unit:2},{course:1,unit:3},{course:1,unit:4},{course:1,unit:5},{course:1,unit:6},{course:1,unit:99},{course:2,unit:7},null]};
  const partial=readingSummary(student,1);
  assert.equal(partial.count,5);assert.equal(partial.total,6);assert.equal(partial.status,'Recepción parcial');
  assert.deepEqual(partial.items.map(item=>item.unit),[1,2,3,5,6,7]);
  student.reading.push({course:1,unit:7});
  assert.equal(readingSummary(student,1).status,'Recepción completa');
  assert.equal(readingSummary(student,1).count,6);
  assert.equal(readingSummary({},2).status,'Sin aperturas');
});
test('la constancia contiene ambos talleres y no incorpora fechas o contraseñas',()=>{
  const student={name:'Participante',username:'participante',email:'persona@example.org',password:'CLAVE_PRIVADA',createdAt:'2040-12-03T10:59:59Z',reading:[{course:2,unit:3,openedAt:'2040-12-03T10:59:59Z'}]};
  const html=accountHTML(student),csv=receiptCSV(student);
  assert.equal((html.match(/class="report-course"/g)||[]).length,2);
  assert.ok(html.includes('Constancia de recepción de contenidos'));
  assert.ok(html.includes('1 de 6 apartados abiertos.'));
  assert.equal(csv.split('\r\n').length,13);
  assert.ok(csv.includes('"persona@example.org"'));
  assert.ok(!csv.includes('Fecha')&&!csv.includes('Tiempo')&&!csv.includes('Respuesta'));
  for(const output of [html,csv]){assert.ok(!output.includes(student.password));assert.ok(!output.includes(student.createdAt));}
});
test('el CSV protege datos de cuenta frente a fórmulas',()=>{
  assert.equal(csvCell('a"b'),'"a""b"');
  const csv=receiptCSV({name:'=1+1',username:'participante',email:'=formula@example.org'});
  assert.ok(csv.includes('"\'=1+1"'));assert.ok(csv.includes('"\'=formula@example.org"'));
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
