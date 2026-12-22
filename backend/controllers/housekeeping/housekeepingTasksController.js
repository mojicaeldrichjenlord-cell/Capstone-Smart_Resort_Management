// Batch C: routine cleaning assignments and legacy turnover task history.
// Never updates accommodations, reservations, payments or check-in flags.
// Task statuses are operational checks, NOT real-time room availability.
const db = require("../../config/db");
const {isFlexibleActiveColumn}=require("../../utils/housekeepingSchema");
const {ACTIVE_SQL,workload,assertCanAssign,assertCanStart,parsePriority,withStaffWorkload}=require("../../utils/housekeepingWorkload");

// All dates are interpreted as Philippine calendar days, never browser-local dates.
const dayPattern = /^\d{4}-\d{2}-\d{2}$/;
function manilaToday() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Manila", year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map(x => [x.type, x.value]));
  return values.year + "-" + values.month + "-" + values.day;
}
function dayValid(value) {
  if (typeof value !== "string" || !dayPattern.test(value)) return false;
  const date = new Date(value + "T00:00:00Z");
  const now = new Date(manilaToday() + "T00:00:00Z");
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0,10) === value &&
    Math.abs(date - now) <= 366 * 86400000;
}
// Reject invalid date filters before running any database query.
function getDay(req, res) {
  const day = req.query.date === undefined ? manilaToday() : req.query.date;
  if (!dayValid(day)) {
    res.status(400).json({ success: false, code: "INVALID_TASK_DATE",
      message: "Select a valid date within one year of today." });
    return null;
  }
  return day;
}
// Reservation, user and task IDs must be positive safe integers.
function positiveId(value) {
  if(typeof value!=="number"&&(typeof value!=="string"||!/^\d+$/.test(value)))return null;
  const number = Number(value);
  return Number.isSafeInteger(number) && number > 0 ? number : null;
}
// Optimistic locking: every status change must carry the version just displayed.
// A stale version makes the UPDATE affect zero rows instead of overwriting another action.
// Reads the task version shown to the user, requiring it to be a valid integer.
// The UPDATE checks this version so stale browser tabs cannot overwrite newer task progress.
function versionFrom(body) {
  if (!body || typeof body !== "object" || Array.isArray(body) ||
    Object.keys(body).length !== 1 || !Object.hasOwn(body, "version")) return null;
  if (typeof body.version !== "number") return null;
  return Number.isSafeInteger(body.version) && body.version >= 0 ? body.version : null;
}
// Missing housekeeping_tasks means the approved migration has not been applied.
// Return a useful 503 rather than leaking MySQL diagnostics into the UI.
function sendError(res, error, label) {
  if(error?.status===409&&["STAFF_BUSY","STAFF_ALREADY_CLEANING","STAFF_UNAVAILABLE"].includes(error.code))return res.status(409).json({success:false,code:error.code,message:error.message});
  if(["ER_LOCK_DEADLOCK","ER_LOCK_WAIT_TIMEOUT"].includes(error?.code))return res.status(409).json({success:false,code:"TASK_CHANGED",message:"Another task update is in progress. Refresh and try again."});
  if (error?.code === "ER_NO_SUCH_TABLE" || error?.errno === 1146 || (error?.code==="ER_BAD_FIELD_ERROR"&&/checked_out_at_utc|priority/i.test(String(error.message||"")))) {
    return res.status(503).json({ success: false, code: "HOUSEKEEPING_MIGRATION_REQUIRED",
      message: "Cleaning tasks are not activated yet. Ask Admin to review the database migration." });
  }
  console.error("Housekeeping " + label + " failed:", error.message);
  return res.status(500).json({ success: false, message: "Housekeeping operation failed." });
}
// API whitelist: never send guest identity, contact details, payments or private notes.
// Returns only fields the task screens need, excluding private guest and payment records.
// Keep this whitelist small when future task columns are added.
function slim(row) {
  return {
    id: Number(row.id),
    reservation_item_id: row.reservation_item_id == null ? null : Number(row.reservation_item_id),
    accommodation_id: Number(row.accommodation_id),
    accommodation: String(row.accommodation_name || ""),
    reservation_code: String(row.reservation_code || ""),
    task_date: String(row.task_date || "").slice(0,10),
    status: String(row.status || ""),
    priority: parsePriority(row.priority)||"normal",
    version: Number(row.version),
    assigned_to: Number(row.assigned_to),
    assigned_name: String(row.assigned_name || ""),
    verified_by: row.verified_by === null ? null : Number(row.verified_by),
    started_at: row.started_at || null,
    cleaned_at: row.cleaned_at || null,
    verified_at: row.verified_at || null,
    has_proof: Number(row.has_proof) === 1,
  };
}
// Shared read-only list query for both roles. Authorization is applied by each endpoint.
const taskListSql =
  "SELECT ht.id, ht.reservation_item_id, ht.accommodation_id, " +
  "a.name AS accommodation_name, r.reservation_code, " +
  "DATE_FORMAT(ht.task_date,'%Y-%m-%d') AS task_date, ht.status, ht.priority, " +
  "ht.version, ht.assigned_to, u.fullname AS assigned_name, " +
  "ht.verified_by, ht.started_at, ht.cleaned_at, ht.verified_at, " +
  "(SELECT 1 FROM housekeeping_cleaning_proofs hp WHERE hp.task_id=ht.id LIMIT 1) AS has_proof " +
  "FROM housekeeping_tasks ht " +
  "JOIN accommodations a ON a.id = ht.accommodation_id " +
  "LEFT JOIN reservation_items ri ON ri.id = ht.reservation_item_id " +
  "LEFT JOIN reservations r ON r.id = ri.reservation_id " +
  "JOIN users u ON u.id = ht.assigned_to ";

