// Housekeeping Phase 2 task lifecycle / RBAC tests.
// All operations are mocked. NO live Aiven/PayPal/booking modifications.
const assert = require("node:assert/strict");
const { test, before, beforeEach, after } = require("node:test");
const { randomBytes } = require("node:crypto");
const Module = require("node:module");
const express = require("express");

process.env.FRONTDESK_TOKEN_SECRET = randomBytes(48).toString("base64url");
// Consistent synthetic bcrypt hash for signed staff tokens in mock DB users.
const STAFF_TEST_HASH = require("./helpers/staffPasswordFixture");
let accounts, task, proof, queries, missingTable, missingProofTable, occupied, completed, reservationItem, flexibleSchema, uniqueActiveIndex, lastCheckout, lastVerifiedCleaning, secondRoom;
const currentDay = (() => {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Manila", year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(new Date());
  const p = Object.fromEntries(parts.map(x => [x.type,x.value]));
  return p.year + "-" + p.month + "-" + p.day;
})();
// In-memory fake DB recognizes the exact query patterns used by controllers.
// It simulates successful writes, conflicts and missing schema without Aiven.
const fakeDb = {
  promise() {
    return {
      async query(text, params = []) {
        const sql = String(text).replace(/\s+/g, " ").trim();
        queries.push({ sql, params });
        const isTask = /housekeeping_tasks/i.test(sql);
        if (isTask && missingTable) {
          const e = new Error("Table housekeeping_tasks doesn't exist");
          e.code = "ER_NO_SUCH_TABLE"; e.errno = 1146; throw e;
        }
        if (missingProofTable && /housekeeping_cleaning_proofs/i.test(sql)) {
          const e = new Error("Table 'test.housekeeping_cleaning_proofs' doesn't exist");
          e.code = "ER_NO_SUCH_TABLE"; e.errno = 1146;
          e.sqlMessage = e.message;
          throw e;
        }
        if (/FROM users WHERE id = \? LIMIT 1/i.test(sql)) {
          const account = accounts.get(Number(params[0]));
          return [account ? [{ ...account }] : []];
        }
        if (/SELECT id FROM users WHERE id=\?/i.test(sql)) {
          assert.match(sql,/FOR UPDATE$/);
          const account=accounts.get(Number(params[0]));
          return [account && account.role==="housekeeping" && account.account_status==="active" && account.is_verified===1 ? [{id:account.id}] : []];
        }
        if (/SELECT id,status FROM housekeeping_tasks WHERE assigned_to=\?/i.test(sql)) {
          assert.match(sql,/FOR UPDATE$/);
          return [task && task.assigned_to===Number(params[0]) && ["needs_cleaning","in_progress"].includes(task.status) ? [{id:task.id,status:task.status}] : []];
        }
        if (/SELECT assigned_to FROM housekeeping_tasks WHERE id=\?/i.test(sql)) {
          return [task && task.id===params[0] && task.status==="cleaned" && task.version===params[1] ? [{assigned_to:task.assigned_to}] : []];
        }
        const counts=id=>({
          assigned_count:task?.assigned_to===id&&task?.status==="needs_cleaning"?1:0,
          cleaning_count:task?.assigned_to===id&&task?.status==="in_progress"?1:0,
          pending_review_count:task?.assigned_to===id&&task?.status==="cleaned"?1:0,
        });
        if (/SELECT COALESCE\(SUM\(/i.test(sql) && /FROM housekeeping_tasks ht WHERE ht.assigned_to=\?/i.test(sql)) {
          return [[counts(Number(params[0]))]];
        }
        if (/SELECT u.id,u.fullname,/i.test(sql)) {
          return [[...accounts.values()].filter(a =>
            a.role === "housekeeping" && a.account_status === "active" &&
            a.is_verified === 1).map(a => ({ id: a.id, fullname: a.fullname,...counts(a.id) }))];
        }
        if (/FROM information_schema.COLUMNS/.test(sql))return [flexibleSchema?[{name:"active_accommodation_id",extra:"STORED GENERATED",expr:"case when status <> 'verified_ready' then accommodation_id else NULL end",nullable:"YES"},{name:"reservation_item_id",nullable:"YES"}]:[]];
        if (/FROM information_schema.STATISTICS/.test(sql)) {
          assert.match(sql,/NON_UNIQUE=0 GROUP BY INDEX_NAME HAVING COUNT\(\*\)=1 AND MAX\(COLUMN_NAME\)=\x27active_accommodation_id\x27/);
          return [uniqueActiveIndex?[{INDEX_NAME:"uq_housekeeping_active_accommodation"}]:[]];
        }
        if (/SELECT a.id AS accommodation_id,a.name AS accommodation/.test(sql)) {
          return [[{accommodation_id:66,accommodation:"Test Room A",category:"Rooms",listing_status:"available",occupied:occupied?1:0,active_task_id:task&&task.status!=="verified_ready"?task.id:null,active_task_date:task?.task_date,last_checkout_utc:lastCheckout,last_verified_cleaning_utc:lastVerifiedCleaning,checkout_reservation_code:lastCheckout?"DEC-14-002":null,checkout_manila:lastCheckout?"2026-12-14 14:30:00":null},...(secondRoom?[secondRoom]:[])]];
        }
        if (/INSERT INTO housekeeping_tasks/i.test(sql)) {
          const [day,managerId,priority,staffId,accommodationId,guardDay] = params;
          assert.equal(day,guardDay);
          assert.ok(["normal","urgent"].includes(priority));
          const person = accounts.get(staffId);
          if (task && task.status!=="verified_ready") {
            const e = new Error("Duplicate active cleaning task");
            e.code = "ER_DUP_ENTRY"; e.errno = 1062; throw e;
          }
          if (accommodationId !== 66 || !person || person.role !== "housekeeping" ||
              person.account_status !== "active" || person.is_verified !== 1) return [{affectedRows:0}];
          task = {
            id: 45, reservation_item_id:null, accommodation_id:66,
            accommodation_name:"Test Room A",reservation_code:"",
            task_date:day,status:"needs_cleaning",version:0,priority,
            assigned_to:staffId,assigned_name:person.fullname,
            verified_by:null,started_at:null,cleaned_at:null,verified_at:null,
          };
          proof=null;
          assert.equal(managerId,1);return [{affectedRows:1,insertId:45}];
        }
        if (/SELECT ht.id, ht.reservation_item_id/i.test(sql)) {
          if (!task) return [[]];
          if (/ht.assigned_to = \?/i.test(sql) && Number(params[0]) !== task.assigned_to) {
            return [[]];
          }
          if(sql.includes("ht.task_date <= ?")){
            const day=params[0];if(task.status==="verified_ready"?task.verified_day!==day:task.task_date>day)return [[]];
          }else if(/ht.assigned_to = \?/i.test(sql)){
            const day=params[1];if(task.task_date!==day&&!(task.task_date<day&&task.status!=="verified_ready"))return [[]];
          }else if(/ht.task_date = \?/i.test(sql)&&task.task_date!==params[0])return [[]];
          return [[{ ...task, has_proof: proof ? 1 : null }]];
        }
        if (/UPDATE housekeeping_tasks ht JOIN users u/i.test(sql)) {
          const [staffId, id, version] = params;
          const person = accounts.get(staffId);
          if (task && task.id === id && task.version === version &&
              task.status === "needs_cleaning" && person &&
              person.role === "housekeeping" && person.account_status === "active" &&
              person.is_verified === 1) {
            task.assigned_to = staffId;
            task.assigned_name = person.fullname;
            task.version++;
            return [{ affectedRows: 1 }];
          }
          return [{ affectedRows: 0 }];
        }
        if (/UPDATE housekeeping_tasks SET status = 'in_progress'/i.test(sql)) {
          const [id, staffId, version] = params;
          if (task && task.id === id && task.assigned_to === staffId &&
              task.version === version && task.status === "needs_cleaning") {
            task.status = "in_progress"; task.version++; return [{ affectedRows: 1 }];
          }
          return [{ affectedRows: 0 }];
        }
        if (/UPDATE housekeeping_tasks SET status = 'cleaned'/i.test(sql)) {
          const [id, staffId, version] = params;
          if (task && task.id === id && task.assigned_to === staffId &&
              task.version === version && task.status === "in_progress" && proof) {
            task.status = "cleaned"; task.version++; return [{ affectedRows: 1 }];
          }
          return [{ affectedRows: 0 }];
        }
        if (/UPDATE housekeeping_tasks ht SET ht.status = 'verified_ready'/i.test(sql)) {
          const [managerId, id, version, reviewedBy] = params;
          assert.match(sql, /ht.reservation_item_id IS NULL OR NOT EXISTS \(SELECT 1 FROM reservation_items ri/);
          assert.match(sql, /housekeeping_cleaning_proofs hp/);
          if (task && task.id === id && task.version === version &&
              task.status === "cleaned" && (!occupied || task.reservation_item_id===null) &&
              proof?.reviewed_by === reviewedBy && reviewedBy === managerId) {
            task.status = "verified_ready"; task.verified_by = managerId;task.verified_day=currentDay;
            task.version++; return [{ affectedRows: 1 }];
          }
          return [{ affectedRows: 0 }];
        }
        if (/INSERT INTO housekeeping_cleaning_proofs/i.test(sql)) {
          const [staff, mime, bytes, size, hash, id, assigned, version] = params;
          if (!task || task.id !== id || staff !== assigned ||
              assigned !== task.assigned_to || task.status !== "in_progress" ||
              task.version !== version) return [{affectedRows:0}];
          proof = {
            task_id:id,uploaded_by:staff,mime_type:mime,
            image_data:bytes,image_size:size,image_sha256:hash,
            reviewed_by:null,reviewed_at:null,
          };
          return [{affectedRows:1}];
        }
        if (/SELECT p.image_data, p.mime_type/i.test(sql)) {
          const staffRead=/ht.assigned_to = \? AND p.uploaded_by = \?/i.test(sql);
          if (!proof || !task || proof.task_id !== params[0] ||
              (staffRead ? (task.assigned_to!==params[1] || proof.uploaded_by!==params[2] ||
                !["in_progress","cleaned","verified_ready"].includes(task.status)) :
                !["cleaned","verified_ready"].includes(task.status))) return [[]];
          return [[{
            image_data:proof.image_data,mime_type:proof.mime_type,
            image_size:proof.image_size,
          }]];
        }
        if (/UPDATE housekeeping_cleaning_proofs p/i.test(sql)) {
          const [managerId,id,version] = params;
          if (!proof || !task || task.id !== id || task.version !== version ||
              task.status !== "cleaned") return [{affectedRows:0}];
          proof.reviewed_by = managerId;
          proof.reviewed_at = new Date().toISOString();
          return [{affectedRows:1}];
        }
        if (/UPDATE housekeeping_tasks ht SET ht.status='in_progress'/i.test(sql)) {
          const [id,version,assigned] = params;
          if (!task || proof || task.id !== id || task.version !== version ||
              task.status !== "cleaned" || task.assigned_to!==assigned) return [{affectedRows:0}];
          task.status = "in_progress"; task.cleaned_at = null;
          task.version++; return [{affectedRows:1}];
        }
        throw new Error("Unexpected mocked SQL: " + sql);
      },
      // Real controller now serializes staff assignment/start by locking the
      // active staff row before reading the workload. Preserve all SQL tests.
      async getConnection(){
        let started=false,locked=null;
        return {
          async beginTransaction(){assert.equal(started,false);started=true;},
          async query(statement,params=[]){
            assert.ok(started);
            const sql=String(statement).replace(/\s+/g," ").trim();
            if(sql.startsWith("SELECT id FROM users WHERE id=?"))locked=params[0];
            else assert.ok(locked!==null,"staff row must be locked before workload reads or writes");
            if(sql.startsWith("SELECT id,status"))assert.equal(params[0],locked);
            return fakeDb.promise().query(statement,params);
          },
          async commit(){assert.ok(started);started=false;},
          async rollback(){assert.ok(started);started=false;},
          release(){assert.equal(started,false);},
        };
      },
    };
  }
};
// Replace Node modules in this test process before Express routes load them.
function mock(path, value) {
  const filename = require.resolve(path);
  const m = new Module(filename); m.filename = filename;
  m.loaded = true; m.exports = value; require.cache[filename] = m;
}
mock("../config/db", fakeDb);
const { issueManagerToken } = require("../middleware/managerAuth");
const { issueHousekeepingToken } = require("../middleware/housekeepingAuth");
const { issueAdminToken } = require("../middleware/adminAuth");
const { issueCustomerToken } = require("../middleware/customerAuth");
const { issueFrontDeskToken } = require("../middleware/frontDeskAuth");
const managerToken = issueManagerToken(1, STAFF_TEST_HASH);
const staffToken = issueHousekeepingToken(2, STAFF_TEST_HASH);
const otherToken = issueHousekeepingToken(3, STAFF_TEST_HASH);
const unrelated = [issueAdminToken(1), issueFrontDeskToken(1, STAFF_TEST_HASH), issueCustomerToken(1)];
const noop = (_req, res) => res.json({ success: true });
mock("../controllers/manager/managerOverviewController", { getManagerMe: noop, getManagerOverview: noop });
mock("../controllers/manager/managerReservationsController", { listManagerReservations: noop, reviewManagerReservation: noop });
mock("../controllers/manager/managerAccommodationsController", {
  listManagerAccommodations: noop, updateManagerAccommodationOperations: noop,
});
mock("../controllers/manager/managerReportsController", { getManagerReports: noop });
mock("../controllers/housekeeping/housekeepingScheduleController", {
  getHousekeepingMe: noop, getDailyHousekeepingSchedule: noop,
});
const app = express();
app.use(express.json());
app.use("/api/manager", require("../routes/managerRoutes"));
app.use("/api/housekeeping", require("../routes/housekeepingRoutes"));
let server, base;
before(async () => {
  server = await new Promise(resolve => {
    const listener = app.listen(0,"127.0.0.1",() => resolve(listener));
  });
  base = "http://127.0.0.1:" + server.address().port;
});
after(async () => {
  if (server) {
    server.closeAllConnections();
    await new Promise(resolve => server.close(resolve));
  }
});
// Reset test users and task status before every test (no shared DB state).
beforeEach(() => {
  accounts = new Map([
    [1, { id:1, password: STAFF_TEST_HASH, fullname:"Manager", role:"manager", account_status:"active", is_verified:1 }],
    [2, { id:2, password: STAFF_TEST_HASH, fullname:"House Keeper", role:"housekeeping", account_status:"active", is_verified:1 }],
    [3, { id:3, password: STAFF_TEST_HASH, fullname:"Other Housekeeper", role:"housekeeping", account_status:"active", is_verified:1 }],
  ]);
  task = null; proof = null; queries = []; missingTable = false; missingProofTable = false; occupied = false;
  completed = true; reservationItem = 41; flexibleSchema=true;uniqueActiveIndex=true;lastCheckout=null;lastVerifiedCleaning=null;secondRoom=null;
});
// Exercise routes via HTTP on a disposable local Express listener.
async function call(route, { token = managerToken, method = "GET", body } = {}) {
  const response = await fetch(base + route, {
    method,
    headers: {
      ...(token ? { Authorization: "Bearer " + token } : {}),
      ...(body ? { "Content-Type": "application/json" } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
    signal: AbortSignal.timeout(5000),
  });
  return { code: response.status, data: await response.json() };
}
const mgr = "/api/manager/housekeeping", hk = "/api/housekeeping";
const create = (body = { accommodation_id: 66, assigned_to: 2, task_date:currentDay }) =>
  call(mgr + "/tasks", { method: "POST", body });
const createAndCheck = async () => {
  const result = await create();
  assert.equal(result.code, 201);
  return result;
};
const start = (version = 0, token = staffToken) =>
  call(hk + "/tasks/45/start", { token, method: "PUT", body: { version } });
const photoBytes = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQIHWP4z8DwHwAFgAI/ScL/3QAAAABJRU5ErkJggg==", "base64");
async function uploadPhoto(token = staffToken, version = task?.version ?? 1) {
  const form = new FormData();
  form.append("version", String(version));
  form.append("proof", new Blob([photoBytes],{type:"image/png"}), "clean.png");
  const response = await fetch(base + hk + "/tasks/45/proof", {
    method:"POST", headers:{Authorization:"Bearer " + token},
    body:form, signal:AbortSignal.timeout(5000),
  });
  return {code:response.status,data:await response.json()};
}
const cleaned = async (version = 1, token = staffToken) => {
  if (task?.status === "in_progress" && task.version === version && !proof && token === staffToken) {
    const uploaded = await uploadPhoto(token,version);
    assert.equal(uploaded.code,201);
  }
  return call(hk + "/tasks/45/cleaned", { token, method:"PUT", body:{version} });
};
const verify = async (version = 2, token = managerToken) => {
  if (task?.status === "cleaned" && proof && !proof.reviewed_by &&
      token === managerToken) {
    const reviewed = await call(mgr + "/tasks/45/proof/review", {
      method:"POST",token,body:{version},
    });
    assert.equal(reviewed.code,200);
  }
  return call(mgr + "/tasks/45/verify", {token,method:"PUT",body:{version}});
};
const taskWrites = () => queries.filter(x => /^(INSERT INTO|UPDATE) housekeeping_tasks/i.test(x.sql));

// Privacy boundary: Manager receives only the staff fields needed for assignment.
test("Manager sees verified housekeeping staff without exposing contact details", async () => {
  const r = await call(mgr + "/staff");
  assert.equal(r.code,200);
  assert.equal(r.data.staff.length,2);
  assert.equal(r.data.staff[0].fullname,"House Keeper");
  assert.equal(r.data.staff[0].email,undefined);
});
test("Room and cottage candidates do not require completed reservations", async () => {
  const r = await call(mgr + "/eligible-items?date=" + currentDay);
  assert.equal(r.code,200);
  assert.equal(r.data.items[0].accommodation_id,66);
  assert.equal(r.data.items[0].reservation_item_id,undefined);
  assert.equal(r.data.items[0].first_name,undefined);
  assert.equal(taskWrites().length,0);
});
test("Manager creates a routine task with no reservation item", async () => {
  const r = await createAndCheck();
  assert.equal(r.data.id,45);
  assert.equal(task.status,"needs_cleaning");
  assert.equal(task.assigned_to,2);
  assert.equal(taskWrites().length,1);
  assert.match(taskWrites()[0].sql,/SELECT NULL,a.id/);
  assert.equal(task.reservation_item_id,null);
  assert.match(taskWrites()[0].sql,/u.is_verified\s*=\s*1/);
  assert.doesNotMatch(taskWrites()[0].sql,/UPDATE reservations|UPDATE accommodations|UPDATE payment/i);
});
test("No completed reservation is needed for routine cleaning", async () => {
  completed = false; const r = await create(); assert.equal(r.code,201); assert.equal(task.reservation_item_id,null);
});
test("Duplicate active cleaning task for same accommodation is rejected", async () => {
  await createAndCheck();
  const r = await create({accommodation_id:66,assigned_to:3,task_date:currentDay});
  assert.equal(r.code,409);
  assert.equal(r.data.code,"TASK_ALREADY_EXISTS");
  const busy=await create({accommodation_id:67,assigned_to:2,task_date:currentDay});
  assert.equal(busy.code,409);
  assert.equal(busy.data.code,"STAFF_BUSY");
});
test("FDA-07 partial migration without unique active index blocks task creation", async () => {
  uniqueActiveIndex=false;
  const r=await create();
  assert.equal(r.code,503);
  assert.equal(r.data.code,"HOUSEKEEPING_MIGRATION_REQUIRED");
  assert.equal(taskWrites().length,0);
});
test("Unknown or disabled staff cannot be assigned a new task", async () => {
  accounts.get(2).account_status = "disabled";
  const r = await create();
  assert.equal(r.code,409);
  assert.equal(task,null);
});
for(const body of [
  { accommodation_id: "foo", assigned_to: 2, task_date:currentDay },
  { accommodation_id: 66, assigned_to: 0, task_date:currentDay },
  { accommodation_id: 66, assigned_to: 2, task_date:currentDay, created_by: 3 },
]) {
  test("Invalid task creation request is blocked", async () => {
    assert.equal((await create(body)).code,400);
    assert.equal(taskWrites().length,0);
  });
}
test("Housekeeping sees only their own assigned tasks", async () => {
  await createAndCheck();
  const own = await call(hk + "/tasks?date=" + currentDay,{token:staffToken});
  const other = await call(hk + "/tasks?date=" + currentDay,{token:otherToken});
  assert.equal(own.code,200);
  assert.equal(own.data.tasks.length,1);
  assert.equal(other.data.tasks.length,0);
  assert.equal(own.data.tasks[0].reservation_code,"");
  assert.equal(own.data.tasks[0].reservation_item_id,null);
  assert.equal(own.data.tasks[0].guest_phone,undefined);
});
// Status transitions require the assigned staff's signed role token.
test("Only assigned Housekeeping can start and mark cleaned", async () => {
  await createAndCheck();
  assert.equal((await start(0,otherToken)).code,409);
  assert.equal((await start(0)).code,200);
  assert.equal(task.status,"in_progress");
  assert.equal((await cleaned(1,otherToken)).code,409);
  assert.equal((await cleaned(1)).code,200);
  assert.equal(task.status,"cleaned");
  assert.equal(task.version,2);
});
test("Cannot mark task cleaned without starting", async () => {
  await createAndCheck();
  assert.equal((await cleaned(0)).code,409);
  assert.equal(task.status,"needs_cleaning");
});
// Concurrency: two users must not apply conflicting actions to one task version.
test("Stale version blocks simultaneous task update", async () => {
  await createAndCheck();
  assert.equal((await start(0)).code,200);
  assert.equal((await start(0)).code,409);
  assert.equal((await cleaned(0)).code,409);
  assert.equal(task.version,1);
});
test("Manager may reassign task before cleaning starts only", async () => {
  await createAndCheck();
  const response = await call(mgr + "/tasks/45/assign",{
    method:"PUT",body:{assigned_to:3,version:0},
  });
  assert.equal(response.code,200);
  assert.equal(task.assigned_to,3);
  assert.equal((await start(1,staffToken)).code,409);
  assert.equal((await start(1,otherToken)).code,200);
});
test("Manager cannot reassign after cleaning has started", async () => {
  await createAndCheck();
  await start();
  const r = await call(mgr + "/tasks/45/assign",{
    method:"PUT",body:{assigned_to:3,version:1},
  });
  assert.equal(r.code,409);
  assert.equal(task.assigned_to,2);
});
test("Manager verification is blocked before cleaning", async () => {
  await createAndCheck();
  assert.equal((await verify(0)).code,409);
  assert.equal(task.status,"needs_cleaning");
});
// Physical readiness cannot be certified while a checked-in booking exists.
test("Legacy turnover task cannot verify ready while the accommodation has checked-in guest", async () => {
  await createAndCheck(); await start(); await cleaned();
  task.reservation_item_id=41;occupied = true;
  const r = await verify();
  assert.equal(r.code,409);
  assert.equal(r.data.code,"TASK_CHANGED_OR_OCCUPIED");
  assert.equal(task.status,"cleaned");
});
test("Manager verifies cleaned task without altering booking availability", async () => {
  await createAndCheck(); await start(); await cleaned();
  assert.equal((await verify()).code,200);
  assert.equal(task.status,"verified_ready");
  assert.equal(task.verified_by,1);
  assert.equal((await verify(2)).code,409);
  // A task INSERT ... SELECT may READ reservations/accommodations as sources.
  // The mutation target is only the table after INSERT INTO / UPDATE / DELETE FROM.
  // Never classify a joined or selected source table as a write target.
  const writes = queries.filter(x =>
    /^(?:INSERT\s+INTO|UPDATE|DELETE\s+FROM)\s+/i.test(x.sql));
  assert.ok(writes.length >= 4, "Lifecycle must exercise real task write paths");
  assert.equal(writes.every(x =>
    /^(?:INSERT\s+INTO|UPDATE)\s+housekeeping_(?:tasks|cleaning_proofs)\b/i.test(x.sql)), true);
});
test("Housekeeping token cannot perform Manager verification", async () => {
  await createAndCheck(); await start(); await cleaned();
  const r = await verify(2,staffToken);
  assert.equal(r.code,401);
  assert.equal(task.status,"cleaned");
});
test("Manager token cannot start Housekeeping task", async () => {
  await createAndCheck();
  const r = await start(0,managerToken);
  assert.equal(r.code,401);
  assert.equal(task.status,"needs_cleaning");
});
for(const token of unrelated) {
  test("Other signed roles cannot read Manager Housekeeping tasks", async () => {
    const r = await call(mgr + "/tasks?date=" + currentDay,{token});
    assert.equal(r.code,401);
    assert.equal(queries.length,0);
  });
}
test("Missing and forged tokens reach no database queries", async () => {
  assert.equal((await call(hk + "/tasks",{token:null})).code,401);
  assert.equal((await call(hk + "/tasks",{token:"hk1.fake.invalid"})).code,401);
  assert.equal(queries.length,0);
});
test("Disabled Housekeeping staff loses access to all assigned tasks", async () => {
  accounts.get(2).account_status = "disabled";
  assert.equal((await call(hk + "/tasks",{token:staffToken})).code,403);
  assert.equal((await start(0)).code,403);
  assert.equal(taskWrites().length,0);
});
test("Invalid task date rejected before querying tasks", async () => {
  const r = await call(hk + "/tasks?date=2026-02-30",{token:staffToken});
  assert.equal(r.code,400);
  assert.equal(queries.filter(x=>/FROM housekeeping_tasks ht/i.test(x.sql)).length,0);
});
test("Missing migration responds with clear 503 activation guidance", async () => {
  missingTable = true;
  const r = await call(mgr + "/tasks?date=" + currentDay);
  assert.equal(r.code,503);
  assert.equal(r.data.code,"HOUSEKEEPING_MIGRATION_REQUIRED");
});
// Regression: inspect write TARGETS only, not unrelated source tables in JOINs.
test("Housekeeping task endpoints never mutate existing booking/payment tables", async () => {
  await createAndCheck(); await start(); await cleaned(); await verify();
  for(const record of queries) {
    const sql = record.sql;
    if (/^(INSERT|UPDATE|DELETE)/i.test(sql)) {
      assert.match(sql,/housekeeping_tasks/i);
      assert.doesNotMatch(sql,/UPDATE reservations|UPDATE accommodations|UPDATE payment_transactions/i);
    }
  }
});
test("Housekeeping frontend never trusts localStorage roles or injects task text as markup", () => {
  const fs = require("node:fs"); const path = require("node:path");
  const hkScript = fs.readFileSync(path.resolve(
    __dirname,"../../frontend/housekeepingJS/housekeepingTasks.js"),"utf8");
  const mgrScript = fs.readFileSync(path.resolve(
    __dirname,"../../frontend/managerJS/managerHousekeeping.js"),"utf8");
  assert.match(hkScript,/sessionStorage\.getItem\("housekeepingToken"\)/);
  assert.match(mgrScript,/sessionStorage\.getItem\("managerToken"\)/);
  assert.doesNotMatch(hkScript + mgrScript,/innerHTML|localStorage\.getItem\("user"\)/);
  assert.match(hkScript,/window\.ArvicConfirm\.run\(/);
  assert.match(mgrScript,/window\.ArvicConfirm\.run\(/);
});
test("Schema creates isolated task table with unique reservation item and guarded statuses", () => {
  const fs = require("node:fs"); const path = require("node:path");
  const sql = fs.readFileSync(path.resolve(
    __dirname,"../../database/migrations/2026-10-13_create_housekeeping_tasks.sql"),"utf8");
  assert.match(sql,/CREATE TABLE IF NOT EXISTS housekeeping_tasks/);
  assert.match(sql,/UNIQUE KEY uq_housekeeping_item \(reservation_item_id\)/);
  assert.match(sql,/needs_cleaning','in_progress','cleaned','verified_ready/);
  assert.doesNotMatch(sql,/\bALTER TABLE\s+(?:reservations|accommodations)/i);
});


test("Manager may review tasks without receiving private guest or payment records", async () => {
  await createAndCheck();
  const result = await call(mgr + "/tasks?date=" + currentDay);
  assert.equal(result.code, 200);
  assert.equal(result.data.tasks.length, 1);
  assert.equal(result.data.tasks[0].assigned_to, 2);
  assert.equal(result.data.tasks[0].accommodation, "Test Room A");
  assert.equal(result.data.tasks[0].email, undefined);
  assert.equal(result.data.tasks[0].paid_amount, undefined);
});
test("Forged Manager token cannot read Housekeeping task roster", async () => {
  const result = await call(mgr + "/tasks", { token: "mgr1.invalid.fake" });
  assert.equal(result.code, 401);
  assert.equal(queries.length, 0);
});
test("Manager cannot bypass staff transitions using task verify endpoint", async () => {
  await createAndCheck();
  const response = await verify(0);
  assert.equal(response.code, 409);
  assert.equal(task.status, "needs_cleaning");
  assert.equal(task.version, 0);
});
test("Invalid or missing optimistic versions cannot mutate cleaning task state", async () => {
  await createAndCheck();
  const missing = await call(hk + "/tasks/45/start", {
    token: staffToken, method: "PUT", body: { unexpected: 0 },
  });
  const nullVersion = await call(hk + "/tasks/45/start", {
    token: staffToken, method: "PUT", body: { version: null },
  });
  assert.equal(missing.code, 400);
  assert.equal(nullVersion.code, 400);
  assert.equal(task.status, "needs_cleaning");
  assert.equal(task.version, 0);
});


test("HK-46 cleaning cannot be marked complete until a valid photo is uploaded", async () => {
  await createAndCheck();
  assert.equal((await start()).code,200);
  const denied = await call(hk + "/tasks/45/cleaned",{
    method:"PUT",token:staffToken,body:{version:1},
  });
  assert.equal(denied.code,409);
  assert.equal(task.status,"in_progress");
  assert.equal(proof,null);
  assert.equal((await uploadPhoto(staffToken,1)).code,201);
  const listed = await call(hk + "/tasks?date=" + currentDay,{token:staffToken});
  assert.equal(listed.data.tasks[0].has_proof,true);
  const good = await call(hk + "/tasks/45/cleaned",{
    method:"PUT",token:staffToken,body:{version:1},
  });
  assert.equal(good.code,200);
  assert.equal(task.status,"cleaned");
});
test("HK-46 non-assignee and Manager cannot upload someone else's cleaning proof", async () => {
  await createAndCheck(); await start();
  assert.equal((await uploadPhoto(otherToken,1)).code,409);
  assert.equal((await uploadPhoto(managerToken,1)).code,401);
  assert.equal(proof,null);
});
test("HK-46 no proof can be reviewed or verified and Manager image remains private", async () => {
  await createAndCheck(); await start();
  await uploadPhoto();
  const noPhotoYet = await fetch(base + mgr + "/tasks/45/proof",{
    headers:{Authorization:"Bearer " + managerToken},
  });
  assert.equal(noPhotoYet.status,404);
  await cleaned();
  // Status is cleaned, but the Manager must inspect/review before signing off.
  const directVerify = await call(mgr + "/tasks/45/verify",{
    method:"PUT",body:{version:2},
  });
  assert.equal(directVerify.code,409);
  assert.equal(task.status,"cleaned");
  const unauthorized = await fetch(base + mgr + "/tasks/45/proof",{
    headers:{Authorization:"Bearer " + staffToken},
  });
  assert.equal(unauthorized.status,401);
  const authorized = await fetch(base + mgr + "/tasks/45/proof",{
    headers:{Authorization:"Bearer " + managerToken},
  });
  assert.equal(authorized.status,200);
  assert.equal(authorized.headers.get("content-type"),"image/png");
  assert.match(authorized.headers.get("cache-control"),/no-store/);
  assert.deepEqual(Buffer.from(await authorized.arrayBuffer()),photoBytes);
  const reviewed = await call(mgr + "/tasks/45/proof/review",{
    method:"POST",body:{version:2},
  });
  assert.equal(reviewed.code,200);
  assert.equal(proof.reviewed_by,1);
  assert.equal((await call(mgr + "/tasks/45/verify",{
    method:"PUT",body:{version:2},
  })).code,200);
  assert.equal(task.status,"verified_ready");
});
test("HK-46 malformed and non-image files are rejected before any proof DB write", async () => {
  await createAndCheck(); await start();
  const form = new FormData();
  form.append("version","1");
  form.append("proof",new Blob([Buffer.from("fake")],{type:"image/png"}),"fake.png");
  const r = await fetch(base + hk + "/tasks/45/proof",{
    method:"POST",headers:{Authorization:"Bearer " + staffToken},body:form,
  });
  assert.equal(r.status,415);
  assert.equal(proof,null);
  const unsupported = new FormData();
  unsupported.append("version","1");
  unsupported.append("proof",new Blob(["<svg/>"],{type:"image/svg+xml"}),"bad.svg");
  const r2 = await fetch(base + hk + "/tasks/45/proof",{
    method:"POST",headers:{Authorization:"Bearer " + staffToken},body:unsupported,
  });
  assert.equal(r2.status,415);
  assert.equal(proof,null);
});
test("FDA-07 noncanonical multipart versions cannot write cleaning proof", async () => {
  await createAndCheck(); await start();
  for (const version of ["", " 1", "01", "1e0", "1.0", "9007199254740992"]) {
    const r=await uploadPhoto(staffToken,version);
    assert.equal(r.code,400,JSON.stringify(version));
  }
  assert.equal(proof,null);
  assert.equal(queries.filter(q=>/INSERT INTO housekeeping_cleaning_proofs/i.test(q.sql)).length,0);
  assert.equal((await uploadPhoto(staffToken,1)).code,201);
});
test("FDA-07 oversized stored proof cannot be served to either role", async () => {
  await createAndCheck(); await start(); await cleaned();
  proof.image_data=Buffer.concat([photoBytes,Buffer.alloc(2*1024*1024)]);
  proof.image_size=proof.image_data.length;
  for (const [route,token] of [[mgr+"/tasks/45/proof",managerToken],[hk+"/tasks/45/proof",staffToken]]) {
    const r=await fetch(base+route,{headers:{Authorization:"Bearer "+token}});
    assert.equal(r.status,422);
  }
  assert.equal(task.status,"cleaned");
});
test("HK-46 legacy cleaned task without proof can be returned to staff for new photo", async () => {
  await createAndCheck(); await start();
  task.status = "cleaned";task.version=2; // Pre-migration historical task only
  const r = await call(mgr + "/tasks/45/request-proof",{
    method:"PUT",body:{version:2},
  });
  assert.equal(r.code,200);
  assert.equal(task.status,"in_progress");
  assert.equal(task.version,3);
  assert.equal((await uploadPhoto(staffToken,3)).code,201);
  assert.equal((await call(hk + "/tasks/45/cleaned",{
    method:"PUT",token:staffToken,body:{version:3},
  })).code,200);
  assert.equal(task.version,4);
});
test("HK-46 migration stores staff proof in a private table, not public media or bookings", () => {
  const fs = require("node:fs");
  const path = require("node:path");
  const sql = fs.readFileSync(path.resolve(
    __dirname,"../../database/migrations/2026-11-21_housekeeping_cleaning_proofs.sql"),"utf8");
  assert.match(sql,/CREATE TABLE IF NOT EXISTS housekeeping_cleaning_proofs/);
  assert.match(sql,/MEDIUMBLOB NOT NULL/);
  assert.match(sql,/UNIQUE KEY uq_housekeeping_cleaning_proof_task/);
  assert.doesNotMatch(sql,/ALTER TABLE\s+(?:reservations|accommodations|reservation_items)/i);
});


test("HK-48 missing proof migration keeps Manager and staff read-only task lists available", async () => {
  await createAndCheck();
  missingProofTable = true;
  const manager = await call(mgr + "/tasks?date=" + currentDay, {token:managerToken});
  assert.equal(manager.code, 200);
  assert.equal(manager.data.proof_setup_required, true);
  assert.equal(manager.data.tasks.length, 1);
  assert.equal(manager.data.tasks[0].has_proof, false);
  const housekeeper = await call(hk + "/tasks?date=" + currentDay, {token:staffToken});
  assert.equal(housekeeper.code, 200);
  assert.equal(housekeeper.data.proof_setup_required, true);
  assert.equal(housekeeper.data.tasks.length, 1);
  assert.equal(housekeeper.data.tasks[0].has_proof, false);
  assert.ok(queries.some(x => /NULL AS has_proof/i.test(x.sql)));
  // Signed uploads must fail closed rather than publicly storing or
  // automatically marking a room Cleaned without reviewed evidence.
  assert.equal((await start()).code, 200);
  const uploaded = await uploadPhoto(staffToken, 1);
  assert.equal(uploaded.code, 503);
  assert.equal(uploaded.data.code, "HOUSEKEEPING_PROOF_MIGRATION_REQUIRED");
  assert.equal(task.status, "in_progress");
});

test("UI-147 staff saved proof is read-only and visible only to its signed assigned uploader",async()=>{
  await createAndCheck();await start();await uploadPhoto();
  const url=base+hk+"/tasks/45/proof";
  const read=token=>fetch(url,{headers:token?{Authorization:"Bearer "+token}:{}});
  assert.equal((await read(null)).status,401);
  assert.equal((await read(managerToken)).status,401);
  assert.equal((await read(otherToken)).status,404);
  const own=await read(staffToken);assert.equal(own.status,200);
  assert.match(own.headers.get("cache-control"),/no-store, private/);
  assert.equal(own.headers.get("x-content-type-options"),"nosniff");
  assert.deepEqual(Buffer.from(await own.arrayBuffer()),photoBytes);
  assert.equal(task.status,"in_progress");assert.equal(proof.reviewed_by,null);
  await cleaned();const submitted=await read(staffToken);assert.equal(submitted.status,200);
  assert.deepEqual(Buffer.from(await submitted.arrayBuffer()),photoBytes);
  task.assigned_to=3;assert.equal((await read(staffToken)).status,404);
  assert.equal((await read(otherToken)).status,404);
  task.assigned_to=2;missingProofTable=true;
  assert.equal((await read(staffToken)).status,503);
});

test("REV-17 routine task proof review is independent of occupancy; later cleaning can be assigned",async()=>{
 occupied=true;await createAndCheck();await start();await cleaned();assert.equal((await verify()).code,200);assert.equal(task.status,"verified_ready");assert.equal((await create()).code,201);assert.equal(task.reservation_item_id,null);
});
test("REV-17 missing flexible schema fails closed and old payload is rejected",async()=>{
 flexibleSchema=false;assert.equal((await create()).code,503);assert.equal(taskWrites().length,0);
 assert.equal((await create({reservation_item_id:41,assigned_to:2})).code,400);
});

test("FIX-07 past and future assignment rejected without writes",async()=>{
 for(const offset of [-1,1]){
  const d=new Date(currentDay+"T00:00:00Z");d.setUTCDate(d.getUTCDate()+offset);
  const out=await create({accommodation_id:66,assigned_to:2,task_date:d.toISOString().slice(0,10)});
  assert.equal(out.code,400);assert.equal(out.data.code,"SAME_DAY_TASK_ONLY");assert.equal(taskWrites().length,0);
 }
});
test("FIX-08/09 checkout queue is separate from tasks and keeps rooms with active assignments visible",async()=>{
 lastCheckout="2026-12-14T02:00:00Z";
 let result=await call(mgr+"/eligible-items?date="+currentDay);
 assert.equal(result.data.items[0].checked_out_today,true);
 assert.equal(result.data.items[0].awaiting_assignment,true);
 assert.equal(taskWrites().length,0);
 await createAndCheck();
 result=await call(mgr+"/eligible-items?date="+currentDay);
 assert.equal(result.data.items.length,1);assert.equal(result.data.items[0].active_task_id,45);assert.equal(result.data.items[0].awaiting_assignment,false);
 task.status="verified_ready";lastVerifiedCleaning="2026-12-14T03:00:00Z";
 result=await call(mgr+"/eligible-items?date="+currentDay);assert.equal(result.data.items[0].awaiting_assignment,false);
 lastCheckout="2026-12-14T04:00:00Z";
 result=await call(mgr+"/eligible-items?date="+currentDay);assert.equal(result.data.items[0].awaiting_assignment,true);
});

test("FIX-10 daily Manager view includes older unfinished tasks and historical proof without changing task date",async()=>{
 await createAndCheck();const older=new Date(currentDay+"T00:00:00Z");older.setUTCDate(older.getUTCDate()-33);task.task_date=older.toISOString().slice(0,10);
 await start();await cleaned();
 let result=await call(mgr+"/tasks?mode=today");
 assert.equal(result.code,200);assert.equal(result.data.date,currentDay);assert.equal(result.data.tasks.length,1);assert.equal(result.data.tasks[0].status,"cleaned");assert.equal(result.data.tasks[0].task_date,task.task_date);
 const sql=queries.find(x=>x.sql.includes("ht.task_date <= ?")).sql;
 assert.match(sql,/ht.status <> 'verified_ready'/);assert.match(sql,/ht.verified_at/);
 assert.equal((await call(mgr+"/tasks?mode=history&date="+currentDay)).data.tasks.length,0);
 assert.equal((await call(mgr+"/tasks?mode=history&date="+task.task_date)).data.tasks.length,1);
 assert.equal((await verify()).code,200);
 result=await call(mgr+"/tasks?mode=today");assert.equal(result.data.tasks[0].status,"verified_ready");assert.equal(result.data.tasks[0].task_date,task.task_date);
 task.verified_day=task.task_date;
 assert.equal((await call(mgr+"/tasks?mode=today")).data.tasks.length,0);
 assert.equal((await call(mgr+"/tasks?mode=history&date="+task.task_date)).data.tasks.length,1);
});
test("FIX-10 invalid mode and future history dates are rejected",async()=>{
 const future=new Date(currentDay+"T00:00:00Z");future.setUTCDate(future.getUTCDate()+1);
 assert.equal((await call(mgr+"/tasks?mode=invalid")).code,400);
 assert.equal((await call(mgr+"/tasks?mode=history&date="+future.toISOString().slice(0,10))).code,400);
});

test("FIX-11 priority rows carry the actual reservation reference and compare checkout/cleaning UTC without browser-local parsing",async()=>{
 lastCheckout="2026-12-14 06:30:00.123456";lastVerifiedCleaning="2026-12-14 06:30:00";
 secondRoom={accommodation_id:67,accommodation:"Test Room B",category:"Rooms",occupied:0,last_checkout_utc:"2026-12-14 05:00:00.000000",last_verified_cleaning_utc:"2026-12-14 05:01:00"};
 const result=await call(mgr+"/eligible-items");
 assert.equal(result.code,200);
 assert.equal(result.data.items[0].awaiting_assignment,true);
 assert.equal(result.data.items[0].checkout_reservation_code,"DEC-14-002");
 assert.equal(result.data.items[0].checkout_manila,"2026-12-14 14:30:00");
 assert.equal(result.data.items[1].awaiting_assignment,false);
 const sql=queries.find(x=>x.sql.includes("latest_checkout.checked_out_at_utc")).sql;
 assert.match(sql,/latest_checkout.reservation_code AS checkout_reservation_code/);
 assert.match(sql,/ri.accommodation_id=a.id/);
 assert.match(sql,/ORDER BY r.checked_out_at_utc DESC,r.id DESC LIMIT 1/);
});
