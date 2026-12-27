"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const read=p=>fs.readFileSync(path.resolve(__dirname,"../..",p),"utf8");
const html=read("frontend/adminHTML/admin-reports.html"),css=read("frontend/adminCSS/admin-reports-final.css"),js=read("frontend/adminJS/admin-reports-final.js");
test("compact report keeps every existing metric, chart, filter and print ID unique",()=>{
  for(const id of ["totalBookingsCount","totalGuestsCount","totalRevenueAmount","onlineBookingsCount","manualBookingsCount","approvedBookingsCount","completedBookingsCount","paidBookingChargesAmount","paidBedOverlapAmount","reportStartDate","reportEndDate","applyReportFilterBtn","clearReportFilterBtn","printReportBtn","reportAccommodationMetric","reportActivityMetric","reportPrintDetails","bookingStatusChart","bookingSourceChart","popularRoomsChart","salesByCategoryChart","guestsPerRoomChart","slotUsageChart","peakReservationDaysChart","guestVolumeTrendChart","monthlyCancellationChart"])assert.equal(html.split('id="'+id+'"').length-1,1,id);
  assert.equal((html.match(/class="stat-card(?: |")/g)||[]).length,4);
  for(const group of ["overview","accommodation","activity","collections"])assert.ok(html.includes('data-report-section="'+group+'"'));
  assert.ok(html.indexOf("admin-reports-final.css")>html.indexOf("admin-dark-ui153.css"));
  assert.ok(html.indexOf("admin-reports-final.js")>html.indexOf("admin-reports-presentation.js"));
});
test("theme switching redraws existing charts and preserves actual data and callbacks",()=>{
  let dark=false,observer;
  const buttons=["overview","accommodation","activity","collections"].map(reportSection=>({dataset:{reportSection},setAttribute(){},addEventListener(){}}));
  const document={documentElement:{getAttribute:()=>dark?"dark":"light"},body:{classList:{contains:()=>true}},getElementById:()=>null,querySelectorAll:()=>buttons};
  const window={ArvicReportPresentation:{update(){}}};
  vm.runInNewContext(js,{document,window,location:{hash:""},requestAnimationFrame:f=>f(),MutationObserver:class{constructor(f){observer=f}observe(){}}});
  const callback=()=>1, data=[2,3], chart={config:{type:"line",options:{scales:{x:{grid:{display:false},ticks:{precision:0}}},plugins:{tooltip:{callbacks:{label:callback}}}}},data:{datasets:[{data}]},update(mode){assert.equal(mode,"none");this.calls=(this.calls||0)+1;}};
  window.ArvicReportPresentation.update([], {guestVolumeTrendChart:chart});
  assert.equal(chart.config.options.scales.x.ticks.color,"#52657b");
  dark=true;observer();
  assert.equal(chart.config.options.scales.x.ticks.color,"#c5d2df");
  assert.equal(chart.config.options.scales.x.grid.display,false);
  assert.equal(chart.config.options.plugins.tooltip.callbacks.label,callback);
  assert.equal(chart.data.datasets[0].data,data);
  assert.equal(chart.data.datasets[0].borderColor,"#5eead4");
  dark=false;observer();
  assert.equal(chart.data.datasets[0].borderColor,"#0f766e");
  assert.equal(chart.calls,3);
});
test("print is always light and includes financial notes and existing print tables",()=>{
  const print=css.slice(css.indexOf("@media print"));
  assert.match(print,/color-scheme:light!important/);
  assert.match(print,/background:#ffffff!important/);
  assert.match(print,/revenue-report-disclaimer\s*\{display:block!important/);
  assert.match(print,/report-print-details\s*\{display:block!important/);
  assert.match(print,/report-section-tabs/);
  assert.match(js,/attributeFilter:\["data-admin-theme"\]/);
  assert.doesNotMatch(js,/fetch\(|localStorage|setAttribute\("data-admin-theme"/);
  const theme=read("frontend/sharedJS/admin-theme-ui153.js");
  assert.match(theme,/adminThemeToggle/);assert.match(theme,/aria-pressed/);
});

test("report hero matches Admin accommodation gradient in both themes and leaves print light",()=>{
  const screen=css.slice(0,css.indexOf("@media print"));
  const print=css.slice(css.indexOf("@media print"));
  assert.match(screen,/\.reports-hero\s*\{\s*background:linear-gradient\(135deg,#172554 0%,#0f766e 100%\)!important/);
  assert.match(screen,/html\[data-admin-theme="dark"\] body\.reports-minimal-page\.admin-manager-tone \.reports-hero\s*\{\s*background:linear-gradient\(135deg,#142b3e,#20534f\)!important/);
  assert.match(screen,/\.reports-hero h1\s*\{\s*color:#ffffff!important/);
  assert.match(screen,/\.reports-hero > p\s*\{[^}]*color:#ffffff!important/);
  assert.match(print,/\.reports-hero[^}]*background:#ffffff!important/);
  assert.doesNotMatch(print,/linear-gradient/);
  assert.match(html,/admin-reports-final\.css\?v=20261207-reports-final-hero/);
});