// HK-48 release safety: The new proof table is a separately approved
// migration. Until it exists, Manager/Housekeeping must still be able to
// view their previously assigned tasks. Only read-only task lists fall
// back; all write operations remain fail-closed until the migration.
function missingProofStorage(error) {
  return (error?.code === "ER_NO_SUCH_TABLE" || error?.errno === 1146) &&
    /housekeeping_cleaning_proofs/i.test(
      String(error?.sqlMessage || error?.message || ""));
}
const taskListWithoutProofSql = taskListSql.replace(
  "(SELECT 1 FROM housekeeping_cleaning_proofs hp WHERE hp.task_id=ht.id LIMIT 1) AS has_proof",
  "NULL AS has_proof"
);
const urgentOrder = "CASE WHEN ht.status IN "+ACTIVE_SQL+" AND ht.priority='urgent' THEN 0 WHEN ht.status IN "+ACTIVE_SQL+" THEN 1 ELSE 2 END";
const workloadColumns="COALESCE(SUM(CASE WHEN ht.status='needs_cleaning' THEN 1 ELSE 0 END),0) AS assigned_count, "+
  "COALESCE(SUM(CASE WHEN ht.status='in_progress' THEN 1 ELSE 0 END),0) AS cleaning_count, "+
  "COALESCE(SUM(CASE WHEN ht.status='cleaned' THEN 1 ELSE 0 END),0) AS pending_review_count";
async function queryTaskList(suffix, params) {
  try {
    const [rows] = await db.promise().query(taskListSql + suffix, params);
    return { rows, proof_setup_required: false };
  } catch (error) {
    if (!missingProofStorage(error)) throw error;
    const [rows] = await db.promise().query(taskListWithoutProofSql + suffix, params);
    return { rows, proof_setup_required: true };
  }
}

