"use strict";
// Read-only catalog and housekeeping diagnostics, no guest/payment details.
require("dotenv").config();
const db=require("../config/db");
const expected=process.argv[2];
if(!expected||expected!==process.env.DB_NAME||!/(test|dev|local)/i.test(expected)){console.error("Use exact testing DB_NAME.");process.exit(1);}
(async()=>{const pool=db.promise();let c;
 try{
  c=await pool.getConnection();const [[schema]]=await c.query("SELECT DATABASE() AS schema_name");
  if(schema.schema_name!==expected)throw Error("Unexpected schema.");
  const [rows]=await c.query("SELECT a.id,a.name,c.name AS category,a.status,a.max_capacity, (SELECT COUNT(*) FROM housekeeping_tasks ht WHERE ht.accommodation_id=a.id AND ht.status<>'verified_ready') AS active_tasks, (SELECT GROUP_CONCAT(CONCAT(ht.id,':',ht.status,':',ht.task_date) ORDER BY ht.id) FROM housekeeping_tasks ht WHERE ht.accommodation_id=a.id AND ht.status<>'verified_ready') AS active_task_details FROM accommodations a LEFT JOIN accommodation_categories c ON c.id=a.category_id ORDER BY c.name,a.name,a.id");
  console.table(rows);
  const family=rows.filter(x=>/family\s+room\s+b\b/i.test(String(x.name)));
  console.log("Family Room B matching rows:",JSON.stringify(family,null,2));
  if(!family.length)console.log("No matching catalog record; compare approved catalog backup and official listing. Do not insert a guessed accommodation.");
  console.log("Read-only audit complete. No changes made.");
 }catch(e){console.error(e.message);process.exitCode=1;}finally{c?.release();await pool.end();}
})();
