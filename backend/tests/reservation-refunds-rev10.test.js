"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const {createPendingCustomerRefund}=require("../utils/reservationRefunds");
const booking={id:10,user_id:8,booking_source:"online",paid_amount:4000,required_downpayment:4000};
test("Verified downpayment creates exactly one pending refund record, with no transfer",async()=>{
 const calls=[],c={async query(sql,params){calls.push({sql,params});return sql.includes("SELECT")?[[{id:21,amount:"4000.00"}]]:[{affectedRows:1}]}};
 assert.deepEqual(await createPendingCustomerRefund(c,booking,8),{status:"pending",amount:4000});
 assert.match(calls[0].sql,/paypal_capture_status='COMPLETED'/);
 assert.deepEqual(calls[1].params,[10,21,8,4000]);
 assert.match(calls[1].sql,/INSERT INTO reservation_refunds/);
});
test("Unpaid booking creates no refund; ambiguous receipts fail closed",async()=>{
 let calls=0;const c={async query(){calls++;return [[]]}};
 assert.equal(await createPendingCustomerRefund(c,{...booking,paid_amount:0},8),null);
 await assert.rejects(createPendingCustomerRefund(c,booking,8),/reconciliation/);
 await assert.rejects(createPendingCustomerRefund(c,booking,99),/own online/);
 assert.equal(calls,3);
});
test("Overpayment and duplicate captures require review",async()=>{
 for(const rows of [[{id:1,amount:5000}],[{id:1,amount:2000},{id:2,amount:2000}]]){
  const c={async query(){return [rows]}};
  await assert.rejects(createPendingCustomerRefund(c,{...booking,paid_amount:5000},8),/reconciliation/);
 }
});
const dbPath=require.resolve("../config/db");
let state="pending",queries=[],commits=0,rollbacks=0,duplicate=false;
const connection={async beginTransaction(){},async commit(){commits++},async rollback(){rollbacks++},release(){},
 async query(sql,args){queries.push({sql,args});
 if(sql.includes("FROM reservations"))return [[{id:10,reservation_status:"cancelled"}]];
 if(sql.includes("FROM reservation_refunds"))return [[{reservation_id:10,payment_transaction_id:21,amount:4000,status:state}]];
 if(sql.includes("FROM payment_transactions"))return [[{amount:4000}]];
 if(sql.includes("FROM users"))return [[{fullname:"Test Admin"}]];
 if(sql.includes("UPDATE reservation_refunds")){if(duplicate)throw Object.assign(Error("duplicate"),{code:"ER_DUP_ENTRY"});state="refunded";return [{affectedRows:1}]}
 throw Error("Unexpected query");
 }};
require.cache[dbPath]={id:dbPath,filename:dbPath,loaded:true,exports:{promise(){return{async getConnection(){return connection}}}}};
const {completeRefund}=require("../controllers/admin/adminRefundController");
async function confirm(body,admin=7){let status=200,payload;await completeRefund({params:{id:"10"},adminUser:{id:admin},body},{status(n){status=n;return this},json(v){payload=v;return this}});return{status,payload}}
const form={method:"paypal",reference:"REFUND-123",confirmed:true,amount:1};
test("Admin confirmation uses server amount, preserves receipts, prevents repeat confirmation",async()=>{
 assert.equal((await confirm(form,0)).status,403);
 assert.equal((await confirm({...form,confirmed:false})).status,400);
 assert.equal(queries.length,0);
 const result=await confirm(form);
 assert.equal(result.status,200);assert.equal(result.payload.amount,4000);assert.equal(commits,1);
 assert.equal((await confirm(form)).status,409);assert.equal(commits,1);assert.equal(rollbacks,1);
 assert.equal(queries.filter(q=>/^UPDATE/.test(q.sql)).length,1);
 assert.ok(queries.every(q=>!/^UPDATE (reservations|payment_transactions)/.test(q.sql)));
});
test("Duplicate external reference rejected with rollback",async()=>{
 state="pending";duplicate=true;const result=await confirm(form);assert.equal(result.status,409);assert.equal(commits,1);assert.equal(state,"pending");duplicate=false;
});
test("Admin-only routes and unique reservation/payment/reference constraints",()=>{
 const routes=fs.readFileSync(path.join(__dirname,"../routes/bookingRoutes.js"),"utf8");
 assert.match(routes,/router.get\("\/admin-report\/refunds", requireAdminAuth, listRefunds\)/);
 assert.match(routes,/router.put\("\/admin-report\/refunds\/:id\/complete", requireAdminAuth, completeRefund\)/);
 const ddl=fs.readFileSync(path.join(__dirname,"../../database/migrations/2026-12-13_reservation_refunds.sql"),"utf8");
 assert.match(ddl,/reservation_id INT NOT NULL PRIMARY KEY/);assert.match(ddl,/UNIQUE KEY uq_refund_payment/);assert.match(ddl,/UNIQUE KEY uq_refund_reference/);
});

test("PayPal demo refunds only actual captured money",async()=>{const calls=[],c={async query(sql,args){calls.push(args);return sql.includes("SELECT")?[[{id:21,amount:1}]]:[{affectedRows:1}]}};const result=await createPendingCustomerRefund(c,{...booking,note:"[PAYPAL DEMO] Actual PayPal capture: PHP 1.00; workflow credited official reservation payment: PHP 4000.00."},8);assert.equal(result.amount,1);assert.deepEqual(calls[1],[10,21,8,1]);});
test("Unresolved unpaid PayPal order is not silently cancelled",async()=>{const c={async query(sql){return sql.includes("SELECT id,amount")?[[]]:[[{id:9}]]}};await assert.rejects(createPendingCustomerRefund(c,{...booking,paid_amount:0},8),/unresolved PayPal/);});
