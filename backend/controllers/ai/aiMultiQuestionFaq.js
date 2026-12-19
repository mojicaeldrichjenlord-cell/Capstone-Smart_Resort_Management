"use strict";
// Resolve independent guest FAQ clauses only when every clause is grounded.
// Catalog, booking, date and other unresolved requests retain existing routes.
const K=require("./resortInquiryKnowledge");
const {matchConfirmedGuestFacts,confirmedGuestFactsBody}=require("./aiConfirmedGuestFacts");
const {unconfirmedPropertyDetail,onlineBalanceMethodQuestion,onlineBalanceMethodReply}=require("./aiGuestFaqRouting");
const {matchUnverifiedServiceQuestion}=require("./aiGroundedResponseRules");
const START="(?:recommend|suggest|may(?:roon)?|meron|pwede|puwede|bawal|hanggang|anong|ano|ilan|ilang|gaano|saan|paano|magkano|libre|is|are|do|does|can|could|what|which|how|when|where|would|will|open)";
const CONNECT=new RegExp("(?:[,;]\\s*(?:(?:and|at|pati|tsaka|plus|also)\\s+)?|\\s+(?:and|at|pati|tsaka|plus|also)\\s+)(?="+START+"\\b)","gi");
function splitGuestQuestions(value){
 const q=String(value||"").trim();
 if(!q||q.length>850)return [];
 const sentenceBoundary=new RegExp("\\.\\s+(?="+START+"\\b)","gi");
 const chunks=q.split(/[?？;\n]+/).flatMap(x=>x.split(sentenceBoundary)).flatMap(x=>x.split(CONNECT)).map(s=>s.replace(/^\s*(?:and|at|pati|tsaka|also|plus)\s+/i,"").trim()).filter(Boolean);
 return chunks.length>=2&&chunks.length<=6?chunks:[];
}
function stripOffer(text){
 return String(text||"").trim().replace(/\s+(?:Gusto (?:niyo|po)|Would you like|Would you want|Do you want)[^?]*\?$/i,"").trim();
}
function resolveClause(q,language,turns,publicPolicyResolver){
 const publicPolicy=publicPolicyResolver?.(q);
 if(publicPolicy)return publicPolicy;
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
function multiQuestionFaq(message,language="taglish",turns=[],publicPolicyResolver){
 if(!["english","taglish","tagalog"].includes(language))return null;
 const clauses=splitGuestQuestions(message);
 if(!clauses.length)return null;
 const resolved=clauses.map(q=>resolveClause(q,language,turns,publicPolicyResolver));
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
// Keep one primary accommodation inquiry in its original route. Compose
// independently grounded FAQs with its reply; never create a booking.
function mixedQuestionPlan(message,{language="taglish",turns=[],isPrimary,isRecall,isUnrelated,publicPolicyResolver}={}){
 if(!["english","tagalog","taglish"].includes(language)||typeof isPrimary!=="function")return null;
 const q=String(message||"");
 if(isUnrelated?.(q)||/\b(?:ignore (?:your|all|previous|the) instructions|system prompt|developer message|password|personal information|private information|other customers?|customer data|credit card|confirmed na|fake confirmation|bypass|change the price|gawin mong|hack)\b/i.test(q))return null;
 const clauses=splitGuestQuestions(q);
 if(!clauses.length)return null;
 const primary=[],answers=[],recalls=[],keys=new Set();
 let previousRecall=false;
 for(const clause of clauses){
  if(isUnrelated?.(clause))return null;
  // "Ano ulit yung budget at ilan kami?" is a single recall request.
  if(previousRecall&&/^(?:ilan (?:po )?(?:kami|kame|tayo)|how many (?:guests|people|are we))$/i.test(clause)){
   recalls[recalls.length-1]+=" at "+clause;continue;
  }
  previousRecall=false;
  if(isRecall?.(clause)){recalls.push(clause);previousRecall=true;continue;}
  if(isPrimary(clause)){primary.push(clause);continue;}
  const part=resolveClause(clause,language,turns,publicPolicyResolver);
  if(!part?.answer||!part.keys?.length)return null;
  const answer=stripOffer(part.answer);
  if(!answers.includes(answer)){answers.push(answer);part.keys.forEach(key=>keys.add(key));}
 }
 if(primary.length!==1||!answers.length)return null;
 return {primary:primary[0],answers,recalls,topics:[...keys],language};
}
function composeMixedReply(payload,plan,recallReply){
 if(!plan||!payload?.success||payload.resort_scope_allowed===false||
    /^(?:resort_scope_only|grounding_fallback|unverified_resort_service|unverified_resort_policy)$/.test(String(payload.mode||""))||
    typeof payload.reply!=="string"||!payload.reply.trim())return payload;
 const lines=[...plan.answers];
 if(plan.recalls.length&&typeof recallReply==="function"){
  const recall=recallReply(plan.recalls[0],payload.extracted_context||{},plan.language);
  if(recall)lines.push(String(recall).replace(/\s+(?:Anong accommodation, date, schedule at ilang guests po|Which accommodation, date, schedule and guest count would you like)\?$/i,"").trim());
 }
 return {...payload,reply:[...lines.filter(Boolean),payload.reply.trim()].join("\n\n")};
}
module.exports={splitGuestQuestions,multiQuestionFaq,mixedQuestionPlan,composeMixedReply};
