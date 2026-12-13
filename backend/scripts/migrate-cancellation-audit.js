"use strict";
require("dotenv").config();
const expected=process.argv[2];
if(!expected||expected!==process.env.DB_NAME||!/(test|dev|local)/i.test(expected)){console.error("Use the exact TESTING DB_NAME from backend/.env. Production is not supported.");process.exit(1);}
const db=require("../config/db"),fs=require("node:fs"),path=require("node:path");
(async()=>{const pool=db.promise();let c;try{c=await pool.getConnection();const [[row]]=await c.query("SELECT DATABASE() AS schema_name");if(row.schema_name!==expected)throw Error("Unexpected database; no changes made.");await c.query(fs.readFileSync(path.resolve(__dirname,"../../database/migrations/2026-12-10_frontdesk_cancellation_audit.sql"),"utf8"));console.log("Testing cancellation audit table ready.");}catch(e){console.error(e.message);process.exitCode=1;}finally{c?.release();await pool.end();}})();