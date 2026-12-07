import {createInterface} from 'node:readline';
import http from 'node:http';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import {WorkshopStore} from './workshop-store.mjs';
import {createWorkshopApp} from './workshop-app.mjs';
import {passwordRecord} from './workshop-crypto.mjs';
import {contenido} from './aula-contenido.js';
import {accountHTML,readingSummary,receiptCSV} from './administracion.js';

console.log('Esperando conexión de la rama de prueba por entrada protegida.');
if(process.stdin.isTTY)process.stdin.setRawMode(true);
const input=createInterface({input:process.stdin,terminal:false});
input.once('line',async line=>{
 input.close();if(process.stdin.isTTY)process.stdin.setRawMode(false);process.stdin.pause();
 let running;
 try{
  const {url}=JSON.parse(line),store=new WorkshopStore(url),password=crypto.randomBytes(24).toString('base64url');
  const suffix=crypto.randomBytes(8).toString('hex');
  await store.createUser({id:crypto.randomUUID(),username:'admin.'+suffix,name:'Administración de prueba',role:'admin',active:true,mustChangePassword:false,version:1,...await passwordRecord(password)});
  let trackingCalls=0;
  const start=async()=>{
   const appStore=new WorkshopStore(url);
   for(const method of ['progress','saveProgress','addSeconds'])appStore[method]=async()=>{trackingCalls++;throw new Error('El recorrido no debe consultar ni guardar avances.');};
   const app=createWorkshopApp({store:appStore,root:process.cwd(),courses:contenido.courses});
   const server=http.createServer(async(req,res)=>{if(!await app.handle(req,res,new URL(req.url,'http://localhost'))){res.writeHead(404);res.end();}});
   await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
   return {app,server,origin:'http://127.0.0.1:'+server.address().port};
  };
  const stop=async()=>{running.app.close();await new Promise(resolve=>running.server.close(resolve));};
  running=await start();
  const request=async(path,{method='GET',body,cookie}={})=>{
   const res=await fetch(running.origin+'/aula'+path,{method,redirect:'manual',headers:{Origin:running.origin,...(body?{'Content-Type':'application/json'}:{}),...(cookie?{Cookie:cookie}:{})},...(body?{body:JSON.stringify(body)}:{})});
   const text=await res.text();let data;try{data=JSON.parse(text)}catch{data=text}
   return {status:res.status,data,headers:res.headers,cookie:res.headers.get('set-cookie')?.split(';')[0]};
  };
  assert.equal((await request('/aula-contenido.js')).status,303);
  const admin=await request('/api/login',{method:'POST',body:{username:'admin.'+suffix,password}});assert.equal(admin.status,200);
  const email='estudiante.'+suffix+'@example.test';
  const created=await request('/api/admin/students',{method:'POST',cookie:admin.cookie,body:{username:'estudiante.'+suffix,name:'Estudiante de verificación',email:' '+email.toUpperCase()+' '}});assert.equal(created.status,201);assert.equal(created.data.user.email,email);
  let student=await request('/api/login',{method:'POST',body:{username:created.data.user.username,password:created.data.password}});assert.equal(student.status,200);
  assert.equal((await request('/taller-2.html',{cookie:student.cookie})).status,303);
  const newPassword=crypto.randomBytes(24).toString('base64url');
  student=await request('/api/password',{method:'POST',cookie:student.cookie,body:{current:created.data.password,password:newPassword}});assert.equal(student.status,200);
  assert.equal((await request('/taller-2.html',{cookie:student.cookie})).status,200);
  assert.equal((await request('/api/admin/students',{cookie:student.cookie})).status,403);
  const patch=await request('/api/progress',{method:'PATCH',cookie:student.cookie,body:{course:2,unit:7,opened:true,answer:1,explained:true,completed:true}});assert.equal(patch.status,410);
  const pulse=active=>request('/api/pulse',{method:'POST',cookie:student.cookie,body:{course:2,unit:7,active,tabId:'test-tab-integration'}});
  assert.equal((await pulse(true)).status,410);assert.equal((await pulse(false)).status,410);
  assert.equal((await request('/api/progress',{cookie:student.cookie})).status,410);
  assert.equal((await request('/taller-1.html',{cookie:student.cookie})).status,200);
  const script=await request('/aula.js',{cookie:student.cookie});assert.equal(script.status,200);assert.doesNotMatch(script.data,/apiRequest\(['"]\/(progress|pulse)|localStorage|sessionStorage|sendBeacon/);
  assert.deepEqual((await request('/api/reading',{cookie:student.cookie})).data.reading,[]);
  const mark=(course,unit)=>request('/api/reading',{method:'POST',cookie:student.cookie,body:{course,unit}});
  assert.equal((await mark(1,7)).status,200);
  assert.equal((await mark(1,4)).status,400);
  for(const result of await Promise.all([1,2,3,5,6,7].map(unit=>mark(2,unit))))assert.equal(result.status,200);
  for(const result of await Promise.all([mark(2,7),mark(2,7)]))assert.equal(result.status,200);
  const openings=(await request('/api/reading',{cookie:student.cookie})).data.reading;
  assert.ok(openings.every(row=>row.completed===false&&row.completionSource===null));
  assert.equal(readingSummary({reading:openings},2).count,0);
  const complete=(course,unit)=>request('/api/reading/complete',{method:'POST',cookie:student.cookie,body:{course,unit}});
  assert.equal((await complete(1,7)).status,200);assert.equal((await complete(1,4)).status,400);
  for(const result of await Promise.all([1,2,3,5,6,7].map(unit=>complete(2,unit))))assert.equal(result.status,200);
  await store.sql.query("UPDATE workshop_reading SET completion_source='admin_confirmation' WHERE user_id=$1 AND course=2 AND unit=1",[created.data.user.id]);
  assert.equal((await complete(2,1)).data.reading.find(row=>row.course===2&&row.unit===1).completionSource,'admin_confirmation');
  assert.equal((await request('/api/reading/complete',{method:'POST',cookie:student.cookie,body:{course:1,unit:1,completionSource:'admin_confirmation'}})).status,400);
  assert.equal((await mark(2,7)).status,200);
  const beforeRestart=(await request('/api/reading',{cookie:student.cookie})).data.reading;
  assert.equal(beforeRestart.length,7);
  for(const item of beforeRestart){assert.deepEqual(Object.keys(item).sort(),['completed','completionSource','course','unit']);assert.equal(item.completed,true);}
  await stop();running=await start();
  assert.equal((await request('/api/progress',{cookie:student.cookie})).status,401);
  student=await request('/api/login',{method:'POST',body:{username:created.data.user.username,password:newPassword}});
  assert.equal((await request('/api/progress',{cookie:student.cookie})).status,410);
  assert.deepEqual((await request('/api/reading',{cookie:student.cookie})).data.reading,beforeRestart);
  const administrator=await request('/api/login',{method:'POST',body:{username:'admin.'+suffix,password}});
  const report=await request('/api/admin/students',{cookie:administrator.cookie});
  const user=report.data.students.find(s=>s.id===created.data.user.id);assert.ok(user);assert.equal(user.email,email);assert.equal(Object.hasOwn(user,'progress'),false);
  assert.doesNotMatch(JSON.stringify(user),/createdAt|updatedAt|expires|timestamp|\d{4}-\d{2}-\d{2}/);
  assert.ok(accountHTML(user).includes(email));assert.deepEqual(user.reading,beforeRestart);
  assert.equal(readingSummary(user,1).status,'En curso');assert.equal(readingSummary(user,2).status,'Finalizado');
  assert.equal(readingSummary(user,1).count,1);assert.equal(readingSummary(user,2).count,6);
  const csv=receiptCSV(user);assert.ok(csv.includes(email));assert.equal((csv.match(/"Verificado"/g)||[]).length,7);assert.ok(!csv.includes('Administración'));assert.ok(!csv.includes('Final del apartado'));assert.equal(csv.split('\r\n').length,13);assert.doesNotMatch(csv,/\d{4}-\d{2}-\d{2}|timestamp|password|Contraseña|Minutos|Segundos/);
  assert.equal(trackingCalls,0);assert.deepEqual(await store.progress(created.data.user.id),[]);
  console.log('Verificado: apertura sin finalización, finalización persistente, procedencia conservada y constancias sin fechas ni duración.');
 }catch(e){console.error('La integración falló: '+e.name+(e.code?' '+e.code:''));process.exitCode=1;}
 finally{if(running)try{running.app.close();await new Promise(resolve=>running.server.close(resolve))}catch{}}
});
