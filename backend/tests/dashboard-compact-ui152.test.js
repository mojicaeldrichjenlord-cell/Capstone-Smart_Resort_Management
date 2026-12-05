const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const read=p=>fs.readFileSync(path.join(__dirname,"../../frontend",p),"utf8");
test("UI-152 manager tables stay focusable and dashboard has no redundant summary cards",()=>{
 for(const page of ["managerDashboard","managerReservations","managerAccommodations"]){
  const html=read("managerHTML/"+page+".html");
  assert.match(html,/dashboard-compact-ui152\.css/);
  assert.match(html,/ui152-manager-list/);
  assert.match(html,/class="activity-scroll" role="region" aria-label="[^"]+" tabindex="0"/);
 }
 const dashboard=read("managerHTML/managerDashboard.html");
 assert.doesNotMatch(dashboard,/id="managerSummary"|id="completedReservations"|id="accommodationCount"/);
 for(const id of ["pendingReservations","guestsInside","recentActivity","refreshBtn"])assert.match(dashboard,new RegExp('id="'+id+'"'));
 assert.doesNotMatch(read("managerJS/managerDashboard.js"),/availableListings/);
 const css=read("sharedCSS/dashboard-compact-ui152.css");
 assert.match(css,/\.ui152-manager-list \.activity-scroll \{[\s\S]*?max-height:[\s\S]*?overflow:auto/);
 assert.match(css,/\.activity-scroll th \{position:sticky;top:0/);
 assert.match(css,/data-ops-theme="dark"/);
});
test("UI-152 removes duplicated shortcuts and active total while preserving unique metrics",()=>{
 const customer=read("customerHTML/index.html");
 assert.doesNotMatch(customer,/class="home-grid home-shortcuts-ui143e"/);
 for(const target of ["rooms","my-bookings","resort-map","profile"])assert.match(customer,new RegExp('href="'+target+'\\.html"'));
 const front=read("frontdeskHTML/frontdeskDashboard.html");
 assert.doesNotMatch(front,/id="fdActiveCount"/);
 for(const id of ["fdSourceTotal","fdArrivalsCount","fdInsideGuests","fdCheckoutCount"])assert.match(front,new RegExp('id="'+id+'"'));
 const admin=read("adminHTML/admin.html");
 assert.match(admin,/ui152-admin-metrics/);
 for(const id of ["totalBookings","approvedCount","guestsInside","todayRevenue","adminSourceDonut","adminPaymentDonut"])assert.equal((admin.match(new RegExp('id="'+id+'"','g'))||[]).length,1);
 const hk=read("housekeepingHTML/housekeepingDashboard.html");
 assert.match(hk,/ui152-hk-summary/);
 for(const id of ["hkScheduled","hkArrivals","hkDepartures","hkCheckedIn","hkCompleted"])assert.match(hk,new RegExp('id="'+id+'"'));
});