// Manager daily operations: include every open older assignment, plus tasks
// verified on the current Philippine calendar day. History stays date-specific.
exports.listManagerHousekeepingTasks = async (req, res) => {
  const mode=req.query.mode||"history";
  if(!["today","history"].includes(mode))return res.status(400).json({success:false,code:"INVALID_TASK_VIEW",message:"Invalid cleaning task view."});
  const day=mode==="today"?manilaToday():(req.query.date??manilaToday());
  if(typeof day!=="string"||!dayPattern.test(day)||!Number.isFinite(new Date(day+"T00:00:00Z").getTime())||new Date(day+"T00:00:00Z").toISOString().slice(0,10)!==day||day>manilaToday())return res.status(400).json({success:false,code:"INVALID_TASK_DATE",message:"Select a valid cleaning history date, not a future date."});
  try{
    const todayWhere="WHERE ((ht.task_date <= ? AND ht.status <> 'verified_ready') OR (ht.status='verified_ready' AND DATE(TIMESTAMPADD(SECOND,TIMESTAMPDIFF(SECOND,NOW(),UTC_TIMESTAMP())+28800,ht.verified_at)) = ?)) ";
    const {rows,proof_setup_required}=await queryTaskList(
      (mode==="today"?todayWhere:"WHERE ht.task_date = ? ")+
      "ORDER BY "+urgentOrder+", FIELD(ht.status,'needs_cleaning','in_progress','cleaned','verified_ready'), ht.id DESC LIMIT 200",
      mode==="today"?[day,day]:[day]);
    return res.json({success:true,date:day,mode,tasks:rows.map(slim),limit:200,proof_setup_required});
  }catch(error){return sendError(res,error,"manager task list");}
};

// HOUSEKEEPING: only own assignments, plus unfinished tasks from prior dates.
exports.listMyHousekeepingTasks = async (req, res) => {
  const day = getDay(req, res);
  if (!day) return;
  try {
    const { rows, proof_setup_required } = await queryTaskList(
      "WHERE ht.assigned_to = ? AND " +
      "(ht.task_date = ? OR (ht.task_date < ? AND ht.status <> 'verified_ready')) " +
      "ORDER BY "+urgentOrder+", ht.task_date ASC, ht.id ASC LIMIT 200",
      [req.housekeepingUser.id, day, day]);
    const [counts]=await db.promise().query("SELECT "+workloadColumns+" FROM housekeeping_tasks ht WHERE ht.assigned_to=?",[req.housekeepingUser.id]);
    return res.json({ success: true, date: day, tasks: rows.map(slim), limit: 200,
      availability:workload(counts[0]), proof_setup_required,
      note: "Includes outstanding older assignments; verified ready does not override booking availability." });
  } catch (error) { return sendError(res, error, "staff task list"); }
};

// MANAGER: offer active, verified Housekeeping accounts for the assignment dropdown.
exports.listHousekeepingStaff = async (_req, res) => {
  try {
    const [rows] = await db.promise().query(
      "SELECT u.id,u.fullname,"+workloadColumns+" FROM users u "+
      "LEFT JOIN housekeeping_tasks ht ON ht.assigned_to=u.id AND ht.status IN ('needs_cleaning','in_progress','cleaned') "+
      "WHERE LOWER(u.role)='housekeeping' AND u.account_status='active' AND u.is_verified=1 "+
      "GROUP BY u.id,u.fullname ORDER BY u.fullname,u.id LIMIT 100");
    return res.json({ success: true, staff: rows.map(x => ({
      id: Number(x.id), fullname: String(x.fullname || ""), ...workload(x),
    })),limit:100 });
  } catch (error) { return sendError(res, error, "staff lookup"); }
};

