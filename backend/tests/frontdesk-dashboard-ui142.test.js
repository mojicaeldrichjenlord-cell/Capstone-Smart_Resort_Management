const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const root=path.join(__dirname,"../../frontend");
const source=fs.readFileSync(path.join(root,"frontdeskJS/frontdeskDashboard.js"),"utf8");
const html=fs.readFileSync(path.join(root,"frontdeskHTML/frontdeskDashboard.html"),"utf8");
const ctx=vm.createContext({document:{addEventListener(){}}});
vm.runInContext(source,ctx);
const build=(rows)=>ctx.fdBuildOverview(rows,new Date("2026-11-30T02:00:00Z"));
function booking(id,overrides={}){
 return {id,status:"approved",payment_status:"partially_paid",booking_source:"online",guest_count:3,
  items:[{check_in_date:"2026-11-30",check_in_time:"07:00:00",check_out_date:"2026-11-30",check_out_time:"17:00:00"}],...overrides};
}
test("UI-142 dashboard counts reservations once, excludes terminal states and distinguishes pax from reservations",()=>{
 const rows=[booking(1),booking(1),booking(2,{is_checked_in:1,actual_guest_count:5,booking_source:"manual"}),
 booking(3,{status:"cancelled"}),booking(4,{status:"no_show"}),booking(5,{status:"completed"}),
 booking(6,{status:"pending",payment_status:"pending",booking_source:"manual"})];
 const result=build(rows);
 assert.equal(result.active,3);assert.equal(result.expected,1);assert.equal(result.ready,1);
 assert.equal(result.insideGuests,5);assert.equal(result.insideReservations,1);assert.equal(result.checkout,1);
 assert.equal(result.pending,1);assert.equal(result.online,1);assert.equal(result.manual,2);
});
test("UI-142 future and expired arrivals, latest checkout across all items, Manila midnight",()=>{
 const later={check_in_date:"2026-11-30",check_in_time:"19:00:00",check_out_date:"2026-12-01",check_out_time:"05:00:00"};
 const expired={check_in_date:"2026-11-30",check_in_time:"06:00:00",check_out_date:"2026-11-30",check_out_time:"09:00:00"};
 const future={check_in_date:"2026-12-02",check_in_time:"07:00:00",check_out_date:"2026-12-02",check_out_time:"17:00:00"};
 const data=build([booking(1,{items:[later]}),booking(2,{items:[expired]}),
 booking(3,{items:[future],booking_source:"unknown"}),booking(4,{is_checked_in:1,items:[expired,later]})]);
 assert.equal(data.later,1);assert.equal(data.expired,1);assert.equal(data.checkout,0);
 assert.equal(data.other,1);assert.deepEqual(Array.from(data.upcoming,x=>x.code),["#1","#3"]);
 assert.equal(ctx.fdDateTimeKey(new Date("2026-11-30T16:00:00Z")).slice(0,10),"2026-12-01");
});
test("UI-142 uses the existing signed read-only booking API and no shortcut cards",()=>{
 assert.match(source,/bookings\?scope=all/);assert.match(source,/Authorization:"Bearer "\+token/);
 assert.match(source,/method:"GET"/);assert.doesNotMatch(source,/method:\s*["'](?:POST|PUT|DELETE|PATCH)["']/);
 assert.doesNotMatch(html,/frontdesk-card-ready|frontdesk-card-number/);
 for(const id of ["fdSourceTotal","fdArrivalsCount","fdInsideGuests","fdCheckoutCount","fdSourceDonut","fdUpcomingRows","fdDashboardRefresh"])assert.match(html,new RegExp('id="'+id+'"'));
 assert.match(html,/logout-confirm\.js/);
});

test("FINAL-05 dashboard hero retains live account, status and refresh controls exactly once",()=>{
 const hero=html.match(/<section class="fd-overview-header">[\s\S]*?<\/section>/)?.[0];
 assert.ok(hero);
 for(const id of ["fdDashboardDate","fdDashboardStatus","accountName","accountEmail","fdDashboardRefresh"]){
   assert.match(hero,new RegExp('id="'+id+'"'));
   assert.equal((html.match(new RegExp('id="'+id+'"',"g"))||[]).length,1);
 }
 assert.match(hero,/id="fdDashboardStatus" role="status" aria-live="polite"/);
 assert.match(hero,/id="fdDashboardRefresh" type="button"/);
 assert.match(html,/frontdesk-dashboard-ui142\.css\?v=20261207-hero/);
});
test("FINAL-05 dashboard hero matches reservation palette and supports dark and narrow layouts",()=>{
 const styles=fs.readFileSync(path.join(root,"frontdeskCSS/frontdesk-dashboard-ui142.css"),"utf8");
 assert.match(styles,/\.fd-overview-header\s*\{[^}]*linear-gradient\(135deg,#172554 0%,#0f766e 100%\)/);
 assert.match(styles,/html\[data-frontdesk-theme="dark"\] body\.frontdesk-dashboard-ui142 \.fd-overview-header\s*\{[^}]*linear-gradient\(120deg,#142b3e,#185e63\)/);
 assert.match(styles,/@media\(max-width:650px\)\s*\{\s*\.frontdesk-dashboard-ui142 \.fd-overview-header\s*\{grid-template-columns:minmax\(0,1fr\)/);
 assert.match(styles,/#fdDashboardRefresh\[aria-busy="true"\]::before/);
 assert.match(styles,/#fdDashboardRefresh:focus-visible/);
});
