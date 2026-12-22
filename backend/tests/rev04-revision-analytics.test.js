"use strict";
const {test}=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs"), path=require("node:path"), vm=require("node:vm");
const {createRequire}=require("node:module");
const {reportPeriod,readOperations,readFinance,summarizeCaptures}=require("../utils/revisionReportAnalytics");
const root=path.resolve(__dirname,"../..");
const read=p=>fs.readFileSync(path.join(root,p),"utf8");
const period=reportPeriod("2026-12-22","2026-12-22");
const capture=(overrides={})=>({capture_id:"CAP-1",reservation_id:1,amount:"1000.00",booking_source:"online",online_payment_type:"full",is_demo:0,senior:1,pwd:0,online_discount_amount:"50.00",...overrides});

test("REV04 Manila dates cover exactly one local day, reject invalid or excessive ranges",()=>{
 assert.deepEqual(period.utc,["2026-12-21 16:00:00","2026-12-22 16:00:00"]);
 assert.deepEqual(period.localDays,["2026-12-22","2026-12-23"]);
 assert.equal(reportPeriod("2026-02-30","2026-03-01"),null);
 assert.equal(reportPeriod("2026-12-23","2026-12-22"),null);
 assert.equal(reportPeriod("2025-01-01","2026-01-02"),null);
 assert.equal(reportPeriod("2026-01-01","2026-12-31").days,365);
});
test("REV04 full, DP, manual and designated demo captures are separated; captured amounts not nominal receipt amounts",()=>{
 const a=summarizeCaptures([
  capture(),capture({capture_id:"CAP-2",reservation_id:2,amount:"500.00",online_payment_type:"downpayment",senior:0,online_discount_amount:0}),
  capture({capture_id:"CAP-3",reservation_id:3,amount:"1.00",is_demo:1,senior:1,pwd:1,online_discount_amount:"100.00"}),
  capture({capture_id:"CAP-4",reservation_id:4,amount:"750.00",booking_source:"manual",online_payment_type:"downpayment",senior:0,online_discount_amount:0}),
 ]);
 assert.equal(a.amount,2250);assert.equal(a.demo_amount,1);assert.equal(a.captures,3);assert.equal(a.demo_captures,1);
 assert.equal(a.full,1);assert.equal(a.downpayment,1);assert.equal(a.manual,1);
 assert.equal(a.senior,1);assert.equal(a.pwd,0);assert.equal(a.discount_amount,50);
 assert.equal(a.demo_full,1);assert.equal(a.demo_senior,1);assert.equal(a.demo_pwd,1);assert.equal(a.demo_discount_amount,100);
});
test("REV04 exact repeated capture rows count once; one reservation's claims are not duplicated",()=>{
 const r=capture(), data=summarizeCaptures([r,{...r},capture({capture_id:"CAP-2"})]);
 assert.equal(data.captures,2);assert.equal(data.amount,2000);assert.equal(data.senior,1);assert.equal(data.discount_amount,50);
});
test("REV04 conflicting captures and invalid monetary values fail closed rather than invent totals",()=>{
 assert.throws(()=>summarizeCaptures([capture(),capture({amount:"2000"})]),/Conflicting/);
 assert.throws(()=>summarizeCaptures([capture({amount:"bad"})]),/Invalid/);
 assert.throws(()=>summarizeCaptures([capture({capture_id:""})]),/Incomplete/);
});
test("REV04 empty verified records produce real zeros, not fabricated records",()=>{
 const a=summarizeCaptures([]);
 for(const value of Object.values(a))assert.equal(value,0);
});
function fakeDB(fail=""){
 const calls=[];
 return {calls,async query(sql,params){
  calls.push({sql,params});assert.match(sql,/^SELECT /);
  if(fail&&sql.includes(fail))throw Object.assign(Error("missing schema"),{code:"ER_NO_SUCH_TABLE"});
  if(sql.includes("FROM housekeeping_tasks WHERE task_date")){
   assert.deepEqual(params,period.localDays);
   return [[{status:"needs_cleaning",priority:"urgent",total:"2"},{status:"in_progress",priority:"normal",total:1},{status:"cleaned",priority:"normal",total:3},{status:"verified_ready",priority:"urgent",total:1}]];
  }
  if(sql.includes("FROM users u")){
   assert.match(sql,/u.account_status='active'/);assert.match(sql,/u.is_verified=1/);assert.match(sql,/status IN \('needs_cleaning','in_progress'\)/);
   assert.doesNotMatch(sql,/task_date/);
   return [[{availability:"available",total:3},{availability:"assigned",total:2},{availability:"cleaning",total:1}]];
  }
  if(sql.includes("FROM ai_conversations")){assert.deepEqual(params,period.utc);return [[{mode:"ai",total:4},{mode:"waiting_staff",total:2},{mode:"closed",total:1}]];}
  if(sql.includes("FROM ai_conversation_messages")){assert.deepEqual(params,period.utc);return [[{sender_type:"ai",total:9},{sender_type:"staff",total:3}]];}
  if(sql.includes("FROM payment_transactions")){
   assert.deepEqual(params,period.utc);
   for(const f of ["pt.status='paid'","pt.currency='PHP'","UPPER(pt.paypal_capture_status)='COMPLETED'","pt.paid_at >=", "TIMESTAMPDIFF(SECOND,UTC_TIMESTAMP(),NOW())","reservation_online_discount_claims","GROUP BY reservation_id"])assert.ok(sql.includes(f),f);
   return [[capture(),capture({capture_id:"CAP-DEMO",reservation_id:2,amount:1,is_demo:1})]];
  }
  if(sql.includes("FROM reservations r LEFT JOIN")){
   assert.deepEqual(params,period.utc);assert.match(sql,/NOT \(COALESCE\(r.online_demo_capture,0\)=1/);
   assert.match(sql,/Mixed categories/);assert.match(sql,/r\.entrance_fee_collected/);assert.match(sql,/extra_bed_paid/);
   assert.doesNotMatch(sql,/reservation_status NOT IN/); // cancellation is not proof of refund
   return [[{category:"Rooms",amount:"1250.01"},{category:"Mixed categories",amount:"100.05"}]];
  }
  if(sql.includes("FROM booking_discounts")){
   assert.deepEqual(params,period.utc);assert.match(sql,/r.reservation_status NOT IN \('cancelled','rejected'\)/);
   return [[{discount_type:"senior",total:2,amount:"100"},{discount_type:"kid_free",total:1,amount:20}]];
  }
  throw Error("Unexpected query "+sql);
 }};
}
test("REV04 operational analytics return current workload separately, scheduled task counts and signed-in support counts",async()=>{
 const db=fakeDB(), o=await readOperations(db,period);
 assert.equal(o.housekeeping.total,7);assert.equal(o.housekeeping.priority.urgent,3);assert.equal(o.housekeeping.status.cleaned,3);
 assert.equal(o.housekeeping.staff_now.available,3);
 assert.equal(o.conversations.total,7);assert.equal(o.conversations.modes.waiting_staff,2);assert.equal(o.conversations.messages.staff,3);
 assert.ok(db.calls.every(c=>!/(payment_transactions|booking_discounts|person_hash|document_hash|sender_user_id|\.body)/.test(c.sql)));
});
test("REV04 finance uses provider capture, separate non-demo snapshot and current applied discounts without addition",async()=>{
 const f=await readFinance(fakeDB(),period);
 assert.equal(f.paypal.amount,1000);assert.equal(f.paypal.demo_amount,1);assert.equal(f.snapshot.amount,1350.06);
 assert.equal(f.snapshot.categories.length,2);assert.equal(f.discounts[0].guests,2);
 assert.notEqual(f.snapshot.amount,f.paypal.amount);
 assert.ok(!JSON.stringify(f).includes("CAP-"));
});
function controller(db){
 const file=path.join(root,"backend/controllers/admin/revisionAnalyticsController.js"), req=createRequire(file), mod={exports:{}};
 vm.runInNewContext(fs.readFileSync(file,"utf8"),{module:mod,exports:mod.exports,require:name=>name==="../../config/db"?{promise:()=>db}:req(name),console:{error(){}}},{filename:file});return mod.exports;
}
async function call(db,fn,query={from:period.from,to:period.to}){
 const r={statusCode:200,status(s){this.statusCode=s;return this;},json(body){this.body=body;return this;}};
 await controller(db)[fn]({query},r);return r;
}
test("REV04 Manager can read operations only; no payment data or query even if requested",async()=>{
 const db=fakeDB(), r=await call(db,"getManagerRevisionAnalytics",{from:period.from,to:period.to,role:"admin",finance:true});
 assert.equal(r.statusCode,200);assert.ok(r.body.operations);assert.equal(Object.hasOwn(r.body,"finance"),false);
 assert.equal(db.calls.length,4);
});
test("REV04 role endpoint data unavailable independently on missing schema; no false zero",async()=>{
 let r=await call(fakeDB("FROM ai_conversations"),"getAdminRevisionAnalytics");
 assert.equal(r.body.operations,null);assert.equal(r.body.finance.paypal.amount,1000);
 r=await call(fakeDB("FROM payment_transactions"),"getAdminRevisionAnalytics");
 assert.ok(r.body.operations);assert.equal(r.body.finance,null);
 const db=fakeDB();r=await call(db,"getAdminRevisionAnalytics",{from:"bad",to:"bad"});
 assert.equal(r.statusCode,400);assert.equal(db.calls.length,0);
});
test("REV04 signed role guards, no report write routes, all summary cards have existing target IDs",()=>{
 const booking=read("backend/routes/bookingRoutes.js"), manager=read("backend/routes/managerRoutes.js");
 assert.match(booking,/router\.get\("\/admin-report\/revision-analytics", requireAdminAuth, getAdminRevisionAnalytics\)/);
 assert.ok(manager.indexOf("router.use(requireManagerAuth)")<manager.indexOf('router.get("/reports/revision-analytics", getManagerRevisionAnalytics)'));
 for(const name of ["adminHTML/admin-reports.html","managerHTML/managerReports.html"]){
  const h=read("frontend/"+name), ids=[...h.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(new Set(ids).size,ids.length);
  const links=[...h.matchAll(/<a class="rev04-(?:kpi|card-link)" href="#([^"]+)"/g)];
  assert.ok(links.length>=10);
  for(const link of links)assert.ok(ids.includes(link[1]),link[1]);
  assert.match(h,/revision-report-analytics\.js\?v=20261222-rev04/);
 }
 assert.doesNotMatch(read("frontend/managerHTML/managerReports.html"),/rev04PayPalAmount|rev04OnlineDiscountAmount/);
});
test("REV04 original report date cohort, card click tab logic and print unavailable labels wired",()=>{
 const admin=read("frontend/adminJS/admin-reports.js"), final=read("frontend/adminJS/admin-reports-final.js");
 assert.match(admin,/\.filter\(booking => isDateWithinActiveRange\(booking.created_at\)\)/);
 assert.match(admin,/revisionAnalytics\?\.finance\?\.snapshot\?\.amount/);
 assert.match(admin,/new Date\(\+date\+8\*3600000\)/);
 assert.doesNotMatch(admin,/calculateCollectedRevenueForReport/);
 assert.match(final,/select\(link.dataset.reportJump\)/);
 assert.match(final,/metric.dispatchEvent\(new Event\("change"\)\)/);
 assert.match(read("frontend/adminJS/admin-reports-presentation.js"),/Data unavailable for this period/);
 assert.match(read("backend/controllers/admin/adminReportPaidChargesController.js"),/COALESCE\(r.online_demo_capture,0\)=0/);
});
test("REV04 browser aggregate renderer uses text nodes and separates missing data from genuine zero counts",()=>{
 const nodes = new Map();
 const make = tag=>({tag,children:[],style:{},append(...x){this.children.push(...x);},replaceChildren(){this.children=[];},setAttribute(){},textContent:""});
 const document={getElementById(id){if(!nodes.has(id))nodes.set(id,make("div"));return nodes.get(id);},createElement:make};
 const window={};
 vm.runInNewContext(read("frontend/sharedJS/revision-report-analytics.js"),{window,document});
 window.ArvicRevisionReports.render(null);
 assert.equal(nodes.get("rev04PayPalAmount").textContent,"Unavailable");
 assert.equal(nodes.get("rev04CleaningChart").children[0].textContent,"Unavailable for this period.");
 window.ArvicRevisionReports.draw("safe", [["<img onerror=alert(1)>",5],["zero",0]]);
 assert.equal(nodes.get("safe").children[0].children[0].textContent,"<img onerror=alert(1)>");
 assert.equal(nodes.get("safe").children[0].children[1].children[0].style.width,"100%");
 assert.equal(nodes.get("safe").children[1].children[1].children[0].style.width,"0%");
});
test("REV04 actual Admin report chart functions use creation dates, item counts, mixed guests and server snapshot",()=>{
 const charts=new Map();
 const document={addEventListener(){},getElementById(id){return {id,textContent:"",style:{}};}};
 function Chart(canvas,config){this.data=config.data;charts.set(canvas.id,config);}
 Chart.defaults={font:{},plugins:{tooltip:{}}};
 Chart.prototype.destroy=function(){};
 const context={Chart,document,window:{matchMedia:()=>({matches:false})},console,Date,Intl};
 vm.createContext(context);vm.runInContext(read("frontend/adminJS/admin-reports.js"),context);
 const source=[
   {id:1,status:"approved",booking_source:"online",booked_guests:4,guest_count:4,guests:6,created_at:"2026-12-21 16:05:00",check_in:"2026-12-25",items:[{accommodation_name:"Room A",slot_label:"Day Tour"},{accommodation_name:"Cottage B",slot_label:"Night"}]},
   {id:2,status:"cancelled",booking_source:"manual",booked_guests:2,created_at:"2026-12-22 03:00:00",items:[{accommodation_name:"Room A",slot_label:"Day Tour"}]},
   {id:3,status:"pending",booking_source:"manual",booked_guests:3,created_at:"2026-12-22 06:00:00",items:[{accommodation_name:"Room A",slot_label:"Day Tour"}]},
   {id:4,status:"rejected",booking_source:"other",booked_guests:1,created_at:"2026-12-22 10:00:00",items:[]},
 ];
 context.source=source;
 vm.runInContext(`activeStartDate="2026-12-22";activeEndDate="2026-12-22";revisionAnalytics={finance:{snapshot:{categories:[{label:"Rooms",amount:1250},{label:"Mixed categories",amount:100}]}}};renderBookingStatusChart(source);renderBookingSourceChart(source);renderPopularRoomsChart(source);renderGuestsPerRoomChart(source);renderSlotUsageChart(source);renderSalesByCategoryChart(source);renderGuestVolumeTrendChart(source);`,context);
 const values=id=>Array.from(charts.get(id).data.datasets[0].data), labels=id=>Array.from(charts.get(id).data.labels);
 assert.equal(values("bookingStatusChart").reduce((a,b)=>a+b),4);
 assert.deepEqual(values("bookingSourceChart"),[1,2,1]);
 assert.deepEqual(labels("popularRoomsChart"),["Room A","Cottage B"]);assert.deepEqual(values("popularRoomsChart"),[2,1]);
 assert.deepEqual(values("guestsPerRoomChart"),[4,3]);
 assert.deepEqual(values("slotUsageChart"),[2,1]);
 assert.deepEqual(values("salesByCategoryChart"),[1250,100]);
 assert.deepEqual(labels("guestVolumeTrendChart"),["2026-12-22"]);assert.deepEqual(values("guestVolumeTrendChart"),[10]);
 assert.equal(vm.runInContext('isDateWithinActiveRange("2026-12-22 16:00:00")',context),false);
 assert.equal(vm.runInContext('isDateWithinActiveRange("2026-12-21 16:00:00")',context),true);
});
test("REV04 admin dashboard never credits unpaid obligations, demo nominal credits, or old booking cohort to today's estimate",()=>{
 const js=read("frontend/adminJS/admin.js");
 const start=js.indexOf("function calculateTodayCollectedRevenue("),end=js.indexOf("// ============================================================\n// SECTION 6: FILTERS",start);
 const ctx={isDateToday:(d,t)=>String(d).slice(0,10)===t,isExtraBedPaid:b=>Number(b.extra_bed_paid)===1};
 vm.createContext(ctx);vm.runInContext(js.slice(start,end),ctx);
 const d="2026-12-22";
 assert.equal(ctx.calculateTodayCollectedRevenue({created_at:d,paid_amount:0,required_downpayment:500,accommodation_total:1000,checked_in_at:d},d),0);
 assert.equal(ctx.calculateTodayCollectedRevenue({created_at:d,paid_amount:1000,entrance_fee_collected:500,note:"[PAYPAL DEMO] audit"},d),0);
 assert.equal(ctx.calculateTodayCollectedRevenue({created_at:"2026-12-21",checked_in_at:d,paid_amount:1000},d),0);
 assert.equal(ctx.calculateTodayCollectedRevenue({created_at:d,paid_amount:1000,entrance_fee_collected:500,extra_bed_paid:1,extra_bed_fee:300},d),1800);
});