// REV-17: cleaning is independent from checkout and booking availability.
const roomCategorySql = "(LOWER(c.name) LIKE '%room%' OR LOWER(c.name) LIKE '%cottage%' OR LOWER(c.name) LIKE '%hut%' OR LOWER(c.name) LIKE '%shade%')";
const occupiedSql = "EXISTS (SELECT 1 FROM reservation_items ri JOIN reservations r ON r.id=ri.reservation_id WHERE ri.accommodation_id=a.id AND r.reservation_status='approved' AND r.is_checked_in=1)";
// mysql2 dateStrings are UTC here; compare without host-local timezone parsing.
function utcSortKey(value){const s=String(value||"").replace("T"," ").replace(/Z$/,"");const [base,fraction=""]=s.split(".");return base+"."+fraction.padEnd(6,"0");}
exports.listEligibleHousekeepingItems = async (req,res)=>{
  const day=getDay(req,res);if(!day)return;
  if(day!==manilaToday())return res.status(400).json({success:false,code:"SAME_DAY_TASK_ONLY",message:"Cleaning assignment candidates are available for today only."});
  try{
    const [rows]=await db.promise().query(
      "SELECT a.id AS accommodation_id,a.name AS accommodation,c.name AS category,a.status AS listing_status,"+
      occupiedSql+" AS occupied, "+
      "(SELECT ht.id FROM housekeeping_tasks ht WHERE ht.accommodation_id=a.id AND ht.status<>'verified_ready' ORDER BY ht.id DESC LIMIT 1) AS active_task_id, "+
      "(SELECT DATE_FORMAT(ht.task_date,'%Y-%m-%d') FROM housekeeping_tasks ht WHERE ht.accommodation_id=a.id AND ht.status<>'verified_ready' ORDER BY ht.id DESC LIMIT 1) AS active_task_date, "+
      "latest_checkout.checked_out_at_utc AS last_checkout_utc, latest_checkout.reservation_code AS checkout_reservation_code, "+
      "DATE_FORMAT(DATE_ADD(latest_checkout.checked_out_at_utc,INTERVAL 8 HOUR),'%Y-%m-%d %H:%i:%s') AS checkout_manila, "+
      "(SELECT MAX(TIMESTAMPADD(SECOND,TIMESTAMPDIFF(SECOND,NOW(),UTC_TIMESTAMP()),ht.cleaned_at)) FROM housekeeping_tasks ht WHERE ht.accommodation_id=a.id AND ht.status='verified_ready') AS last_verified_cleaning_utc "+
      "FROM accommodations a JOIN accommodation_categories c ON c.id=a.category_id "+
      "LEFT JOIN reservations latest_checkout ON latest_checkout.id=(SELECT r.id FROM reservation_items ri JOIN reservations r ON r.id=ri.reservation_id WHERE ri.accommodation_id=a.id AND r.reservation_status='completed' AND r.checked_out_at_utc >= TIMESTAMP(DATE(DATE_ADD(UTC_TIMESTAMP(),INTERVAL 8 HOUR)))-INTERVAL 8 HOUR AND r.checked_out_at_utc < TIMESTAMP(DATE(DATE_ADD(UTC_TIMESTAMP(),INTERVAL 8 HOUR)))+INTERVAL 16 HOUR ORDER BY r.checked_out_at_utc DESC,r.id DESC LIMIT 1) WHERE "+roomCategorySql+
      " ORDER BY c.name,a.name,a.id");
    return res.json({success:true,date:day,assignment_date:manilaToday(),items:rows.map(x=>({
      accommodation_id:Number(x.accommodation_id),accommodation:String(x.accommodation||""),
      category:String(x.category||""),listing_status:String(x.listing_status||""),occupied:Number(x.occupied)===1,
      active_task_id:x.active_task_id==null?null:Number(x.active_task_id),active_task_date:x.active_task_date||null,
      checked_out_today:Boolean(x.last_checkout_utc),
      checkout_reservation_code:x.checkout_reservation_code||null,checkout_manila:x.checkout_manila||null,
      awaiting_assignment:Boolean(x.last_checkout_utc&&!x.active_task_id&&(!x.last_verified_cleaning_utc||utcSortKey(x.last_verified_cleaning_utc)<utcSortKey(x.last_checkout_utc)))
    }))});
  }catch(error){return sendError(res,error,"eligible accommodations");}
};

