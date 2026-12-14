"use strict";
// HK-46: Static UI and dependency boundary checks. No live DB or payments.
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const root=path.resolve(__dirname,"../..");
const read=p=>fs.readFileSync(path.join(root,p),"utf8");

const mgrHtml=read("frontend/managerHTML/managerHousekeeping.html");
const mgrJS=read("frontend/managerJS/managerHousekeeping.js");
const mgrCSS=read("frontend/managerCSS/managerHousekeeping-review.css");
const hkHtml=read("frontend/housekeepingHTML/housekeepingDashboard.html");
const hkJS=read("frontend/housekeepingJS/housekeepingTasks.js");
const hkCSS=read("frontend/housekeepingCSS/housekeepingProof.css");
const routes=read("backend/routes/housekeepingRoutes.js");
const mgrRoutes=read("backend/routes/managerRoutes.js");
const taskController=read("backend/controllers/housekeeping/housekeepingTasksController.js");
const proofController=read("backend/controllers/housekeeping/housekeepingProofController.js");

test("HK-46/49 Manager screen has resort logo, filtering and visible task counts without shortcut buttons",()=>{
  assert.match(mgrHtml, /src="\.\.\/images\/arvic-logo\.png"/);
  assert.match(mgrHtml, /id="hkTasksSection"/);
  assert.match(mgrHtml, /id="hkAssignSection"/);
  assert.match(mgrHtml, /id="hkManagerStatusFilter"/);
  assert.doesNotMatch(mgrHtml, /class="hk-manager-jumps"|aria-label="Housekeeping quick navigation"/);
  assert.doesNotMatch(mgrHtml, /href="#hk(?:Tasks|Assign|Date)Section"/);
  assert.doesNotMatch(mgrCSS, /\.hk-manager-jumps/);
  assert.match(mgrHtml, /id="hkDateSection"/);
  for(const stat of ["hkCountCheckout","hkCountNeeds","hkCountProgress","hkCountReview","hkCountVerified"])
    assert.match(mgrHtml,new RegExp('id="'+stat+'"'));
  assert.match(mgrCSS, /@media \(max-width: 760px\)/);
  assert.match(mgrCSS, /manager-task-table td::before/);
  assert.match(mgrJS, /statusFilter\.addEventListener\("change"/);
});
test("HK-46 Manager image must be signed and reviewed before a separate Verify Ready",()=>{
  assert.match(mgrHtml,/id="hkManagerProofDialog"/);
  assert.match(mgrHtml,/id="hkProofImage"/);
  assert.match(mgrJS,/Authorization:"Bearer " \+ token/);
  assert.match(mgrJS,/URL\.createObjectURL\(blob\)/);
  assert.match(mgrJS,/URL\.revokeObjectURL\(proofBlobUrl\)/);
  assert.match(mgrJS,/\/proof\/review/);
  assert.match(mgrJS,/\/verify/);
  assert.match(mgrJS,/View Proof & Verify/);
  assert.match(mgrJS,/Request Photo/);
  assert.doesNotMatch(mgrJS,/innerHTML|localStorage\.getItem\("user"\)/);
});
test("HK-46 Housekeeping can select camera photo and must upload before marking Cleaned",()=>{
  assert.match(hkHtml,/housekeepingProof\.css/);
  assert.doesNotMatch(hkJS,/setAttribute\("capture",/);
  assert.match(hkJS,/image\/jpeg,image\/png,image\/webp/);
  assert.match(hkJS,/new FormData\(\)/);
  assert.match(hkJS,/\/proof"/);
  assert.match(hkJS,/task\.status === "in_progress" && task\.has_proof/);
  assert.match(hkJS,/prepareProofImage/);
  assert.match(hkCSS,/hk-proof-upload/);
  assert.doesNotMatch(hkJS,/innerHTML|localStorage\.getItem\("user"\)/);
});
test("HK-46 backend proof routes are protected by signed role middleware",()=>{
  const mgrAuth=mgrRoutes.indexOf("router.use(requireManagerAuth)");
  const hkAuth=routes.indexOf("router.use(requireHousekeepingAuth)");
  assert.ok(mgrAuth>=0&&hkAuth>=0);
  assert.ok(mgrRoutes.indexOf('router.get("/housekeeping/tasks/:id/proof"')>mgrAuth);
  assert.ok(mgrRoutes.indexOf('router.post("/housekeeping/tasks/:id/proof/review"')>mgrAuth);
  assert.ok(routes.indexOf('router.post("/tasks/:id/proof"')>hkAuth);
  assert.match(proofController,/multer\.memoryStorage\(\)/);
  assert.match(proofController,/MAX_IMAGE_BYTES = 2 \* 1024 \* 1024/);
  assert.match(proofController,/sniffMime/);
  assert.match(proofController,/no-store, private/);
  assert.doesNotMatch(proofController,/express\.static|public\/media|writeFile|multer\.diskStorage/);
});
test("HK-46 task state updates require proof and Manager review without changing availability",()=>{
  assert.match(taskController,/AND EXISTS \(SELECT 1 FROM housekeeping_cleaning_proofs hp/);
  assert.match(taskController,/hp\.reviewed_by=\?/);
  assert.match(taskController,/NOT EXISTS \(SELECT 1 FROM reservation_items ri/);
  assert.doesNotMatch(taskController,/UPDATE reservations|UPDATE accommodations|UPDATE payment_transactions/i);
});
test("HK-46 JS files parse and all exact versioned frontend resources exist",()=>{
  assert.doesNotThrow(()=>new vm.Script(mgrJS));
  assert.doesNotThrow(()=>new vm.Script(hkJS));
  assert.match(mgrHtml,/managerHousekeeping\.js\?v=20261214-hkpolish/);
  assert.match(hkHtml,/housekeepingTasks\.js\?v=20261213-rev17/);
  assert.match(mgrHtml,/managerHousekeeping-review\.css\?v=20261214-hkcenter/);
  assert.match(hkHtml,/housekeepingProof\.css\?v=20261130-ui147/);
});

test("FIX-10 separate daily and history views preserve read-only historical proofs and same-day assignment",()=>{
 for(const id of ["hkTodayTab","hkHistoryTab","hkDailyStats","hkHistoryDateWrap","hkTodayLabel"])assert.match(mgrHtml,new RegExp('id="'+id+'"'));
 assert.match(mgrJS,/request\("tasks\?mode=today"\)/);
 assert.match(mgrJS,/request\("tasks\?mode=history&date="/);
 assert.match(mgrJS,/task_date: today/);
 assert.match(mgrJS,/assignSection.hidden=!daily/);
 assert.match(mgrJS,/verifyProof.hidden=mode!=="today"\|\|task.status!=="cleaned"/);
 assert.match(mgrJS,/Outstanding/);
});

test("FIX-11 priority assignments and verified-only history preserve the daily totals",()=>{
 assert.match(mgrHtml,/id="hkPriorityPanel"/);
 assert.match(mgrJS,/item.checkout_reservation_code/);
 assert.match(mgrJS,/PRIORITY — /);
 assert.match(mgrJS,/eligible.value=String\(item.accommodation_id\)/);
 assert.match(mgrJS,/mode==="today"\?rows.filter\(task=>task.status!=="verified_ready"\):rows/);
 assert.match(mgrJS,/\["hkCountVerified","verified_ready"\]/);
 assert.match(mgrJS,/tasks.filter\(item=>item.status===field\)/);
});

test("FIX-12 compact priority Assign button uses the existing green action theme",()=>{
 const selector=".hk-manager-layout .hk-priority-row .hk-proof-view {";
 const start=mgrCSS.indexOf(selector);assert.ok(start>=0);
 const rule=mgrCSS.slice(start,mgrCSS.indexOf("}",start));
 assert.match(rule,/background: #0f766e/);assert.match(rule,/color: #fff/);
 assert.match(rule,/width: auto/);assert.match(rule,/min-height: 34px/);
 assert.match(mgrCSS,/\.hk-priority-row \.hk-proof-view:disabled/);
});

test("FIX-13 priority list is a bounded scrollable inventory-style table with responsive rows",()=>{
 assert.match(mgrHtml,/id="hkCheckoutList" class="hk-priority-scroll" role="region"[^>]+tabindex="0"/);
 assert.match(mgrJS,/table.className="hk-priority-table"/);assert.match(mgrJS,/Actual checkout \(PH time\)/);
 assert.match(mgrJS,/checkoutList.scrollTop=previousScroll/);
 assert.match(mgrCSS,/\.hk-priority-scroll\{max-height:220px;overflow:auto/);
 assert.match(mgrCSS,/\.hk-priority-table th\{position:sticky/);
 assert.match(mgrCSS,/data-ops-theme="dark"[^\n]+\.hk-priority-table th/);
 assert.match(mgrCSS,/\.hk-priority-scroll\{max-height:240px/);
});

test("FIX-14 highlights sections and supports keyboard-operable stat filters without altering task history",()=>{
 assert.equal((mgrHtml.match(/data-hk-stat="/g)||[]).length,5);
 for(const key of ["priority","needs_cleaning","in_progress","cleaned","verified_ready"])assert.match(mgrHtml,new RegExp('data-hk-stat="'+key+'"'));
 assert.match(mgrHtml,/class="hk-section-head"/);assert.match(mgrHtml,/summary class="hk-section-head"/);
 assert.match(mgrCSS,/--hk-head-bg:#edf7f6/);assert.match(mgrCSS,/--hk-head-bg:#203e43/);
 assert.match(mgrJS,/dailyFocus==="verified_ready"\?rows.filter\(task=>task.status==="verified_ready"\)/);
 assert.match(mgrJS,/syncStatActions\(\)/);assert.match(mgrJS,/statActions.*addEventListener\("click"/);
});

test("FIX-15 priority panel shares the standard section borders and centers the Action header and Assign cells",()=>{
 assert.doesNotMatch(mgrCSS,/\.hk-priority-panel\s*\{[^}]*border-inline-start/);
 assert.doesNotMatch(mgrCSS,/\.hk-priority-panel\s*>\s*\.hk-section-head\s*\{[^}]*border-bottom/);
 assert.match(mgrCSS,/body\.hk-manager-layout\[data-ops-ui143d="manager"\] #hkCheckoutList \.hk-priority-table :is\(th,td\):last-child\{text-align:center;vertical-align:middle\}/);
 assert.doesNotMatch(mgrCSS,/\.hk-priority-(?:table th|row td):last-child\{[^}]*text-align:right/);
});
