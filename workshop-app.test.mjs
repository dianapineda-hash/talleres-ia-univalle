import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import {passwordRecord,passwordMatches} from './workshop-crypto.mjs';
import {createWorkshopApp} from './workshop-app.mjs';

const initial='Clave de prueba para talleres 7341';
const changed='Otra clave de prueba para talleres 9264';
const copy=value=>structuredClone(value);
class MemoryStore{
 constructor(users){this.users=new Map(users.map(u=>[u.id,copy(u)]));this.records=new Map();this.progressCalls={read:0,write:0,seconds:0};this.readings=new Map();this.readingCalls={read:0,write:0};this.failReadingRead=false;this.failReadingWrite=false;this.failRead=false}
 async findUser(username){if(this.failRead)throw Error('PRIVATE DATABASE ERROR');return copy([...this.users.values()].find(u=>u.username===username))}
 async userById(id){if(this.failRead)throw Error('PRIVATE DATABASE ERROR');return copy(this.users.get(id))}
 async listStudents(){return copy([...this.users.values()].filter(u=>u.role==='student'))}
 async createUser(user){this.users.set(user.id,copy(user));return copy(user)}
 async updateUser(id,patch){Object.assign(this.users.get(id),copy(patch));return this.userById(id)}
 async reading(id){this.readingCalls.read++;if(this.failReadingRead)throw Error('PRIVATE READING ERROR');return copy([...this.readings.values()].filter(r=>r.userId===id).sort((a,b)=>a.course-b.course||a.unit-b.unit))}
 async markReading(id,course,unit){this.readingCalls.write++;if(this.failReadingWrite)throw Error('PRIVATE READING ERROR');const key=[id,course,unit].join(':');if(!this.readings.has(key))this.readings.set(key,{userId:id,course,unit,completed:false,completionSource:null});return copy(this.readings.get(key))}
 async markCompletedReading(id,course,unit){this.readingCalls.write++;if(this.failReadingWrite)throw Error('PRIVATE READING ERROR');const key=[id,course,unit].join(':');const previous=this.readings.get(key);this.readings.set(key,{userId:id,course,unit,completed:true,completionSource:previous?.completed===true?(previous.completionSource??null):'end_of_section'});return copy(this.readings.get(key))}
 async progress(){this.progressCalls.read++;throw Error('Learning records must not be read');}
 async saveProgress(){this.progressCalls.write++;throw Error('Learning records must not be written');}
 async addSeconds(){this.progressCalls.seconds++;throw Error('Learning duration must not be recorded');}
}
async function fixture(){
 const root=await fs.mkdtemp(path.join(os.tmpdir(),'aula-app-test-'));
 const names=['acceso.html','acceso.js','acceso.css','index.html','taller-1.html','taller-2.html','aula.js','aula.css','aula-contenido.js','aula-vista.js','aula-ejemplo.js','aula-ejemplo-datos.js','administracion.html','administracion.js'];
 for(const name of names)await fs.writeFile(path.join(root,name),'WORKSHOP FILE '+name);
 await fs.mkdir(path.join(root,'media'));await fs.writeFile(path.join(root,'media','logo-univalle.jpg'),'LOGO');
 await fs.writeFile(path.join(root,'hidden.json'),'NEVER SERVE');
 const credentials=await passwordRecord(initial),users=[
  {id:'admin-1',username:'administradora',name:'Administradora',role:'admin',active:true,mustChangePassword:false,version:1,...credentials},
  {id:'student-1',username:'profesor',name:'Profesor de prueba',role:'student',active:true,mustChangePassword:false,version:1,...credentials},
  {id:'student-2',username:'profesora',name:'Profesora de prueba',role:'student',active:true,mustChangePassword:false,version:1,...credentials},
  {id:'student-3',username:'temporal',name:'Ingreso temporal',role:'student',active:true,mustChangePassword:true,version:1,...credentials}
 ];
 const store=new MemoryStore(users);let time=1000;
 const courses={1:{units:Array.from({length:7},(_,i)=>({pause:i===3}))},2:{units:Array.from({length:7},(_,i)=>({pause:i===3}))}};
 const app=createWorkshopApp({store,root,courses,clock:()=>time});
 const server=http.createServer(async(req,res)=>{if(!await app.handle(req,res,new URL(req.url,'http://localhost'))){res.writeHead(404);res.end('Not here')}});
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));const origin='http://127.0.0.1:'+server.address().port;
 async function request(route,{method='GET',body,cookie,headers={},raw}={}){
  const response=await fetch(origin+route,{method,redirect:'manual',headers:{...(cookie?{Cookie:cookie}:{}),...(body!==undefined||raw!==undefined?{'Content-Type':'application/json',Origin:origin}:{}),...headers},...(body!==undefined||raw!==undefined?{body:raw??JSON.stringify(body)}:{})});
  const data=response.headers.get('content-type')?.includes('application/json')?await response.json():await response.text();return {status:response.status,headers:response.headers,data,cookie:response.headers.get('set-cookie')?.split(';')[0]};
 }
 const login=async(username='profesor',password=initial)=>request('/aula/api/login',{method:'POST',body:{username,password}});
 return {root,store,app,courses,request,login,setTime:v=>{time=v},advance:v=>{time+=v},async close(){app.close();await new Promise(resolve=>server.close(resolve));const resolved=path.resolve(root);if(path.dirname(resolved)!==path.resolve(os.tmpdir())||!path.basename(resolved).startsWith('aula-app-test-'))throw Error('Unexpected test directory');await fs.rm(resolved,{recursive:true,force:true});assert.deepEqual(store.progressCalls,{read:0,write:0,seconds:0})}};
}