// Unique generated active_accommodation_id (migration) prevents concurrent
// duplicate active cleaning jobs, while allowing unlimited verified history.
exports.createHousekeepingTask = async (req,res)=>{
  const body=req.body, accommodation=positiveId(body?.accommodation_id), assignee=positiveId(body?.assigned_to), day=body?.task_date;
  const priority=parsePriority(body?.priority===undefined?"normal":body.priority);
  if(!body||typeof body!=="object"||Array.isArray(body)||Object.keys(body).some(k=>!["accommodation_id","assigned_to","task_date","priority"].includes(k))||!accommodation||!assignee||!dayValid(day)||!priority)
    return res.status(400).json({success:false,message:"Select one room or cottage, task date, available Housekeeping staff and valid priority."});
  if(day!==manilaToday())return res.status(400).json({success:false,code:"SAME_DAY_TASK_ONLY",message:"New cleaning tasks can only be assigned for today (Philippine time)."});
  try{
    // Fail closed if REV-17 migration has not been applied.
    const [schema]=await db.promise().query("SELECT COLUMN_NAME AS name, EXTRA AS extra, GENERATION_EXPRESSION AS expr, IS_NULLABLE AS nullable FROM information_schema.COLUMNS WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='housekeeping_tasks' AND COLUMN_NAME IN ('active_accommodation_id','reservation_item_id')");
    if(!schema.some(isFlexibleActiveColumn)||!schema.some(x=>x.name==="reservation_item_id"&&x.nullable==="YES"))return res.status(503).json({success:false,code:"HOUSEKEEPING_MIGRATION_REQUIRED",message:"Flexible cleaning task migration is required."});
    // A partial migration must not allow duplicate active assignments.
    const [indexes]=await db.promise().query("SELECT INDEX_NAME FROM information_schema.STATISTICS WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='housekeeping_tasks' AND NON_UNIQUE=0 GROUP BY INDEX_NAME HAVING COUNT(*)=1 AND MAX(COLUMN_NAME)='active_accommodation_id'");
    if(!indexes.length)return res.status(503).json({success:false,code:"HOUSEKEEPING_MIGRATION_REQUIRED",message:"Flexible cleaning task unique index is required."});
    const result=await withStaffWorkload(db.promise(),assignee,async(conn,tasks)=>{
      assertCanAssign(tasks);
      const [write]=await conn.query(
        "INSERT INTO housekeeping_tasks (reservation_item_id,accommodation_id,task_date,assigned_to,created_by,priority) "+
        "SELECT NULL,a.id,?,u.id,?,? FROM accommodations a JOIN accommodation_categories c ON c.id=a.category_id JOIN users u ON u.id=? "+
        "WHERE a.id=? AND "+roomCategorySql+" AND LOWER(u.role)='housekeeping' AND u.account_status='active' AND u.is_verified=1 AND ?=DATE(DATE_ADD(UTC_TIMESTAMP(),INTERVAL 8 HOUR))",
        [day,req.managerUser.id,priority,assignee,accommodation,day]);
      return write;
    });
    if(Number(result.affectedRows)!==1)return res.status(409).json({success:false,code:"TASK_INELIGIBLE",message:"Room, staff, or active cleaning task changed. Refresh and select again."});
    return res.status(201).json({success:true,id:Number(result.insertId),message:"Cleaning task assigned. Booking availability is unchanged."});
  }catch(error){
    if(error?.code==="ER_DUP_ENTRY"||error?.errno===1062)return res.status(409).json({success:false,code:"TASK_ALREADY_EXISTS",message:"This accommodation already has an active cleaning task."});
    return sendError(res,error,"create task");
  }
};

// MANAGER: reassign only BEFORE staff begins cleaning. Version prevents races.
exports.reassignHousekeepingTask = async (req, res) => {
  const id = positiveId(req.params.id), staff = positiveId(req.body?.assigned_to);
  const version = req.body?.version;
  if (!id || !staff || !req.body || typeof req.body !== "object" || Array.isArray(req.body) ||
      Object.keys(req.body).length !== 2 || typeof version !== "number" ||
      !Number.isSafeInteger(version) || version < 0) {
    return res.status(400).json({ success: false, message: "Invalid task, assignee or version." });
  }
  try {
    const result=await withStaffWorkload(db.promise(),staff,async(conn,tasks)=>{
      assertCanAssign(tasks,id);
      const [write]=await conn.query(
        "UPDATE housekeeping_tasks ht JOIN users u ON u.id = ? " +
        "SET ht.assigned_to = u.id, ht.version = ht.version + 1 " +
        "WHERE ht.id = ? AND ht.version = ? AND ht.status = 'needs_cleaning' " +
        "AND LOWER(u.role) = 'housekeeping' AND u.account_status = 'active' AND u.is_verified = 1",
        [staff, id, version]);
      return write;
    });
    if (Number(result.affectedRows) !== 1) {
      return res.status(409).json({ success: false, code: "TASK_CHANGED",
        message: "Task changed, is already underway, or staff is not active. Refresh." });
    }
    return res.json({ success: true, message: "Task reassigned successfully." });
  } catch (error) { return sendError(res, error, "reassign task"); }
};

