const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const read=p=>fs.readFileSync(path.join(__dirname,"../../frontend",p),"utf8");
test("UI-152 manager tables stay focusable and dashboard restores compact operational summary cards",()=>{
 for(const page of ["managerDashboard","managerReservations","managerAccommodations"]){
  const html=read("managerHTML/"+page+".html");
  assert.match(html,/dashboard-compact-ui152\.css/);
  assert.match(html,/ui152-manager-list/);
  assert.match(html,/class="activity-scroll" role="region" aria-label="[^"]+" tabindex="0"/);
 }
 const dashboard=read("managerHTML/managerDashboard.html");
 assert.match(dashboard,/id="managerSummary"/);
 assert.equal((dashboard.match(/<article><h2>/g)||[]).length,6);
 for(const id of ["totalReservations","pendingReservations","approvedReservations","guestsInside","completedReservations","accommodationCount","availableListings","recentActivity","refreshBtn"])assert.equal((dashboard.match(new RegExp('id="'+id+'"','g'))||[]).length,1);
 assert.doesNotMatch(dashboard,/class="ui152-inline-stats"/);
 const js=read("managerJS/managerDashboard.js");
 for(const key of ["total_reservations","pending_reservations","approved_reservations","guests_inside","completed_reservations","total_accommodations","listed_available"])assert.ok(js.includes(key));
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

test("UI-152B bounds Top Accommodations inside its own keyboard-scrollable report region",()=>{
 const html=read("managerHTML/managerReports.html");
 assert.match(html,/class="activity-scroll ui152-top-accommodations" role="region" aria-label="Scrollable Top Accommodations table" tabindex="0"/);
 assert.match(html,/id="managerAccommodationReport"/);
 const css=read("sharedCSS/dashboard-compact-ui152.css");
 assert.match(css,/\.ui152-top-accommodations \{\s*max-height:[^;]+;overflow:auto/);
 assert.match(css,/\.ui152-top-accommodations th \{\s*position:sticky;top:0/);
});
