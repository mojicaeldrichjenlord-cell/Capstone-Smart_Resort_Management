"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const src=fs.readFileSync(path.join(__dirname,"../controllers/ai/geminiChatController.js"),"utf8");
const {matchRoomPriceFollowup}=require("../controllers/ai/aiRoomPriceFollowup");
function extract(start,end){const a=src.indexOf(start),b=src.indexOf(end,a+start.length);assert.ok(a>=0&&b>a);return src.slice(a,b);}
const merge=new Function("normalizeSlotPreference","normalizeTimeValue","cleanContextValue","normalizeLanguageStyle","normalizePaymentMethod",extract("function mergeContext(","function getMissingCoreDetails(")+"\nreturn mergeContext;")(v=>v||null,v=>v||null,v=>v??null,v=>v||null,v=>v||null);
test("Neutral FAQ preserves selected category, budget, party and stay preference",()=>{
 const prior={recommendation_category:"family",guests:7,max_price:5000,slot_preference:"night",room_id:9,room_name:"Family Room A",intent:"ask_recommendation"};
 const next=merge(prior,{language_style:"taglish"});
 for(const key of Object.keys(prior))assert.equal(next[key],prior[key],key);
 assert.equal(merge(next,{recommendation_category:"cottage",guests:10}).recommendation_category,"cottage");
 assert.equal(merge(next,{guests:10}).guests,10);
});
test("Price follow-up preserves guest count and current stay preference across intervening FAQs",()=>{
 const prior={recommendation_category:"room",guests:7,max_price:5000,slot_preference:"night",intent:"ask_recommendation"};
 const next=merge(prior,{language_style:"taglish"});
 const intent=matchRoomPriceFollowup("May mas mura ba diyan?",[],next);
 assert.equal(intent.guests,7);assert.equal(intent.stay,"night");assert.equal(intent.category,"room");
 assert.equal(matchRoomPriceFollowup("May mas murang room for day tour?",[],next).stay,"day");
});
test("Do not compare extended stays using ordinary overnight rates",()=>{
 const prior={recommendation_category:"room",guests:7,slot_preference:"night_extended",intent:"ask_recommendation"};
 assert.equal(matchRoomPriceFollowup("May mas mura ba diyan?",[],prior),null);
});
test("Reservation recall includes a previously supplied budget without changing booking",()=>{
 const recall=new Function("validDate",extract("function reservationRecallReply(","// Handle a guest's AI conversation")+"\\nreturn reservationRecallReply;".replace("\\n","\n"))(v=>/^\d{4}-\d{2}-\d{2}$/.test(v||""));
 const text=recall("Magkano ulit budget na sinabi ko?".replace("Magkano","Ano"),{guests:7,max_price:5000,slot_preference:"night"},"taglish");
 assert.match(text,/Budget: ₱5,000/);
 assert.match(text,/Guests: 7/);
 assert.match(text,/Overnight/);
 assert.equal(recall("What is the budget for a new booking?",{},"english"),null);
});
test("Controller stores explicit stay and category in price follow-up response",()=>{
 assert.match(src,/recommendation_category: roomPriceFollowup\.category \|\| roomPriceFollowup\.scope/);
 assert.match(src,/roomPriceFollowup\.stay==="day" \? \{slot_preference:"day_tour"\}/);
});
