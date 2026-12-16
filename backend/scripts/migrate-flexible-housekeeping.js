"use strict";
require("dotenv").config();
const expected=process.argv[2];
if(!expected||expected!==process.env.DB_NAME||!/(test|dev|local)/i.test(expected)){
 console.error("Use the exact TESTING DB_NAME. Production is not supported.");process.exit(1);
}
const {isFlexibleActiveColumn}=require("../utils/housekeepingSchema");
const db=require("../config/db"),fs=require("node:fs"),path=require("node:path");
(async()=>{const pool=db.promise();let c;
 try{
  c=await pool.getConnection();
  const [[row]]=await c.query("SELECT DATABASE() AS schema_name");
  if(row.schema_name!==expected)throw Error("Unexpected database; no changes made.");
  const [cols]=await c.query("SELECT COLUMN_NAME AS name,COLUMN_TYPE AS type,IS_NULLABLE AS nullable,EXTRA AS extra,GENERATION_EXPRESSION AS expr FROM information_schema.COLUMNS WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='housekeeping_tasks'");
  const item=cols.find(x=>x.name==="reservation_item_id"),active=cols.find(x=>x.name==="active_accommodation_id");
  if(!item||!/^int(?:\(\d+\))?$/i.test(item.type))throw Error("Unexpected housekeeping reservation_item_id type; stop for review.");
  const [proof]=await c.query("SELECT TABLE_NAME FROM information_schema.TABLES WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='housekeeping_cleaning_proofs'");
  if(!proof.length)throw Error("Existing cleaning-proof table is required.");
  if(active){
   // Use the same server-side index predicate as task creation. Avoid a
   // connector-specific Buffer/string representation of GROUP_CONCAT.
   const [idx]=await c.query("SELECT INDEX_NAME FROM information_schema.STATISTICS WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='housekeeping_tasks' AND NON_UNIQUE=0 GROUP BY INDEX_NAME HAVING COUNT(*)=1 AND MAX(COLUMN_NAME)='active_accommodation_id'");
   const issues=[];
   if(String(item.nullable).trim().toUpperCase()!=="YES")issues.push("reservation_item_id is not nullable: "+String(item.nullable));
   if(!isFlexibleActiveColumn(active))issues.push("active_accommodation_id metadata: "+JSON.stringify({nullable:String(active.nullable),extra:String(active.extra),expression:String(active.expr)}));
   if(!idx.length)issues.push("single-column unique index on active_accommodation_id not found");
   if(issues.length)throw Error("Unexpected partial migration; stop for review. No schema changes made.\n"+issues.join("\n"));
   console.log("Flexible housekeeping schema already ready.");return;
  }
  const [dupes]=await c.query("SELECT accommodation_id,COUNT(*) AS active_tasks FROM housekeeping_tasks WHERE status<>'verified_ready' GROUP BY accommodation_id HAVING COUNT(*)>1");
  if(dupes.length){console.log(JSON.stringify(dupes));throw Error("Resolve duplicate active tasks through an approved review before migration; no history was deleted.");}
  await c.query(fs.readFileSync(path.resolve(__dirname,"../../database/migrations/2026-12-13_flexible_housekeeping.sql"),"utf8"));
  console.log("Flexible housekeeping schema ready. Existing task IDs and proofs retained.");
 }catch(e){console.error(e.message);process.exitCode=1;}finally{c?.release();await pool.end();}
})();
