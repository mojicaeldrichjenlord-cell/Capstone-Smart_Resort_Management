"use strict";
const test=require("node:test"),assert=require("node:assert/strict");
const {explicitRateInquiry,explicitRateReply}=require("../controllers/ai/aiExplicitRateInquiry");
const {normalizeGuestInput}=require("../controllers/ai/aiGuestInputNormalization");
const rows=[{id:1,room_name:"Family Room A",status:"available",category_name:"Rooms",overnight_price:3500,day_price:3500},{id:2,room_name:"Double Room 1",status:"available",category_name:"Rooms",overnight_price:4000,day_price:3000},{id:3,room_name:"Double Room 2",status:"available",category_name:"Rooms",overnight_price:4000,day_price:3000},{id:4,room_name:"TEST ROOM",status:"available",category_name:"Rooms",overnight_price:1}];
test("Explicit latest double room query never quotes previous Family Room A",()=>{
 const q=explicitRateInquiry(normalizeGuestInput("hm overnight ng double room"));
 assert.equal(q.category,"double");
 const r=explicitRateReply(q,rows,"taglish");assert.deepEqual(r.rows.map(x=>x.id),[2,3]);assert.match(r.reply,/₱4,000.00/);assert.doesNotMatch(r.reply,/3,500/);
});
test("General overnight rate is a price question, not a payment inquiry",()=>{
 const q=explicitRateInquiry("Magkano po ang overnight accommodation?");
 const r=explicitRateReply(q,rows,"taglish");assert.match(r.reply,/₱3,500.00–₱4,000.00/);assert.doesNotMatch(r.reply,/PayPal/);
});
test("Exact room quote and unknown numbered room never use another unit",()=>{
 assert.deepEqual(explicitRateReply(explicitRateInquiry("How much overnight for Double Room 1?"),rows,"english").rows.map(x=>x.id),[2]);
 assert.deepEqual(explicitRateReply(explicitRateInquiry("How much overnight for Double Room 9?"),rows,"english").rows,[]);
});
test("Complex requests stay in existing routing",()=>{
 for(const q of ["How much is the downpayment for Double Room 1 overnight?","Magkano overnight room sa December 20?","Magkano overnight room for 7 guests?","Compare day tour and overnight room rates","Magkano overnight room with aircon?","Magkano overnight room at wifi?"])assert.equal(explicitRateInquiry(q),null,q);
});