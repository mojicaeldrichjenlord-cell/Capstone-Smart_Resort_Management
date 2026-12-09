"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const {budgetIntent,budgetRows,budgetReply}=require("../controllers/ai/aiBudgetRecommendations");
const {shortlistRoomFollowup}=require("../controllers/ai/aiRoomPriceFollowup");
const rows=[
 {id:1,room_name:"Family Room A",category_name:"Rooms",capacity:10,overnight_price:6000,status:"available"},
 {id:2,room_name:"Big Nipa Hut A",category_name:"Cottages",capacity:12,overnight_price:4000,status:"available"},
 {id:3,room_name:"Big Nipa Hut B",category_name:"Cottages",capacity:12,overnight_price:5500,status:"available"},
 {id:4,room_name:"Small Nipa Hut",category_name:"Cottages",capacity:4,overnight_price:1000,status:"available"}];
const ctx={intent:"ask_recommendation",max_price:5000,guests:10,slot_preference:"night",recommendation_category:"room"};
test("Accepted budget alternative retains group, stay and ceiling",()=>{
 const no=budgetReply(budgetIntent("10 pax overnight room budget 5k"),rows,{},"taglish");
 const alt=budgetIntent("sige",no.extracted_context,[{role:"assistant",text:no.reply}]);
 assert.equal(alt.amount,5000);assert.equal(alt.guests,10);assert.equal(alt.slot,"night");
 assert.deepEqual(budgetRows(rows,alt).map(r=>r.id),[2]);
 assert.equal(budgetIntent("sige",ctx,[]),null);
});
test("Named alternative selection retains budget",()=>{
 const alt=budgetIntent("cottage na lang",ctx,[{role:"assistant",text:"Okay po ba ang ibang accommodation type?"}]);
 assert.equal(alt.category,"cottage");assert.deepEqual(budgetRows(rows,alt).map(r=>r.id),[2]);
 assert.deepEqual(budgetReply(alt,rows,ctx).extracted_context.last_verified_room_ids,[2]);
});
test("Cheaper followup uses lowest prior listed rate and respects the cap",()=>{
 const rooms=[4500,4000,3500,6000].map((p,i)=>({id:i+1,room_name:"Room "+(i+1),category_name:"Rooms",capacity:10,overnight_price:p,status:"available"}));
 const r=shortlistRoomFollowup(rooms,{kind:"cheaper",scope:"room",guests:10,stay:"night"},{...ctx,last_verified_room_ids:[1,2]});
 assert.equal(r.baseline.id,2);assert.deepEqual(r.rows.map(r=>r.id),[3]);
 const limited=shortlistRoomFollowup(rooms,{kind:"group",scope:"room",guests:10,stay:"night"},{...ctx,max_price:3000});
 assert.deepEqual(limited.rows,[]);
});
test("Explicit summary uses saved details without implying a confirmed booking",()=>{
 const src=fs.readFileSync(path.join(__dirname,"../controllers/ai/geminiChatController.js"),"utf8");
 const recall=new Function("validDate",src.slice(src.indexOf("function reservationRecallReply("),src.indexOf("// Handle a guest's AI conversation"))+";return reservationRecallReply;")(v=>typeof v==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(v));
 const r=recall("Show my booking summary",{...ctx,room_name:"Family Room A",check_in:"2026-12-20",check_out:"2026-12-21",check_in_time:"19:00:00",check_out_time:"05:00:00",stay_duration:1},"english");
 assert.match(r,/Check-out: 2026-12-21/);assert.match(r,/Check-in time: 19:00/);assert.match(r,/Budget: ₱5,000/);assert.match(r,/not a confirmed reservation/);
 assert.equal(recall("Book now",ctx,"english"),null);
});
test("Frontend retains or explicitly clears grounded recommendation IDs",()=>{
 const src=fs.readFileSync(path.join(__dirname,"../../frontend/js/ai-chat.js"),"utf8");
 const merge=new Function(src.slice(src.indexOf("function mergeContext("),src.indexOf("function summarizeContext("))+";return mergeContext;")();
 assert.deepEqual(merge({last_verified_room_ids:[1,2]},{language_style:"english"}).last_verified_room_ids,[1,2]);
 assert.deepEqual(merge({last_verified_room_ids:[1,2]},{last_verified_room_ids:[]}).last_verified_room_ids,[]);
 assert.deepEqual(merge({},{last_verified_room_ids:[1,1,0,2,3,4]}).last_verified_room_ids,[1,2,3]);
});
