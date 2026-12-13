"use strict";
// QA-01: read-only schema and finance preflight for the approved testing DB.
// Never runs DDL, writes, PayPal requests, or prints credentials/guest data.
require("dotenv").config();
const expected=process.argv[2];
if(!expected||expected!==process.env.DB_NAME||!/(test|dev|local)/i.test(expected)){
 console.error("Use the exact testing DB_NAME from backend/.env. Production is not supported.");
 process.exit(1);
}
const db=require("../config/db");
const required={
 reservations:["id","user_id","booking_source","reservation_status","payment_status","payment_method","paid_amount","required_downpayment","reserved_at","created_at","is_checked_in","checked_in_at","extra_bed_paid","extra_bed_paid_at","extra_bed_fee","entrance_fee_collected"],
 payment_transactions:["id","reservation_id","amount","provider","currency","status","payment_purpose","paid_at","paypal_capture_status","paypal_capture_id","paypal_order_status"],
 reservation_items:["id","reservation_id","accommodation_id","check_in_date","check_in_time"],
 reservation_cancellation_audit:["reservation_id","staff_id","staff_name","staff_role","previous_status","reason","detail","cancelled_at"],
 users:["id","role","fullname"],
 accommodations:["id","category_id","name"],
 accommodation_categories:["id","name"]
};
const refundFields=["reservation_id","payment_transaction_id","requested_by_customer_id","amount","status","requested_at_utc","refunded_at_utc","refunded_by_admin_id","refunded_by_admin_name","refund_method","refund_reference"];
(async()=>{
 const pool=db.promise();let c;
 try{
  c=await pool.getConnection();
  const [[clock]]=await c.query("SELECT DATABASE() AS schema_name, @@session.time_zone AS session_zone, NOW() AS session_now, UTC_TIMESTAMP() AS utc_now");
  if(clock.schema_name!==expected)throw Error("Unexpected database; no changes made.");
  const [columns]=await c.query("SELECT TABLE_NAME AS tbl,COLUMN_NAME AS col,COLUMN_TYPE AS typ,IS_NULLABLE AS nullable,COLUMN_KEY AS key_type FROM information_schema.COLUMNS WHERE TABLE_SCHEMA=DATABASE()");
  const map=new Map(columns.map(x=>[x.tbl+"."+x.col,x]));
  const [tables]=await c.query("SELECT TABLE_NAME AS tbl,ENGINE AS engine FROM information_schema.TABLES WHERE TABLE_SCHEMA=DATABASE()");
  const engines=new Map(tables.map(x=>[x.tbl,x.engine]));
  const blockers=[];
  for(const [table,fields] of Object.entries(required)){
   for(const field of fields)if(!map.has(table+"."+field))blockers.push("Missing "+table+"."+field);
  }
  // The migration uses signed INT FK columns; do not guess incompatible types.
  for(const table of ["reservations","payment_transactions"]){
   const id=map.get(table+".id");
   if(!id||!/^int(?:\(\d+\))?$/i.test(id.typ)||id.key_type!=="PRI")blockers.push(table+".id must be a signed INT primary key for the current refund migration; found "+(id?.typ||"missing"));
   if(engines.get(table)!=="InnoDB")blockers.push(table+" must use InnoDB");
  }
  const status=map.get("reservations.reservation_status");
  if(status&&/^enum/i.test(status.typ)&&!status.typ.includes("'no_show'"))blockers.push("reservations.reservation_status does not support no_show");
  const staffRole=map.get("reservation_cancellation_audit.staff_role");
  if(staffRole&&/^enum/i.test(staffRole.typ)&&(!staffRole.typ.includes("'admin'")||!staffRole.typ.includes("'frontdesk'")))blockers.push("Cancellation audit staff_role must support admin and frontdesk");
  let refundTable="not yet applied";
  if(engines.has("reservation_refunds")){
   refundTable="exists";
   if(engines.get("reservation_refunds")!=="InnoDB")blockers.push("reservation_refunds must use InnoDB");
   for(const field of refundFields)if(!map.has("reservation_refunds."+field))blockers.push("Missing reservation_refunds."+field);
   const [indexes]=await c.query("SELECT INDEX_NAME AS idx,NON_UNIQUE AS non_unique,GROUP_CONCAT(COLUMN_NAME ORDER BY SEQ_IN_INDEX) AS cols FROM information_schema.STATISTICS WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='reservation_refunds' GROUP BY INDEX_NAME,NON_UNIQUE");
   for(const field of ["reservation_id","payment_transaction_id","refund_reference"])if(!indexes.some(i=>Number(i.non_unique)===0&&i.cols===field))blockers.push("Missing unique refund index on "+field);
   const [keys]=await c.query("SELECT COLUMN_NAME AS col,REFERENCED_TABLE_NAME AS ref_table,REFERENCED_COLUMN_NAME AS ref_col FROM information_schema.KEY_COLUMN_USAGE WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='reservation_refunds' AND REFERENCED_TABLE_NAME IS NOT NULL");
   for(const [field,table] of [["reservation_id","reservations"],["payment_transaction_id","payment_transactions"]])if(!keys.some(k=>k.col===field&&k.ref_table===table&&k.ref_col==="id"))blockers.push("Missing refund foreign key: "+field);
  }
  console.log(JSON.stringify({schema:clock.schema_name,session_zone:clock.session_zone,session_now:clock.session_now,utc_now:clock.utc_now,refund_table:refundTable,id_types:{reservations:map.get("reservations.id")?.typ,payment_transactions:map.get("payment_transactions.id")?.typ},blockers},null,2));
  if(blockers.length){process.exitCode=1;return;}
  const [payments]=await c.query("SELECT provider,currency,status,payment_purpose,COUNT(*) AS records FROM payment_transactions GROUP BY provider,currency,status,payment_purpose ORDER BY provider,currency,status,payment_purpose");
  const [counts]=await c.query("SELECT reservation_status,payment_status,COUNT(*) AS records FROM reservations GROUP BY reservation_status,payment_status");
  console.log(JSON.stringify({payment_record_groups:payments,reservation_record_groups:counts},null,2));
  console.log("Read-only schema preflight passed. Actual browser and financial integration tests are still required.");
 }catch(error){console.error("Testing preflight failed:",error.code||error.message);process.exitCode=1;}
 finally{c?.release();await pool.end();}
})();