// MANAGER: urgency is explicit and can be corrected while work is open.
// It never preempts a staff assignment or updates reservation inventory.
exports.setHousekeepingTaskPriority = async (req,res)=>{
  const id=positiveId(req.params.id),priority=parsePriority(req.body?.priority),version=req.body?.version;
  if(!id||!priority||!req.body||typeof req.body!=="object"||Array.isArray(req.body)||Object.keys(req.body).length!==2||
    typeof version!=="number"||!Number.isSafeInteger(version)||version<0)return res.status(400).json({success:false,message:"Invalid task, priority or version."});
  try{
    const [result]=await db.promise().query(
      "UPDATE housekeeping_tasks SET priority=?,version=version+1 WHERE id=? AND version=? AND status IN "+ACTIVE_SQL,
      [priority,id,version]);
    if(Number(result.affectedRows)!==1)return res.status(409).json({success:false,code:"TASK_CHANGED",message:"Task changed or is already completed. Refresh."});
    return res.json({success:true,message:priority==="urgent"?"Urgent cleaning priority saved.":"Normal cleaning priority saved."});
  }catch(error){return sendError(res,error,"change task priority");}
};

// ASSIGNED STAFF: Needs Cleaning -> In Progress; cannot start another staff's task.
exports.startHousekeepingTask = async (req, res) => {
  const id = positiveId(req.params.id), version = versionFrom(req.body);
  if (!id || version === null) {
    return res.status(400).json({ success: false, message: "Invalid task version." });
  }
  try {
    const result=await withStaffWorkload(db.promise(),req.housekeepingUser.id,async(conn,tasks)=>{
      assertCanStart(tasks,id);
      const [write]=await conn.query(
        "UPDATE housekeeping_tasks SET status = 'in_progress', started_at = NOW(), " +
        "version = version + 1 WHERE id = ? AND assigned_to = ? " +
        "AND status = 'needs_cleaning' AND version = ?",
        [id, req.housekeepingUser.id, version]);
      return write;
    });
    if (Number(result.affectedRows) !== 1) {
      return res.status(409).json({ success: false, code: "TASK_CHANGED",
        message: "Task is not assigned to you or was already updated. Refresh." });
    }
    return res.json({ success: true, message: "Cleaning started." });
  } catch (error) { return sendError(res, error, "start task"); }
};

// ASSIGNED STAFF: In Progress -> Cleaned, leaving verification to the Manager.
exports.markHousekeepingCleaned = async (req, res) => {
  const id = positiveId(req.params.id), version = versionFrom(req.body);
  if (!id || version === null) {
    return res.status(400).json({ success: false, message: "Invalid task version." });
  }
  try {
    const [result] = await db.promise().query(
      "UPDATE housekeeping_tasks SET status = 'cleaned', cleaned_at = NOW(), " +
      "version = version + 1 WHERE id = ? AND assigned_to = ? " +
      "AND status = 'in_progress' AND version = ? " +
      "AND EXISTS (SELECT 1 FROM housekeeping_cleaning_proofs hp " +
      "WHERE hp.task_id=housekeeping_tasks.id)",
      [id, req.housekeepingUser.id, version]);
    if (Number(result.affectedRows) !== 1) {
      return res.status(409).json({ success: false, code: "TASK_CHANGED",
        message: "Upload a cleaning photo before marking Cleaned, or refresh if the task changed." });
    }
    return res.json({ success: true, message: "Task marked cleaned. Manager verification is pending." });
  } catch (error) { return sendError(res, error, "mark cleaned"); }
};

