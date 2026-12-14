"use strict";
// Testing-only actual checkout timestamp migration. Never infer historical checkout time.
require("dotenv").config();
const db=require("../config/db");
const expected=process.argv[2];
if(!expected||expected!==process.env.DB_NAME||!/(test|dev|local)/i.test(expected)){console.error("Use exact testing DB_NAME. Production is not supported.");process.exit(1);}
(async()=>{const pool=db.promise();let c;
 try{
  c=await pool.getConnection();
  const [[schema]]=await c.query("SELECT DATABASE() AS schema_name");
  if(schema.schema_name!==expected)throw Error("Unexpected schema. No changes made.");
  const [columns]=await c.query("SELECT COLUMN_NAME AS name,DATA_TYPE AS type,IS_NULLABLE AS nullable,DATETIME_PRECISION AS precision_value FROM information_schema.COLUMNS WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='reservations' AND COLUMN_NAME='checked_out_at_utc'");
  if(!columns.length)await c.query("ALTER TABLE reservations ADD COLUMN checked_out_at_utc DATETIME(6) NULL DEFAULT NULL");
  else if(columns[0].type!=="datetime"||columns[0].nullable!=="YES"||Number(columns[0].precision_value)!==6)throw Error("Unexpected checkout timestamp schema; stop for review.");
  console.log("Actual checkout timestamp ready. Historical reservations unchanged.");
 }catch(e){console.error(e.message);process.exitCode=1;}finally{c?.release();await pool.end();}
})();
