"use strict";

// Date ranges are inclusive in Manila; SQL bounds are exclusive at the end.
const DAY = 86400000;
function parseDay(value) {
  if (typeof value !== "string" || !/^20\d\d-\d\d-\d\d$/.test(value)) return null;
  const d = new Date(value + "T00:00:00Z");
  return Number.isFinite(+d) && d.toISOString().slice(0, 10) === value ? d : null;
}
const sqlDate = (ms) => new Date(ms).toISOString().slice(0, 19).replace("T", " ");
function reportPeriod(from, to) {
  const a = parseDay(from), b = parseDay(to);
  const days = a && b ? (b - a) / DAY + 1 : 0;
  if (!a || !b || days < 1 || days > 366) return null;
  return {
    from, to, days,
    utc: [sqlDate(+a - 8 * 3600000), sqlDate(+b + DAY - 8 * 3600000)],
    localDays: [from, new Date(+b + DAY).toISOString().slice(0, 10)],
  };
}
function count(value) {
  const n = Number(value ?? 0);
  if (!Number.isSafeInteger(n) || n < 0) throw Error("Invalid report count");
  return n;
}
function cents(value) {
  const n = Number(value ?? 0);
  if (!Number.isFinite(n) || n < 0 || !Number.isSafeInteger(Math.round(n * 100))) throw Error("Invalid report amount");
  return Math.round(n * 100);
}
const money = value => value / 100;
function groupCounts(rows, allowed, key) {
  const out = Object.fromEntries(allowed.map(v => [v, 0]));
  for (const row of rows) {
    if (!Object.hasOwn(out, row[key])) throw Error("Unexpected report category");
    out[row[key]] += count(row.total);
  }
  return out;
}
const sum = values => Object.values(values).reduce((a, b) => a + b, 0);

async function readOperations(db, period) {
  const [tasks] = await db.query(
    "SELECT status, priority, COUNT(*) AS total FROM housekeeping_tasks " +
    "WHERE task_date >= ? AND task_date < ? GROUP BY status, priority", period.localDays);
  const taskStatus = groupCounts(tasks, ["needs_cleaning","in_progress","cleaned","verified_ready"], "status");
  const taskPriority = groupCounts(tasks, ["normal","urgent"], "priority");
  const [staffRows] = await db.query(
    "SELECT CASE WHEN COALESCE(w.cleaning,0)>0 THEN 'cleaning' WHEN COALESCE(w.assigned,0)>0 THEN 'assigned' ELSE 'available' END AS availability, COUNT(*) AS total " +
    "FROM users u LEFT JOIN (SELECT assigned_to, " +
    "SUM(status='in_progress') AS cleaning, SUM(status='needs_cleaning') AS assigned " +
    "FROM housekeeping_tasks WHERE status IN ('needs_cleaning','in_progress') GROUP BY assigned_to) w ON w.assigned_to=u.id " +
    "WHERE LOWER(u.role)='housekeeping' AND u.account_status='active' AND u.is_verified=1 GROUP BY availability");
  const staff = groupCounts(staffRows, ["available","assigned","cleaning"], "availability");
  const [threads] = await db.query(
    "SELECT mode, COUNT(*) AS total FROM ai_conversations WHERE created_at >= ? AND created_at < ? GROUP BY mode", period.utc);
  const modes = groupCounts(threads, ["ai","waiting_staff","staff","closed"], "mode");
  const [messages] = await db.query(
    "SELECT sender_type, COUNT(*) AS total FROM ai_conversation_messages " +
    "WHERE created_at >= ? AND created_at < ? AND sender_type IN ('customer','ai','staff') GROUP BY sender_type", period.utc);
  const replies = groupCounts(messages, ["customer","ai","staff"], "sender_type");
  return {
    housekeeping: { total: sum(taskStatus), status: taskStatus, priority: taskPriority, staff_now: staff },
    conversations: { total: sum(modes), modes, messages: replies },
  };
}

// Provider dates are recorded in the DB's session clock by capture handler.
// Translate UTC bounds to that clock, without assuming the MySQL timezone.
const sessionBound = "TIMESTAMPADD(SECOND,TIMESTAMPDIFF(SECOND,UTC_TIMESTAMP(),NOW()),CAST(? AS DATETIME))";
const demoFlag = "(COALESCE(r.online_demo_capture,0)=1 OR LOCATE('[PAYPAL DEMO]',COALESCE(r.note,''))>0)";

