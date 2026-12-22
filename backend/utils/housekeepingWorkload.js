"use strict";
// Availability is workload, not attendance. Cleaned / Verified Ready no
// longer occupy staff time; the accommodation still has an active task until
// Manager verifies. Check ALL dates, not just the current screen's filter.
const ACTIVE_STATUSES = new Set(["needs_cleaning","in_progress"]);
const ACTIVE_SQL = "('needs_cleaning','in_progress')";
function workload(row={}){
  const count=value=>Math.max(0,Number(value)||0);
  const assigned_count=count(row.assigned_count),cleaning_count=count(row.cleaning_count);
  return {available:assigned_count+cleaning_count===0,
    availability:cleaning_count>0?"cleaning":assigned_count>0?"assigned":"available",
    active_task_count:assigned_count+cleaning_count,assigned_count,cleaning_count,
    pending_review_count:count(row.pending_review_count)};
}
function workloadError(code,message){return Object.assign(new Error(message),{status:409,code});}
function assertCanAssign(rows,exceptId=null){
  if(rows.some(row=>ACTIVE_STATUSES.has(row.status)&&Number(row.id)!==exceptId))
    throw workloadError("STAFF_BUSY","This Housekeeping staff member already has assigned or in-progress cleaning. Select an available staff member.");
}
function assertCanStart(rows,taskId){
  // Legacy queues may already contain overlapping assignments. Do not delete
  // them, but allow staff to process them one at a time.
  if(rows.some(row=>row.status==="in_progress"&&Number(row.id)!==taskId))
    throw workloadError("STAFF_ALREADY_CLEANING","Finish your current cleaning task before starting another.");
}
function parsePriority(value){return value==="normal"||value==="urgent"?value:null;}
// All routes that add work to a staff member or start/reopen cleaning must
// take this SAME row lock BEFORE inspecting/writing housekeeping_tasks.
// A locking read sees the current committed workload despite repeatable-read
// isolation. The users row serializes simultaneous Manager requests even
// where the staff member has zero current tasks. Never lock a browser ID
// without verifying the account is still active and has the correct role.
async function withStaffWorkload(pool,staffId,operation){
  const conn=await pool.getConnection();
  try{
    await conn.beginTransaction();
    const [users]=await conn.query("SELECT id FROM users WHERE id=? AND LOWER(role)='housekeeping' AND account_status='active' AND is_verified=1 FOR UPDATE",[staffId]);
    if(users.length!==1)throw workloadError("STAFF_UNAVAILABLE","Housekeeping staff is no longer active or verified. Refresh and select another staff member.");
    const [tasks]=await conn.query("SELECT id,status FROM housekeeping_tasks WHERE assigned_to=? AND status IN "+ACTIVE_SQL+" ORDER BY id FOR UPDATE",[staffId]);
    const result=await operation(conn,tasks);
    await conn.commit();
    return result;
  }catch(error){
    try{await conn.rollback();}catch(_){}
    throw error;
  }finally{conn.release();}
}
module.exports={ACTIVE_SQL,workload,assertCanAssign,assertCanStart,parsePriority,withStaffWorkload};
