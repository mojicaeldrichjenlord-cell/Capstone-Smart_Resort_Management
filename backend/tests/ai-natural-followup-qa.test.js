"use strict";
const test=require("node:test"),assert=require("node:assert/strict");
const {withFollowUp,acceptedOffer,question,withQuickReplies}=require("../controllers/ai/aiFollowUpQuestions");
const {matchVerifiedGuestAmenities,verifiedGuestAmenitiesReply}=require("../controllers/ai/resortInquiryKnowledge");
const p={success:true,mode:"verified_resort_inquiry",inquiry_topic:"parking",reply:"Free parking po sa resort.",extracted_context:{language_style:"taglish"},recommendation_cards:[]};
const prior=(...keys)=>keys.map(key=>({role:"assistant",text:question(key,"taglish")}));
test("When relevant offers are exhausted, invite a new resort question without changing facts",()=>{
 const r=withFollowUp(p,{message:"May parking ba?",recentTurns:prior("location","entrance","facilities")});
 assert.ok(r.reply.startsWith(p.reply));assert.match(r.reply,/\?$/);
 assert.equal((r.reply.match(/\?/g)||[]).length,1);
 assert.equal(r.recommendation_cards,p.recommendation_cards);
 assert.equal(r.extracted_context,p.extracted_context);
 assert.equal(acceptedOffer("yes",[{role:"assistant",text:r.reply}]),null);
});
test("Replace a repeated optional offer, not the verified answer",()=>{
 const r=withFollowUp({...p,reply:p.reply+" "+question("location","taglish")},{message:"May parking ba?",recentTurns:prior("location")});
 assert.ok(r.reply.startsWith(p.reply));assert.ok(!r.reply.includes(question("location","taglish")));
 assert.match(r.reply,/\?$/);
 const quick=withQuickReplies(r,{message:"May parking ba?"});
 assert.ok(quick.quick_replies?.length===2);
});
test("Accepted substantive FAQ continuation can receive a fresh question",()=>{
 const r=withFollowUp(p,{message:"sige",recentTurns:prior("parking")});
 assert.match(r.reply,/\?$/);
});
test("Do not replace essential clarification or force a question on closing or errors",()=>{
 const c={...p,mode:"clarification_needed",reply:"Which room do you mean?"};
 assert.equal(withFollowUp(c,{message:"room"}),c);
 assert.equal(withFollowUp(p,{message:"Salamat po"}),p);
 const err={...p,mode:"grounding_fallback"};assert.equal(withFollowUp(err,{message:"parking"}),err);
});
test("Corkage fee question leads with no fee; permission question still leads with permission",()=>{
 const q=matchVerifiedGuestAmenities("May corkage fee ba?");
 const r=verifiedGuestAmenitiesReply(q,"taglish");
 assert.match(r,/^Walang corkage fee/i);assert.match(r,/puwede.*food at drinks/i);
 assert.match(verifiedGuestAmenitiesReply(q,"english"),/^There is no corkage fee/i);
 const permission=verifiedGuestAmenitiesReply(matchVerifiedGuestAmenities("Pwede ba magdala ng food?"),"taglish");
 assert.match(permission,/^Yes po, puwede/i);assert.match(permission,/walang corkage fee/i);
});
