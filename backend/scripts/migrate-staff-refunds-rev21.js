"use strict";
require("dotenv").config();
const expected=process.argv[2];
if(!expected||expected!==process.env.DB_NAME||!/(test|dev|local)/i.test(expected)){console.error("Use the exact TESTING DB_NAME. Production is not supported.");process.exit(1);}
const db=require("../config/db");
(async()=>{const pool=db.promise();let c;try{
 c=await pool.getConnection();const [[row]]=await c.query("SELECT DATABASE() AS schema_name");
 if(row.schema_name!==expected)throw Error("Unexpected database; no changes made.");
 async function add(table,name,definition){
  const [[col]]=await c.query("SELECT COUNT(*) AS found FROM information_schema.COLUMNS WHERE TABLE_SCHEMA=? AND TABLE_NAME=? AND COLUMN_NAME=?",[expected,table,name]);
  if(!Number(col.found))await c.query("ALTER TABLE "+table+" ADD COLUMN "+name+" "+definition);
 }
 await add("reservation_cancellation_audit","refund_decision","VARCHAR(24) NULL");
 await add("reservation_cancellation_audit","refund_reviewed_by","INT NULL");
 await add("reservation_cancellation_audit","refund_review_note","VARCHAR(300) NULL");
 await add("reservation_cancellation_audit","refund_reviewed_at","DATETIME NULL");
 await add("reservation_refunds","refund_basis","VARCHAR(24) NOT NULL DEFAULT 'paypal_capture'");
 await add("reservation_refunds","approved_by_admin_id","INT NULL");
 await add("reservation_refunds","approval_note","VARCHAR(300) NULL");
 // Existing FK still references the real payment if present. Manual legacy
 // records may have no ledger row; NULL is not a fabricated receipt.
 for(const column of ["payment_transaction_id","requested_by_customer_id"]){
  const [[col]]=await c.query("SELECT COLUMN_TYPE,IS_NULLABLE FROM information_schema.COLUMNS WHERE TABLE_SCHEMA=? AND TABLE_NAME='reservation_refunds' AND COLUMN_NAME=?",[expected,column]);
  if(!col||!/^int(?:\(\d+\))?(?: unsigned)?$/i.test(col.COLUMN_TYPE))throw Error("Unexpected refund column: "+column);
  if(col.IS_NULLABLE!=="YES")await c.query("ALTER TABLE reservation_refunds MODIFY COLUMN "+column+" "+col.COLUMN_TYPE+" NULL");
 }
 console.log("REV-21/22 testing schema ready. Existing refund and audit records preserved.");
}catch(e){console.error(e.message);process.exitCode=1;}finally{c?.release();await pool.end();}})();
