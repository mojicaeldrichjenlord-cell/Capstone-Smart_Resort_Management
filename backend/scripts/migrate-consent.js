"use strict";
// Explicit local migration. Refuse mismatched .env schema; no production auto-migration.
require("dotenv").config();
const expected = process.argv[2];
if (!expected || expected !== process.env.DB_NAME) {
  console.error("Usage: node scripts/migrate-consent.js <exact DB_NAME in backend/.env>");
  process.exit(1);
}
const db=require("../config/db");
(async()=>{
  const pool=db.promise();let connection;
  try {
    connection=await pool.getConnection();
    const [[row]]=await connection.query("SELECT DATABASE() AS schema_name");
    if(row.schema_name!==expected)throw Error("Unexpected database schema; no changes made.");
    for(const [table,column,definition] of [["users","account_terms_version","VARCHAR(64) NULL"],["users","account_terms_accepted_at","DATETIME NULL"],["reservations","booking_terms_version","VARCHAR(64) NULL"],["reservations","booking_terms_accepted_at","DATETIME NULL"]]){
      const [rows]=await connection.query("SELECT COLUMN_NAME FROM information_schema.COLUMNS WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME=? AND COLUMN_NAME=?",[table,column]);
      if(!rows.length)await connection.query("ALTER TABLE `"+table+"` ADD COLUMN `"+column+"` "+definition);
      console.log(table+"."+column+" ready");
    }
  }catch(error){console.error(error.message);process.exitCode=1;}
  finally{connection?.release();await pool.end();}
})();
