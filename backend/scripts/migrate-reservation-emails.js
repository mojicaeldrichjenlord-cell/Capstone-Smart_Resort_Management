"use strict";
require("dotenv").config();
const expected=process.argv[2];
if(!expected||expected!==process.env.DB_NAME||!/(test|dev|local)/i.test(expected)){console.error("Use the exact TESTING DB_NAME. Production is not supported.");process.exit(1);}
const db=require("../config/db"),fs=require("node:fs"),path=require("node:path");
(async()=>{const pool=db.promise();let c;try{
 c=await pool.getConnection();
 const [[row]]=await c.query("SELECT DATABASE() AS schema_name");if(row.schema_name!==expected)throw Error("Unexpected database; no changes made.");
 const [[col]]=await c.query("SELECT COLUMN_TYPE AS typ,COLUMN_KEY AS key_type FROM information_schema.COLUMNS WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='reservations' AND COLUMN_NAME='id'");
 if(!col||!/^int(?:\(\d+\))?$/i.test(col.typ)||col.key_type!=="PRI")throw Error("Unexpected reservations.id type.");
 await c.query(fs.readFileSync(path.resolve(__dirname,"../../database/migrations/2026-12-13_reservation_email_notifications.sql"),"utf8"));
 const [indexes]=await c.query("SELECT INDEX_NAME,NON_UNIQUE,GROUP_CONCAT(COLUMN_NAME ORDER BY SEQ_IN_INDEX) AS cols FROM information_schema.STATISTICS WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='reservation_email_notifications' GROUP BY INDEX_NAME,NON_UNIQUE");
 if(!indexes.some(x=>Number(x.NON_UNIQUE)===0&&x.cols==="reservation_id,kind"))throw Error("Missing notification unique index; stop for review.");
 console.log("Testing booking email ledger ready. No emails sent.");
}catch(e){console.error(e.message);process.exitCode=1;}finally{c?.release();await pool.end();}})();
