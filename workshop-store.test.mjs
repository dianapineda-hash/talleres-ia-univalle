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

test('Consultas de identidad incluyen correo; readiness exige la migración aplicada',async()=>{
 const f=fixture();await f.store.findUser(' PRUEBA ');await f.store.userById('test-user');await f.store.listStudents();await f.store.ready();
 assert.deepEqual(f.calls[0].values,['prueba']);for(const call of f.calls)assert.match(call.text,/\bemail\b/);
 assert.doesNotMatch(f.calls[2].text,/\bsalt\b|\bhash\b/);
});

test('Las migraciones numeradas se ejecutan ordenadas en una transacción',async()=>{
 const f=fixture();await f.store.migrate();assert.equal(f.transactions.length,1);assert.equal(f.calls.length,3);assert.match(f.calls[0].text,/^CREATE TABLE IF NOT EXISTS workshop_users/);assert.match(f.calls[1].text,/^CREATE TABLE IF NOT EXISTS workshop_progress/);assert.match(f.calls[2].text,/^ALTER TABLE workshop_users\s+ADD COLUMN IF NOT EXISTS email text/);assert.match(f.calls[2].text,/char_length\(email\) <= 254/);
 await f.store.migrate();assert.equal(f.transactions.length,2);assert.deepEqual(f.calls.slice(0,3),f.calls.slice(3));
});
