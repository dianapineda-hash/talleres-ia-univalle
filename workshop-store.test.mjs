import test from 'node:test';
import assert from 'node:assert/strict';
import {WorkshopStore} from './workshop-store.mjs';

function fixture(){
 const calls=[],transactions=[];
 const query={query(text,values){calls.push({text,values});return Promise.resolve(text.startsWith('INSERT INTO workshop_users')?[{id:values[0],email:values[9]}]:[])},async transaction(statements){transactions.push(statements);return Promise.all(statements)}};
 return {calls,transactions,store:new WorkshopStore(null,{query})};
}

test('El almacenamiento conserva correo normalizado o null y rechaza valores inválidos',async()=>{
 const f=fixture(),base={id:'test-user',username:'prueba',name:'Participante de prueba',salt:'test-salt',hash:'test-hash'};
 const record=await f.store.createUser({...base,email:' Docente@Example.TEST '});assert.equal(record.email,'docente@example.test');assert.equal(f.calls[0].values[9],'docente@example.test');assert.match(f.calls[0].text,/version,email\) VALUES\([^)]*\$10\)/);
 for(const email of [undefined,null,'','  '])assert.equal((await f.store.createUser({...base,email})).email,null);
 const boundary='a'.repeat(244)+'@mail.test';assert.equal((await f.store.createUser({...base,email:boundary})).email,boundary);
 const count=f.calls.length;for(const email of [3,{},'invalid','a b@mail.test',boundary+'x'])await assert.rejects(f.store.createUser({...base,email}),{status:400});assert.equal(f.calls.length,count,'La validación debe ocurrir antes de consultar la base.');
});

test('Consultas de identidad incluyen correo; readiness exige las migraciones aplicadas',async()=>{
 const f=fixture();await f.store.findUser(' PRUEBA ');await f.store.userById('test-user');await f.store.listStudents();await f.store.ready();
 assert.deepEqual(f.calls[0].values,['prueba']);for(const call of f.calls.slice(0,4))assert.match(call.text,/\bemail\b/);
 assert.match(f.calls[4].text,/SELECT course, unit, completed, completion_source FROM workshop_reading LIMIT 1/);
 assert.doesNotMatch(f.calls[2].text,/\bsalt\b|\bhash\b/);
});

test('Las migraciones numeradas se ejecutan ordenadas en una transacción',async()=>{
 const f=fixture();await f.store.migrate();assert.equal(f.transactions.length,1);assert.equal(f.calls.length,6);assert.match(f.calls[0].text,/^CREATE TABLE IF NOT EXISTS workshop_users/);assert.match(f.calls[1].text,/^CREATE TABLE IF NOT EXISTS workshop_progress/);assert.match(f.calls[2].text,/^ALTER TABLE workshop_users\s+ADD COLUMN IF NOT EXISTS email text/);assert.match(f.calls[2].text,/char_length\(email\) <= 254/);
 assert.match(f.calls[3].text,/^CREATE TABLE IF NOT EXISTS workshop_reading/);assert.match(f.calls[3].text,/PRIMARY KEY \(user_id, course, unit\)/);assert.match(f.calls[3].text,/unit <> 4/);assert.doesNotMatch(f.calls[3].text,/seconds|timestamp|completed|answer|created_at|updated_at/);
 assert.match(f.calls[4].text,/^ALTER TABLE workshop_reading\s+ADD COLUMN IF NOT EXISTS completed boolean NOT NULL DEFAULT false$/);assert.doesNotMatch(f.calls[4].text,/UPDATE|DEFAULT true/);
 assert.match(f.calls[5].text,/^ALTER TABLE workshop_reading\s+ADD COLUMN IF NOT EXISTS completion_source text/);assert.match(f.calls[5].text,/completed AND completion_source IN \('end_of_section', 'admin_confirmation'\)/);
 await f.store.migrate();assert.equal(f.transactions.length,2);assert.deepEqual(f.calls.slice(0,6),f.calls.slice(6));
});

test('Recepción utiliza una tabla aparte, parámetros e inserción idempotente',async()=>{
 const f=fixture();await f.store.reading('test-user');await f.store.markReading('test-user',2,7);await f.store.markReading('test-user',2,7);
 assert.match(f.calls[0].text,/^SELECT course, unit, completed, completion_source AS "completionSource" FROM workshop_reading WHERE user_id=\$1 ORDER BY course, unit$/);assert.deepEqual(f.calls[0].values,['test-user']);
 assert.match(f.calls[1].text,/ON CONFLICT\(user_id,course,unit\) DO NOTHING RETURNING course, unit, completed, completion_source AS "completionSource"$/);assert.deepEqual(f.calls[1].values,['test-user',2,7]);assert.deepEqual(f.calls[1],f.calls[2]);
 for(const call of f.calls)assert.doesNotMatch(call.text,/workshop_progress|seconds|timestamp|answer|created_at|updated_at/);
 const count=f.calls.length;for(const [course,unit]of [[3,1],[1,4],[2,0],[1,8],['1',1],[1,'1']])await assert.rejects(f.store.markReading('test-user',course,unit),{status:400});assert.equal(f.calls.length,count);
});

test('Finalización conserva la fuente anterior y abrir nunca degrada el estado',async()=>{
 const f=fixture();await f.store.markCompletedReading('test-user',2,7);await f.store.markReading('test-user',2,7);
 assert.match(f.calls[0].text,/INSERT INTO workshop_reading\(user_id,course,unit,completed,completion_source\) VALUES\(\$1,\$2,\$3,true,'end_of_section'\)/);assert.match(f.calls[0].text,/DO UPDATE SET completed=true, completion_source=CASE WHEN workshop_reading.completed THEN workshop_reading.completion_source ELSE 'end_of_section' END/);assert.deepEqual(f.calls[0].values,['test-user',2,7]);
 assert.match(f.calls[1].text,/ON CONFLICT\(user_id,course,unit\) DO NOTHING/);assert.doesNotMatch(f.calls[1].text,/UPDATE|SET completed|completed\) VALUES/);
 for(const call of f.calls)assert.doesNotMatch(call.text,/workshop_progress|seconds|timestamp|answer|created_at|updated_at/);
 const count=f.calls.length;for(const [course,unit]of [[3,1],[1,4],[2,0],[1,8],['1',1],[1,'1']])await assert.rejects(f.store.markCompletedReading('test-user',course,unit),{status:400});assert.equal(f.calls.length,count);
});
