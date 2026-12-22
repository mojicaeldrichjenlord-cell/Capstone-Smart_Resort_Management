"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const {createRequire}=require("node:module");
const {workload,assertCanAssign,assertCanStart,parsePriority,withStaffWorkload}=require("../utils/housekeepingWorkload");
const root=path.join(__dirname,"../..");
const today=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Manila",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date()).map(x=>[x.type,x.value]));return p.year+"-"+p.month+"-"+p.day;};
const response=()=>({statusCode:200,body:null,status(n){this.statusCode=n;return this;},json(v){this.body=v;return v;}});
const staff=(id,fullname)=>({id,fullname,role:"housekeeping",active:true,verified:true});
const task=(id,assigned_to,status="needs_cleaning",extra={})=>({id,assigned_to,status,version:0,priority:"normal",accommodation_id:100+id,task_date:today(),has_proof:status==="cleaned"?1:0,...extra});
// SQL-shaped fake models a users-row mutex and current workload read. Tests
// exercise actual controller handlers and query contracts without live DB.
function model(seed=[],users=[staff(1,"HK One"),staff(2,"HK Two"),staff(3,"HK Three")]){
 const tasks=seed.map(x=>({...x})),events=[],locks=new Map();let seq=Math.max(0,...tasks.map(x=>x.id));
 const active=t=>["needs_cleaning","in_progress"].includes(t.status);
 const get=id=>tasks.find(t=>t.id==id);
 const counts=id=>({assigned_count:tasks.filter(t=>t.assigned_to===id&&t.status==="needs_cleaning").length,cleaning_count:tasks.filter(t=>t.assigned_to===id&&t.status==="in_progress").length,pending_review_count:tasks.filter(t=>t.assigned_to===id&&t.status==="cleaned").length});
 async function acquire(id){const previous=locks.get(id)||Promise.resolve();let release;const pending=new Promise(r=>release=r);locks.set(id,pending);await previous;events.push(["lock",id]);return ()=>{events.push(["unlock",id]);release();};}
 function result(n,insertId){return [{affectedRows:n,insertId}];}
 async function query(sql,params=[],conn=null){
  sql=sql.replace(/\s+/g," ").trim();const p=Array.from(params);events.push(["query",sql,p]);
  if(sql.startsWith("SELECT COLUMN_NAME AS name"))return [[{name:"active_accommodation_id",extra:"STORED GENERATED",expr:"CASE WHEN status <> 'verified_ready' THEN accommodation_id ELSE NULL END",nullable:"YES"},{name:"reservation_item_id",nullable:"YES"}]];
  if(sql.startsWith("SELECT INDEX_NAME FROM information_schema.STATISTICS"))return [[{INDEX_NAME:"active_unique"}]];
  if(sql.startsWith("SELECT id FROM users WHERE id=?")){
   assert.ok(conn?.started&&sql.includes("FOR UPDATE"));conn.id=p[0];conn.unlock=await acquire(p[0]);
   return [users.filter(u=>u.id===p[0]&&u.role==="housekeeping"&&u.active&&u.verified).map(u=>({id:u.id}))];
  }
  if(sql.startsWith("SELECT id,status FROM housekeeping_tasks")){
   assert.equal(conn?.id,p[0]);assert.match(sql,/FOR UPDATE$/);assert.ok(!sql.includes("task_date"));
   return [tasks.filter(t=>t.assigned_to===p[0]&&active(t)).map(t=>({id:t.id,status:t.status}))];
  }
  if(sql.startsWith("INSERT INTO housekeeping_tasks")){
   const [day,creator,priority,assignee,accommodation]=p;
   assert.equal(conn?.id,assignee);assert.ok(creator);assert.match(sql,/created_by,priority/);
   if(tasks.some(t=>t.accommodation_id===accommodation&&t.status!=="verified_ready"))throw Object.assign(Error("duplicate"),{code:"ER_DUP_ENTRY"});
   const t=task(++seq,assignee,"needs_cleaning",{accommodation_id:accommodation,task_date:day,priority});tasks.push(t);return result(1,t.id);
  }
  if(sql.startsWith("UPDATE housekeeping_tasks ht JOIN users u")){
   const [staffId,id,version]=p;assert.equal(conn?.id,staffId);const t=get(id);
   if(!t||t.version!==version||t.status!=="needs_cleaning")return result(0);
   t.assigned_to=staffId;t.version++;return result(1);
  }
  if(sql.startsWith("UPDATE housekeeping_tasks SET priority=")){
   const [priority,id,version]=p;const t=get(id);
   if(!t||t.version!==version||!active(t))return result(0);t.priority=priority;t.version++;return result(1);
  }
  if(sql.startsWith("UPDATE housekeeping_tasks SET status = 'in_progress'")){
   const [id,staffId,version]=p;assert.equal(conn?.id,staffId);const t=get(id);
   if(!t||t.version!==version||t.status!=="needs_cleaning"||t.assigned_to!==staffId)return result(0);
   t.status="in_progress";t.version++;return result(1);
  }
  if(sql.startsWith("UPDATE housekeeping_tasks SET status = 'cleaned'")){
   const [id,staffId,version]=p;const t=get(id);
   if(!t||t.version!==version||t.status!=="in_progress"||t.assigned_to!==staffId||!t.has_proof)return result(0);
   t.status="cleaned";t.version++;return result(1);
  }
  if(sql.startsWith("SELECT assigned_to FROM housekeeping_tasks")){
   const t=get(p[0]);return [t&&t.status==="cleaned"&&t.version===p[1]?[{assigned_to:t.assigned_to}]:[]];
  }
  if(sql.startsWith("UPDATE housekeeping_tasks ht SET ht.status='in_progress'")){
   const [id,version,staffId]=p;assert.equal(conn?.id,staffId);const t=get(id);
   if(!t||t.version!==version||t.status!=="cleaned"||t.assigned_to!==staffId||t.has_proof)return result(0);
   t.status="in_progress";t.version++;return result(1);
  }
  if(sql.startsWith("UPDATE housekeeping_tasks ht SET ht.status = 'verified_ready'")){
   const [manager,id,version,reviewer]=p;const t=get(id);
   if(!t||t.version!==version||t.status!=="cleaned"||!t.has_proof||t.reviewed_by!==manager||reviewer!==manager)return result(0);
   t.status="verified_ready";t.version++;return result(1);
  }
  if(sql.startsWith("SELECT u.id,u.fullname,")){
   assert.ok(!sql.includes("task_date"));return [users.filter(u=>u.active&&u.verified&&u.role==="housekeeping").map(u=>({...u,...counts(u.id)}))];
  }
  if(sql.startsWith("SELECT COALESCE(SUM(")){
   assert.match(sql,/WHERE ht.assigned_to=\?/);assert.ok(!sql.includes("task_date"));return [[counts(p[0])]];
  }
  if(sql.startsWith("SELECT ht.id, ht.reservation_item_id")){
   assert.match(sql,/ht.priority/);assert.match(sql,/ht.priority='urgent'/);
   let list=tasks.slice();
   if(sql.includes("WHERE ht.assigned_to = ?"))list=list.filter(t=>t.assigned_to===p[0]&&(t.task_date===p[1]||t.task_date<p[2]&&t.status!=="verified_ready"));
   const sort=t=>active(t)?t.priority==="urgent"?0:1:2;
   list.sort((a,b)=>sort(a)-sort(b)||a.id-b.id);return [list.map(t=>({...t,accommodation_name:"Room "+t.accommodation_id,assigned_name:users.find(u=>u.id===t.assigned_to)?.fullname}))];
  }
  throw Error("Unexpected SQL: "+sql);
 }
 const pool={query:(s,p)=>query(s,p),async getConnection(){const conn={started:false,unlock:null,id:null};
  return {async beginTransaction(){conn.started=true;events.push(["begin"]);},query:(s,p)=>query(s,p,conn),
   async commit(){events.push(["commit",conn.id]);},async rollback(){events.push(["rollback",conn.id]);},
   release(){conn.unlock?.();events.push(["release",conn.id]);}};
 }};
 return {pool,tasks,events,users};
}
function controller(m){
 const file=path.join(root,"backend/controllers/housekeeping/housekeepingTasksController.js"),req=createRequire(file),mod={exports:{}};
 vm.runInNewContext(fs.readFileSync(file,"utf8"),{module:mod,exports:mod.exports,require:name=>name==="../../config/db"?{promise:()=>m.pool}:req(name),console:{error(){}},Date,Intl,Number,String,Object,Set,Array},{filename:file});return mod.exports;
}
async function call(c,fn,{id,body={},query={},staffId=1,managerId=90}={}){
 const r=response();await c[fn]({params:{id},body,query,managerUser:{id:managerId},housekeepingUser:{id:staffId}},r);return r;
}
const create=(c,staffId,room,priority="normal")=>call(c,"createHousekeepingTask",{body:{assigned_to:staffId,accommodation_id:room,task_date:today(),priority}});
test("REV05 availability uses active workload, not admission or pending verification",()=>{
 assert.deepEqual(workload({assigned_count:"0",cleaning_count:"0",pending_review_count:"2"}),{available:true,availability:"available",active_task_count:0,assigned_count:0,cleaning_count:0,pending_review_count:2});
 assert.equal(workload({assigned_count:1}).availability,"assigned");assert.equal(workload({assigned_count:1,cleaning_count:1}).availability,"cleaning");assert.equal(workload({assigned_count:1}).available,false);
 assert.equal(parsePriority("urgent"),"urgent");assert.equal(parsePriority("normal"),"normal");assert.equal(parsePriority("URGENT"),null);
});
test("REV05 old outstanding tasks occupy a housekeeper, completed tasks do not",()=>{
 assert.throws(()=>assertCanAssign([{id:1,status:"needs_cleaning"}]),{code:"STAFF_BUSY"});
 assert.throws(()=>assertCanAssign([{id:1,status:"in_progress"}]),{code:"STAFF_BUSY"});
 assert.doesNotThrow(()=>assertCanAssign([{id:1,status:"cleaned"},{id:2,status:"verified_ready"}]));
 assert.doesNotThrow(()=>assertCanAssign([{id:1,status:"needs_cleaning"}],1));
 assert.throws(()=>assertCanStart([{id:1,status:"in_progress"}],2),{code:"STAFF_ALREADY_CLEANING"});
 assert.doesNotThrow(()=>assertCanStart([{id:1,status:"needs_cleaning"},{id:2,status:"needs_cleaning"}],2));
});
test("REV05 two simultaneous Managers cannot assign two rooms to same available staff",async()=>{
 const m=model(),c=controller(m);
 const results=await Promise.all([create(c,1,201),create(c,1,202,"urgent")]);
 assert.deepEqual(results.map(x=>x.statusCode).sort(),[201,409]);assert.equal(results.find(r=>r.statusCode===409).body.code,"STAFF_BUSY");assert.equal(m.tasks.length,1);
 assert.equal(m.events.filter(e=>e[0]==="lock").length,2);assert.equal(m.events.filter(e=>e[0]==="release").length,2);
});
test("REV05 different available staff can clean different rooms; room duplicate guard remains",async()=>{
 const m=model(),c=controller(m);
 const [a,b]=await Promise.all([create(c,1,201),create(c,2,202,"urgent")]);assert.equal(a.statusCode,201);assert.equal(b.statusCode,201);
 const duplicate=await create(c,3,201);assert.equal(duplicate.statusCode,409);assert.equal(duplicate.body.code,"TASK_ALREADY_EXISTS");
 assert.equal(m.tasks.find(t=>t.assigned_to===2).priority,"urgent");
});
test("REV05 both assigned and cleaning staff blocked, regardless of task date or urgency",async()=>{
 const old="2026-01-01",m=model([task(1,1,"needs_cleaning",{task_date:old}),task(2,2,"in_progress")]),c=controller(m);
 for(const id of [1,2]){const r=await create(c,id,202,"urgent");assert.equal(r.statusCode,409);assert.equal(r.body.code,"STAFF_BUSY");}
 assert.equal(m.tasks.length,2);
});
test("REV05 validation rejects invalid priority, future dates, inactive or unverified staff",async()=>{
 const m=model([], [staff(1,"HK"),{...staff(2,"Disabled"),active:false},{...staff(3,"Unverified"),verified:false}]),c=controller(m);
 assert.equal((await create(c,1,200,"critical")).statusCode,400);
 const tomorrow=new Date(Date.parse(today()+"T00:00:00Z")+86400000).toISOString().slice(0,10);
 assert.equal((await call(c,"createHousekeepingTask",{body:{assigned_to:1,accommodation_id:200,task_date:tomorrow}})).body.code,"SAME_DAY_TASK_ONLY");
 for(const id of [2,3])assert.equal((await create(c,id,200)).body.code,"STAFF_UNAVAILABLE");
 assert.equal(m.tasks.length,0);
 const normal=await call(c,"createHousekeepingTask",{body:{assigned_to:1,accommodation_id:200,task_date:today()}});assert.equal(normal.statusCode,201);assert.equal(m.tasks[0].priority,"normal");
});
test("REV05 reassignment refuses busy target, permits free target, releases original workload",async()=>{
 const m=model([task(1,1),task(2,2,"in_progress")]),c=controller(m);
 const blocked=await call(c,"reassignHousekeepingTask",{id:1,body:{assigned_to:2,version:0}});assert.equal(blocked.body.code,"STAFF_BUSY");
 const transfer=await call(c,"reassignHousekeepingTask",{id:1,body:{assigned_to:3,version:0}});assert.equal(transfer.statusCode,200);assert.equal(m.tasks[0].assigned_to,3);
 assert.equal((await create(c,1,210)).statusCode,201);
 assert.equal((await call(c,"reassignHousekeepingTask",{id:2,body:{assigned_to:1,version:0}})).statusCode,409);
});
test("REV05 overlapping legacy pending tasks can be processed sequentially, not started at once",async()=>{
 const m=model([task(1,1),task(2,1,"needs_cleaning",{priority:"urgent"})]),c=controller(m);
 const results=await Promise.all([call(c,"startHousekeepingTask",{id:1,body:{version:0}}),call(c,"startHousekeepingTask",{id:2,body:{version:0}})]);
 assert.deepEqual(results.map(x=>x.statusCode).sort(),[200,409]);assert.equal(results.find(r=>r.statusCode===409).body.code,"STAFF_ALREADY_CLEANING");
 const running=m.tasks.find(t=>t.status==="in_progress"),pending=m.tasks.find(t=>t.status==="needs_cleaning");
 assert.equal((await call(c,"markHousekeepingCleaned",{id:running.id,body:{version:running.version}})).statusCode,409);
 running.has_proof=1;assert.equal((await call(c,"markHousekeepingCleaned",{id:running.id,body:{version:running.version}})).statusCode,200);
 assert.equal((await call(c,"startHousekeepingTask",{id:pending.id,body:{version:pending.version}})).statusCode,200);
});
test("REV05 cleaned awaiting Manager review frees staff, but room duplicate remains blocked",async()=>{
 const m=model([task(1,1,"in_progress",{has_proof:1,reviewed_by:90})]),c=controller(m);
 assert.equal((await call(c,"markHousekeepingCleaned",{id:1,body:{version:0}})).statusCode,200);
 const list=await call(c,"listHousekeepingStaff");
 assert.equal(list.body.staff.find(p=>p.id===1).available,true);assert.equal(list.body.staff.find(p=>p.id===1).pending_review_count,1);
 assert.equal((await create(c,2,101)).body.code,"TASK_ALREADY_EXISTS");
 assert.equal((await create(c,1,201)).statusCode,201);
 assert.equal((await call(c,"verifyHousekeepingTask",{id:1,body:{version:1}})).statusCode,200);
});
test("REV05 cannot start or complete another user's assigned work",async()=>{
 const m=model([task(1,2),task(2,2,"in_progress",{has_proof:1})]),c=controller(m);
 assert.equal((await call(c,"startHousekeepingTask",{id:1,staffId:1,body:{version:0}})).statusCode,409);
 assert.equal((await call(c,"markHousekeepingCleaned",{id:2,staffId:1,body:{version:0}})).statusCode,409);
 assert.equal(m.tasks[0].status,"needs_cleaning");assert.equal(m.tasks[1].status,"in_progress");
});
test("REV05 requesting legacy photo cannot stack tasks onto a busy staff member",async()=>{
 const m=model([task(1,1,"cleaned",{has_proof:0}),task(2,1,"in_progress",{has_proof:1})]),c=controller(m);
 assert.equal((await call(c,"requestCleaningProofForLegacyTask",{id:1,body:{version:0}})).body.code,"STAFF_BUSY");
 assert.equal((await call(c,"markHousekeepingCleaned",{id:2,body:{version:0}})).statusCode,200);
 assert.equal((await call(c,"requestCleaningProofForLegacyTask",{id:1,body:{version:0}})).statusCode,200);
 assert.equal(m.tasks[0].status,"in_progress");assert.equal((await create(c,1,333)).body.code,"STAFF_BUSY");
});
test("REV05 changing priority is versioned and limited to open tasks; no reassignment",async()=>{
 const m=model([task(1,1),task(2,2,"cleaned")]),c=controller(m);
 assert.equal((await call(c,"setHousekeepingTaskPriority",{id:1,body:{version:0,priority:"urgent"}})).statusCode,200);
 assert.equal(m.tasks[0].priority,"urgent");assert.equal(m.tasks[0].assigned_to,1);assert.equal(m.tasks[0].status,"needs_cleaning");
 assert.equal((await call(c,"setHousekeepingTaskPriority",{id:1,body:{version:0,priority:"normal"}})).statusCode,409);
 assert.equal((await call(c,"setHousekeepingTaskPriority",{id:2,body:{version:0,priority:"urgent"}})).statusCode,409);
 assert.equal((await call(c,"setHousekeepingTaskPriority",{id:1,body:{version:1,priority:"normal",assigned_to:2}})).statusCode,400);
 assert.equal((await call(c,"setHousekeepingTaskPriority",{id:1,body:{version:1,priority:"normal"}})).statusCode,200);
});
test("REV05 staff list and own task API expose workload and urgency without other staff data",async()=>{
 const m=model([task(1,1,"needs_cleaning",{priority:"normal"}),task(2,1,"needs_cleaning",{priority:"urgent"}),task(3,2,"in_progress"),task(4,3,"cleaned")]),c=controller(m);
 const roster=await call(c,"listHousekeepingStaff");
 assert.equal(roster.body.staff.find(p=>p.id===1).availability,"assigned");assert.equal(roster.body.staff.find(p=>p.id===2).availability,"cleaning");assert.equal(roster.body.staff.find(p=>p.id===3).available,true);
 const own=await call(c,"listMyHousekeepingTasks",{staffId:1,query:{date:today()}});
 assert.equal(own.body.availability.active_task_count,2);assert.deepEqual(Array.from(own.body.tasks,t=>t.id),[2,1]);assert.ok(own.body.tasks.every(t=>t.assigned_to===1));
 const manager=await call(c,"listManagerHousekeepingTasks",{query:{mode:"today"}});assert.equal(manager.body.tasks[0].id,2);
});
test("REV05 lock helper rolls back and releases even after thrown write error",async()=>{
 const m=model();await assert.rejects(withStaffWorkload(m.pool,1,async()=>{throw Error("synthetic failure");}),/synthetic failure/);
 assert.ok(m.events.some(e=>e[0]==="rollback"));assert.ok(m.events.some(e=>e[0]==="unlock"));
 assert.equal(await withStaffWorkload(m.pool,1,async()=>42),42);
});
test("REV05 all workload mutation routes use common guard, signed Manager only priority, UI disables busy targets",()=>{
 const read=p=>fs.readFileSync(path.join(root,p),"utf8");
 const controller=read("backend/controllers/housekeeping/housekeepingTasksController.js"),routes=read("backend/routes/managerRoutes.js"),manager=read("frontend/managerJS/managerHousekeeping.js"),hk=read("frontend/housekeepingJS/housekeepingTasks.js");
 assert.equal((controller.match(/withStaffWorkload\(/g)||[]).length,4);
 assert.ok(routes.indexOf("router.use(requireManagerAuth)")<routes.indexOf('router.put("/housekeeping/tasks/:id/priority"'));
 assert.match(manager,/opt.disabled=person.available!==true/);assert.match(manager,/priority:prioritySelect.value/);
 assert.match(hk,/Number\(availability.cleaning_count\)>0/);assert.match(hk,/task.priority/);
 assert.ok(!/UPDATE (reservations|accommodations|payment_transactions)/i.test(controller));
 const migration=read("database/migrations/2026-12-22_housekeeping_task_priority.sql");
 assert.match(migration,/DEFAULT 'normal'/);assert.match(migration,/INDEX ix_rev05_hk_staff_workload \(assigned_to,status,id\)/);
});
