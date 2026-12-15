"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const read=p=>fs.readFileSync(path.join(__dirname,"../..",p),"utf8");
test("REV-22 Admin review is authenticated, audited and requires owner authorization for exception",()=>{
 const source=read("backend/controllers/admin/adminRefundController.js"),routes=read("backend/routes/bookingRoutes.js");
 assert.match(routes,/refunds\/:id\/review", requireAdminAuth, reviewRefund/);
 assert.match(source,/ownerAuthorized!==true/);assert.match(source,/refund_reviewed_by=\?/);assert.match(source,/refund_basis/);assert.match(source,/reservation_payment_proofs/);
 assert.match(source,/VALUES \(\?,NULL,NULL,\?,'pending'/);assert.doesNotThrow(()=>new vm.Script(source));
});
test("REV-22 review UI and report collection preservation",()=>{
 const h=read("frontend/adminHTML/admin-reports.html"),j=read("frontend/adminJS/admin-reports.js"),report=read("backend/controllers/admin/adminReportCollectionsController.js");
 assert.match(h,/value="exceptions"/);assert.match(h,/data-refund-review-form/);assert.match(j,/ownerAuthorized:owner.checked/);assert.doesNotThrow(()=>new vm.Script(j));
 assert.match(report,/status='refunded'/);assert.match(report,/status='pending'/);assert.match(report,/Math.round\(gross\*100\)-Math.round\(refunded\*100\)/);
});
