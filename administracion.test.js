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
test('la finalización exige seis estados completed true y excluye pausa o duplicados',()=>{
  const student={reading:[{course:1,unit:1,completed:true},{course:1,unit:1,completed:false},{course:1,unit:2,completed:true},{course:1,unit:3,completed:true},{course:1,unit:4,completed:true},{course:1,unit:5,completed:true},{course:1,unit:6,completed:true},{course:1,unit:7,completed:false},{course:1,unit:99,completed:true},{course:2,unit:7,completed:true},null]};
  const partial=readingSummary(student,1);
  assert.equal(partial.count,5);assert.equal(partial.total,6);assert.equal(partial.openedCount,6);assert.equal(partial.status,'En curso');
  assert.deepEqual(partial.items.map(item=>item.unit),[1,2,3,5,6,7]);
  assert.equal(partial.items.find(item=>item.unit===7).status,'En lectura');
  student.reading.push({course:1,unit:7,completed:true});
  assert.equal(readingSummary(student,1).status,'Finalizado');
  assert.equal(readingSummary(student,1).count,6);
  assert.equal(readingSummary({},2).status,'Pendiente');
});
test('doce aperturas anteriores no se convierten en finalización',()=>{
  const student={reading:[1,2].flatMap(course=>[1,2,3,5,6,7].map(unit=>({course,unit})))};
  for(const course of [1,2]){
    const summary=readingSummary(student,course);
    assert.equal(summary.count,0);assert.equal(summary.openedCount,6);assert.equal(summary.status,'En curso');
    assert.ok(summary.items.every(item=>item.opened&&!item.completed&&item.status==='En lectura'));
  }
  student.reading[0].completed='true';
  assert.equal(readingSummary(student,1).count,0);
  assert.ok(!receiptCSV(student).includes('"Finalizado"'));
});
test('la constancia contiene ambos talleres y no incorpora fechas o contraseñas',()=>{
  const student={name:'Participante',username:'participante',email:'persona@example.org',password:'CLAVE_PRIVADA',createdAt:'2040-12-03T10:59:59Z',reading:[{course:2,unit:3,completed:true,openedAt:'2040-12-03T10:59:59Z'},{course:2,unit:5,completed:false}]};
  const html=accountHTML(student),csv=receiptCSV(student);
  assert.equal((html.match(/class="report-course"/g)||[]).length,2);
  assert.ok(html.includes('Constancia de recorrido de contenidos'));
  assert.ok(html.includes('1 de 6 apartados finalizados.'));
  assert.ok(html.includes('«Verificado» indica que existe un registro de finalización confirmado.'));
  assert.equal(csv.split('\r\n').length,13);
  assert.ok(csv.includes('"persona@example.org"'));
  assert.ok(csv.includes('"Finalizado"'));assert.ok(csv.includes('"En lectura"'));assert.ok(csv.includes('"Pendiente"'));
  assert.ok(!csv.includes('Fecha')&&!csv.includes('Tiempo')&&!csv.includes('Respuesta'));
  for(const output of [html,csv]){assert.ok(!output.includes(student.password));assert.ok(!output.includes(student.createdAt));}
});
test('presenta las finalizaciones confirmadas como verificadas y conserva su procedencia',()=>{
  const marker='2050-10-12T08:30:00Z';
  const student={name:'Participante',username:'participante',reading:[
    {course:1,unit:1,completed:true,completionSource:'admin_confirmation',completedAt:marker},
    {course:1,unit:1,completed:true,completionSource:'end_of_section'},
    {course:1,unit:2,completed:true,completionSource:'end_of_section'},
    {course:1,unit:3,completed:false,completionSource:'admin_confirmation'},
    {course:1,unit:5,completed:true,completionSource:'<script>alert(1)</script>'}
  ]};
  const summary=readingSummary(student,1);
  assert.equal(summary.items[0].confirmation,'Verificado');
  assert.equal(summary.items[0].completionSource,'admin_confirmation');
  assert.equal(summary.items[1].confirmation,'Verificado');
  assert.equal(summary.items[1].completionSource,'end_of_section');
  assert.equal(summary.items[2].confirmation,'Pendiente');
  assert.equal(summary.items[3].confirmation,'No informada');
  assert.equal(summary.items[3].completionSource,null);
  const html=accountHTML(student),csv=receiptCSV(student);
  assert.equal((html.match(/<td>Verificado<\/td>/g)||[]).length,2);
  assert.ok(csv.includes('"Confirmación"'));assert.equal((csv.match(/"Verificado"/g)||[]).length,2);
  for(const output of [html,csv]){assert.ok(!output.includes('Administración'));assert.ok(!output.includes('Final del apartado'));}
  for(const output of [html,csv]){assert.ok(!output.includes('<script>'));assert.ok(!output.includes(marker));}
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
