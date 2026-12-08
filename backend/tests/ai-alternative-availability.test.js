"use strict";
const test=require("node:test"),assert=require("node:assert/strict");
const {liveAvailability}=require("../controllers/ai/aiLiveAvailability");
const rows=[
{id:1,room_name:"Family Room A",category_name:"Room",capacity:7,status:"available",day_price:3500,overnight_price:3500,extended_price:5000},
{id:2,room_name:"Family Room C",category_name:"Room",capacity:7,status:"available",day_price:4000,overnight_price:4000,extended_price:6000},
{id:3,room_name:"Family Room B",category_name:"Room",capacity:20,status:"available",day_price:8000,overnight_price:8000,extended_price:10000},
{id:4,room_name:"Single Room",category_name:"Room",capacity:4,status:"available",day_price:3000,overnight_price:3000,extended_price:4000},
{id:5,room_name:"Big Nipa Hut",category_name:"Cottage",capacity:20,status:"available",day_price:1000,overnight_price:1000,extended_price:2000},
{id:6,room_name:"TEST ROOM",category_name:"Room",capacity:99,status:"available",day_price:100,overnight_price:100,extended_price:100}];
const ctx={intent:"ask_availability",check_in:"2026-12-20",slot_preference:"night",stay_duration:1,guests:7,recommendation_category:"room",max_price:5000};
function fixture(isAvailable){
 const calls=[];
 const handler=async(req,res)=>{const q=req.body;calls.push(q);const state=isAvailable(q);if(state==="unknown")throw Error("DB");return res.json(state?{available:true,schedule:{check_out_date:q.check_in_date,check_in_time:"19:00"}}:{available:false});};
 const run=(message,context=ctx,extracted={})=>liveAvailability({message,context,extracted,catalog:rows,today:"2026-12-08",language:"english",handler});
 return {run,calls};
}
test("Named room alternatives respect budget, capacity, subtype and per-card dates",async()=>{
 const {run,calls}=fixture(q=>q.accommodation_id===2||q.accommodation_id===1&&q.check_in_date!=="2026-12-20");
 const result=await run("Is Family Room A available?");
 assert.deepEqual(result.recommendation_cards.map(c=>[c.id,c.availability_status,c.booking_selection.check_in]),[[1,"unavailable","2026-12-20"],[2,"available","2026-12-20"],[1,"available","2026-12-21"]]);
 assert.match(result.reply,/Same-date alternatives: Family Room C/);assert.match(result.reply,/Alternative dates: Family Room A/);
 assert.ok(calls.every(c=>[1,2].includes(c.accommodation_id)));
 assert.equal(result.recommendation_cards[2].booking_selection.guests,7);
 assert.equal(result.recommendation_cards[2].booking_selection.slot_type,"night");
 assert.equal(result.booking_preview,null);
});
test("Group and all-category availability enforce the budget",async()=>{
 const {run,calls}=fixture(()=>true);
 assert.deepEqual((await run("")).recommendation_cards.map(c=>c.id),[1,2]);
 const all=await run("",{...ctx,recommendation_category:"all"});
 assert.ok(all.recommendation_cards.some(c=>c.id===5));assert.ok(calls.every(c=>[1,2,5].includes(c.accommodation_id)));
});
test("Later dates preserve requested date context and exact per-card selection",async()=>{
 const {run,calls}=fixture(q=>q.check_in_date==="2026-12-21");
 const result=await run("");
 assert.deepEqual(result.recommendation_cards.map(c=>[c.id,c.booking_selection.check_in]),[[1,"2026-12-21"],[2,"2026-12-21"]]);
 assert.match(result.reply,/No same-date match/);assert.ok(calls.every(c=>c.slot_type==="night"&&c.stay_duration===1));
 assert.ok(result.recommendation_cards.every(c=>c.availability_verified));assert.equal(result.extracted_context.check_in,"2026-12-20");
});
test("Failed primary availability checks do not generate speculative alternatives",async()=>{
 const {run,calls}=fixture(()=>"unknown");const result=await run("");
 assert.equal(calls.length,2);assert.deepEqual(result.recommendation_cards,[]);assert.match(result.reply,/couldn't verify/);
});
test("Extended budget applies to full duration",async()=>{
 const {run,calls}=fixture(()=>true);
 const result=await run("",{...ctx,slot_preference:"day_extended",stay_duration:2,max_price:11000});
 assert.deepEqual(result.recommendation_cards.map(c=>c.id),[1]);assert.equal(calls[0].stay_duration,2);
});
test("Explicit over-budget room is checked but disclosed as over budget",async()=>{
 const {run}=fixture(()=>true);const result=await run("Is Family Room B available?");
 assert.match(result.reply,/exceeds your saved budget/);assert.equal(result.recommendation_cards[0].id,3);
});
