"use strict";
const test=require("node:test"),assert=require("node:assert/strict");
const {budgetIntent,budgetRows,budgetReply}=require("../controllers/ai/aiBudgetRecommendations");
const catalog=[
{id:1,room_name:"Family Room A",category_name:"Rooms",capacity:7,day_price:3500,overnight_price:4500,status:"available"},
{id:2,room_name:"Family Room B",category_name:"Rooms",capacity:20,day_price:4000,overnight_price:8000,status:"available"},
{id:3,room_name:"TEST ROOM",category_name:"Rooms",capacity:20,day_price:100,overnight_price:100,status:"available"},
{id:4,room_name:"Single Room Cottage",category_name:"Rooms",capacity:4,day_price:3000,overnight_price:3000,status:"available"},
{id:5,room_name:"Big Nipa Hut",category_name:"Cottages",capacity:20,day_price:1000,overnight_price:1200,status:"available"}];
test("Informal 5k and full numeric budget formats",()=>{
 for(const q of ["7 kami overnight room budget 5k","7 pax overnight room 5,000 budget","Room for 7 guests overnight budget ₱5000"]){
 const i=budgetIntent(q);assert.equal(i.amount,5000,q);assert.equal(i.guests,7);assert.equal(i.slot,"night");assert.equal(i.category,"room");
 }
});
test("Filter by correct slot price, capacity and category, exclude test rooms",()=>{
 const i=budgetIntent("7 kami overnight room budget 5k");assert.deepEqual(budgetRows(catalog,i).map(r=>r.id),[1]);
 const r=budgetReply(i,catalog,{},"taglish");assert.equal(r.recommendation_cards[0].id,1);
 assert.deepEqual(r.recommendation_cards[0].booking_selection,{slot_type:"night",stay_duration:1,guests:7});
 assert.equal(r.recommendation_cards[0].availability_verified,false);assert.equal(r.booking_preview,null);
 assert.match(r.reply,/Separate po ang entrance fees/);
});
test("Different slot uses correct rate, and cottages exclude room-category units",()=>{
 assert.deepEqual(budgetRows(catalog,budgetIntent("10 pax day tour room budget 5k")).map(r=>r.id),[2]);
 assert.deepEqual(budgetRows(catalog,budgetIntent("4 pax day tour cottage budget 5k")).map(r=>r.id),[5]);
});
test("No match must not silently exceed budget or capacity",()=>{
 const r=budgetReply(budgetIntent("10 pax overnight room budget 5k"),catalog,{},"english");assert.deepEqual(r.recommendation_cards,[]);assert.match(r.reply,/couldn't find/);
});
test("Missing slot asks once and next turn retains budget and group",()=>{
 const r=budgetReply(budgetIntent("7 pax room budget 5k"),catalog,{},"taglish");
 assert.match(r.reply,/Day Tour o Overnight/);
 const i=budgetIntent("overnight",r.extracted_context,[{role:"assistant",text:r.reply}]);
 assert.equal(i.amount,5000);assert.equal(i.guests,7);assert.equal(i.slot,"night");
});
test("All-in budget needs clarification and preserves the old context",()=>{
 const ctx={max_price:8000};const r=budgetReply(budgetIntent("7 pax room overnight total budget 5k",ctx),catalog,ctx,"english");
 assert.match(r.reply,/What portion/);assert.equal(r.extracted_context.max_price,8000);assert.deepEqual(r.recommendation_cards,[]);
});
test("Preserve existing specific, dated, policy and quota fallback routes",()=>{
 for(const q of ["Family Room A overnight budget 5k","room budget 5k tomorrow","room budget 5k with wifi","school budget 5k","Recommend a day tour cottage for 10 guests under ₱3,500."])assert.equal(budgetIntent(q),null,q);
});