test('Acceso privado, funciones separadas y cambio de contraseña temporal',async()=>{
 const f=await fixture();try{
  assert.deepEqual((await f.request('/aula/api/session')).data,{user:null});
  assert.equal((await f.request('/aula/acceso.html')).status,200);assert.equal((await f.request('/aula/media/logo-univalle.jpg')).status,200);
  for(const asset of ['index.html','taller-1.html','taller-2.html','aula.js','aula-contenido.js','aula-vista.js','aula-ejemplo.js','aula-ejemplo-datos.js']){const r=await f.request('/aula/'+asset);assert.equal(r.status,303);assert.equal(r.headers.get('location'),'/aula/acceso.html?next='+encodeURIComponent('/aula/'+asset));assert.ok(!String(r.data).includes('WORKSHOP FILE'))}
  assert.equal((await f.request('/aula/api/progress')).status,401);assert.equal((await f.request('/aula/api/admin/students')).status,401);
  const member=await f.login();assert.equal(member.status,200);assert.match(member.headers.get('set-cookie'),/HttpOnly; SameSite=Strict/);assert.ok(!JSON.stringify(member.data).includes('hash'));assert.ok(!JSON.stringify(member.data).includes('salt'));
  for(const asset of ['taller-2.html','aula-vista.js','aula-ejemplo.js','aula-ejemplo-datos.js'])assert.equal((await f.request('/aula/'+asset,{cookie:member.cookie})).status,200);
  assert.equal((await f.request('/aula/administracion.html',{cookie:member.cookie})).status,403);assert.equal((await f.request('/aula/administracion.js',{cookie:member.cookie})).status,403);
  assert.equal((await f.request('/aula/api/admin/students',{cookie:member.cookie})).status,403);
  const temp=await f.login('temporal');assert.equal(temp.data.user.mustChangePassword,true);
  assert.equal((await f.request('/aula/index.html',{cookie:temp.cookie})).status,303);
  assert.equal((await f.request('/aula/taller-2.html',{cookie:temp.cookie})).headers.get('location'),'/aula/acceso.html?next='+encodeURIComponent('/aula/taller-2.html'));
  const retired=await f.request('/aula/api/progress',{cookie:temp.cookie});assert.equal(retired.status,410);assert.match(retired.data.error,/registro anterior/);
  const newPassword=await f.request('/aula/api/password',{cookie:temp.cookie,method:'POST',body:{current:initial,password:changed}});assert.equal(newPassword.status,200);assert.equal(newPassword.data.user.mustChangePassword,false);
  assert.equal((await f.request('/aula/api/session',{cookie:temp.cookie})).data.user,null);assert.equal((await f.request('/aula/index.html',{cookie:newPassword.cookie})).status,200);
  assert.equal((await f.login('temporal',initial)).status,401);assert.equal((await f.login('temporal',changed)).status,200);
  const logout=await f.request('/aula/api/logout',{cookie:member.cookie,method:'POST',body:{}});assert.equal(logout.status,200);assert.match(logout.headers.get('set-cookie'),/Max-Age=0/);assert.equal((await f.request('/aula/api/session',{cookie:member.cookie})).data.user,null);
 }finally{await f.close()}
});

