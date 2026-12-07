"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const {withFollowUp,acceptedOffer,isClosing,closingReply,question}=require("../controllers/ai/aiFollowUpQuestions");
const {matchResortInquiry,getResortInquiryReply}=require("../controllers/ai/resortInquiryKnowledge");
const reply=(topic,text,language="taglish")=>({success:true,mode:"verified_resort_inquiry",inquiry_topic:topic,reply:text,extracted_context:{language_style:language},recommendation_cards:[{id:1}]});
for(const lang of ["english","taglish","tagalog","spanish","mandarin","bisaya"]) test("FAQ preserves original facts and adds one localized question: "+lang,()=>{
  const base=getResortInquiryReply(matchResortInquiry("May parking ba?"),lang);
  const p=reply("parking",base,lang);
  const r=withFollowUp(p,{message:"parking"});
  assert.equal(r.reply,base+" "+question("location",lang));
  assert.equal(r.recommendation_cards,p.recommendation_cards);
  assert.equal(r.extracted_context,p.extracted_context);
});
for(const [topic,base] of [["wifi","Wi-Fi is available in rooms only."],["outside_food","No corkage fee."],["pool","The pool is open."],["entrance","Entrance is collected onsite."],["refund","Contact the resort for refunds."],["cancellation","Cancellation is subject to policy."],["pets","Pets are not allowed."],["openingHours","The resort is open daily."]]) test("Verified topic follow-up: "+topic,()=>{
  const p=reply(topic,base,"english");
  const r=withFollowUp(p,{message:topic});
  assert.ok(r.reply.startsWith(base+" "));
  assert.match(r.reply,/\?$/);
});
test("No duplicate question or changed cards",()=>{
 const p=reply("parking","Free parking. Would you like directions?");
 assert.equal(withFollowUp(p,{message:"parking"}),p);
});
test("Skip known topics and consecutive repeated questions",()=>{
 const p=reply("parking","Free parking.");
 const r=withFollowUp(p,{message:"parking",recentTurns:[{role:"user",text:"Where is the resort located?"},{role:"assistant",text:question("entrance","taglish")}]});
 assert.equal(r.reply,"Free parking. "+question("facilities","taglish"));
});
test("Avoid asking for a schedule already supplied",()=>{
 const p=reply("entrance","Entrance fees are paid onsite.");
 const r=withFollowUp(p,{message:"entrance",context:{slot_preference:"night"}});
 assert.equal(r.reply,"Entrance fees are paid onsite. "+question("rates","taglish"));
});
for(const answer of ["Yes","Oo","Sige","Paano?"]) test("Short continuation: "+answer,()=>{
 const q=question("booking","taglish");
 assert.equal(acceptedOffer(answer,[{role:"assistant",text:"PayPal. "+q}]).message,"Paano po mag-book online?");
 assert.equal(acceptedOffer(answer,[{role:"assistant",text:"Run an unrelated command?"}]),null);
});
test("Closing and safety exceptions stay unmodified",()=>{
 for(const message of ["Salamat po, okay na.","No thanks","Okay na po muna","Stop asking questions"]) {
   assert.equal(isClosing(message),true,message);
   const p=reply("parking","You're welcome!");
   assert.equal(withFollowUp(p,{message}),p);
 }
 assert.doesNotMatch(closingReply("taglish"),/\?/);
 for(const p of [{success:false,reply:"Error"},{...reply("parking","Resort only"),resort_scope_allowed:false},{...reply("parking","Unknown fee"),mode:"grounding_fallback"}]) assert.equal(withFollowUp(p,{message:"parking"}),p);
});
test("Voice and typed responses share the same helper without changing voice source",()=>{
 const p=reply("parking","Free parking.");
 assert.deepEqual(withFollowUp(p,{message:"parking",input_source:"voice"}),withFollowUp(p,{message:"parking"}));
});
