"use strict";
// Resolve independent guest FAQ clauses only when every clause is grounded.
// Catalog, booking, date and other unresolved requests retain existing routes.
const K=require("./resortInquiryKnowledge");
const {matchConfirmedGuestFacts,confirmedGuestFactsBody}=require("./aiConfirmedGuestFacts");
const {unconfirmedPropertyDetail,onlineBalanceMethodQuestion,onlineBalanceMethodReply}=require("./aiGuestFaqRouting");
const {matchUnverifiedServiceQuestion}=require("./aiGroundedResponseRules");
const START="(?:may(?:roon)?|meron|pwede|puwede|bawal|hanggang|anong|ano|ilan|ilang|gaano|saan|paano|magkano|libre|is|are|do|does|can|could|what|which|how|when|where|would|will|open)";
const CONNECT=new RegExp("(?:[,;]\\s*(?:(?:and|at|pati|tsaka|plus|also)\\s+)?|\\s+(?:and|at|pati|tsaka|plus|also)\\s+)(?="+START+"\\b)","gi");
function splitGuestQuestions(value){
 const q=String(value||"").trim();
 if(!q||q.length>850)return [];
 const chunks=q.split(/[?？;\n]+/).flatMap(x=>x.split(CONNECT)).map(s=>s.replace(/^\s*(?:and|at|pati|tsaka|also|plus)\s+/i,"").trim()).filter(Boolean);
 return chunks.length>=2&&chunks.length<=6?chunks:[];
}
function stripOffer(text){
 return String(text||"").trim().replace(/\s+(?:Gusto (?:niyo|po)|Would you like|Would you want|Do you want)[^?]*\?$/i,"").trim();
}
function resolveClause(q,language,turns){
 if(/\b(?:recommend|suggest|compare|mare-?recommend|masusuggest|booking status|payment status|refund status|available (?:on|tomorrow|today)|availability|vacancy|tomorrow|bukas|next week|room rates?|room prices?|magkano.{0,30}(?:room|cottage|kwarto)|kitchen|aircon|private (?:cr|bathroom)|refrigerator|fridge|bed count)\b|\b\d{4}-\d{1,2}-\d{1,2}\b/i.test(q))return null;
 const topics=matchConfirmedGuestFacts(q);
 if(topics.length)return {keys:topics,answer:confirmedGuestFactsBody(topics,language)};
 if(K.matchComplimentaryMeals(q))return {keys:["meals"],answer:stripOffer(K.complimentaryMealsReply(language))};
 if(K.matchPublicWashrooms(q))return {keys:["washrooms"],answer:stripOffer(K.publicWashroomsReply(language))};
 if(onlineBalanceMethodQuestion(q,turns))return {keys:["balanceMethod"],answer:stripOffer(onlineBalanceMethodReply(language))};
 const facilities=K.matchVerifiedResortFacilities(q);
 if(facilities)return {keys:[facilities.store&&"store",facilities.restobar&&"restobar"].filter(Boolean),answer:K.verifiedResortFacilitiesReply(facilities,language)};
 const leisure=K.matchVerifiedLeisurePolicies(q);
 if(leisure)return {keys:[leisure.alcohol&&"alcohol",leisure.smoking&&"smoking",leisure.audio&&"audio"].filter(Boolean),answer:K.verifiedLeisurePoliciesReply(leisure,language)};
 const pet=K.matchVerifiedPetPolicy(q);
 if(pet)return {keys:["pets"],answer:K.verifiedPetPolicyReply(pet,language)};
 const amenities=K.matchVerifiedGuestAmenities(q);
 if(amenities)return {keys:["food","wifi","pool","parking","pets"].filter(key=>amenities[key]),answer:K.verifiedGuestAmenitiesReply(amenities,language)};
 const inquiry=K.matchResortInquiry(q);
 if(inquiry)return {keys:[inquiry.topic],answer:K.getResortInquiryReply(inquiry,language)};
 const unknown=unconfirmedPropertyDetail(q)||matchUnverifiedServiceQuestion(q);
 if(unknown){
   const local=language==="taglish"||language==="tagalog";
   return {keys:["unknown:"+unknown],unknown:true,answer:local?"Hindi pa po confirmed sa resort records ang sagot sa tanong na: “"+q+"?” Sa Front Desk po ito puwedeng i-confirm.":"The resort records do not yet confirm the answer to: “"+q+"?” Please check with the Front Desk."};
 }
 return null;
}
function multiQuestionFaq(message,language="taglish",turns=[]){
 if(!["english","taglish","tagalog"].includes(language))return null;
 const clauses=splitGuestQuestions(message);
 if(!clauses.length)return null;
 const resolved=clauses.map(q=>resolveClause(q,language,turns));
 if(resolved.some(r=>!r||!r.answer||!r.keys.length))return null;
 const keys=new Set(),answers=[];
 for(const part of resolved){
   if(part.keys.every(key=>keys.has(key))&&answers.includes(part.answer))continue;
   part.keys.forEach(key=>keys.add(key));answers.push(part.answer);
 }
 if(answers.length<2)return null;
 const local=language!=="english",unknown=resolved.some(r=>r.unknown);
 const follow=unknown?(local?"Gusto niyo po ba ng Front Desk contact details?":"Would you like the Front Desk contact details?"):(local?"Gusto niyo po bang makita ang mga accommodation options namin?":"Would you like to see our accommodation options?");
 return {topics:[...keys],reply:answers.join("\n\n")+"\n\n"+follow};
}
module.exports={splitGuestQuestions,multiQuestionFaq};