test('Administración de participantes, revocación y ausencia de fechas o secretos',async()=>{
 const f=await fixture();try{
  const admin=await f.login('administradora'),member=await f.login();
  const created=await f.request('/aula/api/admin/students',{method:'POST',cookie:admin.cookie,body:{username:'  Nuevo.1 ',name:'Profesora de empresa'}});
  assert.equal(created.status,201);assert.equal(created.data.user.username,'nuevo.1');assert.equal(created.data.user.email,null);assert.equal(created.data.password.length,24);assert.equal(created.data.user.mustChangePassword,true);assert.equal(created.data.user.role,'student');assert.ok(await passwordMatches(created.data.password,await f.store.userById(created.data.user.id)));
  assert.equal((await f.request('/aula/api/admin/students',{method:'POST',cookie:admin.cookie,body:{username:'nuevo.1',name:'Duplicado'}})).status,409);
  assert.equal((await f.request('/aula/api/admin/students',{method:'POST',cookie:admin.cookie,body:{username:'intruso',name:'Intruso',role:'admin'}})).status,400);
  const list=await f.request('/aula/api/admin/students',{cookie:admin.cookie});assert.equal(list.status,200);assert.equal(list.data.students.length,4);assert.ok(list.data.students.every(s=>s.role==='student'));
  assert.doesNotMatch(JSON.stringify(list.data),/"(?:hash|salt|password|createdAt|updatedAt|at|expires|progress|seconds)"/);
  assert.equal((await f.request('/aula/api/admin/students/admin-1',{method:'PATCH',cookie:admin.cookie,body:{active:false}})).status,404);
  const disabled=await f.request('/aula/api/admin/students/student-1',{method:'PATCH',cookie:admin.cookie,body:{active:false}});assert.equal(disabled.status,200);assert.equal((await f.request('/aula/api/session',{cookie:member.cookie})).data.user,null);
  assert.equal((await f.login()).status,401);
  await f.request('/aula/api/admin/students/student-1',{method:'PATCH',cookie:admin.cookie,body:{active:true}});
  const fresh=await f.login(),reset=await f.request('/aula/api/admin/students/student-1/reset',{method:'POST',cookie:admin.cookie,body:{}});assert.equal(reset.status,200);assert.equal((await f.request('/aula/api/session',{cookie:fresh.cookie})).data.user,null);assert.equal((await f.login('profesor',reset.data.password)).data.user.mustChangePassword,true);
 }finally{await f.close()}
});

test('Correo opcional normalizado y validado, sin modificar el ingreso por usuario',async()=>{
 const f=await fixture();try{
  const admin=await f.login('administradora');
  const create=body=>f.request('/aula/api/admin/students',{method:'POST',cookie:admin.cookie,body:{username:'correo.prueba',name:'Participante de prueba',...body}});
  const created=await create({email:'  Docente@Example.TEST  '});assert.equal(created.status,201);assert.equal(created.data.user.email,'docente@example.test');
  const stored=await f.store.userById(created.data.user.id);assert.equal(stored.email,'docente@example.test');assert.equal(f.store.records.size,0);
  const login=await f.login('correo.prueba',created.data.password);assert.equal(login.status,200);assert.equal(login.data.user.email,'docente@example.test');
  assert.equal((await f.request('/aula/api/session',{cookie:login.cookie})).data.user.email,'docente@example.test');
  assert.equal((await f.login('docente@example.test',created.data.password)).status,401);
  const listed=await f.request('/aula/api/admin/students',{cookie:admin.cookie});assert.equal(listed.data.students.find(u=>u.id===stored.id).email,'docente@example.test');assert.equal(listed.data.students.find(u=>u.id==='student-1').email,null);
  for(const [i,email]of [null,'', '   '].entries()){const r=await create({username:'sin.correo.'+i,email});assert.equal(r.status,201);assert.equal(r.data.user.email,null)}
  const boundary='a'.repeat(244)+'@mail.test';assert.equal(boundary.length,254);assert.equal((await create({username:'correo.limite',email:boundary})).status,201);
  for(const email of ['sin-arroba','a@dominio','a@@mail.test','a b@mail.test','<a>@mail.test',77,{},[],boundary+'x']){const r=await create({username:'correo.invalido',email});assert.equal(r.status,400,JSON.stringify(email));assert.ok(!await f.store.findUser('correo.invalido'))}
 }finally{await f.close()}
});

