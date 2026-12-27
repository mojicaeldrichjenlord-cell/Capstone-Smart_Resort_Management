"use strict";
const test=require("node:test"), assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const root=path.join(__dirname,"../../frontend");
const read=p=>fs.readFileSync(path.join(root,p),"utf8");
const css=read("sharedCSS/operations-compact-ui143d.css"), js=read("sharedJS/operations-theme-ui143d.js");
// Approved Dec 15–27 UI, payment, report and housekeeping changes.
// Keep the complete exact ordered dependencies and all original + new IDs.
const baseline={
  "managerHTML/managerDashboard.html": {
    "role": "manager",
    "ids": [
      "accommodationCount",
      "accountEmail",
      "accountName",
      "approvedReservations",
      "availableListings",
      "completedReservations",
      "guestsInside",
      "logoutBtn",
      "mainContent",
      "managerStatus",
      "managerSummary",
      "pendingReservations",
      "recentActivity",
      "refreshBtn",
      "totalReservations"
    ],
    "scripts": [
      "../sharedJS/toast.js",
      "../sharedJS/api-config.js?v=20261126-auth101",
      "../sharedJS/manager-loading-ui134g.js?v=20261130-ui134g",
      "../managerJS/managerDashboard.js?v=20261205-ui152a",
      "../sharedJS/logout-confirm.js?v=20261126-auth98"
    ],
    "links": [
      "../sharedCSS/global.css",
      "../managerCSS/managerDashboard.css?v=20261121-mgr47",
      "../sharedCSS/logout-confirm.css",
      "../sharedCSS/action-loading.css?v=20261130-ui134c",
      "../sharedCSS/dashboard-compact-ui152.css?v=20261205-ui152a"
    ]
  },
  "managerHTML/managerReservations.html": {
    "role": "manager",
    "ids": [
      "logoutBtn",
      "mainContent",
      "managerReservationStatus",
      "managerReservationsBody",
      "managerSearch",
      "managerStatusFilter",
      "reservationFilters"
    ],
    "scripts": [
      "../sharedJS/api-config.js?v=20261126-auth101",
      "../sharedJS/customer-booking-note-ui90.js?v=20261125-ui90",
      "../sharedJS/frontdesk-cancellation-rev01.js?v=20261210-rev01",
      "../sharedJS/action-confirm.js?v=20261130-ui140b3",
      "../sharedJS/manager-loading-ui134g.js?v=20261130-ui134g",
      "../managerJS/managerReservations.js?v=20261219-payment-review",
      "../sharedJS/logout-confirm.js?v=20261126-auth98"
    ],
    "links": [
      "../sharedCSS/global.css",
      "../managerCSS/managerDashboard.css?v=20261121-mgr47",
      "../sharedCSS/logout-confirm.css",
      "../sharedCSS/action-confirm.css?v=20261130-ui140b3",
      "../sharedCSS/customer-booking-note-ui90.css?v=20261125-ui90",
      "../sharedCSS/action-loading.css?v=20261130-ui134c",
      "../sharedCSS/frontdesk-cancellation-rev01.css?v=20261210-rev01",
      "../sharedCSS/dashboard-compact-ui152.css?v=20261205-ui152"
    ]
  },
  "managerHTML/managerAccommodations.html": {
    "role": "manager",
    "ids": [
      "cancelInventoryEdit",
      "editDayPrice",
      "editExtendedPrice",
      "editInventoryStatus",
      "editOvernightPrice",
      "inventoryBody",
      "inventoryCategory",
      "inventoryDialog",
      "inventoryDialogHeading",
      "inventoryDialogName",
      "inventoryEditForm",
      "inventoryFilters",
      "inventoryMessage",
      "inventorySearch",
      "inventoryStatusFilter",
      "logoutBtn",
      "mainContent",
      "saveInventoryEdit"
    ],
    "scripts": [
      "../sharedJS/api-config.js?v=20261126-auth101",
      "../sharedJS/action-confirm.js?v=20261130-ui140b3",
      "../sharedJS/manager-loading-ui134g.js?v=20261130-ui134g",
      "../managerJS/managerAccommodations.js?v=20261130-ui134g",
      "../sharedJS/logout-confirm.js?v=20261126-auth98"
    ],
    "links": [
      "../sharedCSS/global.css",
      "../managerCSS/managerDashboard.css?v=20261121-mgr47",
      "../sharedCSS/logout-confirm.css",
      "../sharedCSS/action-confirm.css?v=20261130-ui140b3",
      "../sharedCSS/action-loading.css?v=20261130-ui134c",
      "../sharedCSS/dashboard-compact-ui152.css?v=20261205-ui152"
    ]
  },
  "managerHTML/managerReports.html": {
    "role": "manager",
    "ids": [
      "logoutBtn",
      "mainContent",
      "managerAccommodationReport",
      "managerGuestChart",
      "managerGuestDetails",
      "managerPerformanceHeading",
      "managerReportFilters",
      "managerReportStatus",
      "managerSourceChart",
      "managerSourceDetails",
      "managerStatusChart",
      "managerStatusDetails",
      "managerSummaryHeading",
      "managerTrend",
      "managerTrendDetails",
      "managerTrendHeading",
      "reportClosed",
      "reportCompleted",
      "reportFrom",
      "reportGuests",
      "reportPendingApproved",
      "reportSources",
      "reportTo",
      "reportTotal",
      "rev04AvailableTotal",
      "rev04CleaningChart",
      "rev04CleaningDetails",
      "rev04CleaningTotal",
      "rev04ConversationChart",
      "rev04ConversationDetails",
      "rev04ConversationTotal",
      "rev04MessageChart",
      "rev04MessageDetails",
      "rev04Operations",
      "rev04OpsTitle",
      "rev04PriorityChart",
      "rev04PriorityDetails",
      "rev04StaffChart",
      "rev04StaffDetails",
      "rev04StaffReplies",
      "rev04UrgentTotal"
    ],
    "scripts": [
      "../sharedJS/api-config.js?v=20261126-auth101",
      "../sharedJS/manager-loading-ui134g.js?v=20261130-ui134g",
      "../sharedJS/revision-report-analytics.js?v=20261222-rev04",
      "../managerJS/managerReports.js?v=20261222-rev04",
      "../sharedJS/logout-confirm.js?v=20261126-auth98"
    ],
    "links": [
      "../sharedCSS/global.css",
      "../managerCSS/managerDashboard.css?v=20261121-mgr47",
      "../sharedCSS/logout-confirm.css",
      "../sharedCSS/action-loading.css?v=20261130-ui134c",
      "../sharedCSS/dashboard-compact-ui152.css?v=20261205-ui152b",
      "../sharedCSS/revision-report-analytics.css?v=20261222-rev04"
    ]
  },
  "managerHTML/managerHousekeeping.html": {
    "role": "manager",
    "ids": [
      "hkAccommodationCategory",
      "hkAssignSection",
      "hkAssignee",
      "hkAssignmentDateNote",
      "hkCheckoutList",
      "hkCountCheckout",
      "hkCountNeeds",
      "hkCountProgress",
      "hkCountReview",
      "hkCountVerified",
      "hkCreateForm",
      "hkDailyStats",
      "hkDateSection",
      "hkEligibleItem",
      "hkHistoryDateWrap",
      "hkHistoryTab",
      "hkManagerDate",
      "hkManagerFilter",
      "hkManagerMessage",
      "hkManagerProofDialog",
      "hkManagerRows",
      "hkManagerStatusFilter",
      "hkPriorityPanel",
      "hkProofCancelBtn",
      "hkProofClose",
      "hkProofDescription",
      "hkProofImage",
      "hkProofMessage",
      "hkProofTitle",
      "hkProofVerifyBtn",
      "hkStaffHeading",
      "hkStaffRoster",
      "hkStaffSection",
      "hkStaffSummary",
      "hkTaskPriority",
      "hkTasksSection",
      "hkTodayLabel",
      "hkTodayTab",
      "logoutBtn",
      "mainContent"
    ],
    "scripts": [
      "../sharedJS/api-config.js?v=20261126-auth101",
      "../sharedJS/action-confirm.js?v=20261130-ui140b3",
      "../sharedJS/manager-loading-ui134g.js?v=20261130-ui134g",
      "../managerJS/managerHousekeeping.js?v=20261222-rev05",
      "../sharedJS/logout-confirm.js?v=20261126-auth98"
    ],
    "links": [
      "../sharedCSS/global.css",
      "../managerCSS/managerDashboard.css?v=20261121-mgr47",
      "../managerCSS/managerHousekeeping-review.css?v=20261216-batch-c",
      "../sharedCSS/logout-confirm.css",
      "../sharedCSS/action-confirm.css?v=20261130-ui140b3",
      "../sharedCSS/action-loading.css?v=20261130-ui134c",
      "../sharedCSS/dashboard-compact-ui152.css?v=20261205-ui152",
      "../sharedCSS/housekeeping-priority-rev05.css?v=20261222-rev05"
    ]
  },
  "housekeepingHTML/housekeepingDashboard.html": {
    "role": "housekeeping",
    "ids": [
      "accountEmail",
      "accountName",
      "hkArrivals",
      "hkCheckedIn",
      "hkCompleted",
      "hkDate",
      "hkDepartures",
      "hkMyAvailability",
      "hkRefreshTasks",
      "hkScheduleBody",
      "hkScheduleFilters",
      "hkScheduled",
      "hkStaffProofClose",
      "hkStaffProofDialog",
      "hkStaffProofImage",
      "hkStaffProofStatus",
      "hkStaffProofTitle",
      "hkStatus",
      "hkTaskHeading",
      "hkTaskRows",
      "hkTaskStatus",
      "hkUploadProofBody",
      "hkUploadProofClose",
      "hkUploadProofDialog",
      "hkUploadProofRoom",
      "hkUploadProofTitle",
      "logoutBtn",
      "mainContent",
      "scheduleHeading"
    ],
    "scripts": [
      "../sharedJS/toast.js",
      "../sharedJS/api-config.js?v=20261126-auth101",
      "../sharedJS/housekeeping-loading-ui134h.js?v=20261130-ui134h",
      "../housekeepingJS/housekeepingDashboard.js?v=20261130-ui134h",
      "../sharedJS/action-confirm.js?v=20261130-ui140b3",
      "../housekeepingJS/housekeepingTasks.js?v=20261222-rev05",
      "../sharedJS/logout-confirm.js?v=20261126-auth98"
    ],
    "links": [
      "../sharedCSS/global.css",
      "../housekeepingCSS/housekeepingDashboard.css",
      "../housekeepingCSS/housekeepingProof.css?v=20261130-ui147-compact20261206",
      "../sharedCSS/logout-confirm.css",
      "../sharedCSS/action-confirm.css?v=20261130-ui140b3",
      "../sharedCSS/action-loading.css?v=20261130-ui134c",
      "../sharedCSS/dashboard-compact-ui152.css?v=20261205-ui152",
      "../sharedCSS/housekeeping-priority-rev05.css?v=20261222-rev05"
    ]
  }
};
test("UI-143D six role pages retain every original ID, script and stylesheet in order",()=>{
 for(const [page,b] of Object.entries(baseline)){
  const html=read(page);
  assert.deepEqual([...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]).sort(),b.ids,page);
  assert.deepEqual([...html.matchAll(/<script\b[^>]*src="([^"]+)"/g)].map(m=>m[1]).filter(x=>!x.includes("operations-theme-ui143d")),b.scripts,page);
  assert.deepEqual([...html.matchAll(/<link\b[^>]*href="([^"]+)"/g)].map(m=>m[1]).filter(x=>!x.includes("operations-compact-ui143d")),b.links,page);
  assert.match(html,new RegExp('data-ops-ui143d="'+b.role+'"'));
  assert.match(html,new RegExp('data-ops-role="'+b.role+'"'));
  assert.equal(html.match(/operations-theme-ui143d\.js\?v=20261205-ui153/g)?.length,1);
  assert.equal(html.match(/operations-compact-ui143d\.css\?v=20261205-ui153a?"/g)?.length,1);
  assert.ok(html.includes("operations-compact-ui143d.css?v=20261205-ui153"+(b.role==="housekeeping"?"a":"")+'"'));
  assert.ok(html.lastIndexOf("operations-compact-ui143d.css")<html.indexOf("</head>"));
  assert.ok(html.lastIndexOf("operations-compact-ui143d.css")<html.lastIndexOf("dashboard-compact-ui152.css"));
  const finalStyles=b.links.filter(x=>x.includes(".css"));
  const dashboardIndex=finalStyles.findIndex(x=>x.includes("dashboard-compact-ui152.css"));
  assert.ok(dashboardIndex>=0,page);
  const expectedTail=page.includes("managerReports")?["../sharedCSS/revision-report-analytics.css?v=20261222-rev04"]:
    /managerHousekeeping|housekeepingDashboard/.test(page)?["../sharedCSS/housekeeping-priority-rev05.css?v=20261222-rev05"]:[];
  assert.deepEqual(finalStyles.slice(dashboardIndex+1),expectedTail,page);
 }
 for(const page of ["adminHTML/admin.html","frontdeskHTML/frontdeskGuests.html","customerHTML/index.html"])
  assert.doesNotMatch(read(page),/operations-(?:theme|compact)-ui143d/);
});
test("UI-143D responsive screen-only layout preserves proof visibility, readable touch targets and separate role surfaces",()=>{
 assert.match(css,/@media screen/);
 assert.doesNotMatch(css,/@media print|display:\s*none|visibility:\s*hidden/);
 assert.match(css,/body\[data-ops-ui143d\]/);
 assert.match(css,/max-width:760px/);assert.match(css,/min-height:44px/);
 assert.match(css,/min-width:761px/);assert.match(css,/max-height:min\(62vh,560px\)/);
 assert.match(css,/\.hk-manager-proof-image[^}]+object-fit:contain/);
 assert.match(css,/\.hk-proof-upload[^}]+min-width:0/);
 assert.match(css,/html\[data-ops-theme="dark"\] body\[data-ops-ui143d\]/);
 assert.match(css,/\.action-confirm-dialog/);assert.match(css,/\.logout-confirm-dialog/);
 let count=0;
 for(const c of css.replace(/\/\*[\s\S]*?\*\//g,"")){if(c==="{")count++;if(c==="}")count--;assert.ok(count>=0);}
 assert.equal(count,0);
});
function boot(role,storage,blocked=false){
 let button,click,init;const attrs={}, listeners={};
 const nav={insertBefore(b,l){assert.equal(l,logout);button=b;}};
 const logout={parentNode:nav};
 const document={currentScript:{dataset:{opsRole:role}},documentElement:{setAttribute(k,v){attrs[k]=v;},getAttribute:k=>attrs[k]},body:{dataset:{opsUi143d:role}},readyState:"loading",getElementById:id=>id==="logoutBtn"?logout:button,querySelector:s=>{assert.equal(s,role==="manager"?".manager-nav":".hk-navbar");return nav;},createElement:t=>{assert.ok(["button","span"].includes(t));return {tagName:t,attrs:{},children:[],setAttribute(k,v){this.attrs[k]=v;},appendChild(n){this.children.push(n);},querySelector(selector){return this.children.find(n=>"."+n.className===selector);},addEventListener(e,f){assert.equal(t,"button");assert.equal(e,"click");click=f;}};},addEventListener(e,f){assert.equal(e,"DOMContentLoaded");init=f;}};
 const window={localStorage:{getItem(k){if(blocked)throw Error("blocked");return storage.get(k);},setItem(k,v){if(blocked)throw Error("blocked");storage.set(k,v);}},addEventListener(e,f){listeners[e]=f;}};
 vm.runInNewContext(js,{document,window});init?.();init?.();
 return {attrs,button,click,listeners};
}
test("UI-143D native theme button persists only its role preference, syncs storage and survives blocked storage",()=>{
 const storage=new Map([["user","unchanged"],["arvic_housekeeping_theme_v1","dark"]]);
 const mgr=boot("manager",storage);
 assert.equal(mgr.attrs["data-ops-theme"],"light");
 assert.equal(mgr.button.type,"button");assert.equal(mgr.button.children[0].textContent,"☀");assert.equal(mgr.button.attrs["aria-pressed"],"false");
 mgr.click();assert.equal(mgr.attrs["data-ops-theme"],"dark");assert.equal(mgr.button.children.length,1);assert.equal(mgr.button.children[0].tagName,"span");assert.equal(mgr.button.children[0].textContent,"☾");assert.equal(mgr.button.attrs["aria-label"],"Switch to light mode");
 assert.equal(storage.get("arvic_manager_theme_v1"),"dark");
 const hk=boot("housekeeping",storage);assert.equal(hk.attrs["data-ops-theme"],"dark");
 hk.click();assert.equal(storage.get("arvic_housekeeping_theme_v1"),"light");
 assert.equal(storage.get("arvic_manager_theme_v1"),"dark");assert.equal(storage.get("user"),"unchanged");
 mgr.listeners.storage({key:"arvic_housekeeping_theme_v1"});assert.equal(mgr.attrs["data-ops-theme"],"dark");
 storage.set("arvic_manager_theme_v1","light");mgr.listeners.storage({key:"arvic_manager_theme_v1"});assert.equal(mgr.attrs["data-ops-theme"],"light");
 const unavailable=boot("manager",new Map(),true);unavailable.click();assert.equal(unavailable.attrs["data-ops-theme"],"dark");
});
