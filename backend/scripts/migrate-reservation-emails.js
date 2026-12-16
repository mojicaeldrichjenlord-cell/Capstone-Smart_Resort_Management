"use strict";
require("dotenv").config();
const expected=process.argv[2];
if(!expected||expected!==process.env.DB_NAME||!/(test|dev|local)/i.test(expected)){
 console.error("Use the exact TESTING DB_NAME. Production is not supported.");process.exit(1);
}
const db=require("../config/db"),fs=require("node:fs"),path=require("node:path");
const columns={
 id:["bigint","NO"],reservation_id:["int","NO"],kind:["enum","NO"],status:["enum","NO"],
 created_at_utc:["datetime","NO"],claimed_at_utc:["datetime","YES"],sent_at_utc:["datetime","YES"],
 provider_message_id:["varchar","YES"],result_code:["varchar","YES"]
};
function enumShape(value,expected){
 // Metadata sometimes escapes quote delimiters. Accept only the known labels in order.
 const type=String(value||"").replace(/\\'/g,"'");
 return type===expected;
}
async function validateLedger(c){
 const [cols]=await c.query("SELECT COLUMN_NAME AS name,DATA_TYPE AS type,COLUMN_TYPE AS definition,IS_NULLABLE AS nullable,EXTRA AS extra,COLUMN_KEY AS key_type FROM information_schema.COLUMNS WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='reservation_email_notifications'");
 for(const [name,[type,nullable]] of Object.entries(columns)){
  const col=cols.find(x=>String(x.name)===name);
  if(!col||String(col.type)!==type||String(col.nullable)!==nullable)throw Error("Unexpected booking-email ledger column: "+name);
  if(name==="id"&&(!String(col.extra).includes("auto_increment")||String(col.key_type)!=="PRI"))throw Error("Invalid notification ID");
  if(name==="kind"&&!enumShape(col.definition,"enum('confirmation','checkin_reminder')")&&!enumShape(col.definition,"enum('confirmation','checkin_reminder','cancellation')"))throw Error("Unexpected notification kind definition");
  if(name==="status"&&!enumShape(col.definition,"enum('pending','sending','sent','skipped','review')"))throw Error("Unexpected notification status definition");
 }
 const [indexes]=await c.query("SELECT INDEX_NAME FROM information_schema.STATISTICS WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='reservation_email_notifications' AND NON_UNIQUE=0 GROUP BY INDEX_NAME HAVING COUNT(*)=2 AND SUM(CASE WHEN SEQ_IN_INDEX=1 AND COLUMN_NAME='reservation_id' THEN 1 ELSE 0 END)=1 AND SUM(CASE WHEN SEQ_IN_INDEX=2 AND COLUMN_NAME='kind' THEN 1 ELSE 0 END)=1");
 if(!indexes.length)throw Error("Missing reservation/kind unique index; stop for review.");
 const [fks]=await c.query("SELECT CONSTRAINT_NAME FROM information_schema.KEY_COLUMN_USAGE WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='reservation_email_notifications' AND COLUMN_NAME='reservation_id' AND REFERENCED_TABLE_SCHEMA=DATABASE() AND REFERENCED_TABLE_NAME='reservations' AND REFERENCED_COLUMN_NAME='id'");
 if(!fks.length)throw Error("Missing notification reservation foreign key; stop for review.");
}
(async()=>{const pool=db.promise();let c;try{
 c=await pool.getConnection();
 const [[row]]=await c.query("SELECT DATABASE() AS schema_name");
 if(row.schema_name!==expected)throw Error("Unexpected database; no changes made.");
 const [[col]]=await c.query("SELECT COLUMN_TYPE AS typ,COLUMN_KEY AS key_type FROM information_schema.COLUMNS WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='reservations' AND COLUMN_NAME='id'");
 if(!col||!/^int(?:\(\d+\))?$/i.test(String(col.typ))||String(col.key_type)!=="PRI")throw Error("Unexpected reservations.id type.");
 const [existing]=await c.query("SELECT ENGINE AS engine FROM information_schema.TABLES WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='reservation_email_notifications' AND TABLE_TYPE='BASE TABLE'");
 if(existing.length){
  if(String(existing[0].engine).toLowerCase()!=="innodb")throw Error("Unexpected notification table engine; stop for review.");
  await validateLedger(c);console.log("Testing booking email ledger already ready. No emails sent.");return;
 }
 await c.query(fs.readFileSync(path.resolve(__dirname,"../../database/migrations/2026-12-13_reservation_email_notifications.sql"),"utf8"));
 await validateLedger(c);
 console.log("Testing booking email ledger ready. No emails sent.");
}catch(e){console.error(e.message);process.exitCode=1;}finally{c?.release();await pool.end();}})();
