"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm"),crypto=require("node:crypto");
const read=p=>fs.readFileSync(path.join(__dirname,"../..",p),"utf8");
const schema=require("../utils/housekeepingSchema");
const workload=require("../utils/housekeepingWorkload");
const source=read("backend/controllers/housekeeping/housekeepingTasksController.js");
const proofSource=read("backend/controllers/housekeeping/housekeepingProofController.js");
const checkoutSource=read("backend/controllers/frontdesk/frontdeskCheckoutController.js");
const day=vm.runInNewContext(source.slice(source.indexOf("function manilaToday()"),source.indexOf("function dayValid("))+";manilaToday()");
const newTask={accommodation_id:66,assigned_to:2,task_date:day};
const goodColumn={name:"active_accommodation_id",extra:"STORED GENERATED",nullable:"YES",expr:"(case when (`status` <> _utf8mb4'verified_ready') then `accommodation_id` else NULL end)"};
const goodCols=[goodColumn,{name:"reservation_item_id",nullable:"YES"}];
// Exact GENERATION_EXPRESSION reported by the user's restored MySQL test DB.
const escapedColumn={...goodColumn,expr:goodColumn.expr.replace(/'/g,"\\'")};
function resp(){return {code:200,status(n){this.code=n;return this;},json(body){this.body=body;return this;},set(headers){this.headers=headers;return this;},type(v){this.mime=v;return this;},send(bytes){this.bytes=bytes;return this;}};}
function fixture({cols=goodCols,index=true,occupied=false}={}){
 let task=null,proof=null,checkout=null,cleaning=null; const queries=[],history=[];
 const users=new Map([[1,{id:1,role:"manager",active:true}],[2,{id:2,role:"housekeeping",active:true}],[3,{id:3,role:"housekeeping",active:true}],[4,{id:4,role:"housekeeping",active:false}]]);
 const staff=id=>users.get(id)?.role==="housekeeping"&&users.get(id)?.active;
 const records=()=>[...history,...(task?[task]:[])];
 const query=async(sql,p=[])=>{
  queries.push({sql,p:Array.from(p)});p=Array.from(p);
  if(sql.includes("information_schema.COLUMNS"))return [cols];
  if(sql.includes("information_schema.STATISTICS"))return [index?[{INDEX_NAME:"uq_housekeeping_active_accommodation"}]:[]];
  if(sql.startsWith("SELECT a.id AS accommodation_id"))return [[{accommodation_id:66,accommodation:"Family Room A",category:"Rooms",listing_status:"available",occupied:occupied?1:0,active_task_id:task&&task.status!=="verified_ready"?task.id:null,active_task_date:task?.task_date,last_checkout_utc:checkout,last_verified_cleaning_utc:cleaning,checkout_reservation_code:checkout?"R-123":null,checkout_manila:checkout?"2026-12-16 14:00:00":null},{accommodation_id:67,accommodation:"Nipa Hut",category:"Cottages",listing_status:"unavailable",occupied:0}]];
  if(sql.startsWith("SELECT id FROM users WHERE id=?")){assert.match(sql,/FOR UPDATE$/);return [staff(p[0])?[{id:p[0]}]:[]];}
  if(sql.startsWith("SELECT id,status FROM housekeeping_tasks")){assert.match(sql,/FOR UPDATE$/);return [records().filter(t=>t.assigned_to===p[0]&&["needs_cleaning","in_progress"].includes(t.status)).map(t=>({id:t.id,status:t.status}))];}
  if(sql.startsWith("SELECT assigned_to FROM housekeeping_tasks"))return [task&&task.id===p[0]&&task.status==="cleaned"&&task.version===p[1]?[{assigned_to:task.assigned_to}]:[]];
  if(sql.startsWith("SELECT COALESCE(SUM("))return [[{assigned_count:records().filter(t=>t.assigned_to===p[0]&&t.status==="needs_cleaning").length,cleaning_count:records().filter(t=>t.assigned_to===p[0]&&t.status==="in_progress").length,pending_review_count:records().filter(t=>t.assigned_to===p[0]&&t.status==="cleaned").length}]];
  if(sql.startsWith("SELECT u.id,u.fullname,"))return [[{id:2,fullname:"Staff 2"},{id:3,fullname:"Staff 3"}]];
  if(sql.startsWith("INSERT INTO housekeeping_tasks")){
   if(p[4]!==66||!staff(p[3])||p[0]!==day||p[5]!==day)return [{affectedRows:0}];
   if(task&&task.status!=="verified_ready"){const e=Error("Duplicate");e.code="ER_DUP_ENTRY";throw e;}
   if(task)history.push({...task});
   task={id:history.length+10,reservation_item_id:null,accommodation_id:66,accommodation_name:"Family Room A",reservation_code:null,task_date:p[0],status:"needs_cleaning",assigned_to:p[3],assigned_name:"Staff "+p[3],priority:p[2],version:0,verified_by:null};proof=null;
   return [{affectedRows:1,insertId:task.id}];
  }
  if(sql.startsWith("SELECT ht.id, ht.reservation_item_id")){
   const rows=records().filter(t=>sql.includes("ht.assigned_to = ?")?t.assigned_to===p[0]&&(t.task_date===p[1]||(t.task_date<p[1]&&t.status!=="verified_ready")):sql.includes("ht.task_date <= ?")?(t.status==="verified_ready"?t.verified_day===p[0]:t.task_date<=p[0]):t.task_date===p[0]);
   return [rows.map(t=>({...t,has_proof:t===task&&proof?1:0}))];
  }
  if(sql.startsWith("UPDATE housekeeping_tasks ht JOIN users")){
   if(!task||task.id!==p[1]||task.version!==p[2]||task.status!=="needs_cleaning"||!staff(p[0]))return [{affectedRows:0}];
   task.assigned_to=p[0];task.version++;return [{affectedRows:1}];
  }
  if(sql.startsWith("UPDATE housekeeping_tasks SET status = 'in_progress'")){
   if(!task||task.id!==p[0]||task.assigned_to!==p[1]||task.version!==p[2]||task.status!=="needs_cleaning")return [{affectedRows:0}];
   task.status="in_progress";task.version++;return [{affectedRows:1}];
  }
  if(sql.startsWith("UPDATE housekeeping_tasks SET status = 'cleaned'")){
   if(!task||task.id!==p[0]||task.assigned_to!==p[1]||task.version!==p[2]||task.status!=="in_progress"||!proof)return [{affectedRows:0}];
   task.status="cleaned";task.version++;return [{affectedRows:1}];
  }
  if(sql.startsWith("INSERT INTO housekeeping_cleaning_proofs")){
   if(!task||task.id!==p[5]||task.assigned_to!==p[6]||task.version!==p[7]||task.status!=="in_progress")return [{affectedRows:0}];
   proof={uploaded_by:p[0],mime_type:p[1],image_data:p[2],image_size:p[3],reviewed_by:null};return [{affectedRows:1}];
  }
  if(sql.startsWith("SELECT p.image_data")){
   if(!task||!proof||task.id!==p[0])return [[]];
   if(sql.includes("ht.assigned_to = ?")&&(task.assigned_to!==p[1]||proof.uploaded_by!==p[2]))return [[]];
   if(!sql.includes("ht.assigned_to = ?")&&!["cleaned","verified_ready"].includes(task.status))return [[]];
   return [[proof]];
  }
  if(sql.startsWith("UPDATE housekeeping_cleaning_proofs p")){
   if(!task||!proof||task.id!==p[1]||task.version!==p[2]||task.status!=="cleaned")return [{affectedRows:0}];
   proof.reviewed_by=p[0];return [{affectedRows:1}];
  }
  if(sql.startsWith("UPDATE housekeeping_tasks ht SET ht.status = 'verified_ready'")){
   if(!task||task.status!=="cleaned"||task.id!==p[1]||task.version!==p[2]||proof?.reviewed_by!==p[3]||(occupied&&task.reservation_item_id!==null))return [{affectedRows:0}];
   task.status="verified_ready";task.verified_by=p[0];task.verified_day=day;task.version++;return [{affectedRows:1}];
  }
  if(sql.startsWith("UPDATE housekeeping_tasks ht SET ht.status='in_progress'")){
   if(!task||task.status!=="cleaned"||task.id!==p[0]||task.version!==p[1]||task.assigned_to!==p[2]||proof)return [{affectedRows:0}];
   task.status="in_progress";task.version++;return [{affectedRows:1}];
  }
  throw Error("Unexpected SQL "+sql);
 };
 const db={promise:()=>({query,async getConnection(){let started=false,locked=null;return {
   async beginTransaction(){started=true;},async query(sql,p=[]){assert.ok(started);
    if(sql.startsWith("SELECT id FROM users WHERE id=?"))locked=p[0];
    else assert.ok(locked!==null,"staff row must be locked first");
    if(sql.startsWith("SELECT id,status"))assert.equal(p[0],locked);
    return query(sql,p);
   },async commit(){assert.ok(started);started=false;},async rollback(){started=false;},release(){assert.equal(started,false);}
  };}})};
 function load(src){
  const exports={};const module={exports};const multer=()=>({single:()=>()=>{}});multer.memoryStorage=()=>({});
  vm.runInNewContext(src,{exports,module,Buffer,console:{error(){}},require:n=>n==="node:crypto"?crypto:n==="multer"?multer:n.endsWith("housekeepingSchema")?schema:n.endsWith("housekeepingWorkload")?workload:db});return module.exports;
 }
 const control={...load(source),...load(proofSource)};
 async function call(name,{id=task?.id||10,body={},query={},manager=1,staff=2,file}={}){
  const res=resp();await control[name]({params:{id:String(id)},body,query,managerUser:{id:manager},housekeepingUser:{id:staff},file},res);return res;
 }
 return {call,queries,getTask:()=>task,getProof:()=>proof,setCheckout:v=>checkout=v,setCleaning:v=>cleaning=v,setTask:v=>task=v,setProof:v=>proof=v,occupied,history};
}
const photo={mimetype:"image/jpeg",buffer:Buffer.concat([Buffer.from([0xff,0xd8,0xff]),Buffer.alloc(20)])};
async function create(f,body=newTask){return f.call("createHousekeepingTask",{body});}
async function start(f,staff=2,version=0){return f.call("startHousekeepingTask",{staff,body:{version}});}
async function upload(f,staff=2,version="1",file=photo){return f.call("uploadCleaningProof",{staff,body:{version},file});}
async function cleaned(f,staff=2,version=1){return f.call("markHousekeepingCleaned",{staff,body:{version}});}
async function review(f,manager=1,version=2){return f.call("reviewManagerCleaningProof",{manager,body:{version}});}
async function verify(f,manager=1,version=2){return f.call("verifyHousekeepingTask",{manager,body:{version}});}
test("Batch C generated unique key preflight verifies expected expression, nullability and index",async()=>{
 assert.equal(schema.isFlexibleActiveColumn(goodColumn),true);
 for(const c of [{...goodColumn,extra:""},{...goodColumn,nullable:"NO"},{...goodColumn,expr:"NULL"},{...goodColumn,expr:"accommodation_id"}])assert.equal(schema.isFlexibleActiveColumn(c),false);
 for(const options of [{cols:[]},{cols:[{...goodColumn,extra:""},goodCols[1]]},{index:false},{cols:[goodColumn,{name:"reservation_item_id",nullable:"NO"}]}]){
  const f=fixture(options);assert.equal((await create(f)).code,503);assert.ok(!f.queries.some(q=>q.sql.startsWith("INSERT")));
 }
});
test("Batch C can assign routine accommodation independent of a reservation and active task uniqueness",async()=>{
 const f=fixture();assert.equal((await create(f)).code,201);assert.equal(f.getTask().reservation_item_id,null);
 const duplicate=await create(f,{...newTask,assigned_to:3});assert.equal(duplicate.code,409);assert.equal(duplicate.body.code,"TASK_ALREADY_EXISTS");
 const busy=await create(f,{...newTask,accommodation_id:67});assert.equal(busy.code,409);assert.equal(busy.body.code,"STAFF_BUSY");
 assert.match(f.queries.find(q=>q.sql.startsWith("INSERT INTO housekeeping_tasks")).sql,/SELECT NULL,a.id/);
});
test("Batch C same-day only and strict new payload",async()=>{
 const f=fixture();
 for(const body of [{reservation_item_id:1,assigned_to:2},{...newTask,task_date:"2000-01-01"},{...newTask,task_date:"2999-01-01"},{...newTask,accommodation_id:true},{...newTask,assigned_to:[2]},{...newTask,created_by:9}]){
  assert.equal((await create(f,body)).code,400);assert.equal(f.queries.length,0);
 }
 for(const body of [{...newTask,assigned_to:4},{...newTask,accommodation_id:111}])assert.equal((await create(f,body)).code,409);
});
test("Batch C recent actual checkout priority, assignment removes it, verified cleaning suppresses it until another checkout",async()=>{
 const f=fixture({occupied:true});
 const list=async()=>f.call("listEligibleHousekeepingItems",{query:{}});
 assert.equal((await list()).body.items[0].awaiting_assignment,false);
 f.setCheckout("2026-12-16 06:00:00.000001");let item=(await list()).body.items[0];assert.equal(item.awaiting_assignment,true);assert.equal(item.occupied,true);
 assert.equal((await create(f)).code,201);item=(await list()).body.items[0];assert.equal(item.awaiting_assignment,false);assert.equal(item.active_task_id,10);
 f.getTask().status="verified_ready";f.setCleaning("2026-12-16 06:00:00.000002");
 assert.equal((await list()).body.items[0].awaiting_assignment,false);
 f.setCheckout("2026-12-16 06:00:00.000003");assert.equal((await list()).body.items[0].awaiting_assignment,true);
 const q=f.queries.find(q=>q.sql.startsWith("SELECT a.id"));assert.match(q.sql,/r.checked_out_at_utc >=/);assert.match(q.sql,/r.reservation_status='completed'/);assert.doesNotMatch(q.sql,/ri.check_out_date/);
});
test("Batch C assignment read exposes no guest/payment details and preserves listing status",async()=>{
 const f=fixture();const r=await f.call("listEligibleHousekeepingItems",{query:{}});
 assert.equal(r.code,200);assert.equal(r.body.items[1].listing_status,"unavailable");
 assert.equal(r.body.items[0].guest_count,undefined);assert.equal(r.body.items[0].paid_amount,undefined);
 assert.equal((await f.call("listEligibleHousekeepingItems",{query:{date:"2000-01-01"}})).code,400);
});
test("Batch C manager daily backlog, date history and staff ownership filters",async()=>{
 const f=fixture();await create(f);const task=f.getTask();task.task_date="2000-01-01";
 assert.equal((await f.call("listManagerHousekeepingTasks",{query:{mode:"today"}})).body.tasks.length,1);
 assert.equal((await f.call("listManagerHousekeepingTasks",{query:{mode:"history",date:day}})).body.tasks.length,0);
 assert.equal((await f.call("listManagerHousekeepingTasks",{query:{mode:"history",date:"2000-01-01"}})).body.tasks.length,1);
 assert.equal((await f.call("listMyHousekeepingTasks",{staff:2})).body.tasks.length,1);
 assert.equal((await f.call("listMyHousekeepingTasks",{staff:3})).body.tasks.length,0);
 task.status="verified_ready";task.verified_day=day;
 assert.equal((await f.call("listManagerHousekeepingTasks",{query:{mode:"today"}})).body.tasks.length,1);
 assert.equal((await f.call("listManagerHousekeepingTasks",{query:{mode:"wrong"}})).code,400);
 assert.equal((await f.call("listManagerHousekeepingTasks",{query:{mode:"history",date:"2999-01-01"}})).code,400);
});
test("Batch C lifecycle requires signed staff, proof review, correct optimistic version; next task allowed",async()=>{
 const f=fixture();await create(f);
 assert.equal((await start(f,3)).code,409);assert.equal((await start(f)).code,200);assert.equal((await start(f)).code,409);
 assert.equal((await cleaned(f)).code,409);assert.equal((await upload(f,3)).code,409);assert.equal((await upload(f)).code,201);
 assert.equal((await cleaned(f)).code,200);assert.equal((await verify(f)).code,409);
 const p=await f.call("getManagerCleaningProof");assert.equal(p.code,200);assert.equal(p.headers["Cache-Control"],"no-store, private");
 assert.equal((await review(f)).code,200);assert.equal((await verify(f,99)).code,409);assert.equal((await verify(f)).code,200);
 assert.equal(f.getTask().status,"verified_ready");assert.equal((await create(f)).code,201);assert.equal(f.history.length,1);
 assert.ok(f.queries.filter(q=>/^(UPDATE|INSERT|DELETE)/i.test(q.sql)).every(q=>/^(UPDATE|INSERT INTO) housekeeping_(tasks|cleaning_proofs)/i.test(q.sql)));
});
test("Batch C reassignment only before starting, valid active staff and fresh version",async()=>{
 const f=fixture();await create(f);
 for(const body of [{assigned_to:4,version:0},{assigned_to:3,version:1}])assert.equal((await f.call("reassignHousekeepingTask",{body})).code,409);
 assert.equal((await f.call("reassignHousekeepingTask",{body:{assigned_to:3,version:0}})).code,200);
 assert.equal((await start(f,2,1)).code,409);assert.equal((await start(f,3,1)).code,200);
 assert.equal((await f.call("reassignHousekeepingTask",{body:{assigned_to:2,version:2}})).code,409);
});
test("Batch C routine task can be verified while occupied but legacy turnover occupancy gate remains",async()=>{
 for(const legacy of [false,true]){
  const f=fixture({occupied:true});await create(f);if(legacy)f.getTask().reservation_item_id=41;
  await start(f);await upload(f);await cleaned(f);await review(f);
  assert.equal((await verify(f)).code,legacy?409:200);
 }
 assert.match(source,/ht.reservation_item_id IS NULL OR NOT EXISTS/);
});
test("Batch C proof validation rejects malformed version, oversized or invalid images and private reads",async()=>{
 const f=fixture();await create(f);await start(f);
 for(const version of [""," 1","01","1e0",1])assert.equal((await upload(f,2,version)).code,400);
 assert.equal((await upload(f,2,"1",{...photo,buffer:Buffer.alloc(2*1024*1024+1)})).code,413);
 assert.equal((await upload(f,2,"1",{...photo,buffer:Buffer.alloc(30)})).code,415);
 assert.equal((await upload(f)).code,201);assert.equal((await f.call("getHousekeepingCleaningProof",{staff:3})).code,404);
 assert.equal((await f.call("getManagerCleaningProof")).code,404);await cleaned(f);f.getProof().image_data=Buffer.concat([photo.buffer,Buffer.alloc(2*1024*1024)]);
 for(const method of ["getManagerCleaningProof","getHousekeepingCleaningProof"])assert.equal((await f.call(method)).code,422);
});
test("Batch C legacy missing-photo request keeps same task and requires current version",async()=>{
 const f=fixture();await create(f);f.getTask().status="cleaned";f.getTask().version=2;
 assert.equal((await f.call("requestCleaningProofForLegacyTask",{body:{version:1}})).code,409);
 assert.equal((await f.call("requestCleaningProofForLegacyTask",{body:{version:2}})).code,200);assert.equal(f.getTask().status,"in_progress");assert.equal(f.getTask().version,3);
});
function checkoutFixture(summary,fail=false){
 const events=[];
 const connection={beginTransaction:async()=>events.push("begin"),query:async(sql)=>{events.push(sql);if(fail){const e=Error("Unknown column checked_out_at_utc");e.code="ER_BAD_FIELD_ERROR";throw e;}return [{affectedRows:1}];},commit:async()=>events.push("commit"),rollback:async()=>events.push("rollback"),release:()=>events.push("release")};
 const a=checkoutSource.indexOf("const completeCheckout ="),b=checkoutSource.indexOf("module.exports =",a);
 const complete=vm.runInNewContext(checkoutSource.slice(a,b)+"\ncompleteCheckout",{db:{promise:()=>({getConnection:async()=>connection})},buildCheckoutSummary:async()=>summary,console:{error(){}}});
 return {events,run:async()=>{const r=resp();await complete({params:{id:"10"}},r);return r;}};
}
test("Batch C actual checkout timestamp written atomically only on successful first checkout",async()=>{
 const good=checkoutFixture({checkout_allowed:true,already_completed:false});assert.equal((await good.run()).code,200);
 assert.match(good.events[1],/reservation_status = 'completed',\s*is_checked_in = 0,\s*checked_out_at_utc = UTC_TIMESTAMP\(6\)/);assert.equal(good.events[2],"commit");
 for(const s of [{checkout_allowed:false,already_completed:false},{checkout_allowed:true,already_completed:true}]){const f=checkoutFixture(s);await f.run();assert.ok(!f.events.some(e=>e.includes("UPDATE reservations")));}
 const absent=checkoutFixture({checkout_allowed:true},true);assert.equal((await absent.run()).code,503);assert.ok(absent.events.includes("rollback"));assert.ok(!absent.events.includes("commit"));
});
test("Batch C migration keeps prior links and proof history; production schema scripts reject unsafe target",()=>{
 const flex=read("database/migrations/2026-12-13_flexible_housekeeping.sql"),stamp=read("backend/scripts/migrate-checkout-timestamp.js"),script=read("backend/scripts/migrate-flexible-housekeeping.js");
 assert.match(flex,/MODIFY COLUMN reservation_item_id INT NULL/);assert.match(flex,/UNIQUE KEY uq_housekeeping_active_accommodation/);assert.doesNotMatch(flex,/DELETE|DROP TABLE|UPDATE /i);
 assert.match(stamp,/ADD COLUMN checked_out_at_utc DATETIME\(6\) NULL DEFAULT NULL/);assert.doesNotMatch(stamp,/UPDATE reservations/);
 assert.match(script,/GROUP BY accommodation_id HAVING COUNT\(\*\)>1/);assert.match(script,/isFlexibleActiveColumn\(active\)/);
 for(const code of [script,stamp]){let exit;assert.throws(()=>vm.runInNewContext(code,{require:n=>{if(n==="dotenv")return {config(){}};throw Error("Unsafe DB import");},process:{argv:["node","migration.js","production"],env:{DB_NAME:"production"},exit:n=>{exit=n;throw Error("blocked");}},console:{error(){}}}),/blocked/);assert.equal(exit,1);}
});
test("Batch C UI does not show an empty priority list or permit assignment on failed refresh",()=>{
 const js=read("frontend/managerJS/managerHousekeeping.js");
 assert.match(js,/let assignmentReady=false/);assert.match(js,/Priority list unavailable\. Refresh Tasks\./);
 assert.match(js,/if \(busy \|\| mode!=="today" \|\| !assignmentReady/);
 assert.match(js,/isToday&&assignmentReady\?String\(awaiting.length\):"—"/);
});

test("Batch C schema compatibility accepts MySQL ANSI_QUOTES without relaxing generation rules",()=>{
 const ansi={...goodColumn,expr:'(case when ("status" <> _utf8mb4\'verified_ready\') then "accommodation_id" else NULL end)'};
 assert.equal(schema.isFlexibleActiveColumn(ansi),true);
 assert.equal(schema.isFlexibleActiveColumn({...ansi,expr:Buffer.from(ansi.expr)}),true);
 assert.equal(schema.isFlexibleActiveColumn({...ansi,expr:"CASE WHEN status != 'verified_ready' THEN accommodation_id ELSE NULL END"}),true);
 for(const expr of [
  "CASE WHEN status <> 'verified_(ready)' THEN accommodation_id ELSE NULL END",
  "CASE WHEN status <> 'verified_ready ' THEN accommodation_id ELSE NULL END",
  "CASE WHEN status = 'verified_ready' THEN accommodation_id ELSE NULL END",
  "CASE WHEN status <> 'verified_ready' THEN id ELSE NULL END",
  "CASE WHEN status <> 'verified_ready' THEN accommodation_id ELSE 0 END",
  "CASE WHEN status <> 'verified_ready' OR 1=1 THEN accommodation_id ELSE NULL END"
 ])assert.equal(schema.isFlexibleActiveColumn({...ansi,expr}),false,expr);
});
test("Batch C exact escaped MySQL metadata permits assignment and still rejects altered expressions",async()=>{
 assert.equal(escapedColumn.expr, "(case when (`status` <> _utf8mb4\\'verified_ready\\') then `accommodation_id` else NULL end)");
 assert.equal(schema.isFlexibleActiveColumn(escapedColumn),true);
 for(const expr of [
  escapedColumn.expr.replace("verified_ready","needs_cleaning"),
  escapedColumn.expr.replace("verified_ready","verified_ready "),
  escapedColumn.expr.replace("verified_ready","verified_READY"),
  escapedColumn.expr.replace("\\'","'"),
  escapedColumn.expr.replace("verified_ready\\'","verified_ready'"),
  escapedColumn.expr.replace("<>","="),
  escapedColumn.expr.replace("else NULL","else 1"),
  escapedColumn.expr.replace("then `accommodation_id`","then id")
 ]){
  assert.equal(schema.isFlexibleActiveColumn({...escapedColumn,expr}),false,expr);
  const f=fixture({cols:[{...escapedColumn,expr},goodCols[1]]});
  assert.equal((await create(f)).code,503);
  assert.ok(!f.queries.some(q=>q.sql.startsWith("INSERT")));
 }
 const f=fixture({cols:[escapedColumn,goodCols[1]]});
 assert.equal((await create(f)).code,201);
 assert.equal((await create(f)).code,409);
});
test("Batch C existing schema migration is read-only and reports precise mismatch instead of changing tables",async()=>{
 const script=read("backend/scripts/migrate-flexible-housekeeping.js");
 for(const scenario of ["ansi-ready","escaped-ready","wrong-expression","missing-index","nonnullable-item"]){
  const queries=[],logs=[],errors=[];
  const ansi={...goodColumn,expr:'case when ("status" <> _utf8mb4\'verified_ready\') then "accommodation_id" else NULL end'};
  const connection={release(){},async query(sql){
   queries.push(sql);
   if(sql.startsWith("SELECT DATABASE"))return [[{schema_name:"arvic_restore_test_20261020"}]];
   if(sql.includes("information_schema.COLUMNS"))return [[{name:"reservation_item_id",type:"int",nullable:scenario==="nonnullable-item"?"NO":"YES"},{...ansi,expr:scenario==="wrong-expression"?"NULL":scenario==="escaped-ready"?escapedColumn.expr:ansi.expr}]];
   if(sql.includes("information_schema.TABLES"))return [[{TABLE_NAME:"housekeeping_cleaning_proofs"}]];
   if(sql.includes("information_schema.STATISTICS")){
    assert.match(sql,/NON_UNIQUE=0 GROUP BY INDEX_NAME HAVING COUNT\(\*\)=1 AND MAX\(COLUMN_NAME\)='active_accommodation_id'/);
    return [scenario==="missing-index"?[]:[{INDEX_NAME:"uq_housekeeping_active_accommodation"}]];
   }
   throw Error("Unexpected DB operation: "+sql);
  }};
  const db={promise:()=>({getConnection:async()=>connection,end:async()=>{}})};
  const process={argv:["node","migration.js","arvic_restore_test_20261020"],env:{DB_NAME:"arvic_restore_test_20261020"},exitCode:0,exit(){throw Error("Unexpected exit");}};
  await vm.runInNewContext(script,{require(n){if(n==="dotenv")return {config(){}};if(n.endsWith("housekeepingSchema"))return schema;if(n.endsWith("config/db"))return db;return require(n);},process,console:{log:s=>logs.push(s),error:s=>errors.push(s)},__dirname:path.join(__dirname,"../scripts")});
  assert.equal(queries.length,4);assert.ok(queries.every(sql=>sql.startsWith("SELECT")));
  if(scenario==="ansi-ready"||scenario==="escaped-ready"){assert.equal(process.exitCode,0);assert.match(logs.join(" "),/already ready/);}
  else{assert.equal(process.exitCode,1);assert.match(errors.join(" "),/No schema changes made/);assert.match(errors.join(" "),scenario==="wrong-expression"?/metadata/:scenario==="missing-index"?/single-column unique index/:/not nullable/);}
 }
});