test('Recorrido y administración mantienen desactivado el historial anterior',async()=>{
 const f=await fixture();try{
  f.store.records.set('legacy-record',{userId:'student-1',course:1,unit:3,seconds:420,answer:1,completed:true});
  const original=copy([...f.store.records]);
  const member=await f.login(),other=await f.login('profesora'),admin=await f.login('administradora');
  for(const cookie of [member.cookie,other.cookie,admin.cookie]){
   for(const file of ['taller-2.html#unidad-7','taller-1.html#unidad-1','taller-2.html#unidad-4','aula-contenido.js','aula.js','index.html'])assert.equal((await f.request('/aula/'+file,{cookie})).status,200);
   assert.equal((await f.request('/aula/api/session',{cookie})).status,200);
  }
  const accounts=await f.request('/aula/api/admin/students',{cookie:admin.cookie});assert.equal(accounts.status,200);assert.equal(accounts.data.students.length,3);
  assert.ok(accounts.data.students.every(user=>!Object.hasOwn(user,'progress')));assert.ok(accounts.data.students.every(user=>Array.isArray(user.reading)&&user.reading.length===0));assert.equal(f.store.readingCalls.write,0);assert.doesNotMatch(JSON.stringify(accounts.data),/"(?:seconds|answer|opened|explained)"/);
  assert.equal((await f.request('/aula/seguimiento.js',{cookie:member.cookie})).status,404);
  assert.deepEqual(f.store.progressCalls,{read:0,write:0,seconds:0});assert.deepEqual([...f.store.records],original);
 }finally{await f.close()}
});

test('Las rutas anteriores devuelven 410 y no permiten que clientes antiguos registren actividad',async()=>{
 const f=await fixture();try{
  f.store.records.set('legacy-record',{userId:'student-1',course:2,unit:2,seconds:123,answer:0,completed:true});const original=copy([...f.store.records]);
  for(const username of ['profesor','profesora','administradora','temporal']){
   const user=await f.login(username);
   const requests=[
    ['/aula/api/progress',{}],
    ['/aula/api/progress',{method:'PATCH',body:{course:2,unit:7,opened:true,answer:1,explained:true,completed:true}}],
    ['/aula/api/pulse',{method:'POST',body:{course:2,unit:7,active:true,tabId:'old-tab-123'}}],
    ['/aula/api/pulse',{method:'POST',body:{course:1,unit:1,active:false,tabId:'other-tab-123',userId:'student-2'}}]
   ];
   const results=await Promise.all(requests.map(([route,options])=>f.request(route,{...options,cookie:user.cookie})));
   for(const result of results){assert.equal(result.status,410);assert.match(result.data.error,/registro anterior/);assert.deepEqual(Object.keys(result.data),['error'])}
  }
  assert.equal((await f.request('/aula/api/progress')).status,401);
  assert.equal((await f.request('/aula/api/pulse',{method:'POST',body:{course:1,unit:1,active:true,tabId:'no-login-123'}})).status,401);
  assert.deepEqual(f.store.progressCalls,{read:0,write:0,seconds:0});assert.deepEqual([...f.store.records],original);
 }finally{await f.close()}
});

