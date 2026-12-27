"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const read=p=>fs.readFileSync(path.resolve(__dirname,"../../frontend",p),"utf8");
const js=read("adminJS/admin-reports.js"),html=read("adminHTML/admin-reports.html");
const ids=["bookingStatusChart","bookingSourceChart","salesByCategoryChart","slotUsageChart","monthlyCancellationChart"];
function extract(name){const i=js.indexOf("function "+name+"("),j=js.indexOf("// SECTION",i);assert.ok(i>=0&&j>i);return js.slice(i,j);}
test("UI-145 report categorical charts use real existing counts and collection estimates, trends stay bar/line",()=>{
 const ctx={document:{getElementById:()=>({})},Chart:class{constructor(c,config){ctx.last=config;}destroy(){}},getDoughnutChartOptions:kind=>({kind}),reportDonutCenter:{},REPORT_COLORS:{blue:"b",green:"g",gray:"s",purple:"p",tealSoft:"t"},STATUS_COLORS:{approved:"g",completed:"b",cancelled:"s",no_show:"p"},MINIMAL_PALETTE:["a","b","c","d"],revisionAnalytics:{finance:{snapshot:{categories:[{label:"Rooms",amount:1500},{label:"Cottages",amount:500}]}}}};
 for(const id of ids)ctx[id]=null;
 vm.createContext(ctx);
 vm.runInContext(js.slice(js.indexOf("function isDemandBooking("),js.indexOf("// SECTION 23:")),ctx);
 const cases=[
 ["renderBookingStatusChart",[{status:"approved"},{status:"completed"},{status:"cancelled"},{status:"no_show"},{status:"pending"},{status:"rejected"},{status:"unexpected"}],[1,1,1,1,1,1,1],"count"],
 ["renderBookingSourceChart",[{booking_source:"online"},{booking_source:"manual"},{booking_source:"manual"},{booking_source:"unknown"}],[1,2,1],"count"],
 ["renderSalesByCategoryChart",[{category:"Ignored client data",amount:9999}],[1500,500],"money"],
 ["renderSlotUsageChart",[{status:"approved",items:[{slot_type:"day"},{slot_type:"night"},{slot_type:"day_extended"},{slot_type:"night_extended"},{slot_label:"Day Tour (23 Hours)"},{slot_type:"other"}]},{status:"cancelled",items:[{slot_type:"day"}]},{status:"rejected",items:[{slot_type:"night"}]}],[1,1,3,1],"count"],
 ["renderMonthlyCancellationChart",[{status:"approved"},{status:"completed"},{status:"cancelled"},{status:"no_show"},{status:"pending"}],[2,1,1],"count"]
 ];
 for(const [name,input,values,kind] of cases){vm.runInContext(extract(name),ctx);ctx[name](input);assert.equal(ctx.last.type,"doughnut");assert.deepEqual(Array.from(ctx.last.data.datasets[0].data),values);assert.equal(ctx.last.options.kind,kind);assert.equal(ctx.last.plugins[0],ctx.reportDonutCenter);}
 for(const name of ["renderPopularRoomsChart","renderGuestsPerRoomChart","renderPeakReservationDaysChart"])assert.match(extract(name),/type: "bar"/);
 assert.match(extract("renderGuestVolumeTrendChart"),/type: "line"/);
});
test("UI-145 shared donut totals, percentages, exact peso values and reduced motion",()=>{
 const i=js.indexOf("function donutTotal("),j=js.indexOf("function getLegendStyle(",i);
 const ctx={window:{matchMedia:()=>({matches:true})}};vm.createContext(ctx);vm.runInContext(js.slice(i,j),ctx);
 assert.equal(ctx.donutTotal([2,3,0]),5);assert.equal(ctx.donutTotal([]),0);assert.equal(ctx.donutTotal([NaN,-2,1]),1);
 const count=ctx.getDoughnutChartOptions("count");assert.equal(count.plugins.legend.display,false);assert.equal(count.animation.duration,0);
 assert.equal(count.plugins.tooltip.callbacks.label({dataset:{data:[2,3]},raw:2,label:"Online"}),"Online: 2 (40.0%)");
 assert.equal(count.plugins.tooltip.callbacks.label({dataset:{data:[0,0]},raw:0,label:"Online"}),"Online: 0 (0.0%)");
 const money=ctx.getDoughnutChartOptions("money");assert.equal(money.plugins.tooltip.callbacks.label({dataset:{data:[1500,500]},raw:1500,label:"Rooms"}),"Rooms: ₱1,500.00 (75.0%)");
});
test("UI-145 accessible legends, retained print data, fixed chart scope and valid scripts",()=>{
 for(const id of ids){assert.match(html,new RegExp('id="'+id+'Legend"'));assert.match(html,new RegExp('id="'+id+'" role="img"'));}
 const p=read("adminJS/admin-reports-presentation.js"),css=read("adminCSS/admin-donuts-ui145.css");
 assert.match(p,/updateDonutLegend\(id,chart,rows,format\)/);assert.match(p,/row.value\/total\*100/);assert.match(p,/createPrintSection\(title, rows, format, chart\?\.rev04Unavailable\)/);
 assert.match(css,/@media print[\s\S]*report-donut-legend/);assert.match(css,/data-admin-theme="dark"/);
 assert.match(html,/Counts reservation items by slot type, not occupancy\. Cancelled and rejected bookings are excluded\./);assert.match(read("adminHTML/admin.html"),/unpaid records excluded/);
 for(const s of [js,p,read("adminJS/admin.js")])assert.doesNotThrow(()=>new vm.Script(s));
});
