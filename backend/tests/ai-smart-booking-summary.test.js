"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const source=fs.readFileSync(path.join(__dirname,"../../frontend/js/ai-chat.js"),"utf8");
const slice=(a,b)=>source.slice(source.indexOf(a),source.indexOf(b,source.indexOf(a)+a.length));
const element=tag=>({tag,children:[],textContent:"",append(...x){this.children.push(...x)},appendChild(x){this.children.push(x)}});
const sandbox={document:{createElement:element},AI_IS_PUBLIC_LANDING:false,URLSearchParams,formatMoney:n=>Number(n).toFixed(2),formatTime:t=>t};
vm.createContext(sandbox);
vm.runInContext(slice("function aiBookingUrl(","function setAiFocusedAccommodation(")+slice("function aiBookingSummaryData(","function appendAiRecommendationCards("),sandbox);
const room={id:9,name:"Family Room A",capacity:7,day_price:3500,overnight_price:4500,extended_price:6000,selected_rate:4500,availability_status:"available",availability_verified:true,booking_selection:{check_in:"2026-12-20",check_out:"2026-12-21",check_in_time:"19:00",check_out_time:"05:00",slot_type:"night",stay_duration:1,guests:7}};
const data=r=>sandbox.aiBookingSummaryData(r);
test("Summary matches actual slot, 50% deposit and cash balance",()=>{
 const s=data(room);assert.equal(s.total,4500);assert.equal(s.deposit,2250);assert.equal(s.balance,2250);assert.equal(s.date,"2026-12-20");assert.equal(s.guests,7);assert.equal(s.checked,true);
});
test("Extended rate uses entire duration and budget cards disclose unchecked date",()=>{
 const s=data({...room,selected_rate:6000,booking_selection:{...room.booking_selection,slot_type:"night_extended",stay_duration:3}});
 assert.equal(s.total,18000);assert.equal(s.deposit,9000);
 const b=data({...room,selected_rate:undefined,availability_verified:false,availability_status:undefined,booking_selection:{slot_type:"day_tour",stay_duration:1,guests:7}});
 assert.equal(b.date,null);assert.equal(b.checked,false);assert.equal(b.total,3500);
});
test("Do not display a quote when rate or selection is missing, inconsistent, unavailable or invalid",()=>{
 for(const r of [{...room,availability_status:"unavailable"},{...room,availability_status:"unknown"},{...room,booking_selection:null},{...room,selected_rate:3500},{...room,overnight_price:null},{...room,booking_selection:{...room.booking_selection,stay_duration:2}}])assert.equal(data(r),null);
});
test("Alternative dates are card-specific and Book This uses same selection",()=>{
 const alt={...room,id:12,name:"Family Room B",booking_selection:{...room.booking_selection,check_in:"2026-12-22",check_out:"2026-12-23"}};
 assert.equal(data(alt).date,"2026-12-22");assert.equal(data(room).date,"2026-12-20");
 const url=sandbox.aiBookingUrl(alt.id,alt.booking_selection);
 assert.match(url,/room_id=12&check_in=2026-12-22&slot_type=night&stay_duration=1&guests=7/);
 assert.match(source,/book\.href = aiBookingUrl\(room\.id,room\.booking_selection\)/);
 assert.match(source,/const summary=aiBookingSummaryCard\(room\)/);
});
test("Summary displays explicit estimate and entrance exclusion without requiring another confirmation",()=>{
 const node=sandbox.aiBookingSummaryCard(room);
 assert.equal(node.tag,"details");assert.equal(node.children[0].textContent,"Booking summary");
 const contents=node.children[1].children;
 assert.ok(contents.some(x=>x.children[0]?.textContent==="Estimated PayPal downpayment (50%)"&&x.children[1].textContent==="₱2250.00"));
 assert.match(contents.at(-1).textContent,/Entrance fees and other charges are separate\. Not reserved yet/);
 assert.equal(sandbox.aiBookingSummaryCard({...room,availability_status:"unavailable"}),null);
});
