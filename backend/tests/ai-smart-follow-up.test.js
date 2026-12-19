"use strict";
const test=require("node:test"),assert=require("node:assert/strict");
const {withFollowUp,acceptedOffer}=require("../controllers/ai/aiFollowUpQuestions");
const {matchConfirmedGuestFacts,confirmedGuestFactsReply}=require("../controllers/ai/aiConfirmedGuestFacts");
function faq(topic,language="taglish"){return {success:true,mode:"verified_guest_facts",inquiry_topic:topic,reply:confirmedGuestFactsReply([topic],language),extracted_context:{language_style:language},recommendation_cards:[]}}
test("Pool depth FAQ offers beach hours rather than generic contact",()=>{
 const p=faq("poolDepth"),r=withFollowUp(p,{message:"Gaano kalalim ang pool?"});
 assert.match(r.reply,/5 ft hanggang 8 ft/);assert.match(r.reply,/swimming hours sa dagat\?$/);
 const offer=acceptedOffer("Oo",[{role:"assistant",text:r.reply}]);assert.equal(offer.key,"beach");assert.ok(matchConfirmedGuestFacts(offer.message).includes("beach"));assert.equal(r.recommendation_cards,p.recommendation_cards);
});
test("Birthday inquiries remain unconfirmed and discounts do not promote birthdays",()=>{
 const p=faq("birthday","english"),r=withFollowUp(p,{message:"Is there a birthday promo?"});
 assert.match(r.reply,/promotion is not confirmed/);assert.doesNotMatch(r.reply,/Would you like to know about our birthday promotion/);
 const d=withFollowUp(faq("discounts","english"),{message:"Is there a senior citizen discount?"});
 assert.doesNotMatch(d.reply,/birthday/i);
 assert.notEqual(acceptedOffer("Yes",[{role:"assistant",text:d.reply}])?.key,"birthday");
});
test("Avoid a previously offered beach topic",()=>{
 const p=faq("poolDepth"),first=withFollowUp(p,{message:"Gaano kalalim ang pool?"});
 const r=withFollowUp(p,{message:"Gaano kalalim ang pool?",recentTurns:[{role:"assistant",text:first.reply}]});
 assert.doesNotMatch(r.reply,/swimming hours sa dagat\?$/);assert.match(r.reply,/lifeguard at security guard\?$/);
 assert.equal(acceptedOffer("Sige",[{role:"assistant",text:r.reply}]).key,"safety");
});
test("Required booking offer and unknown-service handoff remain intact",()=>{
 const p=faq("accommodationRequired");assert.equal(withFollowUp(p,{message:"Pwede entrance fee lang?"}),p);
 const u={success:true,mode:"verified_multi_question_faq",inquiry_topic:"parking,unknown:recreation",reply:"Parking is free. Kayak rental is not confirmed.\n\nWould you like the Front Desk contact details?",extracted_context:{language_style:"english"}};
 assert.equal(withFollowUp(u,{message:"Do you have parking and kayak rentals?"}),u);
});
test("Multi-FAQ follow-up preserves facts and selected room",()=>{
 const p={success:true,mode:"verified_multi_question_faq",inquiry_topic:"parking,food,beach",reply:"Free parking. No corkage fee. Sea swimming is 6 AM–7 PM.\n\nWould you like to see our accommodation options?",extracted_context:{language_style:"english",room_id:2}};
 const r=withFollowUp(p,{message:"Parking, food and beach hours?"});assert.match(r.reply,/Free parking\. No corkage fee\. Sea swimming is 6 AM–7 PM\./);assert.doesNotMatch(r.reply,/see our accommodation options/);
 assert.equal(acceptedOffer("yes",[{role:"assistant",text:r.reply}]).key,"poolDepth");
});
test("Closing and clarification responses remain untouched",()=>{
 for(const p of [{...faq("poolDepth"),reply:"How many guests are staying?"},{...faq("poolDepth"),resort_scope_allowed:false}])assert.equal(withFollowUp(p,{message:"pool"}),p);
 const p=faq("poolDepth");assert.equal(withFollowUp(p,{message:"Salamat po"}),p);
});