test('Apartados recibidos por participante, navegación libre e idempotencia',async()=>{
 const f=await fixture();try{
  assert.equal((await f.request('/aula/api/reading')).status,401);
  assert.equal((await f.request('/aula/api/reading',{method:'POST',body:{course:2,unit:7}})).status,401);
  const member=await f.login(),other=await f.login('profesora'),temporary=await f.login('temporal');
  assert.equal((await f.request('/aula/api/reading',{cookie:temporary.cookie})).status,403);
  assert.equal((await f.request('/aula/api/reading',{method:'POST',cookie:temporary.cookie,body:{course:1,unit:1}})).status,403);
  const post=body=>f.request('/aula/api/reading',{method:'POST',cookie:member.cookie,body});
  const first=await post({course:2,unit:7});assert.equal(first.status,200);assert.deepEqual(first.data,{reading:[{course:2,unit:7,completed:false,completionSource:null}]});
  const repeats=await Promise.all(Array.from({length:3},()=>post({course:2,unit:7})));assert.ok(repeats.every(r=>r.status===200&&r.data.reading.length===1));assert.equal(f.store.readings.size,1);
  assert.deepEqual((await post({course:1,unit:1})).data,{reading:[{course:1,unit:1,completed:false,completionSource:null},{course:2,unit:7,completed:false,completionSource:null}]});
  assert.deepEqual((await f.request('/aula/api/reading',{cookie:other.cookie})).data,{reading:[]});
  const result=await f.request('/aula/api/reading',{cookie:member.cookie});assert.deepEqual(result.data,{reading:[{course:1,unit:1,completed:false,completionSource:null},{course:2,unit:7,completed:false,completionSource:null}]});
  assert.doesNotMatch(JSON.stringify(result.data),/userId|seconds|timestamp|createdAt|answer|duration|date|time/);
  const admin=await f.login('administradora'),accounts=await f.request('/aula/api/admin/students',{cookie:admin.cookie});
  assert.deepEqual(accounts.data.students.find(s=>s.id==='student-1').reading,[{course:1,unit:1,completed:false,completionSource:null},{course:2,unit:7,completed:false,completionSource:null}]);assert.deepEqual(accounts.data.students.find(s=>s.id==='student-2').reading,[]);
  assert.equal((await f.request('/aula/api/admin/students',{cookie:member.cookie})).status,403);
  assert.equal((await f.request('/aula/api/reading',{method:'PATCH',cookie:member.cookie,body:{course:1,unit:1}})).status,405);
  assert.equal(f.store.records.size,0);
 }finally{await f.close()}
});

test('Las aperturas existentes permanecen en lectura, sin finalización retroactiva',async()=>{
 const f=await fixture();try{
  for(const course of [1,2])for(const unit of [1,2,3,5,6,7])f.store.readings.set(['student-1',course,unit].join(':'),{userId:'student-1',course,unit});
  const original=copy([...f.store.readings]);const user=await f.login(),admin=await f.login('administradora');
  const readings=await f.request('/aula/api/reading',{cookie:user.cookie});assert.equal(readings.status,200);assert.equal(readings.data.reading.length,12);assert.ok(readings.data.reading.every(row=>row.completed===false&&row.completionSource===null));
  const accounts=await f.request('/aula/api/admin/students',{cookie:admin.cookie});const participant=accounts.data.students.find(row=>row.id==='student-1');assert.equal(participant.reading.length,12);assert.ok(participant.reading.every(row=>row.completed===false&&row.completionSource===null));
  assert.equal(f.store.readingCalls.write,0);assert.deepEqual([...f.store.readings],original);
 }finally{await f.close()}
});

