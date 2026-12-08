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


test("Plain-language parking wording retains the complete verified vehicle policy",()=>{
 const match=matchResortInquiry("May parking ba?");
 for(const [lang,expected] of [
 ["english",/free parking for all types of vehicles, including motorcycles, cars, vans, and buses/i],
 ["tagalog",/Libre ang paradahan para sa lahat ng uri ng sasakyan, tulad ng motorsiklo, kotse, van, at bus/],
 ["taglish",/free parking tayo para sa lahat ng sasakyan—motor, kotse, van, o bus/i]
 ]) assert.match(getResortInquiryReply(match,lang),expected);
});
test("New natural location wording still resolves short replies",()=>{
 for(const lang of ["english","tagalog","taglish"]){
  const q=question("location",lang);
  assert.equal(acceptedOffer("Yes",[{role:"assistant",text:"Parking answer. "+q}]).key,"location");
 }
});
test("Complete answers take precedence over response length for chat and voice",()=>{
 const fs=require("node:fs"),path=require("node:path");
 const source=fs.readFileSync(path.join(__dirname,"../controllers/ai/geminiChatController.js"),"utf8");
 assert.match(source,/Completeness takes priority over this length guide/);
 assert.match(source,/Answer every part of a multi-part question/);
 assert.match(source,/never omit verified conditions or a requested detail/);
 assert.match(source,/a follow-up must never replace a requested detail/);
});


test("General payment matcher does not consume room prices, mixed topics or unrelated purchases",()=>{
 const {isGeneralPaymentOptionsQuestion}=require("../controllers/ai/aiFocusedPaymentReply");
 for(const q of ["ano ang mga payment options nyo","What payment methods can I use?","Payment options","Paano po magbayad?","¿Qué métodos de pago aceptan?","你们有哪些付款方式？"]) assert.equal(isGeneralPaymentOptionsQuestion(q),true,q);
 for(const q of ["How much is Family Room A and what payment methods can I use?","What payment options are there for my loan?","What payment methods do you accept for Family Room B?","What payment options do you have and is parking free?","How much is my remaining balance?"]) assert.equal(isGeneralPaymentOptionsQuestion(q),false,q);
});
test("Single leading question moves after the intact informative answer",()=>{
 const p={success:true,mode:"verified_accommodation_payment",reply:"Which accommodation are you planning to book? The deposit is 50% via PayPal.",extracted_context:{language_style:"english"}};
 assert.equal(withFollowUp(p,{message:"How much is the deposit?"}).reply,"The deposit is 50% via PayPal. Which accommodation are you planning to book?");
});
test("Question ordering preserves clarification-only and URL replies",()=>{
 for(const reply of ["Which room do you mean?","See https://example.com?q=room.","Which room? Which date? The rates differ."]){
  const p={success:true,mode:"clarification_needed",reply};
  assert.equal(withFollowUp(p,{message:"room"}).reply,reply);
 }
});


test("Backend history keeps the payment follow-up within the existing 240-character budget",()=>{
 const {normalizeRecentTurns}=require("../controllers/ai/aiConversationStyle");
 const {generalPaymentOptionsReply,resolvePaymentOptionChoice}=require("../controllers/ai/aiFocusedPaymentReply");
 const reply=generalPaymentOptionsReply("english");
 const turns=normalizeRecentTurns([{role:"user",text:"What are your payment options?"},{role:"assistant",text:reply}]);
 assert.ok(turns[1].text.length<=240);
 assert.match(turns[1].text,/Are you planning to book online, walk in, or reserve through Facebook\/Messenger\?$/);
 assert.equal(resolvePaymentOptionChoice("online",turns).message,"How do I book online?");
});


test("All six payment FAQ languages preserve three distinct reservation channels",()=>{
 const {generalPaymentOptionsReply,isGeneralPaymentOptionsQuestion,paymentChannelReply,matchPaymentChannelQuestion}=require("../controllers/ai/aiFocusedPaymentReply");
 for(const language of ["english","tagalog","taglish","bisaya","spanish","mandarin"]){
   const reply=generalPaymentOptionsReply(language);
   for(const method of ["PayPal","GCash","Maya","Facebook/Messenger"]) assert.ok(reply.includes(method),language+" "+method);
   assert.match(reply,/[?？]$/u);
 }
 for(const q of ["ano ano mga payment options nyo","ano-ano ang mga payment options nyo","ano ano po mga payment methods nyo"]) assert.equal(isGeneralPaymentOptionsQuestion(q),true,q);
 assert.equal(matchPaymentChannelQuestion("pag walk in"),"walkin");
 assert.equal(matchPaymentChannelQuestion("Pwede ba GCash sa walk-in?"),"walkin");
 assert.equal(matchPaymentChannelQuestion("Pwede ba Maya sa online booking?"),"online");
 assert.equal(matchPaymentChannelQuestion("Facebook/Messenger reservation"),"facebook");
 assert.equal(matchPaymentChannelQuestion("How much is Family Room A for walk-in?"),null);
 assert.match(paymentChannelReply("walkin","english"),/Cash, GCash, or Maya.*Full accommodation payment/);
 assert.match(paymentChannelReply("facebook","english"),/GCash or Maya.*50%.*full accommodation payment/);
 assert.match(paymentChannelReply("online","english"),/PayPal only.*not direct website checkout methods/);
});

