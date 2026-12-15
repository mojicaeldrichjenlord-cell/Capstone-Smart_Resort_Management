"use strict";
require("dotenv").config();
const expected=process.argv[2];
if(!expected||expected!==process.env.DB_NAME||!/(test|dev|local)/i.test(expected)){console.error("Use exact testing DB_NAME; production is not supported.");process.exit(1);}
const db=require("../config/db");
(async()=>{const pool=db.promise();let c;try{
 c=await pool.getConnection();
 const [[schema]]=await c.query("SELECT DATABASE() AS schema_name");
 if(schema.schema_name!==expected)throw Error("Unexpected database; no changes made.");
 const [columns]=await c.query("SELECT COLUMN_NAME FROM information_schema.COLUMNS WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='payment_transactions' AND COLUMN_NAME='collected_by_staff_id'");
 if(!columns.length)await c.query("ALTER TABLE payment_transactions ADD COLUMN collected_by_staff_id BIGINT UNSIGNED NULL");
 console.log("Cash balance staff audit column ready.");
 const [pending]=await c.query("SELECT id,reservation_id FROM payment_transactions WHERE payment_purpose='accommodation_balance' AND provider='paypal' AND status='pending' AND paypal_order_id IS NOT NULL");
 console.log("Unresolved legacy PayPal balance transaction IDs (manual review; no changes):",pending);
}catch(e){console.error(e.message);process.exitCode=1;}finally{c?.release();await pool.end();}})();