test('Finalización idempotente por apartado, sin degradar el estado al reabrir',async()=>{
 const f=await fixture();try{
  const user=await f.login(),other=await f.login('profesora'),admin=await f.login('administradora');
  const post=(route,body)=>f.request('/aula/api/'+route,{method:'POST',cookie:user.cookie,body});
  const opened=await post('reading',{course:1,unit:1});assert.deepEqual(opened.data,{reading:[{course:1,unit:1,completed:false,completionSource:null}]});
  const complete=await post('reading/complete',{course:1,unit:1});assert.equal(complete.status,200);assert.deepEqual(complete.data,{reading:[{course:1,unit:1,completed:true,completionSource:'end_of_section'}]});
  const results=await Promise.all([post('reading',{course:1,unit:1}),post('reading/complete',{course:1,unit:1}),post('reading',{course:1,unit:1})]);assert.ok(results.every(result=>result.status===200&&result.data.reading[0].completed===true));assert.equal(f.store.readings.size,1);
  const direct=await post('reading/complete',{course:2,unit:7});assert.deepEqual(direct.data,{reading:[{course:1,unit:1,completed:true,completionSource:'end_of_section'},{course:2,unit:7,completed:true,completionSource:'end_of_section'}]});
  assert.deepEqual((await f.request('/aula/api/reading',{cookie:other.cookie})).data,{reading:[]});
  const listed=await f.request('/aula/api/admin/students',{cookie:admin.cookie});assert.deepEqual(listed.data.students.find(row=>row.id==='student-1').reading,direct.data.reading);
  assert.doesNotMatch(JSON.stringify(direct.data),/userId|seconds|timestamp|createdAt|answer|duration|date|time/);assert.equal(f.store.records.size,0);
 }finally{await f.close()}
});

test('La confirmación administrativa conserva su procedencia y no puede falsificarse por API',async()=>{
 const f=await fixture();try{
  f.store.readings.set('student-1:1:1',{userId:'student-1',course:1,unit:1,completed:true,completionSource:'admin_confirmation'});
  const user=await f.login(),admin=await f.login('administradora');
  for(const route of ['reading','reading/complete']){
   const result=await f.request('/aula/api/'+route,{method:'POST',cookie:user.cookie,body:{course:1,unit:1}});assert.equal(result.status,200);assert.deepEqual(result.data,{reading:[{course:1,unit:1,completed:true,completionSource:'admin_confirmation'}]});
   for(const extra of [{completionSource:'admin_confirmation'},{completion_source:'admin_confirmation'},{completed:true}])assert.equal((await f.request('/aula/api/'+route,{method:'POST',cookie:user.cookie,body:{course:2,unit:7,...extra}})).status,400);
  }
  assert.equal(f.store.readings.size,1);
  const listed=await f.request('/aula/api/admin/students',{cookie:admin.cookie});assert.equal(listed.data.students.find(row=>row.id==='student-1').reading[0].completionSource,'admin_confirmation');
  f.store.readings.set('student-1:2:1',{userId:'student-1',course:2,unit:1,completed:false,completionSource:'admin_confirmation'});
  f.store.readings.set('student-1:2:2',{userId:'student-1',course:2,unit:2,completed:true,completionSource:'unknown'});
  const result=await f.request('/aula/api/reading',{cookie:user.cookie});assert.equal(result.data.reading.find(row=>row.course===2&&row.unit===1).completionSource,null);assert.equal(result.data.reading.find(row=>row.course===2&&row.unit===2).completionSource,null);
 }finally{await f.close()}
});

test('Finalización exige sesión, origen y contenido válidos, sin campos de otros usuarios',async()=>{
 const f=await fixture();try{
  const route='/aula/api/reading/complete';assert.equal((await f.request(route,{method:'POST',body:{course:1,unit:1}})).status,401);
  const user=await f.login(),temporary=await f.login('temporal');assert.equal((await f.request(route,{method:'POST',cookie:temporary.cookie,body:{course:1,unit:1}})).status,403);
  const post=(body,headers)=>f.request(route,{method:'POST',cookie:user.cookie,body,headers});
  for(const body of [{course:1,unit:4},{course:3,unit:1},{course:'1',unit:1},{course:1,unit:8},{course:1,unit:1,userId:'student-2'},{course:1,unit:1,completed:true,completionSource:'end_of_section'},{course:1,unit:1,seconds:45},{course:1,unit:1,createdAt:'now'}])assert.equal((await post(body)).status,400,JSON.stringify(body));
  assert.equal((await post({course:1,unit:1},{Origin:'https://external.test'})).status,403);assert.equal((await f.request(route,{cookie:user.cookie})).status,405);
  f.store.failReadingWrite=true;const failed=await post({course:1,unit:1});assert.equal(failed.status,503);assert.ok(!JSON.stringify(failed.data).includes('PRIVATE'));assert.equal(f.store.readings.size,0);
  f.store.failReadingWrite=false;const admin=await f.login('administradora');await f.request('/aula/api/admin/students/student-1',{method:'PATCH',cookie:admin.cookie,body:{active:false}});assert.equal((await post({course:1,unit:1})).status,401);
 }finally{await f.close()}
});

