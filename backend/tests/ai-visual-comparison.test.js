"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const {comparisonVisualCards}=require("../controllers/ai/aiAccommodationComparison");
const {verifiedAccommodationCards}=require("../controllers/ai/aiConversationStyle");
const rows=[
 {id:9,room_name:"Family Room A",status:"available",capacity:7,day_price:3500,overnight_price:3500,extended_price:null,free_entrance_pax:0,amenities:"Private CR, <script>alert(1)</script>Aircon",description:"<b>Room A</b>"},
 {id:12,room_name:"Family Room B",status:"available",capacity:20,day_price:8000,overnight_price:8000,extended_price:12000,free_entrance_pax:10,amenities:"Kitchen",description:"Room B"}
];
test("Visual comparison retains exact IDs and facts for both records",()=>{
 const cards=comparisonVisualCards(verifiedAccommodationCards(rows,false),rows);
 assert.deepEqual(cards.map(c=>c.id),[9,12]);
 assert.equal(cards[0].extended_price,null);assert.equal(cards[0].comparison_details.free_entrance_pax,0);
 assert.deepEqual(cards[0].comparison_details.amenities,["Private CR","Aircon"]);
 assert.equal(cards[0].comparison_details.description,"Room A");
 assert.deepEqual(cards[1].comparison_details.amenities,["Kitchen"]);
 assert.ok(cards.every(c=>!c.availability_verified));
});
test("Incomplete or inactive comparisons do not create misleading visual pair",()=>{
 assert.deepEqual(comparisonVisualCards(verifiedAccommodationCards(rows.slice(0,1),false),rows),[]);
 assert.deepEqual(comparisonVisualCards(verifiedAccommodationCards(rows,false),[rows[0],{...rows[1],status:"maintenance"}]),[]);
});
test("Visual facts and links use each card independently, preserving exact Book This route",()=>{
 const source=fs.readFileSync(path.join(__dirname,"../../frontend/js/ai-chat.js"),"utf8");
 const slice=(a,b)=>source.slice(source.indexOf(a),source.indexOf(b,source.indexOf(a)+a.length));
 const element=tag=>({tag,children:[],textContent:"",append(...x){this.children.push(...x)},appendChild(x){this.children.push(x)}});
 const sandbox={document:{createElement:element},AI_IS_PUBLIC_LANDING:false,URLSearchParams,formatMoney:n=>String(n)};
 vm.createContext(sandbox);vm.runInContext(slice("function aiRoomMoney(","function getAiCustomerPageUrl(")+slice("function aiBookingUrl(","function setAiFocusedAccommodation(")+slice("function aiComparisonFacts(","function appendAiRecommendationCards("),sandbox);
 const cards=comparisonVisualCards(verifiedAccommodationCards(rows,false),rows);
 const first=sandbox.aiComparisonFacts(cards[0]);const second=sandbox.aiComparisonFacts(cards[1]);
 assert.equal(first.children[1].children[1].textContent,"₱3500");assert.equal(second.children[1].children[1].textContent,"₱8000");
 assert.equal(first.children[3].children[1].textContent,"Rate not listed");
 assert.equal(sandbox.aiComparisonDetails(cards[0]).hidden,true);
 assert.equal(sandbox.aiBookingUrl(cards[0].id),"booking.html?room_id=9");assert.equal(sandbox.aiBookingUrl(cards[1].id),"booking.html?room_id=12");
 sandbox.AI_IS_PUBLIC_LANDING=true;assert.equal(sandbox.aiBookingUrl(cards[1].id),"../authHTML/login.html?room_id=12");
 assert.match(source,/book\.href = aiBookingUrl\(room\.id,room\.booking_selection\)/);
});