// MANAGER: A legacy Cleaned task without a photo cannot be verified.
// Return it to the assigned staff's In Progress queue so proof can be added.
// This is not a reservation, payment or accommodation listing mutation.
exports.requestCleaningProofForLegacyTask = async (req,res) => {
  const id = positiveId(req.params.id), version = versionFrom(req.body);
  if (!id || version === null) return res.status(400).json({
    success:false,message:"Invalid task version."});
  try {
    const pool=db.promise();
    const [current]=await pool.query("SELECT assigned_to FROM housekeeping_tasks WHERE id=? AND status='cleaned' AND version=?",[id,version]);
    const assignee=positiveId(current[0]?.assigned_to);
    if(!assignee)return res.status(409).json({success:false,code:"TASK_CHANGED",message:"Task changed. Refresh to review."});
    const result=await withStaffWorkload(pool,assignee,async(conn,tasks)=>{
      assertCanAssign(tasks);
      const [write]=await conn.query(
        "UPDATE housekeeping_tasks ht SET ht.status='in_progress', ht.cleaned_at=NULL, " +
        "ht.version=ht.version+1 WHERE ht.id=? AND ht.status='cleaned' AND ht.version=? AND ht.assigned_to=? " +
        "AND NOT EXISTS (SELECT 1 FROM housekeeping_cleaning_proofs p WHERE p.task_id=ht.id)",
        [id,version,assignee]);
      return write;
    });
    if (!Number(result.affectedRows)) return res.status(409).json({
      success:false,code:"TASK_CHANGED",
      message:"Task changed or already has photo proof. Refresh to review."});
    return res.json({success:true,
      message:"Task returned to Housekeeping for photo proof. No booking status was changed."});
  } catch(error) { return sendError(res,error,"request legacy photo"); }
};

// MANAGER: Cleaned -> Verified Ready only when no checked-in booking occupies
// this accommodation. This DOES NOT make the accommodation bookable automatically.
// Only a Manager can approve the transition from Cleaned to Verified Ready.
// The endpoint also checks for an occupied accommodation and does not change booking availability.
exports.verifyHousekeepingTask = async (req, res) => {
  const id = positiveId(req.params.id), version = versionFrom(req.body);
  if (!id || version === null) {
    return res.status(400).json({ success: false, message: "Invalid task version." });
  }
  try {
    const [result] = await db.promise().query(
      "UPDATE housekeeping_tasks ht SET ht.status = 'verified_ready', " +
      "ht.verified_at = NOW(), ht.verified_by = ?, ht.version = ht.version + 1 " +
      "WHERE ht.id = ? AND ht.status = 'cleaned' AND ht.version = ? " +
      "AND (ht.reservation_item_id IS NULL OR NOT EXISTS (SELECT 1 FROM reservation_items ri " +
      "JOIN reservations r ON r.id = ri.reservation_id " +
      "WHERE ri.accommodation_id = ht.accommodation_id " +
      "AND r.reservation_status = 'approved' AND r.is_checked_in = 1)) " +
      "AND EXISTS (SELECT 1 FROM housekeeping_cleaning_proofs hp " +
      "WHERE hp.task_id=ht.id AND hp.reviewed_by=? AND hp.reviewed_at IS NOT NULL)",
      [req.managerUser.id, id, version, req.managerUser.id]);
    if (Number(result.affectedRows) !== 1) {
      return res.status(409).json({ success: false, code: "TASK_CHANGED_OR_OCCUPIED",
        message: "Task changed, proof was not reviewed, or a legacy turnover task is occupied. View the proof and refresh." });
    }
    return res.json({ success: true,
      message: "Cleaning verified. This does not alter booking availability." });
  } catch (error) { return sendError(res, error, "verify task"); }
};