test('Recepción valida contenido, excluye la pausa y rechaza campos de seguimiento',async()=>{
 const f=await fixture();try{
  const member=await f.login();const post=(body,headers)=>f.request('/aula/api/reading',{method:'POST',cookie:member.cookie,body,headers});
  for(const body of [{course:1,unit:4},{course:2,unit:4},{course:3,unit:1},{course:'1',unit:1},{course:1,unit:'1'},{course:1,unit:0},{course:1,unit:8},{course:1,unit:1.5},{course:1},{unit:1},{course:1,unit:1,userId:'student-2'},{course:1,unit:1,seconds:99},{course:1,unit:1,completed:true,completionSource:'end_of_section'},{course:1,unit:1,answer:0},{course:1,unit:1,createdAt:'now'}])assert.equal((await post(body)).status,400,JSON.stringify(body));
  f.courses[1].units[4].pause=true;assert.equal((await post({course:1,unit:5})).status,400);f.courses[1].units[5]=null;assert.equal((await post({course:1,unit:6})).status,400);
  assert.equal((await post({course:1,unit:1},{Origin:'https://external.test'})).status,403);assert.equal((await post({course:1,unit:1},{'Content-Type':'text/plain'})).status,415);
  assert.equal(f.store.readings.size,0);assert.equal(f.store.readingCalls.write,0);
  const admin=await f.login('administradora');await f.request('/aula/api/admin/students/student-1',{method:'PATCH',cookie:admin.cookie,body:{active:false}});assert.equal((await post({course:1,unit:1})).status,401);
 }finally{await f.close()}
});

test('Un fallo de persistencia de recepción no acredita el apartado',async()=>{
 const f=await fixture();try{
  const member=await f.login();f.store.failReadingWrite=true;
  const failed=await f.request('/aula/api/reading',{method:'POST',cookie:member.cookie,body:{course:1,unit:1}});assert.equal(failed.status,503);assert.ok(!JSON.stringify(failed.data).includes('PRIVATE'));assert.equal(f.store.readings.size,0);
  f.store.failReadingWrite=false;f.store.failReadingRead=true;assert.equal((await f.request('/aula/api/reading',{cookie:member.cookie})).status,503);
  assert.equal((await f.request('/aula/taller-1.html',{cookie:member.cookie})).status,200);
 }finally{await f.close()}
});

test('Un fallo de cuentas protege contenido sin afectar los recursos de acceso',async()=>{
 const f=await fixture();try{
  const user=await f.login();f.store.failRead=true;
  const response=await f.request('/aula/api/session',{cookie:user.cookie});assert.equal(response.status,503);assert.ok(!JSON.stringify(response.data).includes('PRIVATE'));
  assert.equal((await f.request('/aula/taller-1.html',{cookie:user.cookie})).status,503);assert.equal((await f.request('/aula/acceso.html',{cookie:user.cookie})).status,200);
 }finally{await f.close()}
});