test("Natural facility offer resolves yes and returns a verified overview",()=>{
 const {matchFacilityOverview,facilityOverviewReply}=require("../controllers/ai/resortInquiryKnowledge");
 const offer=acceptedOffer("oo",[{role:"assistant",text:"Yes po! Meron po kaming 2 public showers at 2 public comfort rooms (CR). Gusto niyo po bang malaman ang iba pa naming facilities?"}]);
 assert.equal(offer.key,"facilities");assert.ok(matchFacilityOverview(offer.message));
 assert.ok(matchFacilityOverview("What should I know about resort facilities?"));
 assert.match(facilityOverviewReply("taglish"),/2 public showers at 2 public CR/);
 assert.equal(matchFacilityOverview("Do you have a private bathroom in Family Room A?"),false);
});
test("Largest room inventory answer uses actual capacity instead of guest-count intake",()=>{
 const {largestAccommodationInquiry,largestCatalogRows,largestCatalogReply}=require("../controllers/ai/aiCatalogTypeBrowse");
 for(const q of ["ano ang pinaka malaki nyong room","Ano ang pinakamalaking kwarto?","What is your biggest room?","Which room has the highest capacity?"])assert.equal(largestAccommodationInquiry(q)?.category,"room",q);
 for(const q of ["Recommend the biggest room for 12 guests","What is the biggest room available tomorrow?","Which room has the biggest bed?"])assert.equal(largestAccommodationInquiry(q),null,q);
 const row=(id,room_name,capacity,category_name="Room",status="available")=>({id,room_name,capacity,category_name,status});
 const rows=largestCatalogRows([row(1,"Family Room A",7),row(2,"Family Room B",20),row(3,"Pavilion",100,"Function Area"),row(4,"TEST ROOM",999),row(5,"Unavailable Room",30,"Room","maintenance")],"room");
 assert.deepEqual(rows.map(r=>r.id),[2]);assert.match(largestCatalogReply(rows,"taglish"),/Family Room B, up to 20 pax/);
});

test("Known online balance method and unknown property details do not become room searches",()=>{
 const {onlineBalanceMethodQuestion,onlineBalanceMethodReply,unconfirmedPropertyDetail}=require("../controllers/ai/aiGuestFaqRouting");
 for(const x of ["Can I pay the remaining 50% of my online booking via GCash?","Paano babayaran ang remaining balance ng online booking?","Cash ba yung remaining 50% ng online booking?"])assert.ok(onlineBalanceMethodQuestion(x),x);
 assert.ok(onlineBalanceMethodQuestion("Pwede GCash sa remaining balance?",[{role:"user",text:"Paano mag-book online?"}]));
 assert.equal(onlineBalanceMethodQuestion("Pwede GCash sa remaining balance?"),false);
 for(const x of ["How much is my online booking remaining balance?","Can I pay my Facebook remaining balance with GCash?","What is my online payment status?"])assert.equal(onlineBalanceMethodQuestion(x),false,x);
 assert.match(onlineBalanceMethodReply("taglish"),/Cash po.*remaining 50%.*Hindi puwede ang GCash o Maya/);
 for(const x of ["May towels ba sa rooms?","Gaano kalalim ang pool?","May hot shower ba sa resort?","May ihawan ba kayo?","Where are the public showers?"])assert.ok(unconfirmedPropertyDetail(x),x);
 for(const x of ["Does Family Room A have towels?","May parking at towels ba?","May shower ba sa resort?","May free meal ba sa rooms?"])assert.equal(unconfirmedPropertyDetail(x),null,x);
});
test("Actual contact and pool offers resolve affirmative answers",()=>{
 for(const [offer,key] of [["Gusto niyo po ba ng Front Desk contact details?","contact"],["Would you like the Front Desk contact details?","contact"],["Gusto niyo po bang malaman ang swimming pool rules?","pool"],["Gusto niyo po bang malaman ang booking process?","booking"]])assert.equal(acceptedOffer("oo",[{role:"assistant",text:"Info. "+offer}])?.key,key);
});
