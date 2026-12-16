"use strict";
require("dotenv").config();
const expected=process.argv[2];
if(!expected||expected!==process.env.DB_NAME||!/(test|dev|local)/i.test(expected)){
 console.error("Use the exact TESTING DB_NAME. Production is not supported.");process.exit(1);
}
const db=require("../config/db");
const OLD="enum('confirmation','checkin_reminder')",NEXT="enum('confirmation','checkin_reminder','cancellation')";
const normalize=v=>String(v||"").replace(/\\'/g,"'");
const colsSql="SELECT TABLE_NAME AS table_name,COLUMN_NAME AS name,DATA_TYPE AS type,COLUMN_TYPE AS definition,IS_NULLABLE AS nullable,COLUMN_DEFAULT AS def,EXTRA AS extra FROM information_schema.COLUMNS WHERE TABLE_SCHEMA=DATABASE() AND ((TABLE_NAME='reservation_email_notifications' AND COLUMN_NAME IN ('kind','status','reservation_id')) OR (TABLE_NAME='reservations' AND COLUMN_NAME IN ('explicit_cancelled_at_utc','reservation_status')))";
const kindChange="ALTER TABLE reservation_email_notifications MODIFY COLUMN kind ENUM('confirmation','checkin_reminder','cancellation') NOT NULL";
const timeChange="ALTER TABLE reservations ADD COLUMN explicit_cancelled_at_utc DATETIME NULL DEFAULT NULL";
async function inspect(c){
 const [rows]=await c.query(colsSql);
 const find=(t,n)=>rows.find(r=>r.table_name===t&&r.name===n);
 const kind=find("reservation_email_notifications","kind");
 const status=find("reservation_email_notifications","status");
 const reservationId=find("reservation_email_notifications","reservation_id");
 const reservationStatus=find("reservations","reservation_status");
 const stamp=find("reservations","explicit_cancelled_at_utc");
 if(!kind||kind.type!=="enum"||kind.nullable!=="NO"||![null,"confirmation"].includes(kind.def)||kind.extra!==""||![OLD,NEXT].includes(normalize(kind.definition)))throw Error("Unexpected notification kind. Run the baseline booking-email migration first if missing.");
 if(!status||status.type!=="enum"||status.nullable!=="NO"||normalize(status.definition)!=="enum('pending','sending','sent','skipped','review')"||!reservationId||reservationId.type!=="int"||reservationId.nullable!=="NO"||!reservationStatus)throw Error("Unexpected booking email or reservation schema.");
 if(stamp&&(stamp.type!=="datetime"||String(stamp.definition)!=="datetime"||stamp.nullable!=="YES"||stamp.def!==null||stamp.extra!==""))throw Error("Unexpected explicit cancellation timestamp definition.");
 return {kind:normalize(kind.definition),hasStamp:!!stamp};
}
(async()=>{const pool=db.promise();let c;try{
 c=await pool.getConnection();
 const [[row]]=await c.query("SELECT DATABASE() AS schema_name");
 if(row.schema_name!==expected)throw Error("Unexpected database; no changes made.");
 const [engines]=await c.query("SELECT TABLE_NAME AS name,ENGINE AS engine FROM information_schema.TABLES WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME IN ('reservations','reservation_email_notifications') AND TABLE_TYPE='BASE TABLE'");
 if(engines.length!==2||engines.some(t=>String(t.engine).toLowerCase()!=="innodb"))throw Error("Expected both InnoDB tables. Run baseline migration first.");
 const [indexes]=await c.query("SELECT INDEX_NAME FROM information_schema.STATISTICS WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='reservation_email_notifications' AND NON_UNIQUE=0 GROUP BY INDEX_NAME HAVING COUNT(*)=2 AND SUM(CASE WHEN SEQ_IN_INDEX=1 AND COLUMN_NAME='reservation_id' THEN 1 ELSE 0 END)=1 AND SUM(CASE WHEN SEQ_IN_INDEX=2 AND COLUMN_NAME='kind' THEN 1 ELSE 0 END)=1");
 if(!indexes.length)throw Error("Missing reservation/kind unique index.");
 const [fks]=await c.query("SELECT CONSTRAINT_NAME FROM information_schema.KEY_COLUMN_USAGE WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='reservation_email_notifications' AND COLUMN_NAME='reservation_id' AND REFERENCED_TABLE_SCHEMA=DATABASE() AND REFERENCED_TABLE_NAME='reservations' AND REFERENCED_COLUMN_NAME='id'");
 if(!fks.length)throw Error("Missing notification reservation foreign key.");
 // Validate both shapes before either DDL statement. MySQL DDL commits independently;
 // a rerun can resume exactly these known additive shapes without changing history.
 const before=await inspect(c);
 if(before.kind===OLD)await c.query(kindChange);
 if(!before.hasStamp)await c.query(timeChange);
 const after=await inspect(c);
 if(after.kind!==NEXT||!after.hasStamp)throw Error("Cancellation email schema incomplete; stop and review.");
 console.log("Cancellation email schema ready. Historical records unchanged. No emails sent.");
}catch(e){console.error(e.message);process.exitCode=1;}finally{c?.release();await pool.end();}})();