test('Origen, rutas, límites de entrada y caducidad de sesión',async()=>{
 const f=await fixture();try{
  const user=await f.login();const body={current:initial,password:changed};
  for(const headers of [{Origin:'https://external.test'},{Origin:''},{'Sec-Fetch-Site':'cross-site'}])assert.equal((await f.request('/aula/api/password',{method:'POST',cookie:user.cookie,body,headers})).status,403);
  assert.equal((await f.request('/aula/api/password',{method:'POST',cookie:user.cookie,body,headers:{'Content-Type':'text/plain'}})).status,415);
  assert.equal((await f.request('/aula/api/password',{method:'POST',cookie:user.cookie,raw:'['})).status,400);
  assert.equal((await f.request('/aula/api/password',{method:'POST',cookie:user.cookie,body:[]})).status,400);
  assert.equal((await f.request('/aula/api/password',{method:'POST',cookie:user.cookie,body:{...body,value:'x'.repeat(9000)}})).status,413);
  for(const route of ['/aula/hidden.json','/aula/auth-bootstrap.json','/aula/%2e%2e%2fhidden.json','/aula/media%5clogo-univalle.jpg','/aula/%252e%252e/hidden.json']){const r=await f.request(route,{cookie:user.cookie});assert.ok([400,404].includes(r.status),route);assert.ok(!String(r.data).includes('NEVER SERVE'))}
  f.advance(8*60*60*1000+1);assert.equal((await f.request('/aula/api/session',{cookie:user.cookie})).data.user,null);
  for(let i=0;i<10;i++)assert.equal((await f.login('profesor','Incorrecta12345')).status,401);assert.equal((await f.login('profesor','Incorrecta12345')).status,429);
 }finally{await f.close()}
});

test('La consulta abierta sirve los dos talleres y sus recursos sin iniciar sesión ni consultar cuentas',async()=>{
 const f=await fixture();try{
  const assets=['index.html','taller-1.html','taller-2.html','aula.js','aula-vista.js','aula-contenido.js','aula-ejemplo.js','aula-ejemplo-datos.js','aula.css','media/logo-univalle.jpg'];
  const {cookie}=await f.login();
  f.store.failRead=true;f.store.failReadingRead=true;f.store.failReadingWrite=true;
  for(const name of assets){
   const url='/aula/abierto/'+name;
   const view=await f.request(url);
   assert.equal(view.status,200,url);
   assert.equal(view.data,name==='media/logo-univalle.jpg'?'LOGO':'WORKSHOP FILE '+name,url);
   assert.equal(view.headers.has('set-cookie'),false,url);
   const head=await f.request(url,{method:'HEAD'});
   assert.equal(head.status,200,url);
   assert.equal(head.data,'',url);
   assert.equal(head.headers.get('content-type'),view.headers.get('content-type'),url);
   const signedIn=await f.request(url,{cookie});
   assert.equal(signedIn.status,200,url);
   assert.equal(signedIn.data,view.data,url);
   assert.equal(signedIn.headers.has('set-cookie'),false,url);
  }
  assert.deepEqual(f.store.readingCalls,{read:0,write:0});
  assert.equal(f.store.readings.size,0);
 }finally{await f.close()}
});

test('La consulta abierta excluye el acceso privado, los informes y las operaciones sobre el recorrido',async()=>{
 const f=await fixture();try{
  const admin=await f.login('administradora');
  const member=await f.login();
  await f.store.markCompletedReading('student-1',1,3);
  const original=copy(f.store.readings),calls=copy(f.store.readingCalls);
  for(const cookie of [undefined,member.cookie,admin.cookie]){
   for(const file of ['administracion.html','administracion.js','acceso.html','acceso.js','acceso.css','hidden.json','api/session','api/admin/students','api/reading','api/reading/complete']){
    const url='/aula/abierto/'+file;
    const response=await f.request(url,{cookie});
    assert.equal(response.status,404,url);
    assert.equal(response.headers.has('location'),false,url);
   }
   const attempt=await f.request('/aula/abierto/api/reading/complete',{method:'POST',cookie,body:{course:2,unit:5}});
   assert.equal(attempt.status,404);
  }
  assert.deepEqual(f.store.readings,original);
  assert.deepEqual(f.store.readingCalls,calls);
  assert.equal((await f.request('/aula/taller-1.html')).status,303);
  assert.equal((await f.request('/aula/taller-1.html',{cookie:member.cookie})).status,200);
  assert.equal((await f.request('/aula/administracion.html',{cookie:member.cookie})).status,403);
  assert.equal((await f.request('/aula/administracion.html',{cookie:admin.cookie})).status,200);
 }finally{await f.close()}
});
