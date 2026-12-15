"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),vm=require("node:vm"),fs=require("node:fs"),path=require("node:path");
const root=path.join(__dirname,"../..");
const read=p=>fs.readFileSync(path.join(root,p),"utf8");
const source=read("backend/controllers/frontdesk/frontdeskAccommodationBalanceController.js");
function mount({paid=4000,legacy=false}={}){
 let writes=[],queries=[],calls=0,commits=0;
 const connection={async beginTransaction(){},async rollback(){},async commit(){commits++;},release(){},async query(sql,params){
 queries.push(sql);
 if(/SELECT[\s\S]*FROM reservations/.test(sql))return [[{id:7,reservation_status:"approved",payment_status:paid===8000?"paid":"partially_paid",is_checked_in:1,accommodation_total:8000,required_downpayment:4000,paid_amount:paid,remaining_balance:8000-paid,payment_method:"paypal"}]];
 if(/SELECT id FROM payment_transactions/.test(sql))return [legacy?[{id:15}]:[]];
 if(/INSERT INTO payment_transactions/.test(sql)){writes.push({sql,params});return [{insertId:19}];}
 if(/UPDATE reservations/.test(sql)){writes.push({sql,params});paid=8000;return [{affectedRows:1}];}
 throw Error("Unexpected query: "+sql);
 }};
 const exports={};
 vm.runInNewContext(source,{exports,require:n=>{if(n.includes("config/db"))return {promise:()=>({getConnection:async()=>{calls++;return connection;}})};throw Error(n);},console});
 async function invoke(name,body={},staff=42){let code=200,payload;await exports[name]({params:{id:"7"},body,frontDeskUser:{id:staff}},{status(n){code=n;return this;},json(x){payload=x;return this;}});return {code,payload};}
 return {invoke,writes,queries,get calls(){return calls;},get commits(){return commits;}};
}
test("FDA-01 rejects noncash balance methods before DB writes",async()=>{
 for(const method of ["gcash","paymaya","maya","paypal","card"]){const m=mount();assert.equal((await m.invoke("collectAccommodationBalance",{payment_method:method,confirmed:true})).code,400);assert.equal(m.calls,0);}
});
test("FDA-01 blocks missing cash confirmation or missing actor",async()=>{
 const m=mount();assert.equal((await m.invoke("collectAccommodationBalance",{payment_method:"cash"})).code,400);assert.equal((await m.invoke("collectAccommodationBalance",{payment_method:"cash",confirmed:true},0)).code,401);assert.equal(m.calls,0);
});
test("FDA-01 cash amount is authoritative, actor is session-bound, duplicate collection is zero",async()=>{
 const m=mount();let a=await m.invoke("collectAccommodationBalance",{payment_method:"cash",confirmed:true,amount:1,staff_id:99,reference_number:"fake"});
 assert.equal(a.code,200);assert.equal(a.payload.collected_amount,4000);assert.equal(a.payload.collected_by_staff_id,42);
 const insert=m.writes.find(x=>/INSERT INTO payment_transactions/.test(x.sql));assert.equal(insert.params[1],null);assert.equal(insert.params[2],4000);assert.equal(insert.params.at(-1),42);
 a=await m.invoke("collectAccommodationBalance",{payment_method:"cash",confirmed:true});assert.equal(a.payload.collected_amount,0);assert.equal(m.writes.filter(x=>/INSERT INTO/.test(x.sql)).length,1);
});
test("FDA-01 unresolved legacy balance blocks cash; old PayPal endpoints are retired",async()=>{
 const m=mount({legacy:true});assert.equal((await m.invoke("collectAccommodationBalance",{payment_method:"cash",confirmed:true})).code,409);assert.equal(m.writes.length,0);
 for(const name of ["createAccommodationBalancePayPalOrder","captureAccommodationBalancePayPalOrder"]){assert.equal((await m.invoke(name)).code,410);}
});
test("FDA-01 frontend fixed cash, explicit confirmation, no balance PayPal SDK",()=>{
 const ui=read("frontend/frontdeskJS/frontdeskAccommodationBalance.js");
 assert.match(ui,/value="Cash" readonly/);assert.match(ui,/payment_method: "cash",\s*confirmed: true/);
 assert.doesNotMatch(ui,/option value="(?:gcash|paymaya|paypal)"|sandbox\.paypal\.com|accommodation-balance\/paypal\/(?:order|capture)/);
 assert.match(source,/payment_methods: \["cash"\]/);
});