function summarizeCaptures(rows) {
  const captures = new Map(), claimedBookings = new Set();
  const result = {
    captures: 0, amount: 0, demo_captures: 0, demo_amount: 0,
    downpayment: 0, full: 0, manual: 0, other: 0,
    demo_downpayment: 0, demo_full: 0, demo_manual: 0, demo_other: 0,
    senior: 0, pwd: 0, discount_amount: 0, demo_senior: 0, demo_pwd: 0, demo_discount_amount: 0,
  };
  for (const row of rows) {
    const key = String(row.capture_id || "").trim();
    const id = count(row.reservation_id);
    const amount = cents(row.amount);
    if (!key || id === 0 || amount === 0) throw Error("Incomplete captured transaction");
    const isDemo = Number(row.is_demo) === 1;
    const plan = row.booking_source === "online" && ["downpayment","full"].includes(row.online_payment_type)
      ? row.online_payment_type : row.booking_source === "manual" ? "manual" : "other";
    const previous = captures.get(key);
    const signature = JSON.stringify([id, amount, isDemo, plan]);
    if (previous) {
      if (previous !== signature) throw Error("Conflicting captured transaction records");
      continue;
    }
    captures.set(key, signature);
    const prefix = isDemo ? "demo_" : "";
    result[prefix + "captures"]++;
    result[prefix + "amount"] += amount;
    result[prefix + plan]++;
    // An original ID claim belongs to a reservation, not to each payment row.
    // Front Desk's booking_discounts may already include these claims.
    if (plan === "full" && !claimedBookings.has(id)) {
      claimedBookings.add(id);
      result[prefix + "senior"] += count(row.senior);
      result[prefix + "pwd"] += count(row.pwd);
      result[prefix + "discount_amount"] += cents(row.online_discount_amount);
    }
  }
  for (const key of ["amount","demo_amount","discount_amount","demo_discount_amount"]) result[key] = money(result[key]);
  return result;
}

async function readFinance(db, period) {
  const [captureRows] = await db.query(
    "SELECT pt.paypal_capture_id AS capture_id, pt.reservation_id, pt.amount, LOWER(r.booking_source) AS booking_source, " +
    "r.online_payment_type, " + demoFlag + " AS is_demo, r.online_discount_amount, " +
    "COALESCE(cl.senior,0) AS senior, COALESCE(cl.pwd,0) AS pwd " +
    "FROM payment_transactions pt JOIN reservations r ON r.id=pt.reservation_id " +
    "LEFT JOIN (SELECT reservation_id,SUM(discount_type='senior') AS senior,SUM(discount_type='pwd') AS pwd " +
    "FROM reservation_online_discount_claims GROUP BY reservation_id) cl ON cl.reservation_id=r.id " +
    "WHERE pt.provider='paypal' AND pt.payment_purpose='reservation_payment' AND pt.status='paid' AND pt.currency='PHP' " +
    "AND UPPER(pt.paypal_capture_status)='COMPLETED' AND NULLIF(TRIM(pt.paypal_capture_id),'') IS NOT NULL " +
    "AND pt.paid_at >= " + sessionBound + " AND pt.paid_at < " + sessionBound, period.utc);
  const paypal = summarizeCaptures(captureRows);
  // A snapshot is not a collection-date ledger. Cohort by reservation creation
  // and retain recorded gross balances even if subsequently cancelled.
  // Demo reservation credits must NEVER be represented as actual collections.
  const [snapshots] = await db.query(
    "SELECT COALESCE(cat.category,'Unclassified') AS category, " +
    "COALESCE(SUM(GREATEST(COALESCE(r.paid_amount,0),0)+GREATEST(COALESCE(r.entrance_fee_collected,0),0)+" +
    "CASE WHEN COALESCE(r.extra_bed_paid,0)=1 THEN GREATEST(COALESCE(r.extra_bed_fee,0),0) ELSE 0 END),0) AS amount " +
    "FROM reservations r LEFT JOIN (SELECT ri.reservation_id, " +
    "CASE WHEN COUNT(DISTINCT COALESCE(c.id,0))>1 THEN 'Mixed categories' ELSE COALESCE(MAX(c.name),'Unclassified') END AS category " +
    "FROM reservation_items ri LEFT JOIN accommodations a ON a.id=ri.accommodation_id " +
    "LEFT JOIN accommodation_categories c ON c.id=a.category_id GROUP BY ri.reservation_id) cat ON cat.reservation_id=r.id " +
    "WHERE r.created_at >= ? AND r.created_at < ? AND NOT " + demoFlag + " GROUP BY COALESCE(cat.category,'Unclassified')", period.utc);
  // The current applied discount records include both manual and online ones.
  // Do NOT add historical online claims to these values (overlap).
  const [discountRows] = await db.query(
    "SELECT d.discount_type, COALESCE(SUM(d.qualified_pax),0) AS total, COALESCE(SUM(d.discount_amount),0) AS amount " +
    "FROM booking_discounts d JOIN reservations r ON r.id=d.booking_id " +
    "WHERE r.created_at >= ? AND r.created_at < ? AND r.reservation_status NOT IN ('cancelled','rejected') " +
    "AND NOT " + demoFlag + " GROUP BY d.discount_type", period.utc);
  const categories = snapshots.map(r => ({ label: String(r.category), amount: money(cents(r.amount)) }));
  const nominalCents = snapshots.reduce((total, row) => total + cents(row.amount), 0);
  const discounts = discountRows.map(r => ({ type: String(r.discount_type), guests: count(r.total), amount: money(cents(r.amount)) }));
  return { paypal, snapshot: { amount: money(nominalCents), categories }, discounts };
}
module.exports = { reportPeriod, readOperations, readFinance, summarizeCaptures };
