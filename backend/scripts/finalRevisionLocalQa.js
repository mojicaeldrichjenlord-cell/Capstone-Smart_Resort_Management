"use strict";
// Local QA only. Does not start the app, load .env, send mail, invoke OCR/AI,
// or call PayPal. --check reads metadata; --apply is explicit DDL; --verify uses rollback fixtures.
const fs=require("node:fs"), path=require("node:path"), crypto=require("node:crypto");
const assert=require("node:assert/strict");
const {reportPeriod,readOperations,readFinance}=require("../utils/revisionReportAnalytics");
const {isFlexibleActiveColumn}=require("../utils/housekeepingSchema");
const {withStaffWorkload,assertCanAssign}=require("../utils/housekeepingWorkload");
const root=path.resolve(__dirname,"../..");
const mig=(file,columns=[],tables=[],indexes=[],settings=[])=>({file:"2026-12-22_"+file+".sql",columns,tables,indexes,settings});
const MIGRATIONS=[
 mig("version_entrance_discount_policy",[["reservations","entrance_discount_policy"]]),
 mig("online_full_payment_intent",["online_payment_type","online_accommodation_amount","online_entrance_amount","online_demo_capture"].map(c=>["reservations",c])),
 mig("online_entrance_id_claims",[["reservations","online_discount_amount"]],["reservation_online_discount_claims"]),
 mig("public_online_payment_discount_policy",[],[],[],[["public_entrance_discount_pct",20],["public_online_full_payment_pct",100],["public_online_id_discount_allowed",1]]),
 mig("ai_conversations",[],["ai_conversations","ai_conversation_messages"]),
 mig("reservation_receipt_catalog_snapshot",["receipt_catalog_name","receipt_catalog_amenities","receipt_catalog_description"].map(c=>["reservation_items",c])),
 mig("housekeeping_task_priority",[["housekeeping_tasks","priority"]],[],[["housekeeping_tasks","ix_rev05_hk_staff_workload"]]),
];
const MIGRATION_SHA256={
 "2026-12-22_online_full_payment_intent.sql": "c99c07639cc8a314a661bec298bc301f9948bf73e1980b6ae68f3e2148d780bc",
 "2026-12-22_housekeeping_task_priority.sql": "f78f5394a57b0874776505e6358163d64c6ad02de6e175f4731940e4708272ec",
 "2026-12-22_ai_conversations.sql": "4931617ee8797ab32069d369b551f77c990dda40fa8e91fdd8867e2bf6999692",
 "2026-12-22_version_entrance_discount_policy.sql": "920680e0731933685c8faa6789c37a2d642885716f9fd84272e3ad749d9eb52f",
 "2026-12-22_public_online_payment_discount_policy.sql": "b9de7f3e60f99b3e8dede7d8e14ba1d7f557fb4f70f6192cf5d9d284bbf37ffa",
 "2026-12-22_reservation_receipt_catalog_snapshot.sql": "bfb367c02d31cabf96396420c75cf929f12f165f0953a8679813921dc102ae56",
 "2026-12-22_online_entrance_id_claims.sql": "b0adda2923afaa9eb53b437f03ce6cfbb485b5ca0f20841e7fd71417683935cd"
};
const BASE_TABLES=["users","reservations","reservation_items","accommodations","accommodation_categories","resort_settings","booking_discounts","payment_transactions","booking_charges","entrance_fee_reconciliations","housekeeping_tasks","reservation_email_notifications"];
const NEW_TABLE_FIELDS={
 reservation_online_discount_claims:["claim_id","reservation_id","discount_type","person_hash","document_hash","created_at"],
 ai_conversations:["id","customer_id","mode","assigned_staff_id","ai_epoch","pending_message_id","pending_until","start_request_id","created_at","updated_at"],
 ai_conversation_messages:["id","conversation_id","sender_type","sender_user_id","body","ai_epoch","client_request_id","reply_to_id","created_at"],
};
function safeConfig(env,confirmed=false) {
 const host=env.QA_DB_HOST||"127.0.0.1",database=String(env.QA_DB_NAME||""),user=String(env.QA_DB_USER||"");
 if(host!=="127.0.0.1"&&host!=="localhost"&&host!=="::1")throw Error("Only loopback QA DB hosts are permitted.");
 if(!/^arvic_(?:restore_test|qa|test)(?:_[a-z0-9]+)+$/i.test(database))throw Error("QA_DB_NAME must be a dedicated arvic_restore_test_*, arvic_qa_* or arvic_test_* database.");
 if(!user)throw Error("Set QA_DB_USER explicitly; do not reuse production config.");
 const port=Number(env.QA_DB_PORT||3306);
 if(!Number.isInteger(port)||port<1||port>65535)throw Error("Invalid QA_DB_PORT.");
 // Require separate, explicit approval after backup for DDL.
 if(confirmed&&env.QA_DB_CONFIRM!==database)throw Error("Set QA_DB_CONFIRM to the isolated database name only after making a backup.");
 const config={host:host==="localhost"?"127.0.0.1":host,port,database,user,password:env.QA_DB_PASSWORD||"",dateStrings:true,connectionLimit:4,connectTimeout:5000,multipleStatements:false};
 // The isolated MySQL 8.4 server uses caching_sha2_password. Trust its own
 // generated CA instead of allowing unauthenticated RSA key retrieval.
 const caPath=String(env.QA_DB_TLS_CA||"").trim();
 if(caPath){
  const ca=fs.readFileSync(caPath);
  // Fail closed for an invalid CA file; never disable certificate verification.
  new crypto.X509Certificate(ca);
  config.ssl={ca,rejectUnauthorized:true,verifyIdentity:false};
 }
 return config;
}
function safeStatements(source) {
 // Our audited migrations contain line comments and simple, non-procedural DDL.
 const statements=source.replace(/^\s*--.*$/gm,"").split(";").map(s=>s.trim()).filter(Boolean);
 if(!statements.length||statements.some(s=>! /^(ALTER TABLE (reservations|reservation_items|housekeeping_tasks)\s+ADD COLUMN\b|CREATE TABLE (reservation_online_discount_claims|ai_conversations|ai_conversation_messages)\s*\(|INSERT INTO resort_settings\s*\()/i.test(s)))throw Error("Unexpected migration SQL; stop for manual review.");
 return statements;
}
function checkedMigration(m){
 const file=fs.readFileSync(path.join(root,"database/migrations",m.file),"utf8").replace(/\r\n/g,"\n");
 if(crypto.createHash("sha256").update(file,"utf8").digest("hex")!==MIGRATION_SHA256[m.file])throw Error("Migration checksum differs: "+m.file+"; stop for review.");
 return safeStatements(file);
}
async function schema(pool,dbName){
 const [c]=await pool.query("SELECT TABLE_NAME AS t,COLUMN_NAME AS c,DATA_TYPE AS type,COLUMN_TYPE AS column_type,IS_NULLABLE AS nullable,COLUMN_DEFAULT AS def,EXTRA AS extra,GENERATION_EXPRESSION AS expr FROM information_schema.COLUMNS WHERE TABLE_SCHEMA=?",[dbName]);
 const [idx]=await pool.query("SELECT TABLE_NAME AS t,INDEX_NAME AS i,COLUMN_NAME AS c,NON_UNIQUE AS nonunique,SEQ_IN_INDEX AS seq FROM information_schema.STATISTICS WHERE TABLE_SCHEMA=? ORDER BY TABLE_NAME,INDEX_NAME,SEQ_IN_INDEX",[dbName]);
 const [tables]=await pool.query("SELECT TABLE_NAME AS t,ENGINE AS engine FROM information_schema.TABLES WHERE TABLE_SCHEMA=?",[dbName]);
 const [fk]=await pool.query("SELECT TABLE_NAME AS t,COLUMN_NAME AS c,REFERENCED_TABLE_NAME AS rt,REFERENCED_COLUMN_NAME AS rc FROM information_schema.KEY_COLUMN_USAGE WHERE TABLE_SCHEMA=? AND REFERENCED_TABLE_SCHEMA=? AND REFERENCED_TABLE_NAME IS NOT NULL",[dbName,dbName]);
 const cols=new Map(c.map(row=>[row.t+"."+row.c,row]));
 const indexes=new Map();
 for(const row of idx){const k=row.t+"."+row.i;const list=indexes.get(k)||[];list.push(row);indexes.set(k,list);}
 const tbl=new Map(tables.map(row=>[row.t,row.engine]));
 const settings=new Map();
 if(tbl.has("resort_settings")){
  const [rows]=await pool.query("SELECT setting_key,setting_value FROM resort_settings WHERE setting_key IN ('public_entrance_discount_pct','public_online_full_payment_pct','public_online_id_discount_allowed')");
  for(const row of rows)settings.set(row.setting_key,Number(row.setting_value));
 }
 return {cols,indexes,tbl,settings,fk};
}
const sameIndex=(s,t,cols,unique=true)=>[...s.indexes.values()].some(rows=>rows[0]?.t===t&&(!unique||Number(rows[0].nonunique)===0)&&rows.map(x=>x.c).join(",")===cols.join(","));
function assertBase(s) {
 for(const table of BASE_TABLES)assert.ok(s.tbl.has(table),"Missing baseline table: "+table);
 for(const t of ["reservations","users","reservation_items","housekeeping_tasks","reservation_email_notifications","booking_discounts","payment_transactions","booking_charges"])assert.equal(String(s.tbl.get(t)).toLowerCase(),"innodb","Table must be transactional: "+t);
 for(const t of ["reservations","users"]){
  const id=s.cols.get(t+".id");assert.ok(id&&id.type==="int"&&!/unsigned/i.test(id.column_type),"Migration FK requires a signed INT "+t+".id; review actual schema before applying.");
 }
 const ac=s.cols.get("housekeeping_tasks.active_accommodation_id");
 assert.ok(ac&&isFlexibleActiveColumn({...ac,name:ac.c}),"Missing or unexpected generated active-accommodation guard.");
 assert.ok(sameIndex(s,"housekeeping_tasks",["active_accommodation_id"]),"Missing unique active-accommodation index.");
 assert.ok(sameIndex(s,"reservation_email_notifications",["reservation_id","kind"]),"Missing email-notification idempotency index.");
}
function migrationState(s,m) {
 const flags=[...m.columns.map(([t,c])=>s.cols.has(t+"."+c)),...m.tables.map(t=>s.tbl.has(t)),...m.indexes.map(([t,i])=>s.indexes.has(t+"."+i)),...m.settings.map(([k])=>s.settings.has(k))];
 if(m.settings.some(([k,v])=>s.settings.has(k)&&s.settings.get(k)!==v))return "CONFLICT";
 if(flags.every(Boolean))return "APPLIED";
 if(flags.every(x=>!x))return "PENDING";
 // Policy upsert can safely fill missing keys without overwriting present correct keys.
 return m.settings.length?"PENDING":"PARTIAL";
}
function verifyApplied(s){
 for(const m of MIGRATIONS)assert.equal(migrationState(s,m),"APPLIED","Migration not completely applied: "+m.file);
 for(const [table,fields] of Object.entries(NEW_TABLE_FIELDS)){
  assert.equal(String(s.tbl.get(table)).toLowerCase(),"innodb","New table not transactional: "+table);
  for(const field of fields)assert.ok(s.cols.has(table+"."+field),"Missing "+table+"."+field);
 }
 for(const [table,fields] of [
  ["reservation_online_discount_claims",["claim_id"]],["reservation_online_discount_claims",["reservation_id","person_hash"]],
  ["reservation_online_discount_claims",["reservation_id","document_hash"]],["ai_conversations",["customer_id","start_request_id"]],
  ["ai_conversation_messages",["conversation_id","client_request_id"]],["ai_conversation_messages",["reply_to_id"]],
 ])assert.ok(sameIndex(s,table,fields),"Missing unique index: "+table+"("+fields.join(",")+")");
 assert.ok(sameIndex(s,"housekeeping_tasks",["assigned_to","status","id"],false),"Missing staff workload index.");
 for(const [t,c,rt,rc] of [
  ["reservation_online_discount_claims","reservation_id","reservations","id"],["ai_conversations","customer_id","users","id"],
  ["ai_conversations","assigned_staff_id","users","id"],["ai_conversation_messages","conversation_id","ai_conversations","id"]
 ])assert.ok(s.fk.some(row=>row.t===t&&row.c===c&&row.rt===rt&&row.rc===rc),"Missing foreign key: "+t+"."+c);

 assert.match(s.cols.get("reservations.entrance_discount_policy").column_type,/legacy_fixed_50.*percent_20_v1/);
 assert.match(s.cols.get("reservations.online_payment_type").column_type,/downpayment.*full/);
 assert.match(s.cols.get("housekeeping_tasks.priority").column_type,/normal.*urgent/);
 for(const col of ["receipt_catalog_name","receipt_catalog_amenities","receipt_catalog_description"])assert.equal(s.cols.get("reservation_items."+col).nullable,"YES");
}
const isDup=e=>e?.code==="ER_DUP_ENTRY";
const hex=()=>crypto.randomBytes(32).toString("hex");
async function rolledBack(pool,work) {
 const conn=await pool.getConnection();
 try{await conn.beginTransaction();return await work(conn);}
 finally{try{await conn.rollback();}finally{conn.release();}}
}
async function testClaims(pool){
 const [reservations]=await pool.query("SELECT id FROM reservations ORDER BY id LIMIT 1");
 if(!reservations.length)return "BLOCKED (no reservation fixture)";
 const id=reservations[0].id,person=hex(),doc=hex();
 const insert="INSERT INTO reservation_online_discount_claims (claim_id,reservation_id,discount_type,person_hash,document_hash) VALUES (?,?,?,?,?)";
 await rolledBack(pool,async conn=>{
  await conn.query(insert,[crypto.randomUUID(),id,"senior",person,doc]);
  await assert.rejects(conn.query(insert,[crypto.randomUUID(),id,"pwd",person,hex()]),isDup);
  await assert.rejects(conn.query(insert,[crypto.randomUUID(),id,"pwd",hex(),doc]),isDup);
 });
 const [rows]=await pool.query("SELECT COUNT(*) AS total FROM reservation_online_discount_claims WHERE reservation_id=? AND person_hash=?",[id,person]);
 assert.equal(Number(rows[0].total),0,"QA fixture did not roll back.");
 return "PASS (duplicate person/document rejected by real unique indexes; rolled back)";
}
async function testConversation(pool){
 const [customers]=await pool.query("SELECT id FROM users WHERE LOWER(role)='customer' AND account_status='active' AND is_verified=1 LIMIT 1");
 if(!customers.length)return "BLOCKED (no verified customer fixture)";
 const id=customers[0].id,nonce=crypto.randomUUID(),turn=crypto.randomUUID();
 const insert="INSERT INTO ai_conversations (customer_id,mode,start_request_id,created_at,updated_at) VALUES (?,'ai',?,UTC_TIMESTAMP(3),UTC_TIMESTAMP(3))";
 await rolledBack(pool,async conn=>{
  const [thread]=await conn.query(insert,[id,nonce]);
  await assert.rejects(conn.query(insert,[id,nonce]),isDup);
  const msg="INSERT INTO ai_conversation_messages (conversation_id,sender_type,body,client_request_id,created_at) VALUES (?,'customer','QA synthetic message',?,UTC_TIMESTAMP(3))";
  const [message]=await conn.query(msg,[thread.insertId,turn]);
  await assert.rejects(conn.query(msg,[thread.insertId,turn]),isDup);
  const reply="INSERT INTO ai_conversation_messages (conversation_id,sender_type,body,reply_to_id,created_at) VALUES (?,'ai','QA synthetic response',?,UTC_TIMESTAMP(3))";
  await conn.query(reply,[thread.insertId,message.insertId]);
  await assert.rejects(conn.query(reply,[thread.insertId,message.insertId]),isDup);
 });
 const [rows]=await pool.query("SELECT COUNT(*) AS total FROM ai_conversations WHERE customer_id=? AND start_request_id=?",[id,nonce]);
 assert.equal(Number(rows[0].total),0,"QA conversation did not roll back.");
 return "PASS (chat request/reply idempotency real unique indexes; rolled back)";
}
async function testHousekeepingLock(pool){
 const [rows]=await pool.query("SELECT id FROM users WHERE LOWER(role)='housekeeping' AND account_status='active' AND is_verified=1 LIMIT 1");
 if(!rows.length)return "BLOCKED (no verified Housekeeping fixture)";
 const id=rows[0].id;
 let release,enter;
 const hold=new Promise(resolve=>release=resolve),firstEntered=new Promise(resolve=>enter=resolve);
 const order=[];
 const first=withStaffWorkload(pool,id,async (_conn,tasks)=>{
  order.push("first");
  enter();
  if(tasks.length)assert.throws(()=>assertCanAssign(tasks),e=>e.code==="STAFF_BUSY");else assertCanAssign(tasks);
  await hold;
 });
 // If initial connection fails, do not hang waiting for entry.
 await Promise.race([firstEntered,first.then(()=>{throw Error("Lock callback not entered");})]);
 const second=withStaffWorkload(pool,id,async()=>{order.push("second");});
 try{
  await new Promise(resolve=>setTimeout(resolve,200));
  assert.deepEqual(order,["first"],"Second assignment callback entered without waiting for staff row lock.");
 }finally{release();await Promise.all([first,second]);}
 assert.deepEqual(order,["first","second"]);
 return "PASS (real concurrent staff row lock serialized; no assignments written)";
}
function todayManila(){return new Date(Date.now()+8*3600000).toISOString().slice(0,10);}
async function testAnalytics(pool){
 const today=todayManila(),from=new Date(Date.parse(today+"T00:00:00Z")-29*86400000).toISOString().slice(0,10),period=reportPeriod(from,today);
 const [ops,finance]=await Promise.all([readOperations(pool,period),readFinance(pool,period)]);
 assert.equal(ops.housekeeping.total,Object.values(ops.housekeeping.status).reduce((a,b)=>a+b,0));
 assert.equal(ops.housekeeping.total,Object.values(ops.housekeeping.priority).reduce((a,b)=>a+b,0));
 assert.equal(ops.conversations.total,Object.values(ops.conversations.modes).reduce((a,b)=>a+b,0));
 assert.equal(finance.paypal.captures,finance.paypal.downpayment+finance.paypal.full+finance.paypal.manual+finance.paypal.other);
 assert.equal(finance.paypal.demo_captures,finance.paypal.demo_downpayment+finance.paypal.demo_full+finance.paypal.demo_manual+finance.paypal.demo_other);
 assert.equal(Math.round(finance.snapshot.amount*100),finance.snapshot.categories.reduce((a,r)=>a+Math.round(r.amount*100),0));
 // Do not print payment records or actual customer/booking amounts.
 return {status:"PASS (real SQL queries under ONLY_FULL_GROUP_BY; aggregate invariants)",coverage:{
  nonDemoCaptures:finance.paypal.captures>0,demoCaptures:finance.paypal.demo_captures>0,
  cleaningTasks:ops.housekeeping.total>0,signedInConversations:ops.conversations.total>0,
 }};
}
// A capture is updated only inside a transaction on the isolated DB and
// restored by rollback. No provider endpoint or live webhook is contacted.
async function testDemoFinance(pool){
 const [found]=await pool.query("SELECT pt.id AS payment_id,pt.reservation_id FROM payment_transactions pt JOIN reservations r ON r.id=pt.reservation_id WHERE pt.provider='paypal' AND pt.payment_purpose='reservation_payment' AND pt.status='paid' AND pt.currency='PHP' AND UPPER(pt.paypal_capture_status)='COMPLETED' AND NULLIF(TRIM(pt.paypal_capture_id),'') IS NOT NULL AND pt.amount>0 LIMIT 1");
 if(!found.length)return "BLOCKED (no recorded verified PayPal capture fixture in isolated database)";
 const id=found[0].payment_id,reservation=found[0].reservation_id,period=reportPeriod(todayManila(),todayManila());
 const snapshotSql="SELECT pt.amount,pt.paid_at,r.online_demo_capture,r.paid_amount,r.created_at FROM payment_transactions pt JOIN reservations r ON r.id=pt.reservation_id WHERE pt.id=?";
 const [original]=await pool.query(snapshotSql,[id]);
 await rolledBack(pool,async conn=>{
  await conn.query("UPDATE reservations SET online_demo_capture=1,paid_amount=1234,created_at=UTC_TIMESTAMP() WHERE id=?",[reservation]);
  await conn.query("UPDATE payment_transactions SET amount=1,paid_at=NOW() WHERE id=?",[id]);
  const a=await readFinance(conn,period);
  await conn.query("UPDATE payment_transactions SET amount=2 WHERE id=?",[id]);
  await conn.query("UPDATE reservations SET paid_amount=5678 WHERE id=?",[reservation]);
  const b=await readFinance(conn,period);
  assert.equal(Math.round((b.paypal.demo_amount-a.paypal.demo_amount)*100),100);
  assert.equal(b.paypal.amount,a.paypal.amount);
  assert.equal(b.snapshot.amount,a.snapshot.amount);
 });
 const [restored]=await pool.query(snapshotSql,[id]);
 assert.deepEqual(restored,original,"Demo QA fixture did not roll back.");
 return "PASS (actual SQL isolates demo capture from non-demo and nominal snapshot; rolled back)";
}
async function main(){
 const args=process.argv.slice(2);
 if(args.length>1||args.some(a=>!["--apply","--check","--verify"].includes(a)))throw Error("Use --check (default), --apply, or --verify.");
 const apply=args.includes("--apply"),verify=apply||args.includes("--verify"),config=safeConfig(process.env,verify);
 for(const m of MIGRATIONS)checkedMigration(m);
 // Lazy import ensures invalid config cannot connect to any database.
 const mysql=require("mysql2/promise");
 const pool=mysql.createPool(config);
 try{
  const [r]=await pool.query("SELECT DATABASE() AS db, @@version AS version, @@session.sql_mode AS sql_mode, @@session.time_zone AS time_zone");
  assert.equal(r[0].db,config.database,"Unexpected connected schema.");
  console.log("LOCAL DB verified:",config.database,"MySQL",r[0].version);
  let s=await schema(pool,config.database);assertBase(s);
  console.log("PASS: baseline tables and idempotency/active-accommodation guards");
  const before=MIGRATIONS.map(m=>[m,migrationState(s,m)]);
  for(const [m,state] of before)console.log(state,m.file);
  if(before.some(([,state])=>["PARTIAL","CONFLICT"].includes(state)))throw Error("Partial/conflicting migration. Do not rerun automatically; review schema.");
  if(before.some(([,state])=>state==="PENDING")&&!apply){
   console.log("BLOCKED: pending migrations. Back up isolated DB, then run with --apply and QA_DB_CONFIRM.");
   process.exitCode=2;return;
  }
  if(apply){
   for(const [m,state] of before){
    if(state==="APPLIED")continue;
    for(const sql of checkedMigration(m))await pool.query(sql);
    console.log("APPLIED",m.file);
   }
   s=await schema(pool,config.database);
  }
  verifyApplied(s);console.log("PASS: all seven revision migrations and indexes");
  if(!verify){console.log("Read-only metadata audit complete. Run --verify to test real SQL and rollback fixtures after backup.");return;}
  const results=[];
  async function run(name,fn){
   try{const value=await fn();const status=typeof value==="string"?value:value.status;results.push({name,status,coverage:value.coverage});console.log(name+":",status);if(value.coverage)console.log("Fixture coverage:",JSON.stringify(value.coverage));}
   catch(e){results.push({name,status:"FAIL"});console.log(name+": FAIL",e.code||e.name,e.sqlMessage?String(e.sqlMessage).replace(/'[^']*'/g,"'[redacted]'"):e.message);}
  }
  await run("ID claim constraints",()=>testClaims(pool));
  await run("Conversation constraints",()=>testConversation(pool));
  await run("Housekeeping concurrency",()=>testHousekeepingLock(pool));
  await run("Report aggregate SQL",async()=>{
   // Run with strict grouping regardless of server default on a single connection.
   const conn=await pool.getConnection();try{
    await conn.query("SET SESSION sql_mode = IF(FIND_IN_SET('ONLY_FULL_GROUP_BY',@@SESSION.sql_mode)>0,@@SESSION.sql_mode,CONCAT_WS(',',NULLIF(@@SESSION.sql_mode,''),'ONLY_FULL_GROUP_BY'))");
    return await testAnalytics(conn);
   }finally{conn.release();}
  });
  await run("Demo PayPal report allocation",()=>testDemoFinance(pool));
  console.log("RESULT:",JSON.stringify(results));
  if(results.some(r=>!r.status.startsWith("PASS")))process.exitCode=1;
  console.log("Browser, actual booking flow, controlled OCR/PayPal/email and print tests are separate required gates.");
 }finally{await pool.end();}
}
if(require.main===module)main().catch(error=>{console.error("LOCAL QA BLOCKED:",error.code||error.name,error.sqlMessage?String(error.sqlMessage).replace(/'[^']*'/g,"'[redacted]'"):error.message);process.exitCode=1;});
module.exports={safeConfig,safeStatements,checkedMigration,migrationState,MIGRATIONS,verifyApplied,assertBase};
