"use strict";
const test=require("node:test"),assert=require("node:assert/strict");
const {parsePreferenceCorrection,correctionContext,correctionCandidates,correctionReply}=require("../controllers/ai/aiPreferenceCorrection");
const ctx={intent:"ask_recommendation",recommendation_category:"room",room_id:2,room_name:"Family Room B",guests:7,max_price:9000,slot_preference:"night",check_out:"2026-12-20",check_in_time:"19:00",last_verified_room_ids:[2]};
const turns=[{role:"user",text:"Recommend a room for 7 guests overnight"},{role:"assistant",text:"Here are the options."}];
const catalog=[{id:1,room_name:"Family Room A",category_name:"Rooms",capacity:7,day_price:3500,overnight_price:3500,status:"available"},{id:2,room_name:"Family Room B",category_name:"Rooms",capacity:20,day_price:8000,overnight_price:8000,status:"available"},{id:3,room_name:"Big Nipa Hut",category_name:"Cottages",capacity:20,day_price:1000,overnight_price:1000,status:"available"}];
test("Explicit corrections recognize guests, budget, category, slot and ISO date",()=>{
 for(const [q,kind] of [["Ay, 10 pala kami","guests"],["budget 5k na lang","budget"],["cottage na lang","category"],["day tour pala","slot"],["2026-12-21 instead","date"]])assert.equal(parsePreferenceCorrection(q,turns,ctx)?.kind,kind,q);
});
test("Correcting count clears stale focus and availability schedule",()=>{
 const change=parsePreferenceCorrection("Ay, 10 pala kami",turns,ctx),next=correctionContext(ctx,change);
 assert.equal(next.guests,10);assert.equal(next.room_id,null);assert.equal(next.check_out,null);assert.equal(next.check_in_time,null);assert.deepEqual(next.last_verified_room_ids,[]);assert.equal(next.max_price,9000);
 assert.deepEqual(correctionCandidates(catalog,next,change).rows.map(r=>r.id),[2]);
});
test("Budget change filters current rates without changing guests or slot",()=>{
 const change=parsePreferenceCorrection("budget 5k na lang",turns,ctx),next=correctionContext(ctx,change);
 assert.equal(next.max_price,5000);assert.equal(next.guests,7);assert.equal(next.slot_preference,"night");assert.deepEqual(correctionCandidates(catalog,next,change).rows.map(r=>r.id),[1]);
});
test("Category correction clears prior room and checks new category",()=>{
 const change=parsePreferenceCorrection("cottage na lang",turns,ctx),next=correctionContext(ctx,change);
 assert.equal(next.room_id,null);assert.deepEqual(correctionCandidates(catalog,next,change).rows.map(r=>r.id),[3]);
});
test("Do not infer correction without active context or alter confirmed bookings",()=>{
 for(const q of ["10 pala","budget 5k na lang"])assert.equal(parsePreferenceCorrection(q,[],ctx),null);
 for(const q of ["Reschedule my booking instead","7pm pala","school budget 5k na lang","budget 0 pala","Family Room A"])assert.equal(parsePreferenceCorrection(q,turns,ctx),null,q);
});
test("Clarify budget scope when not previously established",()=>{
 const noBudget={...ctx,max_price:null},change=parsePreferenceCorrection("budget 5k na lang",turns,noBudget);
 assert.equal(change.needsBudgetScope,true);
 const r=correctionReply({context:noBudget,change,catalog,language:"taglish"});
 assert.match(r.reply,/kasama na ang entrance fees/);assert.equal(r.extracted_context.max_price,null);
});
test("Dated correction returns fresh availability handoff, not confirmation",()=>{
 const context={...ctx,check_in:"2026-12-20"},change=parsePreferenceCorrection("2026-12-21 instead",turns,context);
 const r=correctionReply({context,change,catalog,language:"english"});
 assert.equal(r.live,true);assert.equal(r.next.check_in,"2026-12-21");assert.equal(r.next.check_out,null);
});
